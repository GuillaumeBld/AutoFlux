# Guide de Configuration Dokploy - AutoFlux

## Vue d'ensemble

Ce guide vous aidera à configurer AutoFlux sur Dokploy avec toutes les variables d'environnement nécessaires et la création de la base de données.

---

## Étape 1 : Créer la Base de Données PostgreSQL

### Option A : PostgreSQL via Dokploy

1. Dans Dokploy, allez dans **Databases**
2. Cliquez sur **Add Database**
3. Choisissez **PostgreSQL**
4. Configurez :
   - **Database Name**: `autoflux`
   - **Username**: `autoflux_user`
   - **Password**: (générez un mot de passe fort)
   - Notez ces informations, vous en aurez besoin pour `DATABASE_URL`

### Option B : PostgreSQL externe

Si vous avez déjà un serveur PostgreSQL :

1. Connectez-vous à votre serveur PostgreSQL
2. Créez la base de données :
```sql
CREATE DATABASE autoflux;
CREATE USER autoflux_user WITH ENCRYPTED PASSWORD 'your_strong_password';
GRANT ALL PRIVILEGES ON DATABASE autoflux TO autoflux_user;
```

3. Le `DATABASE_URL` sera au format :
```
postgresql://autoflux_user:your_strong_password@hostname:5432/autoflux
```

---

## Étape 2 : Configurer Redis

### Option A : Redis via Docker dans Dokploy

1. Dans Dokploy, créez une nouvelle application
2. Utilisez l'image : `redis:7-alpine`
3. Configurez le port : `6379`
4. Notez l'hostname interne (ex: `redis:6379`)

### Option B : Redis externe

Si vous avez un serveur Redis externe, utilisez son hostname et port.

---

## Étape 3 : Variables d'Environnement Backend

Créez une nouvelle application **Backend** dans Dokploy et configurez ces variables :

### Base de Données
```bash
DATABASE_URL="postgresql://autoflux_user:your_password@postgres-host:5432/autoflux"
```
⚠️ Remplacez `postgres-host` par l'hostname de votre PostgreSQL dans Dokploy

### Redis
```bash
REDIS_HOST="redis"
REDIS_PORT="6379"
REDIS_PASSWORD=""
```
⚠️ Si Redis est externe, ajustez `REDIS_HOST` et ajoutez `REDIS_PASSWORD` si nécessaire

### JWT & NextAuth
```bash
NEXTAUTH_SECRET="generate-a-random-secret-here-min-32-chars"
JWT_SECRET="generate-another-random-secret-here-min-32-chars"
```
💡 Pour générer des secrets : `openssl rand -base64 32`

### Stripe
```bash
STRIPE_SECRET_KEY="sk_live_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
STRIPE_PRICE_ID_PRO="price_..."
STRIPE_PRICE_ID_ENTERPRISE="price_..."
```
📝 Obtenez ces valeurs depuis votre dashboard Stripe

### Serveur
```bash
PORT=3001
FRONTEND_URL="https://yourdomain.com"
NODE_ENV="production"
```

### ConvertAPI
```bash
CONVERTAPI_SECRET="your-convertapi-secret-key"
```
📝 Obtenez votre clé depuis https://www.convertapi.com/

### AWS S3
```bash
AWS_REGION="us-east-1"
AWS_ACCESS_KEY_ID="your-aws-access-key"
AWS_SECRET_ACCESS_KEY="your-aws-secret-key"
AWS_S3_BUCKET_NAME="autoflux-files"
```
📝 Créez un bucket S3 et des credentials IAM dans AWS Console

---

## Étape 4 : Variables d'Environnement Frontend

Créez une nouvelle application **Frontend (Next.js)** dans Dokploy :

### Base de Données
```bash
DATABASE_URL="postgresql://autoflux_user:your_password@postgres-host:5432/autoflux"
```
⚠️ Même URL que pour le backend

### NextAuth
```bash
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="same-secret-as-backend"
```
⚠️ Utilisez le même `NEXTAUTH_SECRET` que le backend

### Google OAuth (optionnel mais recommandé)
```bash
GOOGLE_CLIENT_ID="your-google-client-id.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
```
📝 Créez OAuth credentials dans Google Cloud Console

### API URLs
```bash
NEXT_PUBLIC_API_URL="https://api.yourdomain.com"
BACKEND_URL="https://api.yourdomain.com"
```
⚠️ Ajustez selon votre configuration de domaines

### Stripe (Public)
```bash
STRIPE_SECRET_KEY="sk_live_..."
NEXT_PUBLIC_STRIPE_PRICE_ID_PRO="price_..."
NEXT_PUBLIC_STRIPE_PRICE_ID_ENTERPRISE="price_..."
```
⚠️ Les `NEXT_PUBLIC_*` sont exposés côté client

---

## Étape 5 : Variables d'Environnement Worker

Créez une nouvelle application **Worker** dans Dokploy :

Copiez **TOUTES** les mêmes variables que le backend :
- `DATABASE_URL`
- `REDIS_HOST`, `REDIS_PORT`, `REDIS_PASSWORD`
- `AWS_REGION`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_S3_BUCKET_NAME`
- `CONVERTAPI_SECRET`
- `NODE_ENV="production"`

---

## Étape 6 : Exécuter les Migrations de Base de Données

### Méthode 1 : Via Dokploy (recommandé)

1. Dans l'application Backend, allez dans **Shell/Terminal**
2. Exécutez :
```bash
cd /app
npx prisma migrate deploy
npx prisma generate
```

### Méthode 2 : Via votre machine locale

1. Clonez le repo
2. Créez un fichier `.env` avec votre `DATABASE_URL`
3. Exécutez :
```bash
cd backend
npm install
npx prisma migrate deploy
npx prisma generate
```

---

## Étape 7 : Configuration Dockerfile (si nécessaire)

### Backend Dockerfile
Assurez-vous que votre backend a un Dockerfile ou utilisez celui-ci :

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3001
CMD ["npm", "start"]
```

### Frontend Dockerfile
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

---

## Étape 8 : Vérification Post-Déploiement

### 1. Vérifier le Backend
```bash
curl https://api.yourdomain.com/health
# Devrait retourner: {"status":"ok","timestamp":"..."}
```

### 2. Vérifier le Frontend
- Visitez `https://yourdomain.com`
- Devrait afficher la page d'accueil

### 3. Tester l'Authentification
- Essayez de créer un compte
- Essayez de vous connecter

### 4. Vérifier la Base de Données
```bash
# Dans le shell backend
npx prisma studio
# Devrait ouvrir Prisma Studio sur le port configuré
```

---

## Checklist Complète

- [ ] PostgreSQL créé et accessible
- [ ] Redis créé et accessible
- [ ] Bucket S3 créé avec bonnes permissions IAM
- [ ] Compte Stripe configuré avec produits/prix
- [ ] Compte ConvertAPI avec clé API
- [ ] Google OAuth configuré (optionnel)
- [ ] Toutes les variables d'environnement backend configurées
- [ ] Toutes les variables d'environnement frontend configurées
- [ ] Toutes les variables d'environnement worker configurées
- [ ] Migrations de base de données exécutées
- [ ] Backend accessible et répond au /health
- [ ] Frontend accessible
- [ ] Worker en cours d'exécution
- [ ] Test d'upload de fichier fonctionne
- [ ] Test de création de job fonctionne

---

## Dépannage

### Erreur de connexion à la base de données
- Vérifiez que `DATABASE_URL` est correct
- Vérifiez que PostgreSQL est accessible depuis le backend
- Vérifiez les logs PostgreSQL

### Erreur Redis
- Vérifiez que Redis est démarré
- Vérifiez `REDIS_HOST` et `REDIS_PORT`
- Testez la connexion : `redis-cli -h REDIS_HOST -p REDIS_PORT ping`

### Erreur S3
- Vérifiez les credentials AWS
- Vérifiez que le bucket existe
- Vérifiez les permissions IAM

### Frontend ne charge pas
- Vérifiez que `NEXTAUTH_URL` correspond à votre domaine
- Vérifiez les logs du frontend
- Vérifiez que le backend est accessible depuis le frontend

---

## Support

Pour plus d'aide, consultez :
- [Documentation Dokploy](https://dokploy.com/docs)
- [Documentation Prisma](https://www.prisma.io/docs)
- Fichier `docs/DEPLOYMENT.md` pour plus de détails


