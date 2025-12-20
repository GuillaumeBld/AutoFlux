# Guide Étape par Étape - Configuration AutoFlux sur Dokploy

Ce guide vous accompagne pas à pas pour configurer AutoFlux sur votre instance Dokploy.

---

## 📋 PRÉPARATION : Services Externes Requis

Avant de commencer, assurez-vous d'avoir :

1. ✅ **Compte AWS** avec accès S3
2. ✅ **Compte Stripe** (mode test ou production)
3. ✅ **Compte ConvertAPI**
4. ✅ **Compte Google Cloud** (pour OAuth - optionnel)

---

## ÉTAPE 1 : Créer la Base de Données PostgreSQL

### 1.1 Dans Dokploy Dashboard

1. Allez dans votre projet : `https://dokploy.qualiaai.fr/dashboard/project/epBUA46jgCTbI4xqJm1Tr`
2. Cliquez sur **"Databases"** dans le menu de gauche
3. Cliquez sur **"+ Add Database"** ou **"Create Database"**
4. Sélectionnez **PostgreSQL**

### 1.2 Configuration PostgreSQL

Remplissez le formulaire :

- **Database Name**: `autoflux`
- **Username**: `autoflux_user`
- **Password**: Cliquez sur "Generate" ou créez un mot de passe fort (minimum 16 caractères)
- **Version**: PostgreSQL 15 ou supérieur (recommandé)

⚠️ **IMPORTANT** : Notez ces informations quelque part :
- Database Name : `autoflux`
- Username : `autoflux_user`
- Password : `[votre-mot-de-passe]`
- Hostname : `postgres` (généralement)

### 1.3 Récupérer l'URL de Connexion

Une fois créé, Dokploy affiche l'URL de connexion ou vous pouvez la construire :

```
postgresql://autoflux_user:votre-mot-de-passe@postgres:5432/autoflux
```

**Notez cette URL, vous en aurez besoin !**

---

## ÉTAPE 2 : Créer le Service Redis

### 2.1 Créer Redis

1. Dans Dokploy, allez dans **"Services"** ou **"Applications"**
2. Cliquez sur **"+ Add Service"** ou **"Create Application"**
3. Sélectionnez **"Database"** ou **"Redis"**

### 2.2 Configuration Redis

- **Name**: `redis` (ou `autoflux-redis`)
- **Image**: `redis:7-alpine`
- **Port**: `6379`

⚠️ Notez le hostname interne (probablement `redis`)

---

## ÉTAPE 3 : Créer l'Application Backend

### 3.1 Créer l'Application

1. Dans Dokploy, cliquez sur **"+ Add Service"** ou **"Create Application"**
2. Sélectionnez **"Application"** ou **"Node.js"**
3. Nommez-la : `autoflux-backend`

### 3.2 Configuration Git (si vous utilisez Git)

- **Git Repository**: `https://github.com/GuillaumeBld/AutoFlux.git`
- **Branch**: `main`
- **Build Path**: `/backend`
- **Build Command**: `npm install && npm run build`
- **Start Command**: `npm start`
- **Port**: `3001`

### 3.3 Configuration Dockerfile (Alternative)

Si vous n'utilisez pas Git, créez un Dockerfile dans le dossier `backend/` :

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

### 3.4 Variables d'Environnement Backend

Dans l'onglet **"Environment Variables"** de votre application backend, ajoutez :

#### Base de Données
```bash
DATABASE_URL=postgresql://autoflux_user:votre-mot-de-passe@postgres:5432/autoflux
```

#### Redis
```bash
REDIS_HOST=redis
REDIS_PORT=6379
REDIS_PASSWORD=
```

#### Secrets JWT (Générez-les maintenant)
Ouvrez un terminal et exécutez :
```bash
openssl rand -base64 32
```
Exécutez cette commande **deux fois** pour générer deux secrets différents.

```bash
NEXTAUTH_SECRET=[premier-secret-généré]
JWT_SECRET=[deuxième-secret-généré]
```

#### Stripe
Récupérez depuis votre dashboard Stripe (https://dashboard.stripe.com) :

```bash
STRIPE_SECRET_KEY=sk_live_... (ou sk_test_... pour le test)
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRICE_ID_PRO=price_... (créez un produit dans Stripe d'abord)
STRIPE_PRICE_ID_ENTERPRISE=price_... (optionnel)
```

#### ConvertAPI
Depuis https://www.convertapi.com/a :

```bash
CONVERTAPI_SECRET=votre-clé-api-convertapi
```

#### AWS S3
Depuis AWS Console (créer un bucket S3 et des credentials IAM) :

```bash
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=AKIA...
AWS_SECRET_ACCESS_KEY=votre-secret-key
AWS_S3_BUCKET_NAME=autoflux-files
```

#### Serveur
```bash
PORT=3001
FRONTEND_URL=https://votre-domaine.com
NODE_ENV=production
```

### 3.5 Déployer le Backend

1. Cliquez sur **"Deploy"** ou **"Save"**
2. Attendez que le build se termine
3. Vérifiez les logs pour voir s'il démarre correctement

---

## ÉTAPE 4 : Exécuter les Migrations de Base de Données

### 4.1 Via Terminal Dokploy

1. Dans votre application backend, allez dans l'onglet **"Terminal"** ou **"Shell"**
2. Ou utilisez **"Exec"** dans Dokploy
3. Exécutez ces commandes :

```bash
cd /app
npx prisma migrate deploy
npx prisma generate
```

### 4.2 Vérifier

Si tout fonctionne, vous devriez voir :
```
✅ Applied migration: 20250101000000_init
✅ Generated Prisma Client
```

---

## ÉTAPE 5 : Créer l'Application Frontend

### 5.1 Créer l'Application

1. Créez une nouvelle application dans Dokploy
2. Nommez-la : `autoflux-frontend`

### 5.2 Configuration Git

- **Git Repository**: `https://github.com/GuillaumeBld/AutoFlux.git`
- **Branch**: `main`
- **Build Path**: `/frontend`
- **Build Command**: `npm install && npm run build`
- **Start Command**: `npm start`
- **Port**: `3000`

### 5.3 Variables d'Environnement Frontend

#### Base de Données
```bash
DATABASE_URL=postgresql://autoflux_user:votre-mot-de-passe@postgres:5432/autoflux
```

#### NextAuth
```bash
NEXTAUTH_URL=https://votre-domaine.com
NEXTAUTH_SECRET=[même-secret-que-backend-NEXTAUTH_SECRET]
```

#### Google OAuth (Optionnel)
Depuis Google Cloud Console :

```bash
GOOGLE_CLIENT_ID=xxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=votre-client-secret
```

#### API URLs
```bash
NEXT_PUBLIC_API_URL=https://api.votre-domaine.com
BACKEND_URL=https://api.votre-domaine.com
```

#### Stripe
```bash
STRIPE_SECRET_KEY=sk_live_... (même que backend)
NEXT_PUBLIC_STRIPE_PRICE_ID_PRO=price_... (même que backend)
NEXT_PUBLIC_STRIPE_PRICE_ID_ENTERPRISE=price_... (optionnel)
```

### 5.4 Déployer le Frontend

1. Cliquez sur **"Deploy"**
2. Attendez le build

---

## ÉTAPE 6 : Créer l'Application Worker

### 6.1 Créer l'Application Worker

1. Créez une nouvelle application : `autoflux-worker`

### 6.2 Configuration Git

- **Git Repository**: `https://github.com/GuillaumeBld/AutoFlux.git`
- **Branch**: `main`
- **Build Path**: `/workers`
- **Build Command**: `npm install && npm run build`
- **Start Command**: `npm start`
- **Port**: (pas nécessaire pour un worker)

### 6.3 Variables d'Environnement Worker

**Copiez TOUTES les variables du backend** :
- Toutes les variables AWS S3
- Toutes les variables ConvertAPI
- DATABASE_URL
- REDIS_HOST, REDIS_PORT
- AWS_REGION, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_S3_BUCKET_NAME
- CONVERTAPI_SECRET
- NODE_ENV=production

### 6.4 Déployer le Worker

1. Cliquez sur **"Deploy"**

---

## ÉTAPE 7 : Configuration des Domaines (si nécessaire)

### 7.1 Backend Domain

1. Dans votre application backend, allez dans **"Settings"** → **"Domains"**
2. Ajoutez un domaine : `api.votre-domaine.com`
3. Configurez le DNS pour pointer vers votre serveur Dokploy

### 7.2 Frontend Domain

1. Dans votre application frontend, allez dans **"Settings"** → **"Domains"**
2. Ajoutez un domaine : `votre-domaine.com`
3. Configurez le DNS

---

## ÉTAPE 8 : Vérification

### 8.1 Vérifier le Backend

```bash
curl https://api.votre-domaine.com/health
```

Devrait retourner :
```json
{"status":"ok","timestamp":"2025-01-..."}
```

### 8.2 Vérifier le Frontend

1. Visitez `https://votre-domaine.com`
2. Vous devriez voir la page d'accueil AutoFlux

### 8.3 Tester l'Authentification

1. Cliquez sur "Inscription" ou "Login"
2. Créez un compte de test
3. Essayez de vous connecter

### 8.4 Vérifier les Logs

Dans chaque application, vérifiez les logs :
- Backend : pas d'erreurs
- Frontend : pas d'erreurs
- Worker : devrait afficher "Job worker ready"

---

## ÉTAPE 9 : Configuration Stripe Webhook

### 9.1 Dans Stripe Dashboard

1. Allez dans **Developers** → **Webhooks**
2. Cliquez sur **"+ Add endpoint"**
3. URL : `https://api.votre-domaine.com/api/stripe/webhook`
4. Sélectionnez les événements :
   - `checkout.session.completed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
5. Copiez le **Signing secret** (commence par `whsec_`)
6. Ajoutez-le dans vos variables d'environnement backend : `STRIPE_WEBHOOK_SECRET`

### 9.2 Redéployer le Backend

Redéployez pour que les nouvelles variables soient prises en compte.

---

## 🎉 Félicitations !

Votre application AutoFlux devrait maintenant être déployée et fonctionnelle !

---

## 📝 Checklist Complète

- [ ] PostgreSQL créé et accessible
- [ ] Redis créé et accessible
- [ ] Bucket S3 créé avec permissions IAM
- [ ] Compte Stripe configuré
- [ ] Compte ConvertAPI configuré
- [ ] Backend déployé avec toutes les variables
- [ ] Migrations de base de données exécutées
- [ ] Frontend déployé avec toutes les variables
- [ ] Worker déployé avec toutes les variables
- [ ] Domaines configurés (si applicable)
- [ ] Backend répond au /health
- [ ] Frontend accessible
- [ ] Webhook Stripe configuré

---

## ❗ Problèmes Courants

### Backend ne démarre pas
- Vérifiez que `DATABASE_URL` est correct
- Vérifiez les logs dans Dokploy
- Vérifiez que PostgreSQL est accessible

### Frontend erreur 500
- Vérifiez que `DATABASE_URL` est configuré
- Vérifiez que `NEXTAUTH_SECRET` correspond au backend
- Vérifiez les logs

### Worker ne traite pas les jobs
- Vérifiez que Redis est accessible
- Vérifiez que `REDIS_HOST` est correct
- Vérifiez les logs du worker

### Erreur S3
- Vérifiez les credentials AWS
- Vérifiez que le bucket existe
- Vérifiez les permissions IAM

---

## 📞 Besoin d'Aide ?

Consultez les logs dans Dokploy pour plus de détails sur les erreurs.


