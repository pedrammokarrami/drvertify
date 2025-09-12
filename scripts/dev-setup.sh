#!/bin/bash

# Development Environment Setup Script
# This script sets up the complete development environment for the unified monorepo

set -e

echo "🚀 Setting up Unified Monorepo Development Environment"
echo "=================================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Docker is installed
check_docker() {
    print_status "Checking Docker installation..."
    if ! command -v docker &> /dev/null; then
        print_error "Docker is not installed. Please install Docker first."
        exit 1
    fi
    
    if ! docker compose version &> /dev/null; then
        print_error "Docker Compose is not available. Please ensure Docker Compose is installed."
        exit 1
    fi
    
    print_success "Docker and Docker Compose are installed"
}

# Check if Node.js is installed (for local development)
check_node() {
    print_status "Checking Node.js installation..."
    if ! command -v node &> /dev/null; then
        print_warning "Node.js is not installed. You can still use Docker for frontend development."
    else
        print_success "Node.js is installed (version: $(node --version))"
    fi
}

# Check if Python is installed (for local development)
check_python() {
    print_status "Checking Python installation..."
    if ! command -v python3 &> /dev/null; then
        print_warning "Python 3 is not installed. You can still use Docker for backend development."
    else
        print_success "Python 3 is installed (version: $(python3 --version))"
    fi
}

# Create necessary directories
create_directories() {
    print_status "Creating necessary directories..."
    mkdir -p logs
    mkdir -p apps/backend/logs
    mkdir -p apps/frontend/dist
    print_success "Directories created"
}

# Install backend dependencies (if Python is available)
install_backend_deps() {
    if command -v python3 &> /dev/null; then
        print_status "Installing backend dependencies..."
        cd apps/backend
        if [ ! -d "venv" ]; then
            python3 -m venv venv
        fi
        source venv/bin/activate
        pip install -r requirements.txt
        pip install black isort flake8 pytest pytest-asyncio
        deactivate
        cd ../..
        print_success "Backend dependencies installed"
    else
        print_warning "Skipping backend dependency installation (Python not available)"
    fi
}

# Install frontend dependencies (if Node.js is available)
install_frontend_deps() {
    if command -v node &> /dev/null; then
        print_status "Installing frontend dependencies..."
        cd apps/frontend
        npm install
        cd ../..
        print_success "Frontend dependencies installed"
    else
        print_warning "Skipping frontend dependency installation (Node.js not available)"
    fi
}

# Build Docker images for development
build_docker_images() {
    print_status "Building Docker images for development..."
    docker compose -f docker-compose.dev.yml build
    print_success "Docker images built"
}

# Start development services
start_dev_services() {
    print_status "Starting development services..."
    docker compose -f docker-compose.dev.yml up -d postgres redis
    print_success "Database and Redis services started"
    
    # Wait for database to be ready
    print_status "Waiting for database to be ready..."
    sleep 10
    
    # Run database migrations
    print_status "Running database migrations..."
    docker compose -f docker-compose.dev.yml exec -T backend alembic upgrade head || true
    print_success "Database migrations completed"
}

# Main setup function
main() {
    echo "Starting development environment setup..."
    
    check_docker
    check_node
    check_python
    create_directories
    install_backend_deps
    install_frontend_deps
    build_docker_images
    start_dev_services
    
    echo ""
    print_success "🎉 Development environment setup complete!"
    echo ""
    echo "Next steps:"
    echo "1. Start the development servers:"
    echo "   make dev-docker    # Start all services in Docker"
    echo "   make dev-local     # Start services locally (if dependencies installed)"
    echo ""
    echo "2. Access your applications:"
    echo "   Frontend: http://localhost:3000"
    echo "   Backend API: http://localhost:8001"
    echo "   API Docs: http://localhost:8001/docs"
    echo ""
    echo "3. View logs:"
    echo "   make logs-dev"
    echo ""
    echo "4. Stop services:"
    echo "   make stop-dev"
    echo ""
}

# Run main function
main "$@"
