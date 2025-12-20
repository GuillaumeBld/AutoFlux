# Créer le Backend AutoFlux dans Dokploy

## Étape 1 : Créer le Service Backend

1. Sur votre écran avec les services "redis", "app", et "autoflux"
2. **Cliquez sur "+ Create Service"** (bouton noir en haut à droite)

## Étape 2 : Configuration de Base

### Nom du Service
- **Name**: `autoflux-backend`

### Provider (Source du Code)

**Option A : Git Repository (Recommandé)**

1. Sélectionnez **"Github"** (ou Gitlab/Bitbucket selon où est votre repo)
2. Connectez votre compte GitHub si pas déjà fait
3. **Repository**: `GuillaumeBld/AutoFlux`
4. **Branch**: `main`
5. **Build Path**: `/backend`
   - C'est important ! Le code backend est dans le dossier `/backend` du repo

**Option B : Docker (Alternative)**

Si vous préférez utiliser Docker directement, sélectionnez "Docker" et utilisez un Dockerfile.

## Étape 3 : Build Settings

### Build Type
- Sélectionnez **"Dockerfile"** si vous avez un Dockerfile dans `/backend`
- Ou **"Nixpacks"** pour détection automatique

### Build Command (si Nixpacks)
```
npm install && npm run build
```

### Start Command
```
npm start
```

### Port
```
3001
```

## Étape 4 : Variables d'Environnement (CRITIQUE !)

Allez dans l'onglet **"Environment"** et ajoutez toutes ces variables :

### Base de Données
```bash
DATABASE_URL=postgresql://autoflux_user:votre-mot-de-passe@postgres:5432/autoflux
```
⚠️ Remplacez `votre-mot-de-passe` par le mot de passe que vous avez créé pour PostgreSQL

### Redis
```bash
REDIS_HOST=redis
REDIS_PORT=6379
REDIS_PASSWORD=
```

### Secrets JWT
```bash
NEXTAUTH_SECRET=[générez-avec: openssl rand -base64 32]
JWT_SECRET=[générez-avec: openssl rand -base64 32]
```
⚠️ Générez deux secrets différents avec la commande `openssl rand -base64 32`

### Stripe (Ajoutez quand vous avez les clés)
```bash
STRIPE_SECRET_KEY=sk_test_... ou sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRICE_ID_PRO=price_...
STRIPE_PRICE_ID_ENTERPRISE=price_...
```

### ConvertAPI (Ajoutez quand vous avez la clé)
```bash
CONVERTAPI_SECRET=votre-clé-api-convertapi
```

### AWS S3 (Ajoutez quand vous avez les credentials)
```bash
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=AKIA...
AWS_SECRET_ACCESS_KEY=votre-secret-key
AWS_S3_BUCKET_NAME=autoflux-files
```

### Serveur
```bash
PORT=3001
FRONTEND_URL=https://votre-domaine.com
NODE_ENV=production
```

## Étape 5 : Sauvegarder et Déployer

1. **Cliquez sur "Save"** pour sauvegarder toutes les variables
2. **Cliquez sur "Deploy"** dans "Deploy Settings"
3. Attendez que le build se termine (peut prendre plusieurs minutes)

## Étape 6 : Exécuter les Migrations de Base de Données

Une fois le backend déployé :

1. Cliquez sur le bouton **"Open Terminal"** dans "Deploy Settings"
2. Dans le terminal, exécutez :
```bash
cd /app
npx prisma migrate deploy
npx prisma generate
```

Vous devriez voir :
```
✅ Applied migration: 20250101000000_init
✅ Generated Prisma Client
```

## Étape 7 : Vérifier que le Backend Fonctionne

1. Allez dans l'onglet **"Logs"**
2. Vous devriez voir :
   ```
   🚀 Server running on port 3001
   📡 Environment: production
   ```

3. Testez l'endpoint health (si vous avez configuré un domaine) :
   ```bash
   curl https://api.votre-domaine.com/health
   ```
   Devrait retourner : `{"status":"ok","timestamp":"..."}`

## ✅ Checklist Backend

- [ ] Service créé avec nom `autoflux-backend`
- [ ] Repository GitHub connecté (GuillaumeBld/AutoFlux)
- [ ] Build Path configuré : `/backend`
- [ ] Port configuré : `3001`
- [ ] DATABASE_URL configuré avec le bon mot de passe
- [ ] REDIS_HOST et REDIS_PORT configurés
- [ ] NEXTAUTH_SECRET et JWT_SECRET générés et ajoutés
- [ ] Autres variables ajoutées (Stripe, AWS, ConvertAPI - peuvent être ajoutées plus tard)
- [ ] Backend déployé
- [ ] Migrations exécutées
- [ ] Backend répond au /health

---

## ❓ Variables Optionnelles pour Plus Tard

Ces variables peuvent être ajoutées plus tard quand vous aurez les credentials :

- Stripe (pour les paiements)
- AWS S3 (pour l'upload de fichiers)
- ConvertAPI (pour la conversion DWG)

Pour l'instant, le backend peut démarrer sans ces variables, mais certaines fonctionnalités ne fonctionneront pas jusqu'à ce qu'elles soient configurées.


