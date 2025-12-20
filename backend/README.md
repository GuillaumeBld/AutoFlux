# AutoFlux Backend

Backend API pour AutoFlux - Traitement automatisé de fichiers AutoCAD DWG

## Technologies

- Node.js 20+
- Express.js
- TypeScript
- PostgreSQL (Prisma ORM)
- Redis (Bull Queue)
- Stripe (Paiements)

## Configuration

1. Copiez `.env.example` vers `.env` et configurez :
```bash
DATABASE_URL="postgresql://user:password@localhost:5432/autoflux"
REDIS_HOST="localhost"
REDIS_PORT="6379"
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
FRONTEND_URL="http://localhost:3000"
```

2. Installez les dépendances :
```bash
npm install
```

3. Générez le client Prisma :
```bash
npm run prisma:generate
```

4. Exécutez les migrations :
```bash
npm run prisma:migrate
```

## Développement

```bash
npm run dev
```

Le serveur démarre sur `http://localhost:3001`

## Tests

```bash
# Tous les tests
npm test

# Mode watch
npm run test:watch

# Avec coverage
npm run test:coverage
```

## Structure

- `src/config/` - Configuration (database, queue)
- `src/routes/` - Routes Express
- `src/services/` - Services métier
- `src/middleware/` - Middleware Express
- `prisma/` - Schéma et migrations Prisma

## API Routes

- `GET /health` - Health check
- `POST /api/jobs` - Créer un job
- `GET /api/jobs` - Lister les jobs
- `GET /api/jobs/:id` - Détails d'un job
- `POST /api/stripe/create-checkout-session` - Créer session checkout Stripe
- `POST /api/stripe/webhook` - Webhook Stripe
