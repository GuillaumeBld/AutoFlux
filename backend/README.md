# AutoFlux Backend

API backend pour AutoFlux construit avec Express.js, TypeScript et Prisma.

## Prérequis

- Node.js 20+
- PostgreSQL 15+
- npm ou yarn

## Installation

```bash
# Installer les dépendances
npm install

# Configurer les variables d'environnement
cp .env.example .env
# Éditer .env avec vos valeurs

# Générer le client Prisma
npm run db:generate

# Appliquer les migrations
npm run db:migrate
```

## Développement

```bash
# Démarrer en mode développement (avec hot reload)
npm run dev

# Build pour la production
npm run build

# Démarrer en production
npm start
```

## Base de Données

Le backend utilise Prisma ORM avec PostgreSQL. 

Voir [prisma/README.md](./prisma/README.md) pour plus de détails sur les migrations et la configuration de la base de données.

### Déploiement Dokploy

Pour le déploiement sur Dokploy :

1. Assurez-vous que `DATABASE_URL` est configurée dans les variables d'environnement du projet Dokploy
2. Les migrations seront appliquées automatiquement via `npm run db:migrate:deploy` dans le script de build

## Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.ts      # Configuration Prisma
│   └── index.ts             # Point d'entrée (à créer)
├── prisma/
│   ├── schema.prisma        # Schéma de base de données
│   └── migrations/          # Migrations SQL
├── package.json
└── tsconfig.json
```

## Variables d'Environnement

Voir [ENV_SETUP.md](./ENV_SETUP.md) pour la documentation complète des variables d'environnement.

