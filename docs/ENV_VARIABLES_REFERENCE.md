# Référence des Variables d'Environnement - AutoFlux

Documentation complète de toutes les variables d'environnement nécessaires.

---

## 📋 Table des Matières

1. [Backend](#backend)
2. [Frontend](#frontend)
3. [Worker](#worker)
4. [Génération de Secrets](#génération-de-secrets)

---

## Backend

### Base de Données
| Variable | Description | Exemple | Requis |
|----------|-------------|---------|--------|
| `DATABASE_URL` | URL de connexion PostgreSQL | `postgresql://user:pass@host:5432/autoflux` | ✅ Oui |

### Redis
| Variable | Description | Exemple | Requis |
|----------|-------------|---------|--------|
| `REDIS_HOST` | Hostname Redis | `redis` ou `localhost` | ✅ Oui |
| `REDIS_PORT` | Port Redis | `6379` | ⚠️ Optionnel (défaut: 6379) |
| `REDIS_PASSWORD` | Mot de passe Redis | `your-redis-password` | ⚠️ Optionnel |

### Authentification
| Variable | Description | Exemple | Requis |
|----------|-------------|---------|--------|
| `NEXTAUTH_SECRET` | Secret pour NextAuth JWT | `generate-with-openssl` | ✅ Oui |
| `JWT_SECRET` | Secret pour JWT backend | `generate-with-openssl` | ✅ Oui |

### Stripe
| Variable | Description | Exemple | Requis |
|----------|-------------|---------|--------|
| `STRIPE_SECRET_KEY` | Clé secrète Stripe | `sk_live_...` | ✅ Oui |
| `STRIPE_WEBHOOK_SECRET` | Secret webhook Stripe | `whsec_...` | ✅ Oui |
| `STRIPE_PRICE_ID_PRO` | ID prix plan Pro | `price_...` | ✅ Oui |
| `STRIPE_PRICE_ID_ENTERPRISE` | ID prix plan Enterprise | `price_...` | ⚠️ Optionnel |

### Serveur
| Variable | Description | Exemple | Requis |
|----------|-------------|---------|--------|
| `PORT` | Port d'écoute | `3001` | ⚠️ Optionnel (défaut: 3001) |
| `FRONTEND_URL` | URL du frontend | `https://yourdomain.com` | ✅ Oui |
| `NODE_ENV` | Environnement | `production` ou `development` | ⚠️ Optionnel |

### ConvertAPI
| Variable | Description | Exemple | Requis |
|----------|-------------|---------|--------|
| `CONVERTAPI_SECRET` | Clé API ConvertAPI | `your-api-key` | ✅ Oui |

### AWS S3 / MinIO
| Variable | Description | Exemple | Requis |
|----------|-------------|---------|--------|
| `AWS_REGION` | Région AWS/MinIO | `us-east-1` | ✅ Oui |
| `AWS_ACCESS_KEY_ID` | Access Key ID | `AKIA...` (AWS) ou `minio-access-key` (MinIO) | ✅ Oui |
| `AWS_SECRET_ACCESS_KEY` | Secret Access Key | `your-secret-key` | ✅ Oui |
| `AWS_S3_BUCKET_NAME` | Nom du bucket | `autoflux-files` | ✅ Oui |
| `AWS_ENDPOINT` | Endpoint MinIO (optionnel pour AWS) | `http://minio:9000` | ⚠️ Requis pour MinIO |
| `AWS_FORCE_PATH_STYLE` | Force path style (MinIO) | `true` | ⚠️ Requis pour MinIO |

---

## Frontend

### Base de Données
| Variable | Description | Exemple | Requis |
|----------|-------------|---------|--------|
| `DATABASE_URL` | URL de connexion PostgreSQL | `postgresql://user:pass@host:5432/autoflux` | ✅ Oui |

### NextAuth
| Variable | Description | Exemple | Requis |
|----------|-------------|---------|--------|
| `NEXTAUTH_URL` | URL publique du frontend | `https://yourdomain.com` | ✅ Oui |
| `NEXTAUTH_SECRET` | Secret NextAuth (même que backend) | `same-as-backend` | ✅ Oui |

### Google OAuth
| Variable | Description | Exemple | Requis |
|----------|-------------|---------|--------|
| `GOOGLE_CLIENT_ID` | Client ID Google OAuth | `xxx.apps.googleusercontent.com` | ⚠️ Optionnel |
| `GOOGLE_CLIENT_SECRET` | Client Secret Google OAuth | `your-client-secret` | ⚠️ Optionnel |

### API
| Variable | Description | Exemple | Requis |
|----------|-------------|---------|--------|
| `NEXT_PUBLIC_API_URL` | URL publique de l'API backend | `https://api.yourdomain.com` | ✅ Oui |
| `BACKEND_URL` | URL interne backend (pour appels serveur) | `https://api.yourdomain.com` | ✅ Oui |

### Stripe (Public)
| Variable | Description | Exemple | Requis |
|----------|-------------|---------|--------|
| `STRIPE_SECRET_KEY` | Clé secrète Stripe | `sk_live_...` | ✅ Oui |
| `NEXT_PUBLIC_STRIPE_PRICE_ID_PRO` | ID prix Pro (public) | `price_...` | ✅ Oui |
| `NEXT_PUBLIC_STRIPE_PRICE_ID_ENTERPRISE` | ID prix Enterprise (public) | `price_...` | ⚠️ Optionnel |

⚠️ **Note**: Les variables `NEXT_PUBLIC_*` sont exposées côté client dans le code JavaScript.

---

## Worker

Le worker nécessite **toutes les mêmes variables que le backend**, car il :
- Accède à la base de données (pour mettre à jour les jobs)
- Utilise Redis (pour la queue Bull)
- Accède à S3 (pour télécharger/uploader des fichiers)
- Appelle ConvertAPI (pour la conversion)

**Copiez toutes les variables du backend dans le worker.**

---

## Génération de Secrets

### NEXTAUTH_SECRET et JWT_SECRET

```bash
# Linux/Mac
openssl rand -base64 32

# Ou avec Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Générez **deux secrets différents** (un pour NextAuth, un pour JWT).

---

## Exemple de Configuration Complète

### Backend (.env)
```bash
# Database
DATABASE_URL="postgresql://autoflux_user:secure_password@postgres:5432/autoflux"

# Redis
REDIS_HOST="redis"
REDIS_PORT="6379"
REDIS_PASSWORD=""

# Auth
NEXTAUTH_SECRET="base64-generated-secret-32-chars-min"
JWT_SECRET="another-base64-secret-32-chars-min"

# Stripe
STRIPE_SECRET_KEY="sk_live_51ABC..."
STRIPE_WEBHOOK_SECRET="whsec_ABC..."
STRIPE_PRICE_ID_PRO="price_1ABC..."
STRIPE_PRICE_ID_ENTERPRISE="price_1XYZ..."

# Server
PORT=3001
FRONTEND_URL="https://autoflux.com"
NODE_ENV="production"

# ConvertAPI
CONVERTAPI_SECRET="your-convertapi-key"

# AWS S3
AWS_REGION="us-east-1"
AWS_ACCESS_KEY_ID="AKIAIOSFODNN7EXAMPLE"
AWS_SECRET_ACCESS_KEY="wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"
AWS_S3_BUCKET_NAME="autoflux-production-files"
```

### Frontend (.env.local)
```bash
# Database
DATABASE_URL="postgresql://autoflux_user:secure_password@postgres:5432/autoflux"

# NextAuth
NEXTAUTH_URL="https://autoflux.com"
NEXTAUTH_SECRET="same-as-backend-secret"

# Google OAuth
GOOGLE_CLIENT_ID="123456789-abc.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="GOCSPX-abc..."

# API
NEXT_PUBLIC_API_URL="https://api.autoflux.com"
BACKEND_URL="https://api.autoflux.com"

# Stripe
STRIPE_SECRET_KEY="sk_live_51ABC..."
NEXT_PUBLIC_STRIPE_PRICE_ID_PRO="price_1ABC..."
NEXT_PUBLIC_STRIPE_PRICE_ID_ENTERPRISE="price_1XYZ..."
```

---

## Vérification

Pour vérifier que toutes les variables sont définies :

### Backend
```bash
cd backend
node -e "require('dotenv').config(); console.log(Object.keys(process.env).filter(k => !k.startsWith('npm_')).sort())"
```

### Frontend
```bash
cd frontend
node -e "require('dotenv').config({path: '.env.local'}); console.log(Object.keys(process.env).filter(k => k.startsWith('NEXT_PUBLIC_') || ['DATABASE_URL', 'NEXTAUTH_URL', 'NEXTAUTH_SECRET'].includes(k)).sort())"
```

---

## Notes Importantes

1. **Ne commitez jamais** les fichiers `.env` ou `.env.local` dans Git
2. **Utilisez des secrets différents** pour production et développement
3. **Rotez les secrets** régulièrement, surtout en cas de compromission
4. **Vérifiez les permissions** des credentials AWS (IAM policies)
5. **Testez les webhooks Stripe** avec Stripe CLI avant la production


