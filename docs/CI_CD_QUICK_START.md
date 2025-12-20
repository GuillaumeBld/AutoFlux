# CI/CD Quick Start Guide

## 🚀 Quick Setup (5 minutes)

### Step 1: Get Dokploy Credentials

1. Log into your Dokploy dashboard
2. Go to **Account → API Tokens**
3. Create a new token (one for staging, one for production)
4. Note the App IDs from each application in Dokploy

### Step 2: Configure GitHub Secrets

Go to your GitHub repository → **Settings → Secrets and variables → Actions**

Add these secrets:

#### Required for All Environments
```
DOKPLOY_API_URL = https://dokploy.your-domain.com
```

#### Staging Secrets
```
DOKPLOY_STAGING_TOKEN = <token-from-dokploy>
DOKPLOY_BACKEND_STAGING_APP_ID = <app-id>
DOKPLOY_FRONTEND_STAGING_APP_ID = <app-id>
DOKPLOY_WORKERS_STAGING_APP_ID = <app-id>
STAGING_BACKEND_URL = https://api-staging.your-domain.com
STAGING_FRONTEND_URL = https://staging.your-domain.com
STAGING_DATABASE_URL = postgresql://user:pass@host:5432/db
```

#### Production Secrets
```
DOKPLOY_PRODUCTION_TOKEN = <token-from-dokploy>
DOKPLOY_BACKEND_PRODUCTION_APP_ID = <app-id>
DOKPLOY_FRONTEND_PRODUCTION_APP_ID = <app-id>
DOKPLOY_WORKERS_PRODUCTION_APP_ID = <app-id>
PRODUCTION_BACKEND_URL = https://api.your-domain.com
PRODUCTION_FRONTEND_URL = https://your-domain.com
PRODUCTION_DATABASE_URL = postgresql://user:pass@host:5432/db
```

### Step 3: Set Up Environments (Optional but Recommended)

1. Go to **Settings → Environments**
2. Create `staging` environment
3. Create `production` environment
   - Add required reviewers (recommended)
   - Set deployment branches to `main` only

### Step 4: Test the Pipeline

1. Make a small change to `develop` branch
2. Push to trigger staging deployment
3. Check GitHub Actions tab for workflow status
4. Verify deployment in Dokploy dashboard

## 📋 Common Tasks

### Deploy to Staging
```bash
git checkout develop
git push origin develop
# Automatic deployment triggers
```

### Deploy to Production
```bash
git checkout main
git push origin main
# Automatic deployment triggers after CI passes
```

### Manual Deployment
1. Go to **Actions** tab
2. Select workflow (Staging or Production)
3. Click **Run workflow**
4. Fill in required fields
5. Click **Run workflow**

### Run Database Migrations
1. Go to **Actions** tab
2. Select **Database Migrations**
3. Click **Run workflow**
4. Choose environment
5. Type "migrate" to confirm
6. Click **Run workflow**

## 🔍 Monitoring

### Check Workflow Status
- Go to **Actions** tab in GitHub
- View latest workflow runs
- Click on a run to see detailed logs

### Check Deployment Status
- Log into Dokploy dashboard
- View application status
- Check logs for each service

### Health Checks
- Backend: `curl https://api.your-domain.com/health`
- Frontend: Open in browser

## ⚠️ Troubleshooting

### Workflow Fails
1. Check workflow logs in GitHub Actions
2. Look for error messages
3. Verify secrets are correct
4. Check Dokploy dashboard for deployment errors

### Deployment Not Triggering
1. Verify branch name matches workflow trigger
2. Check if workflow file is in `.github/workflows/`
3. Ensure secrets are configured

### Health Check Fails
1. Check if services are running in Dokploy
2. Verify URLs in secrets are correct
3. Review application logs in Dokploy

## 📚 More Information

For detailed documentation, see:
- [CI/CD Pipeline Documentation](./CI_CD_PIPELINE.md)
- [Deployment Guide](./DEPLOYMENT_VPS_DOKPLOY.md)

---

**Need Help?** Check the full documentation or review workflow files in `.github/workflows/`


