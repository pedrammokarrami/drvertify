# Development Environment Setup

This document provides comprehensive instructions for setting up and running the unified monorepo development environment.

## 🏗️ Architecture Overview

The unified monorepo consists of:

- **Backend**: FastAPI + Python 3.10+, SQLAlchemy, Pydantic v2, Alembic, JWT auth
- **Frontend**: React + Vite + Tailwind + shadcn/ui + lucide-react
- **Database**: PostgreSQL (shared across multiple apps: Aqro, Drvetify, Aigameria, Tourism)
- **Infrastructure**: Docker & docker-compose, Nginx, Redis

## 🚀 Quick Start

### 1. Initial Setup

```bash
# Run the automated setup script
make setup-dev

# Or manually:
./scripts/dev-setup.sh
```

### 2. Start Development Environment

Choose one of the following options:

#### Option A: Full Docker Development (Recommended)
```bash
make dev-docker
```

#### Option B: Hybrid Development (Database in Docker, Apps Local)
```bash
make dev-local
```

#### Option C: Legacy Development
```bash
make dev
```

## 📁 Project Structure

```
/
├── apps/
│   ├── backend/                 # FastAPI backend
│   │   ├── app/                # Application code
│   │   │   ├── api/           # API routes
│   │   │   ├── core/          # Core configuration
│   │   │   ├── models/        # SQLAlchemy models
│   │   │   ├── repositories/  # Data access layer
│   │   │   ├── schemas/       # Pydantic schemas
│   │   │   ├── services/      # Business logic
│   │   │   └── websocket/     # WebSocket handlers
│   │   ├── alembic/           # Database migrations
│   │   ├── tests/             # Backend tests
│   │   ├── .env.dev           # Development environment
│   │   └── requirements.txt   # Python dependencies
│   └── frontend/              # React frontend
│       ├── src/
│       │   ├── components/    # React components
│       │   ├── pages/         # Page components
│       │   ├── services/      # API services
│       │   └── types/         # TypeScript types
│       ├── .env.dev           # Development environment
│       └── package.json       # Node.js dependencies
├── packages/
│   └── shared/                # Shared utilities
├── scripts/                   # Development scripts
├── docker-compose.dev.yml     # Development Docker setup
├── docker-compose.yml         # Production Docker setup
└── Makefile                   # Development commands
```

## 🔧 Development Commands

### Setup Commands
```bash
make setup-dev          # Initial development setup
make install            # Install dependencies locally
```

### Development Commands
```bash
make dev-docker         # Start all services in Docker
make dev-local          # Start database in Docker, apps locally
make dev                # Legacy development mode
```

### Docker Commands
```bash
make up-dev             # Start development services
make down-dev           # Stop development services
make stop-dev           # Stop services (keep containers)
make restart-dev        # Restart services
make logs-dev           # View development logs
```

### Database Commands
```bash
make migrate            # Run database migrations
make migrate-create     # Create new migration
make seed               # Seed database with test data
```

### Code Quality Commands
```bash
make fmt                # Format code (black, isort, eslint)
make test               # Run all tests
make test-backend       # Run backend tests
make test-frontend      # Run frontend tests
```

### Cleanup Commands
```bash
make clean              # Clean up Docker volumes and caches
make down               # Stop all services
```

## 🌐 Access Points

When running in development mode:

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8001
- **API Documentation**: http://localhost:8001/docs
- **WebSocket**: ws://localhost:8001/ws
- **Database**: localhost:5432
- **Redis**: localhost:6379

## 🔐 Environment Configuration

### Backend Environment (.env.dev)
```env
APP_NAME=unified-api-dev
APP_ENV=development
APP_PORT=8001
HOST=0.0.0.0
JWT_SECRET=dev-secret-key-change-in-production
JWT_EXPIRES_MIN=43200
DATABASE_URL=postgresql+psycopg2://postgres:postgres@postgres:5432/appdb_dev
DEFAULT_APP_ID=drvetify
ALLOW_ORIGINS=http://localhost:3000,http://localhost:5173,http://127.0.0.1:3000,http://127.0.0.1:5173
OPENAI_API_KEY=your_openai_key_here
DEBUG=true
LOG_LEVEL=debug
```

### Frontend Environment (.env.dev)
```env
VITE_API_BASE=http://localhost:8001/api
VITE_DEFAULT_APP_ID=drvetify
VITE_WS_URL=ws://localhost:8001/ws
VITE_DEBUG=true
```

## 🗄️ Database Development

### Creating Migrations
```bash
# Create a new migration
make migrate-create msg="Add user preferences table"

# Apply migrations
make migrate
```

### Database Schema
The database supports multiple applications through the `app_id` field:
- **Aqro**: Agricultural management
- **Drvetify**: Veterinary services
- **Aigameria**: Gaming platform
- **Tourism**: Tourism management

## 🧪 Testing

### Backend Testing
```bash
# Run all backend tests
make test-backend

# Run specific test file
cd apps/backend && pytest tests/test_auth.py

# Run with coverage
cd apps/backend && pytest --cov=app tests/
```

### Frontend Testing
```bash
# Run all frontend tests
make test-frontend

# Run in watch mode
cd apps/frontend && npm run test -- --watch
```

## 🐛 Debugging

### Backend Debugging
- Logs are available in `apps/backend/logs/`
- Use `DEBUG=true` in environment for verbose logging
- API documentation at http://localhost:8001/docs

### Frontend Debugging
- Use browser dev tools
- Vite dev server provides hot reload
- TypeScript errors shown in terminal

### Database Debugging
```bash
# Connect to database
docker-compose -f docker-compose.dev.yml exec postgres psql -U postgres -d appdb_dev

# View database logs
make logs-dev | grep postgres
```

## 🔄 Hot Reload

Both frontend and backend support hot reload in development:

- **Backend**: Uses uvicorn with `--reload` flag
- **Frontend**: Uses Vite dev server with HMR
- **Database**: Changes require migrations

## 📦 Dependencies

### Backend Dependencies
- FastAPI 0.104.1
- SQLAlchemy 2.0.23
- Alembic 1.12.1
- Pydantic 2.5.0
- JWT authentication
- WebSocket support

### Frontend Dependencies
- React 18.2.0
- Vite 4.5.0
- Tailwind CSS 3.3.5
- shadcn/ui components
- Framer Motion for animations

## 🚨 Troubleshooting

### Common Issues

1. **Port conflicts**: Ensure ports 3000, 8001, 5432, 6379 are available
2. **Database connection**: Wait for postgres health check to pass
3. **Permission issues**: Ensure Docker has proper permissions
4. **Node modules**: Delete `node_modules` and run `npm install`

### Reset Development Environment
```bash
make clean
make setup-dev
make dev-docker
```

### View Service Status
```bash
# Check running containers
docker-compose -f docker-compose.dev.yml ps

# Check service health
docker-compose -f docker-compose.dev.yml exec backend curl http://localhost:8001/health
```

## 📚 Additional Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Run tests: `make test`
4. Format code: `make fmt`
5. Submit a pull request

## 📝 Notes

- Always use development environment files (`.env.dev`)
- Never commit secrets or API keys
- Use conventional commit messages
- Write tests for new features
- Update documentation for API changes



