# ATS LTI — Full-Stack Monorepo

Production-grade full-stack monorepo following Clean Architecture and Domain-Driven Design principles.

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND (React)                        │
│  React Router · Zustand · React Query · Axios                   │
└───────────────────────────┬─────────────────────────────────────┘
                            │ HTTP / REST
┌───────────────────────────▼─────────────────────────────────────┐
│                      BACKEND (Express)                          │
│                                                                 │
│  interfaces/          ← HTTP controllers, routes, validators    │
│  application/         ← Services, use-cases                     │
│  domain/              ← Entities, repository ports              │
│  infrastructure/      ← Mongoose models, DB connection, logger  │
└───────────────────────────┬─────────────────────────────────────┘
                            │ Mongoose
┌───────────────────────────▼─────────────────────────────────────┐
│                       MongoDB (Docker)                          │
└─────────────────────────────────────────────────────────────────┘
```

### Clean Architecture Layers

| Layer              | Responsibility                                                                |
| ------------------ | ----------------------------------------------------------------------------- |
| **Domain**         | Pure entities & repository interfaces. Zero dependencies.                     |
| **Application**    | Use-case orchestration via services. Depends on domain interfaces only.       |
| **Infrastructure** | MongoDB, Mongoose models, logger, env config. Implements domain interfaces.   |
| **Interfaces**     | Express controllers, routes, validators. Translates HTTP ↔ application layer. |

---

## Folder Structure

```
project-root/
├── .env.example              # Root environment template
├── .gitignore
├── .eslintrc.js              # Root ESLint config
├── .prettierrc               # Prettier config
├── .lintstagedrc.js          # lint-staged config
├── docker-compose.yml        # All services: mongo, backend, frontend
├── package.json              # Monorepo root scripts
├── README.md
├── .husky/
│   └── pre-commit            # Runs lint-staged on commit
├── .github/
│   └── workflows/ci.yml      # GitHub Actions CI pipeline
├── backend/
│   ├── package.json
│   ├── tsconfig.json
│   ├── jest.config.ts
│   └── src/
│       ├── app.ts            # Express app factory
│       ├── server.ts         # Bootstrap + graceful shutdown
│       ├── domain/
│       │   ├── entities/User.ts
│       │   └── repositories/IUserRepository.ts
│       ├── application/
│       │   └── services/UserService.ts
│       ├── infrastructure/
│       │   ├── config/env.ts           # Zod env validation
│       │   ├── database/connection.ts  # Mongoose connection
│       │   ├── logger/logger.ts        # Winston logger
│       │   ├── models/UserModel.ts     # Mongoose schema
│       │   └── repositories/MongoUserRepository.ts
│       ├── interfaces/
│       │   ├── controllers/UserController.ts
│       │   ├── middleware/errorHandler.ts
│       │   ├── middleware/requestLogger.ts
│       │   ├── routes/index.ts
│       │   ├── routes/userRoutes.ts
│       │   └── validators/userValidator.ts
│       └── tests/
│           ├── setup.ts
│           └── health.test.ts
├── frontend/
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── index.html
│   └── src/
│       ├── App.tsx           # QueryClientProvider + RouterProvider
│       ├── main.tsx          # React DOM root
│       ├── api/axiosClient.ts
│       ├── components/Layout/Layout.tsx
│       ├── hooks/useUsers.ts         # React Query hooks
│       ├── pages/Home/HomePage.tsx
│       ├── pages/Home/HomePage.test.tsx
│       ├── pages/Users/UsersPage.tsx
│       ├── router/index.tsx
│       ├── services/userService.ts
│       ├── store/useAppStore.ts      # Zustand global UI state
│       └── types/index.ts
├── docker/
│   ├── backend.Dockerfile    # Multi-stage Node build
│   └── frontend.Dockerfile   # Multi-stage Nginx SPA
└── scripts/
    ├── install.sh / install.ps1
    └── run.sh / run.ps1
```

---

## Technology Stack

### Frontend

| Tool              | Purpose                  |
| ----------------- | ------------------------ |
| React 18          | UI library               |
| TypeScript        | Type safety              |
| Vite              | Build tool & dev server  |
| React Router v6   | Client-side routing      |
| TanStack Query v5 | Server state management  |
| Zustand           | Client-side global state |
| Axios             | HTTP client              |

### Backend

| Tool          | Purpose                     |
| ------------- | --------------------------- |
| Node.js 20    | Runtime                     |
| Express 4     | HTTP framework              |
| TypeScript    | Type safety                 |
| Mongoose 8    | MongoDB ODM                 |
| Zod           | Validation (requests + env) |
| Winston       | Structured logging          |
| Helmet + CORS | Security headers            |

### Infrastructure

| Tool           | Purpose                     |
| -------------- | --------------------------- |
| Docker         | Containerisation            |
| docker compose | Multi-service orchestration |
| MongoDB 7      | Document database           |

### Code Quality

| Tool        | Purpose                         |
| ----------- | ------------------------------- |
| ESLint      | Linting                         |
| Prettier    | Formatting                      |
| Husky       | Git hooks                       |
| lint-staged | Run checks on staged files only |

### Testing

| Tool                  | Purpose                   |
| --------------------- | ------------------------- |
| Jest                  | Test runner (both layers) |
| Supertest             | HTTP integration tests    |
| React Testing Library | Component tests           |

---

## Environment Variables

Copy `.env.example` to `backend/.env` (and `frontend/.env.example` to `frontend/.env`) before running.

| Variable            | Default                        | Description                            |
| ------------------- | ------------------------------ | -------------------------------------- |
| `NODE_ENV`          | `development`                  | Application environment                |
| `PORT`              | `3000`                         | Backend HTTP port                      |
| `MONGO_URI`         | `mongodb://mongo:27017/app_db` | MongoDB connection string              |
| `CORS_ORIGINS`      | `http://localhost:5173`        | Allowed CORS origins (comma-separated) |
| `VITE_API_BASE_URL` | `http://localhost:3000/api/v1` | Frontend API base URL                  |

---

## Installation

### Prerequisites

- Node.js >= 20
- Docker Desktop

### Quick Start (Linux/macOS)

```bash
# Clone the repo
git clone <repo-url> && cd <repo>

# Run the setup script
chmod +x scripts/install.sh
./scripts/install.sh
```

### Quick Start (Windows)

```powershell
.\scripts\install.ps1
```

### Manual Setup

```bash
# 1. Install root devDependencies
npm install

# 2. Install workspace dependencies
npm --prefix backend install
npm --prefix frontend install

# 3. Create .env files
cp .env.example backend/.env
cp frontend/.env.example frontend/.env

# 4. Start MongoDB
docker compose up -d mongo
```

---

## Running the Project

### Development (recommended)

```bash
# Start both backend and frontend (with hot-reload)
npm run dev
```

Or individually:

```bash
npm run dev:backend   # http://localhost:3000
npm run dev:frontend  # http://localhost:5173
```

### Via Scripts

```bash
# Linux/macOS
./scripts/run.sh

# Windows
.\scripts\run.ps1
```

---

## API Endpoints

| Method | Endpoint            | Description    |
| ------ | ------------------- | -------------- |
| `GET`  | `/api/v1/health`    | Health check   |
| `GET`  | `/api/v1/users`     | List all users |
| `POST` | `/api/v1/users`     | Create a user  |
| `GET`  | `/api/v1/users/:id` | Get user by ID |

### Example: Create User

```bash
curl -X POST http://localhost:3000/api/v1/users \
  -H 'Content-Type: application/json' \
  -d '{"name": "Jane Doe", "email": "jane@example.com"}'
```

---

## Docker Usage

```bash
# Start all services (mongo, backend, frontend)
npm run docker:up

# View logs
npm run docker:logs

# Stop all services
npm run docker:down

# Rebuild images
npm run docker:build
```

---

## Testing

```bash
# Run all tests
npm run test

# Backend only
npm run test:backend

# Frontend only
npm run test:frontend

# Coverage
npm --prefix backend run test:coverage
```

---

## Code Quality

```bash
# Lint both workspaces
npm run lint

# Format all files
npm run format
```

Pre-commit hooks run automatically on `git commit` (via Husky + lint-staged):

1. ESLint fix
2. Prettier format

---

## CI/CD

GitHub Actions workflow (`.github/workflows/ci.yml`) runs on every push and PR to `main`/`develop`:

1. Install dependencies (both workspaces)
2. Lint backend + frontend
3. Run backend tests (with a real MongoDB service container)
4. Run frontend tests
5. Build backend (`tsc`)
6. Build frontend (`vite build`)
