# Schéma de Base de Données AutoFlux
## Documentation PostgreSQL

---

## Vue d'Ensemble

La base de données AutoFlux utilise PostgreSQL 15+ avec Prisma ORM. Le schéma est conçu pour supporter une application SaaS multi-tenant avec isolation des données par utilisateur.

---

## Modèle de Données

### Diagramme Entité-Relation

```
┌─────────────┐         ┌─────────────┐         ┌─────────────┐
│    Users    │────────<│ Subscriptions│        │   Jobs      │
└─────────────┘         └─────────────┘         └─────────────┘
       │                       │                       │
       │                       │                       │
       │                       │                       │
       │                       │                  ┌────▼─────┐
       │                       │                  │  Files   │
       │                       │                  └──────────┘
       │                       │
       │                  ┌────▼─────┐
       │                  │ Templates │
       └──────────────────>│          │
                          └──────────┘
```

---

## Tables Principales

### 1. users

Stoque les informations des utilisateurs et leurs comptes.

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  email_verified BOOLEAN DEFAULT false,
  password_hash VARCHAR(255), -- NULL si OAuth uniquement
  name VARCHAR(255),
  avatar_url TEXT,
  
  -- Subscription
  subscription_tier VARCHAR(50) DEFAULT 'free',
  subscription_status VARCHAR(50) DEFAULT 'active',
  subscription_current_period_end TIMESTAMP,
  stripe_customer_id VARCHAR(255) UNIQUE,
  stripe_subscription_id VARCHAR(255),
  
  -- Quotas
  credits_remaining INTEGER DEFAULT 5,
  credits_total INTEGER DEFAULT 5,
  
  -- Metadata
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_login_at TIMESTAMP,
  deleted_at TIMESTAMP -- Soft delete
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_stripe_customer_id ON users(stripe_customer_id);
CREATE INDEX idx_users_subscription_tier ON users(subscription_tier);
```

**Tiers d'abonnement :**
- `free` : 5 jobs/mois, max 10MB par fichier
- `starter` : Illimité, max 100MB par fichier
- `pro` : Illimité, max 500MB, priorité traitement
- `enterprise` : Illimité, max 2GB, support dédié

---

### 2. jobs

Stoque les jobs de traitement (conversion, extraction, etc.).

```sql
CREATE TABLE jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  -- Job details
  job_type VARCHAR(50) NOT NULL, -- 'dwg_to_pdf', 'dwg_to_png', 'extract_metadata', 'batch_convert'
  status VARCHAR(50) DEFAULT 'queued', -- 'queued', 'processing', 'completed', 'failed', 'cancelled'
  priority INTEGER DEFAULT 0, -- Higher = more priority
  
  -- Input/Output
  input_files JSONB NOT NULL, -- Array of file metadata
  output_files JSONB, -- Array of output file metadata
  parameters JSONB, -- User-defined config (scale, layers, etc.)
  
  -- Processing
  progress INTEGER DEFAULT 0, -- 0-100
  error_message TEXT,
  retry_count INTEGER DEFAULT 0,
  max_retries INTEGER DEFAULT 3,
  
  -- Timing
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  started_at TIMESTAMP,
  completed_at TIMESTAMP,
  expires_at TIMESTAMP, -- When output files are deleted
  
  -- Metadata
  metadata JSONB -- Additional flexible data
);

CREATE INDEX idx_jobs_user_id ON jobs(user_id);
CREATE INDEX idx_jobs_status ON jobs(status);
CREATE INDEX idx_jobs_created_at ON jobs(created_at DESC);
CREATE INDEX idx_jobs_user_status ON jobs(user_id, status);
CREATE INDEX idx_jobs_type ON jobs(job_type);
```

**Types de jobs :**
- `dwg_to_pdf` : Conversion DWG vers PDF
- `dwg_to_png` : Conversion DWG vers PNG
- `dwg_to_jpeg` : Conversion DWG vers JPEG
- `extract_metadata` : Extraction de métadonnées
- `batch_convert` : Conversion par lots

**Statuts :**
- `queued` : En attente de traitement
- `processing` : En cours de traitement
- `completed` : Terminé avec succès
- `failed` : Échec après tous les retries
- `cancelled` : Annulé par l'utilisateur

---

### 3. files

Métadonnées des fichiers uploadés et générés.

```sql
CREATE TABLE files (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  job_id UUID REFERENCES jobs(id) ON DELETE SET NULL,
  
  -- File info
  filename VARCHAR(255) NOT NULL,
  original_filename VARCHAR(255),
  file_type VARCHAR(50) NOT NULL, -- 'dwg', 'pdf', 'png', 'jpeg'
  file_size BIGINT NOT NULL, -- Bytes
  mime_type VARCHAR(100),
  
  -- Storage
  s3_bucket VARCHAR(255) NOT NULL,
  s3_key VARCHAR(500) NOT NULL,
  s3_url TEXT, -- Pre-signed URL (temporary)
  
  -- File type specific
  is_input BOOLEAN DEFAULT false, -- Input file or output file
  width INTEGER, -- For images
  height INTEGER, -- For images
  page_count INTEGER, -- For PDFs
  
  -- Metadata
  metadata JSONB, -- File-specific metadata
  
  -- Lifecycle
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  expires_at TIMESTAMP, -- When file is deleted from S3
  deleted_at TIMESTAMP -- Soft delete
);

CREATE INDEX idx_files_user_id ON files(user_id);
CREATE INDEX idx_files_job_id ON files(job_id);
CREATE INDEX idx_files_file_type ON files(file_type);
CREATE INDEX idx_files_created_at ON files(created_at DESC);
CREATE INDEX idx_files_expires_at ON files(expires_at) WHERE expires_at IS NOT NULL;
```

---

### 4. subscriptions

Historique et détails des abonnements Stripe.

```sql
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  -- Stripe
  stripe_subscription_id VARCHAR(255) UNIQUE NOT NULL,
  stripe_customer_id VARCHAR(255) NOT NULL,
  stripe_price_id VARCHAR(255) NOT NULL,
  
  -- Subscription details
  tier VARCHAR(50) NOT NULL, -- 'starter', 'pro', 'enterprise'
  status VARCHAR(50) NOT NULL, -- 'active', 'canceled', 'past_due', 'trialing'
  
  -- Billing
  current_period_start TIMESTAMP NOT NULL,
  current_period_end TIMESTAMP NOT NULL,
  cancel_at_period_end BOOLEAN DEFAULT false,
  canceled_at TIMESTAMP,
  
  -- Metadata
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_subscriptions_user_id ON subscriptions(user_id);
CREATE INDEX idx_subscriptions_stripe_subscription_id ON subscriptions(stripe_subscription_id);
CREATE INDEX idx_subscriptions_status ON subscriptions(status);
```

---

### 5. templates

Modèles de traitement réutilisables par les utilisateurs.

```sql
CREATE TABLE templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  -- Template info
  name VARCHAR(255) NOT NULL,
  description TEXT,
  is_public BOOLEAN DEFAULT false, -- Can be shared with others
  
  -- Configuration
  job_type VARCHAR(50) NOT NULL,
  parameters JSONB NOT NULL, -- Template configuration
  
  -- Usage stats
  usage_count INTEGER DEFAULT 0,
  last_used_at TIMESTAMP,
  
  -- Metadata
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP -- Soft delete
);

CREATE INDEX idx_templates_user_id ON templates(user_id);
CREATE INDEX idx_templates_public ON templates(is_public) WHERE is_public = true;
CREATE INDEX idx_templates_job_type ON templates(job_type);
```

---

### 6. audit_logs

Logs d'audit pour traçabilité et sécurité.

```sql
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  
  -- Action details
  action VARCHAR(100) NOT NULL, -- 'job.created', 'file.uploaded', 'subscription.updated'
  resource_type VARCHAR(50), -- 'job', 'file', 'user', 'subscription'
  resource_id UUID,
  
  -- Context
  ip_address INET,
  user_agent TEXT,
  metadata JSONB,
  
  -- Result
  status VARCHAR(50) DEFAULT 'success', -- 'success', 'failure', 'error'
  error_message TEXT,
  
  -- Timing
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_audit_logs_user_id ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_action ON audit_logs(action);
CREATE INDEX idx_audit_logs_created_at ON audit_logs(created_at DESC);
CREATE INDEX idx_audit_logs_resource ON audit_logs(resource_type, resource_id);
```

**Actions trackées :**
- `user.created`, `user.updated`, `user.deleted`
- `job.created`, `job.completed`, `job.failed`
- `file.uploaded`, `file.downloaded`, `file.deleted`
- `subscription.created`, `subscription.updated`, `subscription.canceled`
- `template.created`, `template.used`

---

### 7. api_keys

Clés API pour accès programmatique (Phase 2).

```sql
CREATE TABLE api_keys (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  -- Key details
  name VARCHAR(255) NOT NULL,
  key_hash VARCHAR(255) UNIQUE NOT NULL, -- Hashed API key
  key_prefix VARCHAR(10) NOT NULL, -- First 10 chars for display
  
  -- Permissions
  permissions JSONB, -- Array of allowed actions
  rate_limit INTEGER DEFAULT 100, -- Requests per hour
  
  -- Usage
  last_used_at TIMESTAMP,
  usage_count INTEGER DEFAULT 0,
  
  -- Lifecycle
  expires_at TIMESTAMP,
  revoked_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_api_keys_user_id ON api_keys(user_id);
CREATE INDEX idx_api_keys_key_hash ON api_keys(key_hash);
CREATE INDEX idx_api_keys_active ON api_keys(revoked_at, expires_at) WHERE revoked_at IS NULL;
```

---

## Relations et Contraintes

### Clés Étrangères

- `jobs.user_id` → `users.id` (CASCADE on delete)
- `files.user_id` → `users.id` (CASCADE on delete)
- `files.job_id` → `jobs.id` (SET NULL on delete)
- `subscriptions.user_id` → `users.id` (CASCADE on delete)
- `templates.user_id` → `users.id` (CASCADE on delete)
- `audit_logs.user_id` → `users.id` (SET NULL on delete)
- `api_keys.user_id` → `users.id` (CASCADE on delete)

### Contraintes Uniques

- `users.email` : Unique
- `users.stripe_customer_id` : Unique (nullable)
- `subscriptions.stripe_subscription_id` : Unique
- `api_keys.key_hash` : Unique

---

## Index et Performance

### Index Principaux

1. **Recherche par utilisateur** : `users.email`, `jobs.user_id`, `files.user_id`
2. **Filtrage par statut** : `jobs.status`, `subscriptions.status`
3. **Tri temporel** : `jobs.created_at`, `files.created_at`, `audit_logs.created_at`
4. **Recherche Stripe** : `users.stripe_customer_id`, `subscriptions.stripe_subscription_id`

### Optimisations

- **Partitioning** : `jobs` et `files` peuvent être partitionnés par date si volume élevé
- **Archivage** : Jobs complétés > 90 jours peuvent être archivés
- **Cleanup** : Tâche cron pour supprimer fichiers expirés et jobs anciens

---

## Migrations Prisma

Le schéma Prisma correspondant sera dans `prisma/schema.prisma` :

```prisma
// Exemple de modèle (à compléter)
model User {
  id                        String    @id @default(uuid())
  email                     String    @unique
  emailVerified             Boolean   @default(false)
  passwordHash              String?
  name                      String?
  avatarUrl                 String?
  
  subscriptionTier           String    @default("free")
  subscriptionStatus        String    @default("active")
  subscriptionCurrentPeriodEnd DateTime?
  stripeCustomerId          String?   @unique
  stripeSubscriptionId       String?
  
  creditsRemaining          Int       @default(5)
  creditsTotal              Int       @default(5)
  
  createdAt                 DateTime  @default(now())
  updatedAt                 DateTime  @updatedAt
  lastLoginAt               DateTime?
  deletedAt                 DateTime?
  
  jobs                      Job[]
  files                     File[]
  subscriptions             Subscription[]
  templates                 Template[]
  auditLogs                 AuditLog[]
  apiKeys                   ApiKey[]
}

// ... autres modèles
```

---

## Politiques de Rétention

### Données Utilisateur
- **Jobs** : Conservés 90 jours après completion
- **Fichiers** : Supprimés selon `expires_at` (30-90 jours selon tier)
- **Audit logs** : Conservés 1 an
- **Templates** : Conservés indéfiniment (soft delete)

### Archivage
- Jobs > 90 jours → Table `jobs_archive`
- Fichiers expirés → Suppression S3 + DB
- Logs > 1 an → Archivage S3

---

## Sécurité

### Isolation Multi-tenant
- Toutes les requêtes filtrent par `user_id`
- Row Level Security (RLS) si nécessaire
- Validation stricte des permissions

### Données Sensibles
- `password_hash` : bcrypt avec salt
- `stripe_customer_id` : Chiffré au repos (optionnel)
- `api_keys.key_hash` : SHA-256 hash

### Backup
- Backup quotidien PostgreSQL
- Rétention 30 jours
- Test de restauration mensuel

---

**Dernière mise à jour** : Janvier 2025  
**Version** : 1.0  
**Statut** : Schéma Documenté



