#!/bin/bash

set -eu
# pipefail is bash-specific, so we'll handle it conditionally
if [ -n "${BASH_VERSION:-}" ]; then
    set -o pipefail
fi

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Logging functions
log_info() {
    printf "${BLUE}ℹ️  $1${NC}\n"
}

log_success() {
    printf "${GREEN}✅ $1${NC}\n"
}

log_warning() {
    printf "${YELLOW}⚠️  $1${NC}\n"
}

log_error() {
    printf "${RED}❌ $1${NC}\n"
}

log_step() {
    printf "\n${BLUE}🚀 STEP: $1${NC}\n"
    echo "================================================================"
}

# Get server IP
get_server_ip() {
    # Try to get public IP
    local public_ip=$(curl -s --max-time 5 https://ipv4.icanhazip.com 2>/dev/null || echo "")
    if [ -n "$public_ip" ]; then
        echo "$public_ip"
    else
        # Fallback to local IP
        ip route get 1.1.1.1 | awk '{print $7; exit}' 2>/dev/null || echo "localhost"
    fi
}

# Main deployment function
main() {
    log_step "Starting Production Deployment"
    echo "Timestamp: $(date)"
    echo "Working directory: $(pwd)"
    echo ""

    # Step 1: Kill legacy services
    log_step "1. Stopping Legacy Services"
    if [ -f "./kill-legacy.sh" ]; then
        bash ./kill-legacy.sh
        log_success "Legacy services stopped"
    else
        log_warning "kill-legacy.sh not found, skipping legacy cleanup"
    fi

    # Step 2: Check Docker installation
    
    # Step 3: Setup environment files
    log_step "3. Setting up Environment Files"
    
    # Backend .env
    if [ ! -f "apps/backend/.env" ]; then
        if [ -f "apps/backend/.env.example" ]; then
            cp apps/backend/.env.example apps/backend/.env
            log_success "Created apps/backend/.env from .env.example"
            log_warning "Please edit apps/backend/.env and set your secrets (especially OPENAI_API_KEY)"
        else
            log_error "apps/backend/.env.example not found!"
            exit 1
        fi
    else
        log_info "apps/backend/.env already exists, skipping"
    fi

    # Frontend .env
    if [ ! -f "apps/frontend/.env" ]; then
        if [ -f "apps/frontend/.env.example" ]; then
            cp apps/frontend/.env.example apps/frontend/.env
            log_success "Created apps/frontend/.env from .env.example"
        else
            log_error "apps/frontend/.env.example not found!"
            exit 1
        fi
    else
        log_info "apps/frontend/.env already exists, skipping"
    fi

    # Step 4: Pull images (if using registry)
    log_step "4. Pulling Docker Images"
    if docker compose pull 2>/dev/null; then
        log_success "Images pulled successfully"
    else
        log_info "No registry configured or pull failed, continuing with local build"
    fi

    # Step 5: Build images
    log_step "5. Building Docker Images"
    docker compose build --no-cache
    log_success "Images built successfully"

    # Step 6: Start services
    log_step "6. Starting Services"
    docker compose up -d --force-recreate
    log_success "Services started"

    # Step 7: Wait for PostgreSQL and run migrations
    log_step "7. Database Setup"
    
    # Wait for PostgreSQL to be healthy
    log_info "Waiting for PostgreSQL to be ready..."
    local max_attempts=30
    local attempt=1
    
    while [ $attempt -le $max_attempts ]; do
        if docker compose exec -T postgres pg_isready -U postgres >/dev/null 2>&1; then
            log_success "PostgreSQL is ready"
            break
        fi
        
        if [ $attempt -eq $max_attempts ]; then
            log_error "PostgreSQL failed to start after $max_attempts attempts"
            docker compose logs postgres
            exit 1
        fi
        
        log_info "Attempt $attempt/$max_attempts - waiting for PostgreSQL..."
        sleep 2
        ((attempt++))
    done

    # Run migrations
    log_info "Running database migrations..."
    if docker compose exec backend bash -lc "alembic upgrade head"; then
        log_success "Database migrations completed"
    else
        log_error "Database migrations failed"
        docker compose logs backend
        exit 1
    fi

    # Run seed data
    log_info "Seeding database..."
    if docker compose exec backend bash -lc "python -m app.seed || true"; then
        log_success "Database seeding completed"
    else
        log_warning "Database seeding failed or skipped"
    fi

    # Step 8: Health checks
    log_step "8. Health Checks"
    
    # Wait for backend to be ready
    log_info "Waiting for backend to be ready..."
    local max_attempts=30
    local attempt=1
    
    while [ $attempt -le $max_attempts ]; do
        if docker compose exec backend curl -fsS http://localhost:8001/health >/dev/null 2>&1; then
            log_success "Backend health check passed"
            break
        fi
        
        if [ $attempt -eq $max_attempts ]; then
            log_error "Backend health check failed after $max_attempts attempts"
            docker compose logs --tail=200 backend
            exit 1
        fi
        
        log_info "Attempt $attempt/$max_attempts - waiting for backend..."
        sleep 2
        ((attempt++))
    done

    # Check nginx health
    log_info "Checking nginx health..."
    local max_attempts=10
    local attempt=1
    
    while [ $attempt -le $max_attempts ]; do
        if curl -fsS http://localhost/api/health >/dev/null 2>&1; then
            log_success "Nginx health check passed"
            break
        fi
        
        if [ $attempt -eq $max_attempts ]; then
            log_error "Nginx health check failed after $max_attempts attempts"
            docker compose logs --tail=200 nginx backend
            exit 1
        fi
        
        log_info "Attempt $attempt/$max_attempts - waiting for nginx..."
        sleep 2
        ((attempt++))
    done

    # Step 9: Final summary
    log_step "9. Deployment Summary"
    local server_ip=$(get_server_ip)
    
    echo ""
    log_success "🎉 DEPLOYMENT COMPLETED SUCCESSFULLY!"
    echo ""
    echo "📋 Service URLs:"
    echo "  🌐 Frontend:     http://$server_ip/"
    echo "  🔧 Backend API:  http://$server_ip:8001/health"
    echo "  🔗 API Proxy:    http://$server_ip/api/health"
    echo "  💬 WebSocket:    ws://$server_ip/ws/chat/<roomId>"
    echo ""
    echo "📊 Container Status:"
    docker compose ps
    echo ""
    echo "📝 Useful Commands:"
    echo "  View logs:       docker compose logs -f"
    echo "  Stop services:   docker compose down"
    echo "  Restart:         docker compose restart"
    echo "  Rollback:        ./scripts/rollback.sh"
    echo ""
    echo "🔧 Systemd Service:"
    echo "  Install:         sudo cp infra/systemd/unified.service /etc/systemd/system/"
    echo "  Enable:          sudo systemctl daemon-reload && sudo systemctl enable --now unified"
    echo "  Logs:            journalctl -u unified -e -f"
    echo ""
    log_success "Deployment completed at $(date)"
}

# Run main function
main "$@"
