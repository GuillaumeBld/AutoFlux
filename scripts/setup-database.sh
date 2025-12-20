#!/bin/bash

# Script de configuration de base de données pour AutoFlux
# Usage: ./scripts/setup-database.sh

set -e

echo "🚀 Configuration de la base de données AutoFlux"
echo ""

# Vérifier si DATABASE_URL est défini
if [ -z "$DATABASE_URL" ]; then
    echo "❌ Erreur: DATABASE_URL n'est pas défini"
    echo "Définissez DATABASE_URL avant d'exécuter ce script"
    echo "Exemple: export DATABASE_URL='postgresql://user:password@host:5432/autoflux'"
    exit 1
fi

echo "📦 Installation des dépendances..."
cd backend
npm install

echo ""
echo "🔄 Génération du client Prisma..."
npx prisma generate

echo ""
echo "📊 Exécution des migrations..."
npx prisma migrate deploy

echo ""
echo "✅ Base de données configurée avec succès!"
echo ""
echo "Pour ouvrir Prisma Studio:"
echo "  cd backend && npx prisma studio"


