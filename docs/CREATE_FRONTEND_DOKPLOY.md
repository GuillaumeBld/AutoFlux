# Déployer le Frontend dans Dokploy

## Configuration Rapide

### 1. Créer l'Application

**Applications** → **Add Application** :

- **Name**: `autoflux-frontend`
- **Repository**: `github.com/GuillaumeBld/AutoFlux.git`
- **Branch**: `main`
- **Root Directory**: `frontend`
- **Build Command**: `npm run build`
- **Start Command**: `npm run start`
- **Port**: `3000`

### 2. Variables d'Environnement Minimales

Dans **Environment Variables**, ajoutez :

```env
# NextAuth (OBLIGATOIRE)
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=même-secret-que-backend

# Database (pour API routes Next.js)
DATABASE_URL=postgresql://user:password@postgres-host:5432/autoflux

# Backend API (utiliser le nom du service backend)
NEXT_PUBLIC_API_URL=http://autoflux-backend:3001
BACKEND_URL=http://autoflux-backend:3001
```

### 3. Notes Importantes

- **NEXTAUTH_SECRET** : Utilisez le même secret que le backend
- **NEXT_PUBLIC_API_URL** : Utilisez le nom du service backend (`autoflux-backend`) pour la communication interne Docker
- **DATABASE_URL** : Même base de données que le backend

### 4. Déployer

1. Cliquez sur **"Deploy"**
2. Attendez la fin du build
3. Vérifiez les logs

### 5. Vérification

Le frontend devrait démarrer sur le port 3000.

## Variables Optionnelles (Plus Tard)

- `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` (OAuth Google)
- `STRIPE_SECRET_KEY` (pour les webhooks)
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` (pour Stripe côté client)
