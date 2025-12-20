# CI/CD Pipeline Documentation

## Overview

This project uses GitHub Actions for continuous integration and continuous deployment. The pipeline automates testing, building, and deploying the backend, frontend, and worker services to staging and production environments via Dokploy.

## Workflow Structure

### 1. CI Workflow (`ci.yml`)

**Triggers:**
- Push to `main` or `develop` branches
- Pull requests to `main` or `develop` branches

**Jobs:**
- **Backend**: Runs tests with PostgreSQL and Redis services, generates coverage reports, builds the backend
- **Frontend**: Runs type checking, linting, and builds the Next.js frontend
- **Workers**: Builds the worker service
- **Security**: Runs npm audit on all services

**Key Features:**
- Uses PostgreSQL 15 and Redis 7 as service containers for testing
- Generates Prisma client before running tests
- Runs database migrations in test environment
- Uploads build artifacts for later use
- Uploads coverage reports to Codecov

### 2. Staging Deployment (`deploy-staging.yml`)

**Triggers:**
- Push to `develop` branch (automatic)
- Manual workflow dispatch with optional test skipping

**Jobs:**
1. **CI Checks**: Runs the CI workflow first (unless skipped)
2. **Deploy Backend**: Triggers Dokploy deployment for backend service
3. **Deploy Frontend**: Triggers Dokploy deployment for frontend service
4. **Deploy Workers**: Triggers Dokploy deployment for worker service
5. **Health Check**: Verifies backend and frontend are accessible
6. **Notify**: Creates deployment summary

**Environment:** `staging`

### 3. Production Deployment (`deploy-production.yml`)

**Triggers:**
- Push to `main` branch (automatic)
- Manual workflow dispatch with confirmation required

**Jobs:**
1. **Validate**: Ensures manual deployments require "deploy" confirmation
2. **CI Checks**: Runs the CI workflow first (unless skipped)
3. **Deploy Backend**: Triggers Dokploy deployment for backend service
4. **Deploy Frontend**: Triggers Dokploy deployment for frontend service
5. **Deploy Workers**: Triggers Dokploy deployment for worker service
6. **Health Check**: Verifies backend and frontend are healthy (fails if unhealthy)
7. **Notify**: Creates deployment summary

**Environment:** `production`

**Safety Features:**
- Requires manual confirmation for workflow dispatch
- Health checks must pass or deployment fails
- All CI checks must pass before deployment

### 4. Database Migrations (`migrate-database.yml`)

**Triggers:**
- Manual workflow dispatch only

**Inputs:**
- `environment`: Choose `staging` or `production`
- `confirm`: Must type "migrate" to confirm

**Jobs:**
1. **Validate**: Ensures confirmation is provided
2. **Migrate**: Runs Prisma migrations in the selected environment

**Safety Features:**
- Manual trigger only
- Requires explicit confirmation
- Uses environment-specific secrets

## GitHub Secrets Configuration

### Required Secrets

#### Dokploy Configuration
```
DOKPLOY_API_URL=https://dokploy.your-domain.com
```

#### Staging Environment
```
DOKPLOY_STAGING_TOKEN=<token-from-dokploy-dashboard>
DOKPLOY_BACKEND_STAGING_APP_ID=<app-id-from-dokploy>
DOKPLOY_FRONTEND_STAGING_APP_ID=<app-id-from-dokploy>
DOKPLOY_WORKERS_STAGING_APP_ID=<app-id-from-dokploy>
STAGING_BACKEND_URL=https://api-staging.your-domain.com
STAGING_FRONTEND_URL=https://staging.your-domain.com
STAGING_DATABASE_URL=postgresql://user:pass@host:5432/db
```

#### Production Environment
```
DOKPLOY_PRODUCTION_TOKEN=<token-from-dokploy-dashboard>
DOKPLOY_BACKEND_PRODUCTION_APP_ID=<app-id-from-dokploy>
DOKPLOY_FRONTEND_PRODUCTION_APP_ID=<app-id-from-dokploy>
DOKPLOY_WORKERS_PRODUCTION_APP_ID=<app-id-from-dokploy>
PRODUCTION_BACKEND_URL=https://api.your-domain.com
PRODUCTION_FRONTEND_URL=https://your-domain.com
PRODUCTION_DATABASE_URL=postgresql://user:pass@host:5432/db
```

### How to Get Dokploy Tokens and App IDs

1. **API Token:**
   - Log into Dokploy dashboard
   - Go to **Account → API Tokens**
   - Create a new token with appropriate permissions
   - Copy the token to GitHub secrets

2. **App IDs:**
   - In Dokploy dashboard, open your application
   - The App ID is visible in the URL or application details
   - Format: Usually a UUID or numeric ID

## Environment Protection Rules

### Staging Environment
- No approval required
- Automatic deployment on push to `develop`
- Can skip tests with manual dispatch

### Production Environment
- **Recommended:** Require approval for manual deployments
- Automatic deployment on push to `main` (after CI passes)
- Health checks must pass
- Cannot skip tests in automatic deployments

**To set up approval:**
1. Go to GitHub repository → Settings → Environments
2. Create/Edit `production` environment
3. Add required reviewers
4. Configure deployment branches (only `main`)

## Workflow Usage

### Automatic Deployments

**Staging:**
```bash
# Push to develop branch
git checkout develop
git push origin develop
# Staging deployment triggers automatically
```

**Production:**
```bash
# Push to main branch
git checkout main
git push origin main
# Production deployment triggers automatically after CI passes
```

### Manual Deployments

**Staging:**
1. Go to GitHub Actions → Deploy to Staging
2. Click "Run workflow"
3. Optionally check "Skip tests"
4. Click "Run workflow"

**Production:**
1. Go to GitHub Actions → Deploy to Production
2. Click "Run workflow"
3. Type "deploy" in the confirmation field
4. Optionally check "Skip tests"
5. Click "Run workflow"

### Database Migrations

1. Go to GitHub Actions → Database Migrations
2. Click "Run workflow"
3. Select environment (`staging` or `production`)
4. Type "migrate" in the confirmation field
5. Click "Run workflow"

## Branch Strategy

```
main (production)
  ↑
  └── develop (staging)
       ↑
       └── feature/* (development)
```

- **`main`**: Production-ready code, auto-deploys to production
- **`develop`**: Staging-ready code, auto-deploys to staging
- **`feature/*`**: Feature branches, CI runs but no deployment

## CI/CD Best Practices

### Before Merging PRs
1. Ensure all CI checks pass
2. Review code coverage reports
3. Check security audit results
4. Verify tests are comprehensive

### Before Production Deployment
1. Test thoroughly in staging
2. Review deployment summary
3. Monitor health checks
4. Have rollback plan ready

### Database Migrations
1. Test migrations in staging first
2. Backup production database before migrating
3. Run migrations during low-traffic periods
4. Monitor application after migration

## Troubleshooting

### CI Fails

**Backend Tests Fail:**
- Check database connection in test environment
- Verify Redis is accessible
- Review test logs for specific errors

**Frontend Build Fails:**
- Check for TypeScript errors
- Verify all environment variables are set
- Review build logs

**Security Audit Fails:**
- Review npm audit output
- Update vulnerable dependencies
- Consider using `npm audit fix`

### Deployment Fails

**Dokploy API Error:**
- Verify API token is valid
- Check App ID is correct
- Ensure Dokploy service is running
- Review Dokploy logs

**Health Check Fails:**
- Check if services are actually running
- Verify URLs are correct
- Review application logs in Dokploy
- Check network connectivity

### Migration Fails

**Connection Error:**
- Verify DATABASE_URL secret is correct
- Check database is accessible
- Ensure network allows connections

**Migration Error:**
- Review migration SQL for errors
- Check if migration was already applied
- Verify Prisma schema is up to date

## Monitoring and Notifications

### GitHub Actions
- View workflow runs in Actions tab
- Check deployment summaries in workflow runs
- Review logs for each job

### Dokploy Dashboard
- Monitor deployment status
- View application logs
- Check resource usage
- Review deployment history

### Recommended Integrations
- **Slack/Discord**: Add webhook notifications for deployments
- **Sentry**: Error tracking for production
- **Datadog/New Relic**: Application performance monitoring

## Advanced Configuration

### Custom Build Steps

To add custom build steps, modify the workflow files:

```yaml
- name: Custom build step
  working-directory: ./backend
  run: |
    npm run custom:build
    npm run custom:test
```

### Parallel Deployments

Deployments run in parallel by default. To deploy sequentially:

```yaml
deploy-frontend:
  needs: [deploy-backend]  # Wait for backend first
```

### Rollback Strategy

If a deployment fails:
1. Check Dokploy dashboard for previous successful deployment
2. Manually trigger deployment with previous commit SHA
3. Or use Dokploy's rollback feature if available

## Security Considerations

1. **Secrets Management:**
   - Never commit secrets to repository
   - Use GitHub Secrets for all sensitive data
   - Rotate tokens regularly

2. **Environment Protection:**
   - Require approvals for production
   - Limit who can trigger manual deployments
   - Use branch protection rules

3. **Access Control:**
   - Limit Dokploy API token permissions
   - Use separate tokens for staging/production
   - Review access logs regularly

## Next Steps

1. **Set up GitHub Secrets** (see above)
2. **Configure Dokploy Applications** with correct App IDs
3. **Test staging deployment** with a small change
4. **Set up environment protection** for production
5. **Configure notifications** (Slack/Discord webhooks)
6. **Monitor first production deployment** closely

---

**Last Updated:** January 2025  
**Version:** 1.0  
**Status:** Active


