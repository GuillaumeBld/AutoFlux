# Deployment Guide: VPS + Dokploy + Nixpacks
## AutoCAD Automation Service - Production Deployment

---

## OVERVIEW

**Why this stack?**
- ✅ **Dokploy**: PaaS-like experience on your own VPS (no vendor lock-in)
- ✅ **Nixpacks**: Reproducible builds, automatic dependency detection
- ✅ **VPS**: Full control, cheaper than Render/AWS at scale
- ✅ **Docker Compose**: Multi-container orchestration (PostgreSQL, Redis, App)
- ✅ **Automatic HTTPS**: Traefik + Let's Encrypt built-in
- ✅ **Auto-deployments**: GitHub webhooks trigger deployments on push

**Cost**: $5-15/month VPS + Dokploy (free, self-hosted)

---

## STEP 1: VPS SETUP

### 1.1 Choose VPS Provider
**Recommended options:**
- **Hetzner** ($4-6/month, excellent infrastructure) — Best value
- **DigitalOcean** ($6/month, easier UI) — Best UX
- **Linode** ($5/month, good reliability)
- **Vultr** ($6/month, global datacenters)

### 1.2 VPS Specifications (Minimum for MVP)
```
CPU: 1-2 vCPU (2vCPU recommended)
RAM: 2GB minimum (4GB recommended)
Storage: 25-50GB SSD
OS: Ubuntu 22.04 LTS or 24.04
```

At scale (1,000+ users):
```
CPU: 4 vCPU
RAM: 8GB
Storage: 100GB SSD
Consider managed PostgreSQL (separate from VPS)
```

### 1.3 Initial VPS Configuration

**SSH into your VPS:**
```bash
ssh root@your-vps-ip
```

**Update system packages:**
```bash
apt update && apt upgrade -y
apt install -y curl wget git htop net-tools
```

**Install Docker & Docker Compose:**
```bash
# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh

# Install Docker Compose
curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
chmod +x /usr/local/bin/docker-compose

# Verify installation
docker --version
docker-compose --version
```

**Create non-root user for Dokploy:**
```bash
useradd -m -s /bin/bash dokploy
usermod -aG docker dokploy
```

**Create application directory:**
```bash
mkdir -p /srv/autocad-automation
cd /srv/autocad-automation
chown -R dokploy:dokploy /srv/autocad-automation
```

---

## STEP 2: INSTALL DOKPLOY

### 2.1 Install Dokploy on VPS

**Run Dokploy installer (as root):**
```bash
docker run -d   --name dokploy   -p 3000:3000   -e DOKPLOY_HOSTNAME=your-domain.com   -v /var/run/docker.sock:/var/run/docker.sock   -v dokploy_data:/root/.dokploy   ghcr.io/dokploy/dokploy:latest
```

**Access Dokploy UI:**
- Open browser: `http://your-vps-ip:3000`
- Default credentials: `admin` / `admin` (change immediately!)
- Set up domain: Point your domain (dokploy.your-domain.com) to VPS IP

### 2.2 Configure Dokploy

**Step 1: Dashboard → Settings**
- Set admin password
- Configure notifications (Slack/Discord for deployment alerts)

**Step 2: Create Project**
- Name: `AutoCAD Automation`
- Description: `DWG batch processing service`

**Step 3: Add Cluster**
- Type: `Docker`
- Label: `Production`
- Leave as default (uses local Docker)

---

## STEP 3: PROJECT STRUCTURE

### 3.1 Repository Structure

```
autocad-automation/
├── docker-compose.yml          # Multi-container orchestration
├── Dockerfile                  # Next.js app image
├── .dockerignore
├── .github/
│   └── workflows/
│       └── deploy.yml          # Auto-deployment on push
├── apps/
│   ├── web/                   # Next.js frontend + API routes
│   │   ├── app/
│   │   ├── public/
│   │   ├── package.json
│   │   └── tsconfig.json
│   └── worker/                # Bull job processor (optional separate service)
│       ├── index.js
│       └── package.json
├── packages/
│   └── database/              # Prisma schema
│       ├── schema.prisma
│       └── migrations/
├── .env.example
└── README.md
```

### 3.2 Docker Compose File (docker-compose.yml)

```yaml
version: '3.8'

services:
  # PostgreSQL Database
  postgres:
    image: postgres:15-alpine
    container_name: autocad_postgres
    environment:
      POSTGRES_DB: ${DB_NAME:-autocad_automation}
      POSTGRES_USER: ${DB_USER:-postgres}
      POSTGRES_PASSWORD: ${DB_PASSWORD:-changeme}
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ${DB_USER:-postgres}"]
      interval: 10s
      timeout: 5s
      retries: 5
    networks:
      - app-network
    restart: unless-stopped

  # Redis Cache & Job Queue
  redis:
    image: redis:7-alpine
    container_name: autocad_redis
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 10s
      timeout: 5s
      retries: 5
    networks:
      - app-network
    restart: unless-stopped

  # Next.js Application
  web:
    build:
      context: .
      dockerfile: Dockerfile
      cache_from:
        - type=gha
    container_name: autocad_web
    environment:
      # Database
      DATABASE_URL: postgresql://${DB_USER:-postgres}:${DB_PASSWORD:-changeme}@postgres:5432/${DB_NAME:-autocad_automation}

      # Redis
      REDIS_URL: redis://redis:6379

      # NextAuth
      NEXTAUTH_URL: https://${DOMAIN:-localhost}
      NEXTAUTH_SECRET: ${NEXTAUTH_SECRET}

      # Stripe
      NEXT_PUBLIC_STRIPE_KEY: ${NEXT_PUBLIC_STRIPE_KEY}
      STRIPE_SECRET_KEY: ${STRIPE_SECRET_KEY}
      STRIPE_WEBHOOK_SECRET: ${STRIPE_WEBHOOK_SECRET}

      # ConvertAPI
      CONVERTAPI_SECRET: ${CONVERTAPI_SECRET}

      # AWS S3
      AWS_ACCESS_KEY_ID: ${AWS_ACCESS_KEY_ID}
      AWS_SECRET_ACCESS_KEY: ${AWS_SECRET_ACCESS_KEY}
      AWS_REGION: ${AWS_REGION:-us-east-1}
      AWS_S3_BUCKET: ${AWS_S3_BUCKET}

      # Environment
      NODE_ENV: production

      # SendGrid (email)
      SENDGRID_API_KEY: ${SENDGRID_API_KEY}

      # Sentry
      SENTRY_AUTH_TOKEN: ${SENTRY_AUTH_TOKEN}

    ports:
      - "3000:3000"

    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_healthy

    volumes:
      - ./apps/web:/app
      - /app/node_modules

    networks:
      - app-network

    restart: unless-stopped

    labels:
      # Dokploy/Traefik configuration
      traefik.enable: "true"
      traefik.http.routers.autocad_web.rule: "Host(`${DOMAIN}`)"
      traefik.http.routers.autocad_web.entrypoints: "websecure"
      traefik.http.routers.autocad_web.tls.certresolver: "letsencrypt"
      traefik.http.services.autocad_web.loadbalancer.server.port: "3000"

  # Bull Queue Dashboard (Optional, useful for monitoring)
  bull-dashboard:
    image: node:20-alpine
    container_name: autocad_bull_dashboard
    working_dir: /app
    command: npx bull-board --port 3001 --redis redis://redis:6379
    ports:
      - "3001:3001"
    depends_on:
      - redis
    networks:
      - app-network
    restart: unless-stopped
    labels:
      traefik.enable: "true"
      traefik.http.routers.bull_dashboard.rule: "Host(`bull.${DOMAIN}`)"
      traefik.http.routers.bull_dashboard.entrypoints: "websecure"
      traefik.http.routers.bull_dashboard.tls.certresolver: "letsencrypt"
      traefik.http.services.bull_dashboard.loadbalancer.server.port: "3001"

  # Optional: Separate Worker Service (for scaling)
  # Useful when job processing becomes CPU-intensive
  worker:
    build:
      context: ./apps/worker
      dockerfile: Dockerfile
    container_name: autocad_worker
    environment:
      DATABASE_URL: postgresql://${DB_USER:-postgres}:${DB_PASSWORD:-changeme}@postgres:5432/${DB_NAME:-autocad_automation}
      REDIS_URL: redis://redis:6379
      CONVERTAPI_SECRET: ${CONVERTAPI_SECRET}
      AWS_ACCESS_KEY_ID: ${AWS_ACCESS_KEY_ID}
      AWS_SECRET_ACCESS_KEY: ${AWS_SECRET_ACCESS_KEY}
      AWS_REGION: ${AWS_REGION:-us-east-1}
      AWS_S3_BUCKET: ${AWS_S3_BUCKET}
    depends_on:
      - redis
      - postgres
    networks:
      - app-network
    restart: unless-stopped
    profiles:
      - with-worker  # Run only when explicitly enabled

volumes:
  postgres_data:
    driver: local
  redis_data:
    driver: local

networks:
  app-network:
    driver: bridge
```

### 3.3 Dockerfile (Nixpacks Auto-Detection)

**Simple approach: Let Nixpacks handle it**

```dockerfile
# Dokploy automatically detects Next.js via package.json
# This Dockerfile is optional if using Dokploy's Nixpacks buildpack
# If you want custom build steps, use this:

FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
COPY pnpm-lock.yaml* ./

RUN npm install -g pnpm && pnpm install

COPY . .

ENV NEXT_TELEMETRY_DISABLED=1
RUN pnpm run build

# Production image
FROM node:20-alpine

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN npm install -g pnpm

COPY package*.json pnpm-lock.yaml* ./
RUN pnpm install --frozen-lockfile --production

COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./package.json

EXPOSE 3000

CMD ["pnpm", "start"]
```

**Better approach: Use Dokploy's Nixpacks**

In Dokploy dashboard, leave Dockerfile empty and select `Nixpacks` as the build method. Dokploy will:
1. Detect Next.js from `package.json`
2. Install dependencies
3. Run `npm run build`
4. Create optimized image

---

## STEP 4: ENVIRONMENT VARIABLES

### 4.1 Create .env.production

```bash
cd /srv/autocad-automation
cat > .env.production << 'EOF'
# Database
DB_NAME=autocad_automation
DB_USER=postgres
DB_PASSWORD=your-super-secure-password-here

# Domain
DOMAIN=autocad-automation.com

# NextAuth
NEXTAUTH_URL=https://autocad-automation.com
NEXTAUTH_SECRET=generate-this-with: openssl rand -base64 32

# Stripe
NEXT_PUBLIC_STRIPE_KEY=pk_live_xxxxx
STRIPE_SECRET_KEY=sk_live_xxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxx

# ConvertAPI
CONVERTAPI_SECRET=your-convertapi-secret

# AWS S3
AWS_ACCESS_KEY_ID=AKIAXXXXXXX
AWS_SECRET_ACCESS_KEY=xxxxxxxx
AWS_REGION=us-east-1
AWS_S3_BUCKET=autocad-automation-files

# SendGrid
SENDGRID_API_KEY=SG.xxxxxxxx

# Sentry (optional)
SENTRY_AUTH_TOKEN=sntrys_xxxx

# Node
NODE_ENV=production
EOF
```

### 4.2 Secure the .env file

```bash
chmod 600 /srv/autocad-automation/.env.production
chown dokploy:dokploy /srv/autocad-automation/.env.production
```

---

## STEP 5: CREATE DOKPLOY APPLICATION

### 5.1 In Dokploy Dashboard

1. **Projects → AutoCAD Automation → Create Application**

2. **Basic Information**
   - Name: `Web App`
   - Type: `Docker Compose`
   - Select Cluster: `Production`

3. **Git Repository**
   - Repository URL: `https://github.com/your-username/autocad-automation.git`
   - Branch: `main`
   - Dockerfile: Leave empty (using Nixpacks)
   - Build method: Select `Nixpacks`

4. **Environment Variables**
   - Copy all from `.env.production`
   - Dokploy will encrypt them

5. **Domain Configuration**
   - Domain: `autocad-automation.com`
   - Port: `3000`
   - SSL: Enable (automatic Let's Encrypt)

6. **Database (PostgreSQL)**
   - In Dokploy: **Databases → Create PostgreSQL**
   - Name: `autocad_db`
   - Username: `postgres`
   - Password: Generate strong password
   - Dokploy will automatically create and manage

7. **Cache (Redis)**
   - In Dokploy: **Databases → Create Redis**
   - Name: `autocad_redis`
   - No authentication (internal only)

### 5.2 Deploy

Click **Deploy** button. Dokploy will:
1. Clone your repository
2. Detect framework (Next.js via Nixpacks)
3. Install dependencies
4. Run `npm run build`
5. Create Docker image
6. Start containers
7. Configure SSL certificate
8. Route traffic via Traefik

Monitor logs in Dokploy dashboard.

---

## STEP 6: CI/CD PIPELINE (Auto-Deployments)

### 6.1 GitHub Actions Workflow

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to VPS with Dokploy

on:
  push:
    branches:
      - main

env:
  REGISTRY: ghcr.io

jobs:
  deploy:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Deploy to VPS via Dokploy
        env:
          DOKPLOY_API_URL: ${{ secrets.DOKPLOY_API_URL }}
          DOKPLOY_TOKEN: ${{ secrets.DOKPLOY_TOKEN }}
          APP_ID: ${{ secrets.DOKPLOY_APP_ID }}
        run: |
          curl -X POST             "$DOKPLOY_API_URL/api/applications/$APP_ID/deployments"             -H "Authorization: Bearer $DOKPLOY_TOKEN"             -H "Content-Type: application/json"             -d '{
              "gitBranch": "main",
              "gitCommit": "${{ github.sha }}"
            }'

      - name: Wait for deployment
        run: |
          # Optional: Poll deployment status
          sleep 30
          echo "Deployment triggered. Check Dokploy dashboard for status."

      - name: Notify deployment
        uses: 8398a7/action-slack@v3
        if: always()
        with:
          status: ${{ job.status }}
          text: 'AutoCAD Automation deployment ${{ job.status }}'
          webhook_url: ${{ secrets.SLACK_WEBHOOK }}
```

### 6.2 GitHub Secrets

In GitHub repo settings → Secrets and variables:

```
DOKPLOY_API_URL = https://dokploy.your-domain.com
DOKPLOY_TOKEN = (generate in Dokploy dashboard → Account → API Tokens)
DOKPLOY_APP_ID = (from Dokploy dashboard, app details)
SLACK_WEBHOOK = https://hooks.slack.com/services/xxxxx
```

### 6.3 Alternative: Dokploy Native Auto-Deploy

In Dokploy dashboard:
1. Go to Application → Advanced
2. Enable "Automatic Deployment"
3. Dokploy creates a webhook URL
4. Add webhook to GitHub repo (Settings → Webhooks)
5. On every push to main, Dokploy auto-deploys

---

## STEP 7: DATABASE MIGRATIONS

### 7.1 Run Migrations on Deploy

Update `docker-compose.yml` for migrations before starting app:

```yaml
services:
  migrations:
    build:
      context: .
      dockerfile: Dockerfile
    container_name: autocad_migrations
    environment:
      DATABASE_URL: postgresql://${DB_USER}:${DB_PASSWORD}@postgres:5432/${DB_NAME}
    depends_on:
      postgres:
        condition: service_healthy
    command: npx prisma migrate deploy
    networks:
      - app-network
    restart: "no"

  web:
    # ... other config ...
    depends_on:
      migrations:
        condition: service_completed_successfully  # Wait for migrations
```

### 7.2 Manual Migration (if needed)

```bash
# SSH into VPS
ssh dokploy@your-vps-ip

# Run migrations inside container
docker-compose exec web npx prisma migrate deploy

# Run seed data
docker-compose exec web npx prisma db seed
```

---

## STEP 8: BACKUP & MONITORING

### 8.1 Automatic Backups

**In Dokploy Dashboard:**
1. Databases → PostgreSQL → Backups
2. Enable automatic backups
3. Set schedule: Daily at 2 AM UTC
4. Retention: 30 days
5. Storage: Can save to S3

### 8.2 Monitoring

**In Dokploy Dashboard:**
- Real-time CPU/Memory/Network graphs
- Container logs for each service
- Deployment history
- SSL certificate expiration warnings

**Optional: External Monitoring**

Add Datadog or New Relic for production monitoring:

```yaml
# In docker-compose.yml, add labels for monitoring
labels:
  monitoring: "true"
  app_version: "1.0.0"
```

### 8.3 Health Checks

Dokploy automatically monitors container health via Docker health checks (already in compose file).

To add application health endpoint:

```typescript
// app/api/health/route.ts
export async function GET(request: Request) {
  try {
    // Check database
    const db = await prisma.$queryRaw`SELECT 1`;

    // Check Redis
    const redis = await redisClient.ping();

    return Response.json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      database: db ? 'ok' : 'failed',
      redis: redis ? 'ok' : 'failed'
    });
  } catch (error) {
    return Response.json(
      { status: 'unhealthy', error: error.message },
      { status: 503 }
    );
  }
}
```

Configure in Dokploy:
- Health check URL: `/api/health`
- Interval: 30 seconds
- Timeout: 5 seconds

---

## STEP 9: SCALING & PERFORMANCE

### 9.1 Horizontal Scaling

**Add more app instances:**

In Dokploy dashboard:
1. Application → Replicas
2. Set replicas to 2-3
3. Dokploy distributes traffic via Traefik load balancer

### 9.2 Database Scaling

For 1,000+ users, migrate to managed PostgreSQL:

```bash
# Option 1: AWS RDS
# In Dokploy, update DATABASE_URL to RDS endpoint

# Option 2: DigitalOcean Managed PostgreSQL
# Create managed DB cluster, update DATABASE_URL
```

### 9.3 File Storage Optimization

**S3 Lifecycle Policy:**
```json
{
  "Rules": [
    {
      "Id": "DeleteOldFiles",
      "Status": "Enabled",
      "Prefix": "completed/",
      "Expiration": { "Days": 30 }
    },
    {
      "Id": "ArchiveOldFiles",
      "Status": "Enabled",
      "Prefix": "archive/",
      "Transitions": [
        {
          "Days": 30,
          "StorageClass": "GLACIER"
        }
      ]
    }
  ]
}
```

### 9.4 Redis Persistence

For production, configure Redis persistence in docker-compose:

```yaml
redis:
  command: redis-server --appendonly yes --requirepass ${REDIS_PASSWORD}
```

---

## STEP 10: TROUBLESHOOTING

### 10.1 Common Issues & Fixes

**Issue: Deployment fails with "Nixpacks detection error"**
```bash
# Solution: Ensure package.json exists in root
# Dokploy needs to detect Next.js automatically
ls -la package.json
```

**Issue: Database connection refused**
```bash
# Solution: Check PostgreSQL health
docker-compose logs postgres
docker-compose ps  # Verify all services running

# Recreate database
docker-compose down postgres
docker-compose up -d postgres
docker-compose exec web npx prisma migrate deploy
```

**Issue: Out of memory during build**
```bash
# Solution: Increase VPS RAM or enable swap
sudo fallocate -l 4G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
```

**Issue: SSL certificate not generating**
```bash
# Solution: Verify domain DNS points to VPS
nslookup your-domain.com
# Check Traefik logs
docker logs dokploy-traefik
```

### 10.2 Useful Commands

```bash
# View all containers
docker ps -a

# View logs for specific service
docker-compose logs web  # Follow with -f

# SSH into running container
docker-compose exec web sh

# Database backup
docker-compose exec postgres pg_dump -U postgres autocad_automation > backup.sql

# Database restore
docker-compose exec -T postgres psql -U postgres autocad_automation < backup.sql

# Rebuild specific service
docker-compose build --no-cache web

# Full system restart
docker-compose down
docker-compose up -d

# Check disk usage
df -h
du -sh /srv/autocad-automation

# Monitor resource usage
docker stats
```

---

## STEP 11: DOMAIN & DNS

### 11.1 Point Domain to VPS

**Option 1: A Record (Simple)**
```
Type: A
Name: @
Value: your-vps-ip
TTL: 3600

Type: A
Name: www
Value: your-vps-ip
TTL: 3600
```

**Option 2: CNAME for Subdomains**
```
Type: CNAME
Name: api
Value: autocad-automation.com
TTL: 3600
```

### 11.2 Verify DNS

```bash
nslookup autocad-automation.com
dig autocad-automation.com

# Should resolve to your VPS IP
```

### 11.3 SSL Certificate

Dokploy + Traefik automatically:
1. Detects new domain
2. Generates Let's Encrypt certificate
3. Renews automatically (90 days)
4. Configures HTTPS redirect

Monitor SSL expiration in Dokploy dashboard.

---

## STEP 12: PRODUCTION CHECKLIST

- [ ] Domain pointing to VPS
- [ ] SSL certificate active (green padlock)
- [ ] All environment variables set
- [ ] Database backups configured
- [ ] Email service (SendGrid) working
- [ ] Stripe webhooks configured
- [ ] S3 credentials validated
- [ ] ConvertAPI key working
- [ ] Health check endpoint passing
- [ ] Monitoring/alerts configured
- [ ] CI/CD pipeline tested
- [ ] Database migrations successful
- [ ] First test user signup works
- [ ] First test job processes successfully
- [ ] Payment test transaction completed
- [ ] Error tracking (Sentry) working
- [ ] Logs aggregation (Axiom) working

---

## COST SUMMARY (Monthly)

| Component | Cost | Notes |
|-----------|------|-------|
| VPS (Hetzner 2GB) | $5 | Covers all services |
| Dokploy | $0 | Self-hosted, free |
| Domain | $1 | Annual cost |
| SendGrid | $0-20 | Based on emails |
| ConvertAPI | $100-500 | Pay-per-conversion |
| AWS S3 | $10-50 | Storage + bandwidth |
| Stripe | 2.9% + $0.30 | Per transaction |
| **Total** | **$116-576** | MVP to 500 users |

---

## NEXT STEPS

1. Choose VPS provider (Hetzner recommended)
2. Deploy empty Docker Compose stack
3. Configure Dokploy
4. Connect GitHub repository
5. Deploy application
6. Run database migrations
7. Test health checks
8. Configure backups
9. Monitor first deployment
10. Iterate based on performance metrics

---

## RESOURCES

- **Dokploy Documentation**: https://dokploy.com/docs
- **Nixpacks**: https://nixpacks.com
- **Docker Compose**: https://docs.docker.com/compose/
- **Traefik**: https://traefik.io/traefik/
- **PostgreSQL**: https://www.postgresql.org/docs/
- **Redis**: https://redis.io/documentation/
