#!/bin/bash

# Quick Development Startup Script
# This script provides a simple way to start the development environment

set -e

echo "🚀 Starting Unified Monorepo Development Environment"
echo "=================================================="

# Check if setup has been run
if [ ! -f "apps/backend/.env.dev" ] || [ ! -f "apps/frontend/.env.dev" ]; then
    echo "⚠️  Development environment not set up. Running setup first..."
    make setup-dev
fi

# Start development environment
echo "Starting development services..."
make dev-docker

echo ""
echo "✅ Development environment started!"
echo ""
echo "Access your applications:"
echo "  Frontend: http://localhost:3000"
echo "  Backend API: http://localhost:8001"
echo "  API Docs: http://localhost:8001/docs"
echo ""
echo "To view logs: make logs-dev"
echo "To stop: make down-dev"
echo ""



