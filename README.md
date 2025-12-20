# AutoFlux

![License: AGPL v3](https://img.shields.io/badge/License-AGPL%20v3-blue.svg)

**AutoFlux** est une plateforme SaaS open-source pour le traitement automatisé par lots de fichiers AutoCAD DWG. Conçue pour les professionnels CAD, les entreprises d'ingénierie et les architectes qui ont besoin de convertir, extraire et traiter des fichiers DWG à grande échelle.

## Fonctionnalités

- **Traitement par lots DWG** : Convertir plusieurs fichiers DWG en formats PDF, PNG ou JPEG
- **Extraction de métadonnées** : Extraire les données et propriétés des fichiers DWG
- **Gestion de file d'attente** : Traitement en arrière-plan fiable avec mises à jour de statut en temps réel
- **Tableau de bord utilisateur** : Suivre l'historique de traitement, télécharger les résultats et gérer les modèles
- **Niveaux d'abonnement** : Modèle freemium avec options de tarification flexibles
- **Intégration API** : API RESTful pour un accès programmatique
- **Système de modèles** : Enregistrer et réutiliser les configurations de traitement

## Stack Technique

### Frontend
- **Next.js 14** - Framework React avec rendu côté serveur
- **TypeScript** - Développement avec typage fort
- **Tailwind CSS** - Style utilitaire-first
- **shadcn/ui** - Bibliothèque de composants accessibles
- **React Query** - Récupération et mise en cache des données

### Backend
- **Node.js 20** - Environnement d'exécution
- **Express.js** - Framework d'application web
- **PostgreSQL 15** - Base de données principale
- **Redis** - Cache et file d'attente
- **Bull Queue** - Système de traitement des tâches
- **Prisma** - ORM de base de données

### Infrastructure
- **VPS + Dokploy** - Orchestration de conteneurs
- **AWS S3** - Stockage de fichiers
- **ConvertAPI** - Service de conversion DWG
- **Stripe** - Traitement des paiements
- **Traefik** - Reverse proxy et terminaison SSL

## Démarrage Rapide

### Prérequis

- Node.js 20+ et npm
- PostgreSQL 15+
- Redis 7+
- Docker et Docker Compose (pour le déploiement)

### Installation

1. Cloner le dépôt :
```bash
git clone https://github.com/GuillaumeBld/AutoFlux.git
cd AutoFlux
```

2. Installer les dépendances :
```bash
npm install
```

3. Configurer les variables d'environnement :
```bash
cp .env.example .env
# Éditer .env avec votre configuration
```

4. Configurer la base de données :
```bash
npx prisma migrate dev
npx prisma generate
```

5. Démarrer le serveur de développement :
```bash
npm run dev
```

Visitez `http://localhost:3000` pour accéder à l'application.

## Déploiement

Pour le déploiement en production, consultez la [documentation de déploiement](DEPLOYMENT_VPS_DOKPLOY.md).

Déploiement rapide avec Dokploy :
```bash
curl -sSL https://your-repo/QUICKSTART_DEPLOYMENT.sh | bash
```

## Documentation

### Documentation Technique

- [Architecture](docs/ARCHITECTURE.md) - Architecture système complète
- [Schéma de Base de Données](docs/DATABASE_SCHEMA.md) - Structure PostgreSQL détaillée
- [Documentation API](docs/API_DOCUMENTATION.md) - API REST complète
- [Guide de Développement](docs/DEVELOPMENT.md) - Standards et bonnes pratiques
- [Structure du Projet](docs/PROJECT_STRUCTURE.md) - Organisation des fichiers

### Documentation de Déploiement

- [Guide de Déploiement VPS](docs/DEPLOYMENT_VPS_DOKPLOY.md) - Instructions de déploiement VPS
- [Stack Technique](docs/autocad_automation_tech_stack.md) - Détails de l'architecture technique
- [Liste de Démarrage](docs/STARTER_CHECKLIST.md) - Calendrier d'implémentation
- [Documentation Complète](docs/README_DOCUMENTATION.md) - Package de documentation complet

## Structure du Projet

```
AutoFlux/
├── frontend/          # Application Next.js
├── backend/           # Serveur API Express.js
├── workers/           # Workers de traitement des tâches
├── docs/              # Documentation complète
│   ├── ARCHITECTURE.md
│   ├── DATABASE_SCHEMA.md
│   ├── API_DOCUMENTATION.md
│   ├── DEVELOPMENT.md
│   └── PROJECT_STRUCTURE.md
├── docker-compose.yml
├── LICENSE            # Licence AGPL-3.0
└── README.md
```

Voir [Structure du Projet](docs/PROJECT_STRUCTURE.md) pour les détails complets.

## Contribution

Les contributions sont les bienvenues ! N'hésitez pas à soumettre une Pull Request. Pour les changements majeurs, veuillez d'abord ouvrir une issue pour discuter de ce que vous souhaitez modifier.

1. Forker le dépôt
2. Créer votre branche de fonctionnalité (`git checkout -b feature/MaFonctionnalite`)
3. Commiter vos changements (`git commit -m 'Ajouter MaFonctionnalite'`)
4. Pousser vers la branche (`git push origin feature/MaFonctionnalite`)
5. Ouvrir une Pull Request

## Licence

Ce projet est sous licence **GNU Affero General Public License v3.0 (AGPL-3.0)**.

Consultez le fichier [LICENSE](LICENSE) pour le texte complet de la licence.

### Que signifie AGPL-3.0 ?

L'AGPL-3.0 est une licence copyleft qui exige :
- Toute personne qui utilise ou modifie le logiciel doit rendre son code source disponible
- Si vous exécutez une version modifiée sur un serveur, vous devez fournir le code source aux utilisateurs
- Toutes les modifications doivent être publiées sous la même licence

Cela garantit que les améliorations du logiciel restent open source et disponibles à la communauté.

## Support

Pour les questions, problèmes ou demandes de fonctionnalités :
- Ouvrir une issue sur [GitHub](https://github.com/GuillaumeBld/AutoFlux/issues)
- Consulter la [documentation](README_DOCUMENTATION.md) pour des guides détaillés

## Feuille de Route

- [ ] Options avancées de traitement DWG
- [ ] Filtrage par lots de calques
- [ ] Modèles de conversion personnalisés
- [ ] Limitation de débit API et quotas
- [ ] Notifications webhook
- [ ] Support d'export multi-format

## Remerciements

- Construit avec des technologies web modernes
- Inspiré par le besoin d'outils d'automatisation CAD accessibles
- Développement axé sur la communauté

---

**AutoFlux** - Automatiser les flux de travail AutoCAD, un lot à la fois.
