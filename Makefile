.PHONY: dev dev-docker dev-local migrate seed fmt test build clean install setup-dev

# Development Setup
setup-dev:
	./scripts/dev-setup.sh

# Development (Docker-based)
dev-docker:
	docker compose -f docker-compose.dev.yml up --build

# Development (Local)
dev-local:
	docker compose -f docker-compose.dev.yml up -d postgres redis
	cd apps/backend && source venv/bin/activate && python -m uvicorn main:app --reload --host 0.0.0.0 --port 8001 &
	cd apps/frontend && npm run dev

# Development (Legacy - kept for compatibility)
dev:
	docker-compose up -d postgres
	cd apps/backend && python -m uvicorn main:app --reload --host 0.0.0.0 --port 8001 &
	cd apps/frontend && npm run dev

# Database operations
migrate:
	cd apps/backend && alembic upgrade head

migrate-create:
	cd apps/backend && alembic revision --autogenerate -m "$(msg)"

seed:
	cd apps/backend && python scripts/seed_data.py

# Formatting and linting
fmt:
	cd apps/backend && black . && isort . && flake8 .
	cd apps/frontend && npm run lint --fix

# Testing
test:
	cd apps/backend && pytest
	cd apps/frontend && npm run test

test-backend:
	cd apps/backend && pytest

test-frontend:
	cd apps/frontend && npm run test

# Building
build:
	docker-compose build

build-prod:
	docker-compose -f docker-compose.prod.yml build

# Docker operations
up:
	docker-compose up -d --build

down:
	docker-compose down

logs:
	docker-compose logs -f

# Development Docker operations
up-dev:
	docker compose -f docker-compose.dev.yml up -d --build

down-dev:
	docker compose -f docker-compose.dev.yml down

stop-dev:
	docker compose -f docker-compose.dev.yml stop

logs-dev:
	docker compose -f docker-compose.dev.yml logs -f

restart-dev:
	docker compose -f docker-compose.dev.yml restart

# Installation
install:
	cd apps/backend && pip install -r requirements.txt
	cd apps/frontend && npm install

# Cleanup
clean:
	docker-compose down -v
	docker system prune -f
	cd apps/frontend && rm -rf node_modules dist

# Production deployment
deploy:
	./scripts/deploy.sh

# Legacy cleanup
nuke:
	./scripts/kill-legacy.sh

# Rollback deployment
rollback:
	./scripts/rollback.sh

# Database operations
migrate:
	docker compose exec backend bash -lc "alembic upgrade head"

seed:
	docker compose exec backend bash -lc "python -m app.seed || true"

# View logs
logs:
	docker compose logs -f nginx backend

# Stop services
down:
	docker compose down

