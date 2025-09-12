# Unified API - Full-Stack Application

A comprehensive full-stack application with FastAPI backend, React frontend, and real-time WebSocket chat capabilities. Built for production with Docker, CI/CD, and multi-app support.

## 🚀 Features

- **Multi-App Architecture**: Single database supporting multiple applications (Aqro, Drvetify, Aigameria, Tourism)
- **Authentication**: JWT-based auth with email/password, Google/Apple OAuth stubs
- **Real-time Chat**: WebSocket-powered user-to-user messaging
- **AI Integration**: Bot chat with multiple models (GPT-3.5, GPT-4, Claude) and language detection
- **Cinematic UI**: Futuristic design with smooth animations and RTL support
- **Production Ready**: Docker, Nginx reverse proxy, CI/CD pipeline, comprehensive testing

## 🏗️ Architecture

```
unified-api/
├── apps/
│   ├── backend/          # FastAPI application
│   │   ├── app/
│   │   │   ├── api/      # API endpoints
│   │   │   ├── core/     # Configuration, database, security
│   │   │   ├── models/   # SQLAlchemy models
│   │   │   ├── schemas/  # Pydantic schemas
│   │   │   ├── services/ # Business logic
│   │   │   └── repositories/ # Data access layer
│   │   ├── alembic/      # Database migrations
│   │   ├── scripts/      # Seed scripts
│   │   └── tests/        # Backend tests
│   └── frontend/         # React + Vite application
│       ├── src/
│       │   ├── components/ # UI components
│       │   ├── hooks/      # Custom React hooks
│       │   ├── lib/        # Utilities and API client
│       │   └── pages/      # Page components
│       └── public/         # Static assets
├── nginx/                # Nginx configuration
├── .github/workflows/    # CI/CD pipeline
└── docker-compose.yml    # Development environment
```

## 🛠️ Tech Stack

### Backend
- **FastAPI** - Modern Python web framework
- **SQLAlchemy** - ORM with PostgreSQL
- **Alembic** - Database migrations
- **Pydantic v2** - Data validation
- **JWT** - Authentication
- **WebSockets** - Real-time communication
- **pytest** - Testing framework

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - Component library
- **Framer Motion** - Animations
- **Zustand** - State management
- **React Router** - Routing

### Infrastructure
- **Docker** - Containerization
- **Nginx** - Reverse proxy
- **PostgreSQL** - Database
- **GitHub Actions** - CI/CD

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose
- Node.js 18+ (for local development)
- Python 3.11+ (for local development)

### Development Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd unified-api
   ```

2. **Start with Docker Compose**
   ```bash
   docker compose up -d --build
   ```

3. **Access the application**
   - Frontend: http://localhost
   - Backend API: http://localhost/api
   - Health Check: http://localhost/health

### Local Development

1. **Backend Setup**
   ```bash
   cd apps/backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   
   # Set up environment
   cp env.example .env
   # Edit .env with your settings
   
   # Run migrations
   alembic upgrade head
   
   # Seed demo data
   python scripts/seed_data.py
   
   # Start development server
   uvicorn main:app --reload --host 0.0.0.0 --port 8001
   ```

2. **Frontend Setup**
   ```bash
   cd apps/frontend
   npm install
   
   # Set up environment
   cp env.example .env
   # Edit .env with your settings
   
   # Start development server
   npm run dev
   ```

## 📊 Database Setup

### Migrations
```bash
# Create a new migration
cd apps/backend
alembic revision --autogenerate -m "Description of changes"

# Apply migrations
alembic upgrade head

# Rollback migration
alembic downgrade -1
```

### Seeding Data
```bash
cd apps/backend
python scripts/seed_data.py
```

This creates demo users for each app:
- **Aqro**: farmer@aqro.com, agronomist@aqro.com
- **Drvetify**: doctor@drvetify.com, vet@drvetify.com
- **Aigameria**: gamer@aigameria.com, streamer@aigameria.com
- **Tourism**: guide@tourism.com, traveler@tourism.com

All passwords: `password123`

## 🔧 Configuration

### Environment Variables

#### Backend (`apps/backend/.env`)
```env
APP_NAME=unified-api
APP_ENV=production
APP_PORT=8001
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_MIN=43200
DATABASE_URL=postgresql+psycopg2://postgres:postgres@postgres:5432/appdb
DEFAULT_APP_ID=drvetify
ALLOW_ORIGINS=*
```

#### Frontend (`apps/frontend/.env`)
```env
VITE_API_BASE=/api
VITE_DEFAULT_APP_ID=drvetify
```

### App ID Configuration

The system supports multiple applications through app_id scoping:

1. **Domain-based routing**: Configure in `apps/backend/app/core/config.py`
   ```python
   DOMAIN_APP_MAPPING = {
       "aqro.local": "aqro",
       "drvetify.local": "drvetify",
       "aigameria.local": "aigameria",
       "tourism.local": "tourism"
   }
   ```

2. **Header-based routing**: Use `X-App-Id` header in requests

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/google` - Google OAuth (stub)
- `POST /api/auth/apple` - Apple OAuth (stub)

### Bot Chat
- `POST /api/bots/{bot_id}/chat` - Chat with AI bot

### WebSocket
- `WS /ws/chat/{roomId}` - Real-time chat connection

### System
- `GET /health` - Health check
- `GET /api/version` - API version

## 🧪 Testing

### Backend Tests
```bash
cd apps/backend
pytest --cov=. --cov-report=html
```

### Frontend Tests
```bash
cd apps/frontend
npm run test
```

### Linting & Formatting
```bash
# Backend
cd apps/backend
black .
isort .
flake8 .

# Frontend
cd apps/frontend
npm run lint
```

## 🐳 Docker Commands

```bash
# Development
make dev
# or
docker compose up -d --build

# Production Deployment
make deploy
# or
./scripts/deploy.sh

# Legacy cleanup (stop old services)
make nuke
# or
./scripts/kill-legacy.sh

# Rollback deployment
make rollback
# or
./scripts/rollback.sh

# Database operations
make migrate
make seed

# View logs
make logs

# Stop services
make down

# Cleanup
make clean
```

## 🚀 Production Deployment

### Zero-Legacy Deployment

**⚠️ IMPORTANT**: This deployment pack is designed to completely replace any existing services. It will stop and remove any processes using ports 80 or 8001.

### One-Command Deployment

```bash
# Make scripts executable (first time only)
chmod +x scripts/*.sh

# Deploy everything
./scripts/deploy.sh
```

### Manual Setup (if needed)

1. **Set up environment variables**
   ```bash
   # Copy environment files (only if they don't exist)
   cp apps/backend/.env.example apps/backend/.env
   cp apps/frontend/.env.example apps/frontend/.env
   
   # Edit backend .env and set your secrets
   nano apps/backend/.env
   # IMPORTANT: Set OPENAI_API_KEY=sk-your-key-here
   ```

2. **Deploy with full automation**
   ```bash
   ./scripts/deploy.sh
   ```

### Health Checks

After deployment, verify everything is working:

- **Frontend**: http://YOUR_SERVER_IP/
- **Backend API**: http://YOUR_SERVER_IP:8001/health
- **API Proxy**: http://YOUR_SERVER_IP/api/health
- **WebSocket**: ws://YOUR_SERVER_IP/ws/chat/room123

### Systemd Service (Auto-start on reboot)

```bash
# Install systemd service
sudo cp infra/systemd/unified.service /etc/systemd/system/unified.service

# Enable and start
sudo systemctl daemon-reload
sudo systemctl enable --now unified

# Check status
sudo systemctl status unified

# View logs
journalctl -u unified -e -f
```

### Rollback

If something goes wrong:

```bash
./scripts/rollback.sh
```

This will:
- Save current logs to `logs/deploy_TIMESTAMP.log`
- Stop all services
- Free up ports
- Optionally clean up containers/images

### CI/CD Pipeline

The GitHub Actions workflow includes:
- Backend tests and linting
- Frontend build and tests
- Docker image building
- Security scanning
- Multi-architecture support

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- CORS configuration
- Rate limiting
- Security headers
- Input validation
- SQL injection prevention

## 🌐 Multi-App Support

The system supports multiple applications through:

1. **Database scoping**: All tables include `app_id` for data isolation
2. **Domain routing**: Automatic app detection based on hostname
3. **Header routing**: Manual app selection via `X-App-Id` header
4. **User isolation**: Users are scoped to their respective apps

## 🎨 UI Features

- **Cinematic animations**: Smooth transitions and micro-interactions
- **Responsive design**: Works on all device sizes
- **RTL support**: Right-to-left language support
- **Dark theme**: Modern dark UI with gradient backgrounds
- **Loading states**: 3-second cinematic loading screen
- **Real-time updates**: Live chat with typing indicators

## 📱 Usage Examples

### Register a new user
```bash
curl -X POST http://localhost/api/auth/register \
  -H "Content-Type: application/json" \
  -H "X-App-Id: drvetify" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "password_confirm": "password123"
  }'
```

### Chat with bot
```bash
curl -X POST http://localhost/api/bots/petros/chat \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "X-App-Id: drvetify" \
  -d '{
    "message": "Hello, how are you?",
    "model": "gpt-3.5-turbo"
  }'
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Run linting and tests
6. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Common Issues

1. **Database connection errors**
   - Ensure PostgreSQL is running
   - Check DATABASE_URL in .env
   - Run migrations: `alembic upgrade head`

2. **Frontend build errors**
   - Clear node_modules: `rm -rf node_modules && npm install`
   - Check environment variables

3. **WebSocket connection issues**
   - Verify Nginx configuration
   - Check firewall settings
   - Ensure proper headers are set

4. **Authentication errors**
   - Verify JWT_SECRET is set
   - Check token expiration
   - Ensure proper headers

### Logs
```bash
# View all logs
docker compose logs -f

# View specific service logs
docker compose logs -f backend
docker compose logs -f frontend
docker compose logs -f nginx
```

## 📞 Support

For support and questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review the API documentation

---

## Deploy Notes

- **Never commit secrets**: Set `OPENAI_API_KEY` & `JWT_SECRET` only in `apps/backend/.env`
- **Build FE**: `cd apps/frontend && npm ci && npm run build`
- **Bring up nginx**: `cd /root && docker compose up -d --force-recreate nginx`

Built with ❤️ for production use.