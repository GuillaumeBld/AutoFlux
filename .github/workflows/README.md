# GitHub Actions Workflows

This directory contains all CI/CD workflows for the AutoCAD Automation project.

## Workflows

### `ci.yml`
Main CI workflow that runs on every push and pull request. It:
- Tests the backend with PostgreSQL and Redis
- Builds all services (backend, frontend, workers)
- Runs security audits
- Generates coverage reports

### `deploy-staging.yml`
Deploys to staging environment when code is pushed to `develop` branch.

### `deploy-production.yml`
Deploys to production environment when code is pushed to `main` branch. Requires manual confirmation for manual triggers.

### `migrate-database.yml`
Runs database migrations manually in staging or production environments.

## Setup

1. Configure GitHub Secrets (see `docs/CI_CD_PIPELINE.md`)
2. Set up Dokploy applications and get App IDs
3. Configure environment protection rules
4. Test with a small change to staging

## Usage

- **Automatic**: Push to `develop` (staging) or `main` (production)
- **Manual**: Go to Actions tab → Select workflow → Run workflow

For detailed documentation, see `docs/CI_CD_PIPELINE.md`.


