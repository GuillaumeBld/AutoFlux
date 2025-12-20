# Guide de Déploiement AutoFlux

## Prérequis

- Node.js 20+
- PostgreSQL 15+
- Redis 6+
- Compte AWS avec S3 configuré
- Compte Stripe (pour les paiements)
- Compte ConvertAPI (pour conversion DWG)

## Variables d'environnement

### Backend (.env)

```bash
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/autoflux"

# Redis
REDIS_HOST="localhost"
REDIS_PORT="6379"
REDIS_PASSWORD=""

# JWT
JWT_SECRET="your-secret-key"
NEXTAUTH_SECRET="your-nextauth-secret"

# Stripe
STRIPE_SECRET_KEY="sk_live_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
STRIPE_PRICE_ID_PRO="price_..."
STRIPE_PRICE_ID_ENTERPRISE="price_..."

# Server
PORT=3001
FRONTEND_URL="https://yourdomain.com"
NODE_ENV="production"

# ConvertAPI
CONVERTAPI_SECRET="your-convertapi-secret"

# AWS S3
AWS_REGION="us-east-1"
AWS_ACCESS_KEY_ID="your-aws-access-key"
AWS_SECRET_ACCESS_KEY="your-aws-secret-key"
AWS_S3_BUCKET_NAME="autoflux-files"
```

### Frontend (.env.local)

```bash
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/autoflux"

# NextAuth
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="your-nextauth-secret"

# Google OAuth
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# API
NEXT_PUBLIC_API_URL="https://api.yourdomain.com"
BACKEND_URL="https://api.yourdomain.com"

# Stripe
STRIPE_SECRET_KEY="sk_live_..."
NEXT_PUBLIC_STRIPE_PRICE_ID_PRO="price_..."
NEXT_PUBLIC_STRIPE_PRICE_ID_ENTERPRISE="price_..."
```

## Déploiement avec Dokploy

1. **Préparer le serveur**
   - Installer Docker et Dokploy
   - Configurer le domaine et SSL

2. **Base de données PostgreSQL**
   - Créer la base de données
   - Exécuter les migrations Prisma

3. **Redis**
   - Lancer Redis (Docker ou service système)

4. **Backend**
   - Créer une nouvelle application dans Dokploy
   - Configurer les variables d'environnement
   - Build command: `npm install && npm run build`
   - Start command: `npm start`
   - Port: 3001

5. **Frontend**
   - Créer une nouvelle application Next.js dans Dokploy
   - Configurer les variables d'environnement
   - Build command: `npm install && npm run build`
   - Start command: `npm start`
   - Port: 3000

6. **Worker**
   - Créer une nouvelle application Worker dans Dokploy
   - Configurer les mêmes variables d'environnement que backend
   - Build command: `npm install && npm run build`
   - Start command: `npm start`

## Migration de base de données

```bash
cd backend
npx prisma migrate deploy
npx prisma generate
```

## Vérification

1. Vérifier que le backend répond: `curl https://api.yourdomain.com/health`
2. Vérifier que le frontend charge
3. Tester l'authentification
4. Tester l'upload d'un fichier
5. Vérifier que les jobs sont traités

## Monitoring

- Vérifier les logs dans Dokploy
- Surveiller l'utilisation S3
- Monitorer Redis et PostgreSQL
- Vérifier les erreurs Stripe webhooks

## Maintenance

- Backup quotidien de la base de données
- Rotation des logs
- Mise à jour des dépendances
- Surveillance des coûts AWS/ConvertAPI


