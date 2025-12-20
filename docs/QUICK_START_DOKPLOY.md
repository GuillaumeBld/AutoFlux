# 🚀 Quick Start - Configuration Dokploy

Guide rapide pour démarrer avec Dokploy.

## ✅ Oui, vous devez créer une base de données

**Étape 1 : Créer PostgreSQL**
- Dans Dokploy → **Databases** → **Add Database** → **PostgreSQL**
- Nom : `autoflux`
- User : `autoflux_user`
- Password : générez un mot de passe fort
- Notez l'hostname (ex: `postgres:5432`)

## 📋 Variables d'Environnement Essentielles

### Pour Backend, Frontend ET Worker :

**1. Base de données (OBLIGATOIRE)**
```
DATABASE_URL="postgresql://autoflux_user:votre_password@postgres:5432/autoflux"
```

**2. Secrets d'authentification (OBLIGATOIRE)**
Générez deux secrets aléatoires :
```bash
openssl rand -base64 32  # Pour NEXTAUTH_SECRET
openssl rand -base64 32  # Pour JWT_SECRET
```

**3. Redis (OBLIGATOIRE)**
```
REDIS_HOST="redis"
REDIS_PORT="6379"
```

### Backend uniquement :

**4. AWS S3 (OBLIGATOIRE pour upload fichiers)**
```
AWS_REGION="us-east-1"
AWS_ACCESS_KEY_ID="votre-access-key"
AWS_SECRET_ACCESS_KEY="votre-secret-key"
AWS_S3_BUCKET_NAME="autoflux-files"
```

**5. ConvertAPI (OBLIGATOIRE pour conversion DWG)**
```
CONVERTAPI_SECRET="votre-clé-api-convertapi"
```

**6. Stripe (OBLIGATOIRE pour paiements)**
```
STRIPE_SECRET_KEY="sk_live_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
STRIPE_PRICE_ID_PRO="price_..."
STRIPE_PRICE_ID_ENTERPRISE="price_..."
```

**7. Frontend URL**
```
FRONTEND_URL="https://votre-domaine.com"
```

### Frontend uniquement :

**8. NextAuth**
```
NEXTAUTH_URL="https://votre-domaine.com"
NEXTAUTH_SECRET="même-secret-que-backend"
```

**9. API URL**
```
NEXT_PUBLIC_API_URL="https://api.votre-domaine.com"
BACKEND_URL="https://api.votre-domaine.com"
```

**10. Google OAuth (Optionnel)**
```
GOOGLE_CLIENT_ID="..."
GOOGLE_CLIENT_SECRET="..."
```

## 🔄 Après la Configuration

**1. Exécuter les migrations :**
```bash
# Dans le terminal backend sur Dokploy
cd /app
npx prisma migrate deploy
npx prisma generate
```

**2. Vérifier que tout fonctionne :**
- Backend : `curl https://api.votre-domaine.com/health`
- Frontend : visitez `https://votre-domaine.com`

## 📚 Documentation Complète

Pour plus de détails, consultez :
- `docs/DOKPLOY_SETUP.md` - Guide complet étape par étape
- `docs/ENV_VARIABLES_REFERENCE.md` - Référence complète des variables
- `docs/DEPLOYMENT.md` - Guide de déploiement général

## ❓ Besoin d'Aide ?

Vérifiez les logs dans Dokploy pour diagnostiquer les erreurs.


