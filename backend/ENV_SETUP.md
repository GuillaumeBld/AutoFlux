# Configuration des Variables d'Environnement

## Fichier .env

Créez un fichier `.env` dans le dossier `backend/` avec le contenu suivant :

```env
# Database
# For local development: postgresql://user:password@localhost:5432/autoflux_dev
# For Dokploy: Use the DATABASE_URL environment variable from Dokploy
DATABASE_URL="postgresql://user:password@localhost:5432/autoflux_dev"

# Application
NODE_ENV=development
PORT=3001

# Redis (optional for now)
REDIS_HOST=localhost
REDIS_PORT=6379
```

## Déploiement Dokploy

Pour le déploiement sur Dokploy, la variable `DATABASE_URL` sera automatiquement injectée depuis la configuration Dokploy. Assurez-vous que :

1. La base de données PostgreSQL est configurée dans Dokploy
2. La variable d'environnement `DATABASE_URL` est définie dans les paramètres du projet Dokploy
3. Le format de la connection string est : `postgresql://user:password@host:port/database`

Prisma lira automatiquement cette variable depuis `process.env.DATABASE_URL` comme défini dans `schema.prisma`.


