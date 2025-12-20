# Guide de Développement AutoFlux
## Standards et Bonnes Pratiques

---

## Prérequis

### Outils Requis

- **Node.js** : 20.x LTS ou supérieur
- **npm** : 10.x ou supérieur
- **PostgreSQL** : 15+ (local ou Docker)
- **Redis** : 7+ (local ou Docker)
- **Docker** : 24+ (pour développement local)
- **Git** : 2.40+

### Outils Recommandés

- **VS Code** : Éditeur recommandé
- **Postman/Insomnia** : Test API
- **DBeaver/TablePlus** : Gestion base de données
- **Redis Insight** : Gestion Redis

---

## Configuration de l'Environnement

### Variables d'Environnement

Créer un fichier `.env` à la racine du projet :

```bash
# Application
NODE_ENV=development
PORT=3001
FRONTEND_URL=http://localhost:3000
API_URL=http://localhost:3001

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/autoflux_dev

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=

# JWT
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRES_IN=7d
JWT_REFRESH_SECRET=your-refresh-secret
JWT_REFRESH_EXPIRES_IN=30d

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret

# OAuth (Google)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# AWS S3
AWS_REGION=eu-west-1
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
AWS_S3_BUCKET=autoflux-dev

# ConvertAPI
CONVERTAPI_SECRET=your-convertapi-secret

# Stripe
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Email (SendGrid)
SENDGRID_API_KEY=SG...
SENDGRID_FROM_EMAIL=noreply@autoflux.fr

# Monitoring
SENTRY_DSN=your-sentry-dsn
AXIOM_TOKEN=your-axiom-token
AXIOM_DATASET=autoflux-dev
```

### Setup Initial

```bash
# 1. Cloner le dépôt
git clone https://github.com/GuillaumeBld/AutoFlux.git
cd AutoFlux

# 2. Installer les dépendances
npm install

# 3. Copier les variables d'environnement
cp .env.example .env
# Éditer .env avec vos valeurs

# 4. Démarrer PostgreSQL et Redis (Docker)
docker-compose up -d postgres redis

# 5. Configurer la base de données
cd backend
npx prisma migrate dev
npx prisma generate
npx prisma db seed

# 6. Démarrer les services
npm run dev
```

---

## Structure du Projet

```
AutoFlux/
├── frontend/                 # Application Next.js
│   ├── app/                  # App Router
│   ├── components/          # Composants React
│   ├── lib/                 # Utilitaires
│   ├── hooks/               # React Hooks
│   ├── stores/              # Zustand stores
│   └── types/               # Types TypeScript
│
├── backend/                  # API Express.js
│   ├── src/
│   │   ├── controllers/     # Contrôleurs
│   │   ├── routes/          # Routes API
│   │   ├── services/        # Services métier
│   │   ├── middleware/      # Middlewares
│   │   ├── models/          # Modèles Prisma
│   │   ├── validators/      # Validation Zod
│   │   └── utils/           # Utilitaires
│   └── prisma/              # Schéma DB
│
├── workers/                  # Workers de traitement
│   ├── src/
│   │   ├── queues/          # Configuration Bull
│   │   ├── processors/      # Processeurs de jobs
│   │   └── services/        # Services de traitement
│
├── docs/                    # Documentation
│   ├── ARCHITECTURE.md
│   ├── DATABASE_SCHEMA.md
│   ├── API_DOCUMENTATION.md
│   └── DEVELOPMENT.md
│
├── docker-compose.yml        # Services locaux
├── .github/                  # GitHub Actions
├── LICENSE
└── README.md
```

---

## Standards de Code

### TypeScript

- **Mode strict activé** : `strict: true` dans `tsconfig.json`
- **Types explicites** : Éviter `any`, utiliser `unknown` si nécessaire
- **Interfaces vs Types** : Interfaces pour objets, Types pour unions/intersections

```typescript
// ✅ Bon
interface User {
  id: string;
  email: string;
}

type Status = 'active' | 'inactive' | 'pending';

// ❌ Mauvais
const user: any = { ... };
```

### Nommage

- **Variables/Fonctions** : `camelCase`
- **Classes/Interfaces** : `PascalCase`
- **Constantes** : `UPPER_SNAKE_CASE`
- **Fichiers** : `kebab-case.ts` ou `PascalCase.tsx` (composants)

```typescript
// ✅ Bon
const userName = 'John';
const MAX_RETRIES = 3;
class UserService { ... }
interface JobStatus { ... }

// ❌ Mauvais
const user_name = 'John';
const maxRetries = 3;
```

### Formatage

- **Prettier** : Configuration dans `.prettierrc`
- **ESLint** : Règles dans `.eslintrc`
- **Format automatique** : Sur save dans VS Code

```json
// .prettierrc
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 100,
  "tabWidth": 2
}
```

---

## Architecture du Code

### Backend (Express.js)

#### Structure des Contrôleurs

```typescript
// src/controllers/job.controller.ts
import { Request, Response } from 'express';
import { JobService } from '../services/job.service';
import { CreateJobDto } from '../validators/job.validator';

export class JobController {
  private jobService: JobService;

  constructor() {
    this.jobService = new JobService();
  }

  async create(req: Request, res: Response) {
    try {
      const userId = req.user.id;
      const data: CreateJobDto = req.body;
      
      const job = await this.jobService.create(userId, data);
      
      res.status(201).json({
        success: true,
        data: { job }
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: { message: error.message }
      });
    }
  }
}
```

#### Structure des Services

```typescript
// src/services/job.service.ts
import { PrismaClient } from '@prisma/client';
import { CreateJobDto } from '../validators/job.validator';
import { QueueService } from './queue.service';

export class JobService {
  private prisma: PrismaClient;
  private queueService: QueueService;

  constructor() {
    this.prisma = new PrismaClient();
    this.queueService = new QueueService();
  }

  async create(userId: string, data: CreateJobDto) {
    // Validation métier
    await this.validateQuota(userId);
    
    // Création en DB
    const job = await this.prisma.job.create({
      data: {
        userId,
        ...data,
        status: 'queued'
      }
    });
    
    // Ajout à la queue
    await this.queueService.addJob(job.id, data);
    
    return job;
  }

  private async validateQuota(userId: string) {
    // Logique de validation
  }
}
```

#### Validation avec Zod

```typescript
// src/validators/job.validator.ts
import { z } from 'zod';

export const CreateJobDto = z.object({
  jobType: z.enum(['dwg_to_pdf', 'dwg_to_png', 'dwg_to_jpeg']),
  inputFiles: z.array(z.object({
    fileId: z.string().uuid()
  })).min(1),
  parameters: z.object({
    quality: z.enum(['low', 'medium', 'high']).optional(),
    scale: z.number().min(0.1).max(10).optional()
  }).optional()
});

export type CreateJobDto = z.infer<typeof CreateJobDto>;
```

### Frontend (Next.js)

#### Structure des Composants

```typescript
// components/jobs/JobList.tsx
'use client';

import { useQuery } from '@tanstack/react-query';
import { JobCard } from './JobCard';

interface JobListProps {
  userId: string;
}

export function JobList({ userId }: JobListProps) {
  const { data, isLoading } = useQuery({
    queryKey: ['jobs', userId],
    queryFn: () => fetchJobs(userId)
  });

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="grid gap-4">
      {data?.jobs.map(job => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
}
```

#### Hooks Personnalisés

```typescript
// hooks/useJobs.ts
import { useQuery, useMutation } from '@tanstack/react-query';
import { api } from '@/lib/api';

export function useJobs(userId: string) {
  return useQuery({
    queryKey: ['jobs', userId],
    queryFn: () => api.jobs.list(userId)
  });
}

export function useCreateJob() {
  return useMutation({
    mutationFn: (data: CreateJobDto) => api.jobs.create(data),
    onSuccess: () => {
      // Invalidate queries
    }
  });
}
```

---

## Tests

### Structure des Tests

```
backend/
└── tests/
    ├── unit/              # Tests unitaires
    │   ├── services/
    │   └── utils/
    ├── integration/       # Tests d'intégration
    │   └── api/
    └── e2e/              # Tests end-to-end
```

### Exemple de Test

```typescript
// backend/tests/unit/services/job.service.test.ts
import { describe, it, expect, beforeEach } from 'vitest';
import { JobService } from '../../../src/services/job.service';

describe('JobService', () => {
  let jobService: JobService;

  beforeEach(() => {
    jobService = new JobService();
  });

  it('should create a job', async () => {
    const job = await jobService.create('user-id', {
      jobType: 'dwg_to_pdf',
      inputFiles: [{ fileId: 'file-id' }]
    });

    expect(job).toBeDefined();
    expect(job.status).toBe('queued');
  });
});
```

### Commandes de Test

```bash
# Tests unitaires
npm run test:unit

# Tests d'intégration
npm run test:integration

# Tous les tests
npm run test

# Coverage
npm run test:coverage
```

---

## Git Workflow

### Branches

- **main** : Production (protégée)
- **develop** : Développement (staging)
- **feature/*** : Nouvelles fonctionnalités
- **fix/*** : Corrections de bugs
- **hotfix/*** : Corrections urgentes

### Commit Messages

Format : `<type>(<scope>): <subject>`

Types :
- `feat` : Nouvelle fonctionnalité
- `fix` : Correction de bug
- `docs` : Documentation
- `style` : Formatage
- `refactor` : Refactoring
- `test` : Tests
- `chore` : Maintenance

Exemples :
```
feat(jobs): add batch processing support
fix(auth): resolve token expiration issue
docs(api): update authentication endpoints
refactor(services): simplify job service
```

### Pull Requests

1. Créer une branche depuis `develop`
2. Développer la fonctionnalité
3. Écrire les tests
4. Mettre à jour la documentation
5. Créer une PR avec description détaillée
6. Attendre la review
7. Merge après approbation

---

## Débogage

### Logs

```typescript
import logger from '../utils/logger';

logger.info('Job created', { jobId, userId });
logger.error('Job failed', { jobId, error });
logger.debug('Processing file', { fileId });
```

### VS Code Debug

Configuration `.vscode/launch.json` :

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Debug Backend",
      "runtimeExecutable": "npm",
      "runtimeArgs": ["run", "dev"],
      "cwd": "${workspaceFolder}/backend",
      "console": "integratedTerminal"
    }
  ]
}
```

---

## Performance

### Optimisations Backend

- **Connection Pooling** : Prisma avec pool configuré
- **Cache Redis** : Données fréquemment accédées
- **Pagination** : Toutes les listes paginées
- **Index DB** : Index sur colonnes fréquemment queryées

### Optimisations Frontend

- **Code Splitting** : Lazy loading des routes
- **Image Optimization** : Next.js Image component
- **React Query** : Cache et invalidation intelligente
- **Memoization** : `useMemo`, `useCallback` si nécessaire

---

## Sécurité

### Checklist

- [ ] Validation de toutes les entrées (Zod)
- [ ] Sanitization des données utilisateur
- [ ] Rate limiting activé
- [ ] CORS configuré correctement
- [ ] Headers de sécurité (Helmet)
- [ ] Secrets dans variables d'environnement
- [ ] Pas de logs de données sensibles
- [ ] HTTPS en production
- [ ] Validation JWT stricte

---

## Déploiement

### Pré-déploiement

1. Exécuter les tests
2. Vérifier les migrations DB
3. Build de production
4. Tests de smoke
5. Review de code

### Déploiement

Voir `DEPLOYMENT_VPS_DOKPLOY.md` pour les détails.

---

## Ressources

- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Zod Docs](https://zod.dev/)
- [React Query](https://tanstack.com/query)

---

**Dernière mise à jour** : Janvier 2025  
**Version** : 1.0  
**Statut** : Guide Complet



