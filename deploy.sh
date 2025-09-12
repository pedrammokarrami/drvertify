#!/bin/bash

# Unified API Deployment Script
set -e

echo "🚀 Starting Unified API deployment..."

# Check if .env file exists
if [ ! -f .env ]; then
    echo "❌ .env file not found. Please create one based on .env.example"
    exit 1
fi

# Load environment variables
export $(cat .env | grep -v '^#' | xargs)

# Build and start services
echo "📦 Building and starting services..."
docker compose -f docker-compose.prod.yml up -d --build

# Wait for services to be healthy
echo "⏳ Waiting for services to be healthy..."
sleep 30

# Run database migrations
echo "🗄️ Running database migrations..."
docker compose -f docker-compose.prod.yml exec -T backend alembic upgrade head

# Seed demo data
echo "🌱 Seeding demo data..."
docker compose -f docker-compose.prod.yml exec -T backend python scripts/seed_data.py

# Check service health
echo "🔍 Checking service health..."
docker compose -f docker-compose.prod.yml ps

echo "✅ Deployment completed successfully!"
echo "🌐 Application is available at: http://localhost"
echo "🔧 API is available at: http://localhost/api"
echo "💚 Health check: http://localhost/health"

# Show logs
echo "📋 Recent logs:"
docker compose -f docker-compose.prod.yml logs --tail=20

