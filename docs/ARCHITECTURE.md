# Architecture AutoFlux
## Documentation Technique Complète

---

## Vue d'Ensemble

AutoFlux est une plateforme SaaS modulaire pour le traitement automatisé de fichiers AutoCAD DWG. L'architecture est conçue pour être scalable, maintenable et extensible.

### Principes Architecturaux

- **Séparation des responsabilités** : Frontend, Backend, Workers, et Infrastructure sont découplés
- **Microservices légers** : Services indépendants communiquant via API REST et queues
- **Scalabilité horizontale** : Chaque composant peut être mis à l'échelle indépendamment
- **Résilience** : Gestion d'erreurs, retry automatique, et monitoring intégré
- **Sécurité** : Authentification robuste, validation des entrées, et isolation des données

---

## Architecture Système

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Browser    │  │  Mobile App  │  │   API Client │      │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘      │
└─────────┼─────────────────┼─────────────────┼──────────────┘
          │                 │                 │
          └─────────────────┼─────────────────┘
                            │ HTTPS
┌───────────────────────────▼──────────────────────────────────┐
│                    EDGE LAYER                                 │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              Traefik (Reverse Proxy)                   │   │
│  │  - SSL/TLS Termination                                │   │
│  │  - Load Balancing                                     │   │
│  │  - Rate Limiting                                      │   │
│  └──────────────────────────────────────────────────────┘   │
└───────────────────────────┬──────────────────────────────────┘
                            │
          ┌─────────────────┼─────────────────┐
          │                 │                 │
┌─────────▼─────────┐ ┌─────▼──────┐ ┌───────▼──────────┐
│   FRONTEND        │ │   API      │ │   WEBSOCKET      │
│   (Next.js)       │ │   (Express)│ │   (Socket.io)    │
│                   │ │            │ │                   │
│ - SSR/SSG         │ │ - REST API│ │ - Real-time      │
│ - Auth UI         │ │ - Auth    │ │   updates        │
│ - Dashboard       │ │ - Jobs    │ │ - Notifications  │
│ - File Upload     │ │ - Users   │ │                   │
└─────────┬─────────┘ └─────┬──────┘ └───────────────────┘
          │                  │
          └──────────┬───────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│              APPLICATION LAYER                           │
│  ┌──────────────────────────────────────────────────┐  │
│  │         Business Logic Services                   │  │
│  │  - Job Management Service                         │  │
│  │  - File Processing Service                       │  │
│  │  - User Management Service                       │  │
│  │  - Subscription Service                          │  │
│  └──────────────────────────────────────────────────┘  │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│              DATA & QUEUE LAYER                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │  PostgreSQL  │  │    Redis     │  │   AWS S3     │  │
│  │  (Primary DB) │  │  (Cache +   │  │  (Storage)   │  │
│  │               │  │   Queue)     │  │               │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
└─────────────────────────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│              WORKER LAYER                                │
│  ┌──────────────────────────────────────────────────┐  │
│  │         Job Workers (Bull Queue)                  │  │
│  │  - DWG Conversion Worker                          │  │
│  │  - Metadata Extraction Worker                    │  │
│  │  - Batch Processing Worker                        │  │
│  │  - Notification Worker                            │  │
│  └──────────────────────────────────────────────────┘  │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│              EXTERNAL SERVICES                            │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │  ConvertAPI  │  │    Stripe     │  │   SendGrid   │  │
│  │  (DWG Conv)  │  │  (Payments)   │  │   (Email)    │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
└─────────────────────────────────────────────────────────┘
```

---

## Composants Principaux

### 1. Frontend (Next.js 14)

**Responsabilités :**
- Interface utilisateur et expérience utilisateur
- Authentification côté client
- Gestion des formulaires et validation
- Affichage en temps réel des statuts de jobs
- Upload de fichiers avec progression

**Structure :**
```
frontend/
├── app/                    # Next.js App Router
│   ├── (auth)/             # Routes d'authentification
│   ├── (dashboard)/        # Routes protégées
│   ├── api/                # API Routes Next.js
│   └── layout.tsx
├── components/             # Composants React
│   ├── ui/                # Composants shadcn/ui
│   ├── forms/             # Formulaires
│   ├── jobs/             # Composants liés aux jobs
│   └── layout/           # Layout components
├── lib/                   # Utilitaires
│   ├── auth.ts           # Configuration NextAuth
│   ├── api.ts            # Client API
│   └── utils.ts
├── hooks/                 # React Hooks personnalisés
├── stores/                # Zustand stores
└── types/                # Types TypeScript
```

**Technologies :**
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- React Query (TanStack Query)
- Zustand
- React Hook Form + Zod
- NextAuth.js v5

### 2. Backend API (Express.js)

**Responsabilités :**
- API REST pour toutes les opérations
- Authentification et autorisation
- Validation des requêtes
- Gestion des jobs et files d'attente
- Intégration avec services externes

**Structure :**
```
backend/
├── src/
│   ├── controllers/       # Contrôleurs (logique métier)
│   ├── routes/            # Définition des routes
│   ├── middleware/        # Middlewares Express
│   ├── services/          # Services métier
│   │   ├── job.service.ts
│   │   ├── file.service.ts
│   │   ├── user.service.ts
│   │   └── subscription.service.ts
│   ├── models/            # Modèles Prisma
│   ├── validators/        # Validation Zod
│   ├── utils/             # Utilitaires
│   └── config/            # Configuration
├── prisma/
│   ├── schema.prisma      # Schéma de base de données
│   └── migrations/         # Migrations
└── tests/                 # Tests
```

**Technologies :**
- Node.js 20 LTS
- Express.js
- TypeScript
- Prisma ORM
- Zod (validation)
- Bull Queue (Redis)
- Winston (logging)

### 3. Workers (Job Processing)

**Responsabilités :**
- Traitement asynchrone des jobs
- Conversion DWG via ConvertAPI
- Extraction de métadonnées
- Gestion des retries et erreurs
- Notifications aux utilisateurs

**Structure :**
```
workers/
├── src/
│   ├── queues/           # Configuration des queues Bull
│   ├── processors/       # Processeurs de jobs
│   │   ├── conversion.processor.ts
│   │   ├── extraction.processor.ts
│   │   └── batch.processor.ts
│   ├── services/         # Services de traitement
│   │   ├── convertapi.service.ts
│   │   └── s3.service.ts
│   └── utils/
└── Dockerfile
```

**Technologies :**
- Node.js 20
- Bull Queue
- TypeScript
- AWS SDK (S3)
- ConvertAPI SDK

### 4. Base de Données (PostgreSQL)

**Responsabilités :**
- Stockage persistant de toutes les données
- Relations entre entités
- Indexation pour performance
- Transactions ACID

**Schéma Principal :**
- `users` - Utilisateurs et comptes
- `jobs` - Jobs de traitement
- `files` - Métadonnées des fichiers
- `subscriptions` - Abonnements Stripe
- `templates` - Modèles de traitement
- `audit_logs` - Logs d'audit

(Voir `DATABASE_SCHEMA.md` pour le schéma détaillé)

### 5. Cache & Queue (Redis)

**Responsabilités :**
- Cache des données fréquemment accédées
- File d'attente des jobs (Bull Queue)
- Sessions utilisateur
- Rate limiting
- Verrous distribués

**Configuration :**
- Redis 7+
- Persistence activée
- Clustering pour haute disponibilité

### 6. Stockage de Fichiers (AWS S3)

**Responsabilités :**
- Stockage des fichiers DWG uploadés
- Stockage des fichiers convertis (PDF, PNG, etc.)
- Lifecycle policies (suppression automatique)
- CDN via CloudFront (optionnel)

**Structure des buckets :**
```
s3://autoflux/
├── uploads/          # Fichiers uploadés (30 jours)
│   └── {userId}/
│       └── {jobId}/
├── outputs/          # Fichiers convertis (90 jours)
│   └── {userId}/
│       └── {jobId}/
└── temp/            # Fichiers temporaires (1 jour)
```

---

## Flux de Données

### 1. Upload et Traitement d'un Fichier

```
1. User → Frontend: Upload fichier DWG
2. Frontend → API: POST /api/jobs
   - Validation du fichier
   - Vérification quota utilisateur
   - Upload vers S3
3. API → Database: Création enregistrement Job
4. API → Redis Queue: Ajout job à la queue
5. Worker: Récupération job de la queue
6. Worker → ConvertAPI: Conversion DWG → PDF
7. Worker → S3: Upload fichier converti
8. Worker → Database: Mise à jour statut Job
9. Worker → Redis: Notification via WebSocket
10. Frontend: Mise à jour UI en temps réel
11. User: Notification email + téléchargement disponible
```

### 2. Authentification

```
1. User → Frontend: Connexion (OAuth ou credentials)
2. Frontend → NextAuth: Authentification
3. NextAuth → Database: Vérification utilisateur
4. NextAuth → JWT: Génération token
5. Frontend: Stockage session
6. Frontend → API: Requêtes avec token
7. API Middleware: Validation token
8. API: Traitement requête autorisée
```

### 3. Gestion des Abonnements

```
1. User → Frontend: Sélection plan
2. Frontend → API: POST /api/subscriptions/checkout
3. API → Stripe: Création session checkout
4. Stripe → User: Redirection vers paiement
5. Stripe → API Webhook: Confirmation paiement
6. API → Database: Mise à jour subscription
7. API → Redis: Mise à jour cache utilisateur
8. Frontend: Mise à jour UI (nouveau plan actif)
```

---

## Sécurité

### Authentification
- NextAuth.js avec JWT
- OAuth 2.0 (Google)
- Credentials (email/password) avec bcrypt
- Refresh tokens pour sécurité

### Autorisation
- RBAC (Role-Based Access Control)
- Middleware de vérification des permissions
- Validation des quotas par tier
- Isolation des données par utilisateur

### Validation
- Validation Zod côté serveur
- Sanitization des entrées
- Validation des types de fichiers
- Limites de taille de fichiers

### Protection
- Rate limiting (Redis)
- CORS configuré
- HTTPS obligatoire
- Headers de sécurité (Helmet)
- Protection CSRF

### Données
- Chiffrement des données sensibles
- Secrets dans variables d'environnement
- Pas de logs de données sensibles
- Backup chiffré

---

## Scalabilité

### Stratégies de Mise à l'Échelle

**Frontend :**
- CDN pour assets statiques
- SSR/SSG pour performance
- Cache côté client (React Query)

**Backend API :**
- Load balancing (Traefik)
- Multiple instances (Docker)
- Connection pooling (Prisma)
- Cache Redis

**Workers :**
- Workers multiples en parallèle
- Auto-scaling basé sur queue length
- Priorité des jobs (VIP users)

**Base de Données :**
- Read replicas pour lectures
- Indexation optimale
- Partitioning si nécessaire
- Connection pooling

**Stockage :**
- S3 avec lifecycle policies
- CDN CloudFront
- Compression des fichiers

### Métriques de Performance

- **API Response Time**: < 200ms (p95)
- **Job Processing**: < 30s pour conversion simple
- **File Upload**: Support jusqu'à 100MB
- **Concurrent Users**: 1000+ simultanés
- **Uptime**: 99.9% SLA

---

## Monitoring & Observabilité

### Logging
- Winston pour logs structurés
- Niveaux: error, warn, info, debug
- Centralisation (Axiom/LogRocket)
- Correlation IDs pour traçabilité

### Monitoring
- Health checks (/health, /ready)
- Métriques Prometheus
- Alertes (Sentry, PagerDuty)
- Dashboard Grafana

### Tracing
- Distributed tracing (OpenTelemetry)
- Performance monitoring
- Error tracking (Sentry)

---

## Déploiement

### Environnements

**Development :**
- Local avec Docker Compose
- Hot reload activé
- Logs détaillés

**Staging :**
- VPS avec Dokploy
- Données de test
- Tests d'intégration

**Production :**
- VPS avec Dokploy
- SSL/TLS automatique
- Backups automatiques
- Monitoring actif

### Infrastructure

- **VPS**: Hetzner/DigitalOcean (2GB+ RAM)
- **Orchestration**: Dokploy + Docker Compose
- **Reverse Proxy**: Traefik
- **SSL**: Let's Encrypt (automatique)
- **Backups**: PostgreSQL daily + S3 snapshots

(Voir `DEPLOYMENT_VPS_DOKPLOY.md` pour détails)

---

## Développement

### Standards de Code
- TypeScript strict mode
- ESLint + Prettier
- Pre-commit hooks (Husky)
- Tests unitaires (Jest)
- Tests d'intégration (Supertest)

### Git Workflow
- Main branch (production)
- Develop branch (staging)
- Feature branches
- Pull requests avec review
- Semantic versioning

### Documentation
- Code comments (JSDoc)
- API documentation (OpenAPI/Swagger)
- Architecture docs (ce fichier)
- Guides utilisateur

---

## Évolutions Futures

### Phase 2 (3-6 mois)
- Support formats additionnels (DXF, DWF)
- API publique avec clés API
- Webhooks pour intégrations
- Templates personnalisés avancés

### Phase 3 (6-12 mois)
- Traitement par lots de calques
- Extraction de données avancée
- Intégration AutoCAD Desktop
- Marketplace de templates

### Phase 4 (12+ mois)
- IA pour détection automatique
- Collaboration multi-utilisateurs
- Versioning de fichiers
- Intégrations tierces (Slack, Teams)

---

**Dernière mise à jour** : Janvier 2025  
**Version** : 1.0  
**Statut** : Architecture Documentée



