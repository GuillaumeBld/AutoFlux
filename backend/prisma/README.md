# Prisma Schema et Migrations

## Configuration

Le schéma Prisma lit automatiquement `DATABASE_URL` depuis les variables d'environnement.

### Développement Local

1. Créer un fichier `.env` dans le dossier `backend/` :
```env
DATABASE_URL="postgresql://user:password@localhost:5432/autoflux_dev"
```

2. Créer la base de données :
```bash
createdb autoflux_dev
```

3. Appliquer les migrations :
```bash
npm run db:migrate
```

### Déploiement Dokploy

Pour Dokploy, la variable `DATABASE_URL` sera automatiquement injectée depuis la configuration Dokploy. 

**Important** : Assurez-vous que `DATABASE_URL` est définie dans les variables d'environnement du projet Dokploy.

Pour appliquer les migrations lors du déploiement :
```bash
npm run db:migrate:deploy
```

## Commandes Utiles

```bash
# Générer le client Prisma
npm run db:generate

# Créer une nouvelle migration
npm run db:migrate

# Appliquer les migrations en production
npm run db:migrate:deploy

# Ouvrir Prisma Studio (interface graphique)
npm run db:studio

# Push le schéma vers la DB (dev uniquement)
npm run db:push
```

## Structure du Schéma

Le schéma définit 7 modèles principaux :
- `User` - Utilisateurs
- `Job` - Jobs de traitement
- `File` - Métadonnées des fichiers
- `Subscription` - Abonnements Stripe
- `Template` - Modèles réutilisables
- `AuditLog` - Logs d'audit
- `ApiKey` - Clés API (Phase 2)

Voir `schema.prisma` pour les détails complets.


