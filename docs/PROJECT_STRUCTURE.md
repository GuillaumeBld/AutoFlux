# Structure du Projet AutoFlux
## Organisation Complète des Fichiers

---

## Vue d'Ensemble

AutoFlux est organisé en monorepo avec séparation claire entre frontend, backend, et workers.

---

## Structure Racine

```
AutoFlux/
├── .github/                    # Configuration GitHub
│   ├── workflows/              # GitHub Actions
│   │   ├── ci.yml              # CI/CD pipeline
│   │   └── deploy.yml           # Déploiement automatique
│   └── ISSUE_TEMPLATE/         # Templates d'issues
│
├── frontend/                   # Application Next.js
│   ├── app/                    # Next.js App Router
│   ├── components/             # Composants React
│   ├── lib/                    # Utilitaires et config
│   ├── hooks/                  # React Hooks personnalisés
│   ├── stores/                  # Zustand stores
│   ├── types/                  # Types TypeScript
│   ├── public/                 # Assets statiques
│   ├── package.json
│   ├── tsconfig.json
│   ├── next.config.js
│   └── tailwind.config.js
│
├── backend/                    # API Express.js
│   ├── src/
│   │   ├── controllers/        # Contrôleurs API
│   │   ├── routes/             # Définition des routes
│   │   ├── services/           # Services métier
│   │   ├── middleware/         # Middlewares Express
│   │   ├── models/             # Modèles Prisma
│   │   ├── validators/          # Validation Zod
│   │   ├── utils/              # Utilitaires
│   │   ├── config/             # Configuration
│   │   └── index.ts            # Point d'entrée
│   ├── prisma/
│   │   ├── schema.prisma       # Schéma de base de données
│   │   ├── migrations/         # Migrations DB
│   │   └── seed.ts              # Données de test
│   ├── tests/                  # Tests
│   ├── package.json
│   ├── tsconfig.json
│   └── jest.config.js
│
├── workers/                    # Workers de traitement
│   ├── src/
│   │   ├── queues/             # Configuration Bull Queue
│   │   ├── processors/         # Processeurs de jobs
│   │   ├── services/           # Services de traitement
│   │   └── utils/              # Utilitaires
│   ├── package.json
│   ├── tsconfig.json
│   └── Dockerfile
│
├── docs/                       # Documentation
│   ├── ARCHITECTURE.md
│   ├── DATABASE_SCHEMA.md
│   ├── API_DOCUMENTATION.md
│   ├── DEVELOPMENT.md
│   ├── PROJECT_STRUCTURE.md
│   ├── DEPLOYMENT_VPS_DOKPLOY.md
│   ├── autocad_automation_tech_stack.md
│   ├── autocad_mac_com_feasibility.md
│   ├── STARTER_CHECKLIST.md
│   └── README_DOCUMENTATION.md
│
├── docker-compose.yml          # Services locaux (PostgreSQL, Redis)
├── .dockerignore
├── .gitignore
├── .env.example                # Template variables d'environnement
├── LICENSE                     # AGPL-3.0
└── README.md                   # Documentation principale
```

---

## Frontend (`frontend/`)

### Structure Détaillée

```
frontend/
├── app/                        # Next.js App Router
│   ├── (auth)/                 # Groupe de routes auth
│   │   ├── login/
│   │   │   └── page.tsx
│   │   ├── register/
│   │   │   └── page.tsx
│   │   └── layout.tsx
│   │
│   ├── (dashboard)/            # Routes protégées
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── jobs/
│   │   │   ├── page.tsx        # Liste des jobs
│   │   │   └── [id]/
│   │   │       └── page.tsx    # Détails d'un job
│   │   ├── files/
│   │   │   └── page.tsx
│   │   ├── templates/
│   │   │   └── page.tsx
│   │   ├── settings/
│   │   │   └── page.tsx
│   │   └── layout.tsx          # Layout avec sidebar
│   │
│   ├── api/                    # API Routes Next.js
│   │   ├── auth/
│   │   │   └── [...nextauth]/
│   │   │       └── route.ts
│   │   └── upload/
│   │       └── route.ts
│   │
│   ├── layout.tsx               # Layout racine
│   ├── page.tsx                 # Page d'accueil
│   └── globals.css              # Styles globaux
│
├── components/                  # Composants React
│   ├── ui/                     # Composants shadcn/ui
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   └── ...
│   │
│   ├── forms/                  # Formulaires
│   │   ├── LoginForm.tsx
│   │   ├── RegisterForm.tsx
│   │   ├── JobForm.tsx
│   │   └── TemplateForm.tsx
│   │
│   ├── jobs/                   # Composants liés aux jobs
│   │   ├── JobList.tsx
│   │   ├── JobCard.tsx
│   │   ├── JobStatus.tsx
│   │   └── JobProgress.tsx
│   │
│   ├── files/                  # Composants liés aux fichiers
│   │   ├── FileUpload.tsx
│   │   ├── FileList.tsx
│   │   └── FilePreview.tsx
│   │
│   ├── layout/                 # Composants de layout
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Footer.tsx
│   │   └── Navbar.tsx
│   │
│   └── providers/              # Context providers
│       ├── QueryProvider.tsx
│       └── AuthProvider.tsx
│
├── lib/                        # Utilitaires et configuration
│   ├── auth.ts                 # Configuration NextAuth
│   ├── api.ts                  # Client API
│   ├── utils.ts                # Fonctions utilitaires
│   └── constants.ts            # Constantes
│
├── hooks/                      # React Hooks personnalisés
│   ├── useAuth.ts
│   ├── useJobs.ts
│   ├── useFiles.ts
│   ├── useTemplates.ts
│   └── useWebSocket.ts
│
├── stores/                     # Zustand stores
│   ├── authStore.ts
│   ├── jobStore.ts
│   └── uiStore.ts
│
├── types/                      # Types TypeScript
│   ├── user.ts
│   ├── job.ts
│   ├── file.ts
│   ├── api.ts
│   └── index.ts
│
├── public/                     # Assets statiques
│   ├── images/
│   ├── icons/
│   └── favicon.ico
│
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.js
└── .eslintrc.json
```

---

## Backend (`backend/`)

### Structure Détaillée

```
backend/
├── src/
│   ├── controllers/            # Contrôleurs API
│   │   ├── auth.controller.ts
│   │   ├── user.controller.ts
│   │   ├── job.controller.ts
│   │   ├── file.controller.ts
│   │   ├── template.controller.ts
│   │   └── subscription.controller.ts
│   │
│   ├── routes/                 # Définition des routes
│   │   ├── index.ts            # Router principal
│   │   ├── auth.routes.ts
│   │   ├── user.routes.ts
│   │   ├── job.routes.ts
│   │   ├── file.routes.ts
│   │   ├── template.routes.ts
│   │   └── subscription.routes.ts
│   │
│   ├── services/               # Services métier
│   │   ├── auth.service.ts
│   │   ├── user.service.ts
│   │   ├── job.service.ts
│   │   ├── file.service.ts
│   │   ├── template.service.ts
│   │   ├── subscription.service.ts
│   │   ├── queue.service.ts
│   │   └── s3.service.ts
│   │
│   ├── middleware/             # Middlewares Express
│   │   ├── auth.middleware.ts
│   │   ├── error.middleware.ts
│   │   ├── rateLimit.middleware.ts
│   │   ├── validation.middleware.ts
│   │   └── logger.middleware.ts
│   │
│   ├── models/                 # Modèles Prisma (générés)
│   │   └── index.ts            # Export Prisma Client
│   │
│   ├── validators/             # Validation Zod
│   │   ├── auth.validator.ts
│   │   ├── user.validator.ts
│   │   ├── job.validator.ts
│   │   ├── file.validator.ts
│   │   └── template.validator.ts
│   │
│   ├── utils/                  # Utilitaires
│   │   ├── logger.ts           # Winston logger
│   │   ├── errors.ts           # Classes d'erreurs
│   │   ├── jwt.ts              # JWT utilities
│   │   ├── hash.ts             # Bcrypt utilities
│   │   └── response.ts        # Format de réponse
│   │
│   ├── config/                 # Configuration
│   │   ├── database.ts         # Prisma config
│   │   ├── redis.ts            # Redis config
│   │   ├── aws.ts              # AWS S3 config
│   │   └── stripe.ts           # Stripe config
│   │
│   └── index.ts                # Point d'entrée Express
│
├── prisma/
│   ├── schema.prisma           # Schéma de base de données
│   ├── migrations/             # Migrations DB
│   │   └── 20250101000000_init/
│   │       └── migration.sql
│   └── seed.ts                 # Données de test
│
├── tests/                      # Tests
│   ├── unit/
│   │   ├── services/
│   │   └── utils/
│   ├── integration/
│   │   └── api/
│   └── fixtures/
│
├── package.json
├── tsconfig.json
├── jest.config.js
└── .env.example
```

---

## Workers (`workers/`)

### Structure Détaillée

```
workers/
├── src/
│   ├── queues/                 # Configuration Bull Queue
│   │   ├── index.ts            # Export des queues
│   │   ├── conversion.queue.ts
│   │   ├── extraction.queue.ts
│   │   └── batch.queue.ts
│   │
│   ├── processors/             # Processeurs de jobs
│   │   ├── conversion.processor.ts
│   │   ├── extraction.processor.ts
│   │   └── batch.processor.ts
│   │
│   ├── services/              # Services de traitement
│   │   ├── convertapi.service.ts
│   │   ├── s3.service.ts
│   │   └── notification.service.ts
│   │
│   └── utils/
│       ├── logger.ts
│       └── errors.ts
│
├── package.json
├── tsconfig.json
└── Dockerfile
```

---

## Documentation (`docs/`)

### Fichiers de Documentation

- **ARCHITECTURE.md** : Architecture système complète
- **DATABASE_SCHEMA.md** : Schéma de base de données détaillé
- **API_DOCUMENTATION.md** : Documentation API REST
- **DEVELOPMENT.md** : Guide de développement
- **PROJECT_STRUCTURE.md** : Ce fichier
- **DEPLOYMENT_VPS_DOKPLOY.md** : Guide de déploiement
- **README_DOCUMENTATION.md** : Vue d'ensemble de la documentation

---

## Configuration Fichiers

### `.gitignore`

```
# Dependencies
node_modules/
package-lock.json
yarn.lock

# Environment
.env
.env.local
.env.*.local

# Build
.next/
out/
dist/
build/
*.tsbuildinfo

# IDE
.vscode/
.idea/
*.swp

# OS
.DS_Store
Thumbs.db

# Logs
logs/
*.log

# Database
*.db
*.sqlite

# Testing
coverage/
.nyc_output/
```

### `docker-compose.yml`

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:15
    environment:
      POSTGRES_DB: autoflux_dev
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data

volumes:
  postgres_data:
  redis_data:
```

---

## Conventions de Nommage

### Fichiers

- **Composants React** : `PascalCase.tsx` (ex: `JobCard.tsx`)
- **Utilitaires** : `camelCase.ts` (ex: `formatDate.ts`)
- **Types** : `camelCase.ts` (ex: `user.types.ts`)
- **Tests** : `*.test.ts` ou `*.spec.ts`

### Dossiers

- **Composants** : `kebab-case` (ex: `job-card/`)
- **Pages** : `kebab-case` (ex: `job-details/`)
- **Services** : `kebab-case` (ex: `file-service/`)

---

## Scripts NPM

### Frontend

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "type-check": "tsc --noEmit"
  }
}
```

### Backend

```json
{
  "scripts": {
    "dev": "tsx watch src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js",
    "test": "jest",
    "test:watch": "jest --watch",
    "db:migrate": "prisma migrate dev",
    "db:generate": "prisma generate",
    "db:seed": "tsx prisma/seed.ts"
  }
}
```

---

## Prochaines Étapes

1. Créer la structure de dossiers
2. Initialiser les projets (Next.js, Express)
3. Configurer Prisma
4. Implémenter l'authentification
5. Développer les fonctionnalités core

---

**Dernière mise à jour** : Janvier 2025  
**Version** : 1.0  
**Statut** : Structure Documentée



