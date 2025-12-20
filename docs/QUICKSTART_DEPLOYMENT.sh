#!/bin/bash
# AutoCAD Automation Service - VPS Deployment Quick Start
# Usage: bash QUICKSTART_DEPLOYMENT.sh

set -e  # Exit on error

echo "🚀 AutoCAD Automation Service - Deployment Setup"
echo "=================================================="
echo ""

# Colors
RED='[0;31m'
GREEN='[0;32m'
BLUE='[0;34m'
NC='[0m' # No Color

# Check if running as root
if [[ $EUID -ne 0 ]]; then
   echo -e "${RED}This script must be run as root${NC}"
   exit 1
fi

# Step 1: Update system
echo -e "${BLUE}Step 1: Updating system packages...${NC}"
apt-get update && apt-get upgrade -y
apt-get install -y curl wget git htop net-tools

# Step 2: Install Docker
echo -e "${BLUE}Step 2: Installing Docker...${NC}"
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh
rm get-docker.sh

# Verify Docker
docker --version

# Step 3: Install Docker Compose
echo -e "${BLUE}Step 3: Installing Docker Compose...${NC}"
curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
chmod +x /usr/local/bin/docker-compose
docker-compose --version

# Step 4: Create application user
echo -e "${BLUE}Step 4: Creating dokploy user...${NC}"
if ! id -u dokploy > /dev/null 2>&1; then
    useradd -m -s /bin/bash dokploy
    usermod -aG docker dokploy
    echo -e "${GREEN}✓ dokploy user created${NC}"
else
    echo -e "${GREEN}✓ dokploy user already exists${NC}"
fi

# Step 5: Create application directory
echo -e "${BLUE}Step 5: Creating application directory...${NC}"
mkdir -p /srv/autocad-automation
chown -R dokploy:dokploy /srv/autocad-automation
chmod 755 /srv/autocad-automation

# Step 6: Install Dokploy
echo -e "${BLUE}Step 6: Installing Dokploy (this may take a moment)...${NC}"
docker run -d   --name dokploy   -p 3000:3000   -e DOKPLOY_HOSTNAME=$(hostname)   -v /var/run/docker.sock:/var/run/docker.sock   -v dokploy_data:/root/.dokploy   ghcr.io/dokploy/dokploy:latest

sleep 10

# Step 7: Verify Dokploy is running
echo -e "${BLUE}Step 7: Verifying Dokploy installation...${NC}"
if docker ps | grep -q dokploy; then
    echo -e "${GREEN}✓ Dokploy is running${NC}"
else
    echo -e "${RED}✗ Dokploy failed to start${NC}"
    docker logs dokploy
    exit 1
fi

# Step 8: Create example .env file
echo -e "${BLUE}Step 8: Creating example .env file...${NC}"
cat > /srv/autocad-automation/.env.example << 'EOF'
# Database
DB_NAME=autocad_automation
DB_USER=postgres
DB_PASSWORD=CHANGE_ME_STRONG_PASSWORD

# Domain
DOMAIN=autocad-automation.com

# NextAuth
NEXTAUTH_URL=https://autocad-automation.com
NEXTAUTH_SECRET=GENERATE_WITH_: openssl rand -base64 32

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

# Node
NODE_ENV=production
EOF

chown dokploy:dokploy /srv/autocad-automation/.env.example
chmod 640 /srv/autocad-automation/.env.example

# Step 9: Create systemd service for Dokploy (optional but recommended)
echo -e "${BLUE}Step 9: Creating systemd service for auto-restart...${NC}"
cat > /etc/systemd/system/dokploy.service << 'EOF'
[Unit]
Description=Dokploy Container
After=docker.service
Requires=docker.service

[Service]
Type=simple
Restart=always
RestartSec=10
ExecStart=/usr/bin/docker start -a dokploy
ExecStop=/usr/bin/docker stop dokploy

[Install]
WantedBy=multi-user.target
EOF

systemctl daemon-reload
systemctl enable dokploy

# Step 10: Output summary
echo ""
echo -e "${GREEN}✓ Installation Complete!${NC}"
echo ""
echo -e "${BLUE}Next Steps:${NC}"
echo "1. Access Dokploy UI:"
echo -e "   ${GREEN}http://$(hostname -I | awk '{print $1}'):3000${NC}"
echo ""
echo "2. Default credentials:"
echo "   Username: admin"
echo "   Password: admin"
echo "   ⚠️  CHANGE THESE IMMEDIATELY!"
echo ""
echo "3. Configure your domain:"
echo "   - Update DNS A record to point to your VPS IP"
echo "   - Add domain in Dokploy Settings"
echo ""
echo "4. Create application in Dokploy:"
echo "   - Create new project"
echo "   - Connect GitHub repository"
echo "   - Select Nixpacks build method"
echo "   - Add environment variables from .env"
echo ""
echo "5. Deploy:"
echo "   - Click Deploy button"
- [ ] Track user behavior
- [ ] Collect feature requests
- [ ] Monitor job success rates

### Iterate
- [ ] Fix critical bugs
- [ ] Improve UX based on feedback
- [ ] Optimize conversion funnel
- [ ] Refine pricing if needed

---

## PHASE 6: PUBLIC LAUNCH (Week 8)

### Marketing
- [ ] Product Hunt launch
- [ ] Post to relevant subreddits (r/cad, r/AutoCAD)
- [ ] Email to existing users
- [ ] LinkedIn post
- [ ] Hacker News submission

### Documentation
- [ ] Write comprehensive user docs
- [ ] Create video tutorials
- [ ] FAQ page
- [ ] Troubleshooting guide

### Support
- [ ] Set up customer support email
- [ ] Create support ticket system
- [ ] Document common issues
- [ ] Monitor support queue

### Metrics Tracking
- [ ] User signups
- [ ] Subscription conversion rate
- [ ] Job processing volume
- [ ] Revenue
- [ ] Churn rate
- [ ] Customer satisfaction

---

## FILES YOU'LL NEED

### Documentation (provided)
- ✅ `DEPLOYMENT_VPS_DOKPLOY.md` — Complete deployment guide
- ✅ `autocad_automation_tech_stack.md` — Architecture & tech details
- ✅ `autocad_mac_com_feasibility.md` — Business analysis
- ✅ `QUICKSTART_DEPLOYMENT.sh` — Automated setup script
- ✅ This checklist

### Repository Structure (to create)
```
autocad-automation/
├── README.md                    # Project overview
├── docker-compose.yml           # Multi-container setup
├── Dockerfile                   # App container
├── .env.example                 # Environment template
├── .github/workflows/
│   └── deploy.yml              # CI/CD pipeline
├── apps/
│   └── web/                    # Next.js frontend + API
│       ├── app/                # App router (pages)
│       ├── pages/
│       │   ├── api/           # API routes
│       │   ├── login/
│       │   ├── dashboard/
│       │   └── pricing/
│       ├── components/         # React components
│       ├── lib/               # Utilities
│       └── public/            # Static files
├── packages/
│   └── database/              # Prisma
│       └── schema.prisma      # Database schema
└── docs/                       # Documentation
    ├── API.md
    ├── SETUP.md
    └── DEPLOYMENT.md
```

---

## CRITICAL PATH (Fastest to MVP)

**Week 1-2: Core Feature**
- Login + Dashboard + File upload
- Job creation (DWG to PDF only)
- Status tracking

**Week 3: Processing**
- ConvertAPI integration
- Job worker setup
- Results download

**Week 4: Payments**
- Stripe integration
- Tier enforcement
- Freemium logic

**Week 5: Deploy**
- VPS setup
- Dokploy deployment
- Production database

**Week 6: Polish**
- Bug fixes
- Performance tuning
- Security review

**Week 7: Beta**
- Recruit beta users
- Collect feedback
- Iterate

**Week 8: Launch**
- Public announcement
- Support setup
- Metrics tracking

---

## COMMON PITFALLS TO AVOID

❌ **Over-engineering early**
- Don't optimize prematurely
- MVP doesn't need all features
- Focus on core job processing first

❌ **Skipping validation**
- Talk to users BEFORE building
- Validate willingness to pay
- Test with real DWG files early

❌ **Poor error handling**
- Document all error cases
- Give users clear feedback
- Monitor errors (Sentry)

❌ **Insufficient testing**
- Test file upload edge cases
- Test payment flow thoroughly
- Load test before launch

❌ **Security oversights**
- Validate all inputs
- Secure API endpoints
- Never commit secrets to Git

❌ **Inadequate monitoring**
- Set up logging early
- Monitor error rates
- Track resource usage

---

## SUCCESS METRICS (Track from Day 1)

**Technical**
- [ ] API uptime > 99%
- [ ] Average job processing time < 30 seconds
- [ ] Page load time < 3 seconds
- [ ] Error rate < 1%

**Business**
- [ ] Signups per week
- [ ] Free → Paid conversion rate
- [ ] Monthly recurring revenue (MRR)
- [ ] Customer churn rate
- [ ] Average revenue per user (ARPU)

**User Experience**
- [ ] Job success rate > 95%
- [ ] Customer support response time < 24h
- [ ] User satisfaction score (NPS)
- [ ] Feature request frequency

---

## RESOURCES & LINKS

**Documentation**
- Next.js: https://nextjs.org/docs
- Prisma: https://www.prisma.io/docs/
- Stripe: https://stripe.com/docs/api
- PostgreSQL: https://www.postgresql.org/docs/

**Tools**
- Dokploy: https://dokploy.com
- GitHub Actions: https://github.com/features/actions
- Hetzner Cloud: https://www.hetzner.com/cloud

**Learning**
- Full Stack Open: https://fullstackopen.com/
- System Design: https://www.youtube.com/@ByteByteGo
- Startup tips: https://paulgraham.com/articles.html

---

## TIMELINE ESTIMATE

| Phase | Duration | Output |
|-------|----------|--------|
| Planning | 1 week | Validation, planning docs |
| Development | 4 weeks | MVP feature-complete |
| Deployment | 1 week | Live on production VPS |
| Polish | 1 week | Bug fixes, optimization |
| Beta | 1 week | 10-20 beta users |
| Launch | 1 week | Public availability |
| **Total** | **9 weeks** | **Revenue-generating product** |

---

## IMMEDIATE NEXT STEPS

1. **Today**: Review all documentation
2. **This week**: Set up VPS and run quickstart script
3. **Week 1**: Start Next.js project locally
4. **Week 2**: Implement authentication
5. **Week 3**: Build dashboard + file upload
6. **Week 4**: Integrate ConvertAPI
7. **Week 5**: Deploy to VPS
8. **Week 6+**: Iterate based on beta feedback

---

**You've got this! Questions? Review the detailed guides in the documentation package.** 🚀
