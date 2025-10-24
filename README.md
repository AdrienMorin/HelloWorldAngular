# 📚 Library Management Frontend - Angular 20

Modern, responsive frontend application for managing a library's book collection.

## ✨ Features

- 📖 **Book Management**: Full CRUD operations
- 🔍 **Advanced Search**: Search by title and author
- 🎨 **Modern UI**: Clean, responsive design
- ⚡ **Performance**: Lazy loading and optimized builds
- 🔄 **Real-time Updates**: Reactive state management with signals
- 🐳 **Dockerized**: Development and production containers
- 🛡️ **Type-Safe**: Full TypeScript support
- 📱 **Responsive**: Mobile-first design

## 🛠️ Tech Stack

- **Angular 20** - Modern standalone components
- **TypeScript 5.6** - Type safety
- **RxJS 7.8** - Reactive programming
- **SCSS** - Styling
- **Docker** - Containerization
- **Nginx** - Production server

## 🚀 Quick Start

## 🐳 Docker Setup (Frontend Only)

### Prerequisites

- Docker & Docker Compose installed
- Backend API running (default: http://localhost:8080)

### Quick Start

#### Development Mode

```bash
# Copy environment file
cp .env.example .env

# Edit .env if your API is not on localhost:8080
nano .env

# Start development server with hot-reload
docker compose up library-frontend-dev

# Or use npm script
npm run docker:dev

# View logs
docker compose logs -f library-frontend-dev
```

# Production Mode (Local Testing)
## Build and start production container
docker compose --profile production up library-frontend-prod

## Or use npm script
npm run docker:prod

