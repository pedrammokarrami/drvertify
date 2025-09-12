#!/bin/bash

set -eu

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
    printf "\n${BLUE}🔄 STEP: $1${NC}\n"
    echo "================================================================"
}

# Main rollback function
main() {
    log_step "Starting Rollback Process"
    echo "Timestamp: $(date)"
    echo "Working directory: $(pwd)"
    echo ""

    # Create logs directory if it doesn't exist
    mkdir -p logs

    # Step 1: Save current logs
    log_step "1. Saving Current Logs"
    local log_file="logs/deploy_$(date +%F_%H%M).log"
    
    log_info "Saving logs to $log_file..."
    {
        echo "=== ROLLBACK LOGS - $(date) ==="
        echo ""
        echo "=== Docker Compose Status ==="
        docker compose ps 2>/dev/null || echo "No docker compose services running"
        echo ""
        echo "=== Recent Logs ==="
        docker compose logs --tail=200 2>/dev/null || echo "No logs available"
        echo ""
        echo "=== System Resources ==="
        echo "Memory usage:"
        free -h
        echo ""
        echo "Disk usage:"
        df -h
        echo ""
        echo "=== Port Status ==="
        ss -ltnp | grep -E ":(80|8001) " || echo "Ports 80 and 8001 are free"
    } > "$log_file"
    
    log_success "Logs saved to $log_file"

    # Step 2: Stop services
    log_step "2. Stopping Services"
    
    if docker compose ps -q | grep -q .; then
        log_info "Stopping Docker Compose services..."
        docker compose down
        log_success "Services stopped"
    else
        log_info "No Docker Compose services running"
    fi

    # Step 3: Clean up containers and images (optional)
    log_step "3. Cleanup (Optional)"
    
    printf "Do you want to remove containers and images? (y/N): "
    read -r reply
    echo
    if [ "$reply" = "y" ] || [ "$reply" = "Y" ]; then
        log_info "Removing containers..."
        docker compose down --volumes --remove-orphans 2>/dev/null || true
        
        log_info "Removing images..."
        docker compose down --rmi all 2>/dev/null || true
        
        log_info "Cleaning up unused resources..."
        docker system prune -f 2>/dev/null || true
        
        log_success "Cleanup completed"
    else
        log_info "Skipping cleanup"
    fi

    # Step 4: Kill any remaining processes on ports
    log_step "4. Freeing Ports"
    
    if [ -f "./kill-legacy.sh" ]; then
        bash ./kill-legacy.sh
        log_success "Ports freed"
    else
        log_warning "kill-legacy.sh not found, manually checking ports..."
        
        # Manual port cleanup
        for port in 80 8001; do
            local pids=$(lsof -ti:$port 2>/dev/null)
            if [ -n "$pids" ]; then
                log_info "Killing processes on port $port: $pids"
                echo $pids | xargs kill -9 2>/dev/null || true
            fi
        done
    fi

    # Step 5: Final status
    log_step "5. Rollback Summary"
    
    echo ""
    log_success "🔄 ROLLBACK COMPLETED!"
    echo ""
    echo "📋 What was done:"
    echo "  📝 Logs saved to: $log_file"
    echo "  🛑 Services stopped"
    echo "  🧹 Ports freed"
    echo ""
    echo "📊 Current Status:"
    echo "  Docker containers:"
    docker ps -a --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}" 2>/dev/null || echo "  No containers found"
    echo ""
    echo "  Port status:"
    ss -ltnp | grep -E ":(80|8001) " || echo "  Ports 80 and 8001 are free"
    echo ""
    echo "🔧 Next Steps:"
    echo "  To redeploy:     ./scripts/deploy.sh"
    echo "  To view logs:    cat $log_file"
    echo "  To check status: docker compose ps"
    echo ""
    log_success "Rollback completed at $(date)"
}

# Run main function
main "$@"
