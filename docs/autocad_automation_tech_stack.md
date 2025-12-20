# Tech Stack: AutoCAD Automation/Batch Processing Service
## Complete Architecture Guide

---

## OVERVIEW

**Recommended stack for fastest MVP development**: MERN + Job Queue + DWG Processing API

This leverages your existing full-stack JavaScript/TypeScript expertise while providing scalability for batch processing at production scale.

---

## 1. FRONTEND STACK

### Core Framework: **Next.js 14+** (React)

**Why Next.js over bare React:**
- Built-in API routes (reduces backend boilerplate)
- Server-side rendering (better SEO for public features)
- Image optimization & static generation
- Built-in authentication patterns (NextAuth.js)
- File upload handling with `/api/upload` routes
- Deployment to Vercel is 1-click (your known stack)[web:71]

```
Frontend Tech Stack:
├── Next.js 14 (React framework)
├── TypeScript (type safety)
├── Tailwind CSS (styling)
├── React Query / SWR (data fetching)
├── Zustand (lightweight state management)
├── React Hook Form (form handling)
└── Axios (HTTP client)
```

### UI Components: **shadcn/ui** or **Headless UI**
- Pre-built, accessible components
- Works perfectly with Next.js + Tailwind
- Minimal dependencies
- Example: tabs for "Recent Jobs", modal for "New Task"

### State Management: **Zustand** (not Redux)
- Simpler than Redux, better DX
- Perfect for user state, notifications, filters
- ~2KB bundle size

---

## 2. BACKEND STACK

### Primary Backend: **Node.js + Express.js** (TypeScript)

**Why Node.js:**
- Already familiar (JavaScript across entire stack)
- Perfect for I/O-heavy batch jobs (non-blocking)
- Easy job queue integration (Bull, Celery bridge)[web:73]
- Large ecosystem for file processing

**OR Alternative: Python (FastAPI)**
- Better for DWG processing (more libraries available)
- Easier integration with ML/AI features (your differentiator)
- Slightly better performance for CPU-intensive file conversion
- Trade-off: Two languages in stack (Node + Python)

### **Recommended: Hybrid Approach**
- **Frontend + API Server**: Node.js (Next.js API routes or Express)
- **Job Worker**: Python with FastAPI (for DWG processing)
- **Orchestration**: Bull queue (Redis) bridging both

```
Backend Tech Stack:
├── Node.js 20 LTS
├── Express.js (API framework)
├── TypeScript (type safety)
├── Prisma ORM (database queries)
├── zod / joi (validation)
├── jest (testing)
└── Winston (logging)
```

---

## 3. DATABASE STACK

### Primary: **PostgreSQL 15+**

**Why PostgreSQL:**
- Excellent for SaaS (user/job/task tracking)
- JSONB columns for flexible task configuration
- Full-text search (users searching past jobs)
- Mature ecosystem, excellent support[web:73]

**Schema outline:**
```sql
-- Users
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR UNIQUE,
  subscription_tier VARCHAR (free, starter, pro, enterprise),
  credits_remaining INT,
  created_at TIMESTAMP
);

-- Jobs (batch operations)
CREATE TABLE jobs (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users,
  job_type VARCHAR (dwg_to_pdf, extract_data, batch_convert),
  status VARCHAR (queued, processing, completed, failed),
  input_files JSONB, -- Array of file paths/URLs
  parameters JSONB, -- User-defined config (scale, layer filter, etc.)
  output_files JSONB,
  error_message TEXT,
  created_at TIMESTAMP,
  completed_at TIMESTAMP
);

-- File storage metadata
CREATE TABLE file_uploads (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users,
  filename VARCHAR,
  file_size INT,
  s3_key VARCHAR,
  file_type VARCHAR (dwg, pdf, etc.),
  uploaded_at TIMESTAMP
);

-- Task templates (for recurring automation)
CREATE TABLE task_templates (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users,
  template_name VARCHAR,
  task_config JSONB,
  created_at TIMESTAMP
);
```

### Cache Layer: **Redis**
- Session storage
- Job queue (Bull)
- Rate limiting
- Temporary file tracking

---

## 4. FILE PROCESSING STACK

### DWG File Processing: **Choice depends on scale**

#### Option A: **Third-Party API** (Fastest MVP)
- **ConvertAPI** or **CloudConvert**
- REST API for DWG → PDF conversion
- Pay-per-conversion pricing ($0.50-$2 per file)
- Zero infrastructure needed
- **Downside**: Costs add up, less customization

```javascript
// Example: ConvertAPI
import axios from 'axios';

async function convertDWGtoPDF(dwgFile) {
  const response = await axios.post('https://api.convertapi.com/convert/dwg/to/pdf', {
    File: fs.createReadStream(dwgFile),
    StoreFile: true
  }, {
    headers: { 'Authorization': `Bearer ${CONVERTAPI_TOKEN}` }
  });
  return response.data.Files[0].Url;
}
```

#### Option B: **LibreCAD / OpenSCAD** (Self-hosted, Free)
- Command-line tools for CAD conversion
- Docker container for batch processing
- Free, but lower accuracy than AutoCAD
- Good for 80% of use cases (basic DWG → PDF)

```dockerfile
# Dockerfile for batch processing
FROM ubuntu:22.04
RUN apt-get install -y libreoffice
COPY process.sh /app/
CMD ["bash", "/app/process.sh"]
```

#### Option C: **Aspose.CAD** (Professional Grade)
- Java/.NET library (via Node.js wrapper)
- Excellent accuracy, matches AutoCAD output
- $1,500-5,000/year licensing
- Best for enterprise customers

#### Option D: **Teradici + Remote AutoCAD** (Full Features)
- Spin up Windows VM with actual AutoCAD
- Teradici protocol for streaming
- Full COM access, no compromises
- Very expensive ($10-50/hour compute)
- Only for enterprise automation needs

**Recommendation for MVP**: 
1. Start with **ConvertAPI** (1-2 weeks, $0 infrastructure, pay-per-use)
2. Switch to **LibreCAD** when hitting 1,000 jobs/month (saves money)
3. Add Aspose for premium tier customers

---

## 5. JOB QUEUE & TASK SCHEDULING

### Job Queue: **Bull** (Redis-based)

**Why Bull:**
- Redis-backed (simple, reliable)
- Built for Node.js (perfect fit)
- Job persistence & retries
- Progress tracking
- Works great with Next.js + Express

```javascript
import Queue from 'bull';
import Redis from 'redis';

// Initialize queue
const conversionQueue = new Queue('dwg-to-pdf', {
  redis: {
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT
  }
});

// Process jobs
conversionQueue.process(async (job) => {
  const { inputFile, parameters } = job.data;

  job.progress(10); // 10% progress

  // Call conversion API
  const result = await convertDWGtoPDF(inputFile, parameters);

  job.progress(90);

  return { outputFile: result };
});

// Add job from API
app.post('/api/jobs', async (req, res) => {
  const job = await conversionQueue.add(
    { inputFile: req.body.file, parameters: req.body.params },
    { 
      attempts: 3, // Retry 3 times
      backoff: { type: 'exponential', delay: 2000 },
      timeout: 30000 // 30 second timeout
    }
  );

  res.json({ jobId: job.id });
});

// Webhook: notify user when complete
conversionQueue.on('completed', async (job) => {
  await notifyUser(job.data.userId, `Job ${job.id} complete!`);
});
```

### Monitoring: **Bull Dashboard** or **Bee-Queue UI**
- Real-time job status visualization
- Failed job debugging
- Queue metrics

---

## 6. CLOUD INFRASTRUCTURE

### Compute: **AWS (recommended for your use case)**

```
Architecture Overview:
┌─────────────────────────────────────────────────┐
│ Vercel / AWS Amplify (Frontend - Next.js)      │
├─────────────────────────────────────────────────┤
│ AWS Lambda (API Layer - Alternative to Express)│
├─────────────────────────────────────────────────┤
│ AWS RDS PostgreSQL (Database)                   │
├─────────────────────────────────────────────────┤
│ AWS ElastiCache Redis (Job Queue)               │
├─────────────────────────────────────────────────┤
│ AWS ECS / EC2 (Job Workers)                     │
├─────────────────────────────────────────────────┤
│ AWS S3 (File Storage)                           │
└─────────────────────────────────────────────────┘
```

#### Option 1: **Traditional VPS** (Simpler, Cheaper)
- **Render.com** or **Railway.app** (built for you)
- $50-200/month all-in
- Simple PostgreSQL + Node.js deployment
- Perfect for MVP (0-1,000 users)

**Single container:**
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

Deploy to Render in 5 minutes.

#### Option 2: **AWS (Scalable)**
- **RDS** for PostgreSQL ($50-150/month)
- **ElastiCache** for Redis ($25-75/month)
- **ECS or EC2** for API ($50-200/month)
- **S3** for file storage ($0.023/GB)
- **Lambda** for job workers (pay-per-invoke)

**Cost structure:**
- MVP (100 users): ~$200/month
- Growth (1,000 users): ~$500-800/month
- Scale (5,000+ users): Custom pricing

### File Storage: **AWS S3**
- Input DWG files
- Output PDF/results
- Lifecycle policy: Delete after 30 days
- Cost: ~$0.023 per GB stored

---

## 7. AUTHENTICATION & AUTHORIZATION

### Primary: **NextAuth.js v5** (OAuth + Credentials)

```typescript
// lib/auth.ts
import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import Google from 'next-auth/providers/google';

export const { auth, signIn, signOut, handlers } = NextAuth({
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
    Credentials({
      credentials: { email: {}, password: {} },
      authorize: async (credentials) => {
        // Verify against database
        const user = await db.user.findUnique({
          where: { email: credentials.email }
        });
        if (user && await verifyPassword(credentials.password, user.password)) {
          return user;
        }
        return null;
      },
    }),
  ],
  callbacks: {
    jwt: async ({ token, user }) => {
      if (user) token.userId = user.id;
      return token;
    },
    session: async ({ session, token }) => {
      session.user.id = token.userId;
      return session;
    },
  },
});
```

### Authorization: **Role-based (RBAC)**
```typescript
// middleware.ts
import { auth } from '@/lib/auth';

export async function middleware(request: NextRequest) {
  const session = await auth();

  if (!session) {
    return redirect('/login');
  }

  // Check subscription tier for premium features
  if (request.pathname.startsWith('/api/jobs') && session.user.tier === 'free') {
    if (await countUserJobs(session.user.id) >= 5) {
      return new NextResponse('Upgrade to create more jobs', { status: 403 });
    }
  }

  return NextResponse.next();
}
```

---

## 8. PAYMENTS & MONETIZATION

### Stripe Integration

```typescript
// pages/api/stripe/checkout.ts
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const { tier } = req.body; // 'starter', 'pro', 'enterprise'

  const session = await stripe.checkout.sessions.create({
    customer_email: req.user.email,
    line_items: [
      {
        price: TIER_PRICES[tier], // Stripe price ID
        quantity: 1,
      },
    ],
    mode: 'subscription',
    success_url: 'https://yourapp.com/dashboard?success=true',
    cancel_url: 'https://yourapp.com/pricing',
  });

  res.json({ sessionId: session.id });
}

// Webhook handler for subscription updates
export async function handleStripeWebhook(event) {
  switch (event.type) {
    case 'customer.subscription.updated':
    case 'customer.subscription.created':
      await updateUserSubscription(event.data.object);
      break;
    case 'invoice.paid':
      await recordPayment(event.data.object);
      break;
  }
}
```

---

## 9. MONITORING & LOGGING

### Logging: **Axiom** or **LogRocket**
- Centralized log aggregation
- Real-time error tracking
- Performance monitoring

```typescript
import { captureException } from '@axiom/axiom';

try {
  await processJob(jobId);
} catch (error) {
  await captureException(error, { jobId, userId });
  throw error;
}
```

### Error Tracking: **Sentry**
```typescript
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  tracesSampleRate: 1.0,
  environment: process.env.NODE_ENV,
});
```

### APM: **New Relic** (optional, for scale)
- Monitor API response times
- Database query performance
- Worker job processing times

---

## 10. COMPLETE TECH STACK SUMMARY

```
┌─ FRONTEND ─────────────────────────────────┐
│ • Next.js 14 (React + TypeScript)          │
│ • Tailwind CSS + shadcn/ui                 │
│ • React Query (data fetching)              │
│ • Zustand (state management)               │
│ • Deployed: Vercel (automatic)             │
└────────────────────────────────────────────┘

┌─ BACKEND ──────────────────────────────────┐
│ • Node.js 20 LTS (Express.js + TypeScript) │
│ • Prisma ORM (database)                    │
│ • Bull Queue (Redis job queue)             │
│ • NextAuth.js (authentication)             │
│ • Stripe (payments)                        │
│ • Deployed: Render.com or AWS ECS          │
└────────────────────────────────────────────┘

┌─ DATA & FILES ─────────────────────────────┐
│ • PostgreSQL 15 (primary database)         │
│ • Redis (caching + job queue)              │
│ • AWS S3 (file storage)                    │
│ • ConvertAPI (DWG → PDF conversion)        │
└────────────────────────────────────────────┘

┌─ INFRASTRUCTURE ───────────────────────────┐
│ • Render.com (MVP - $50-200/month)         │
│ • AWS (production - $200-800/month)        │
│ • GitHub Actions (CI/CD)                   │
│ • Sentry (error tracking)                  │
│ • Axiom (logging)                          │
└────────────────────────────────────────────┘

┌─ DEVELOPER TOOLS ──────────────────────────┐
│ • VS Code (IDE)                            │
│ • TypeScript (type safety)                 │
│ • Jest (testing)                           │
│ • Postman / Insomnia (API testing)         │
│ • Docker (containerization)                │
│ • Git / GitHub (version control)           │
└────────────────────────────────────────────┘
```

---

## MVP FEATURE SET (First 3 Months)

```typescript
// Core functionality you'll build:

1. User Authentication
   - Sign up / Login
   - Google OAuth
   - Email verification

2. Dashboard
   - View past jobs
   - Job status tracking
   - Download results

3. Create Job (3 templates initially)
   - DWG to PDF (batch convert)
   - DWG to PNG/JPEG (image export)
   - Extract metadata (basic data extraction)

4. File Upload
   - Drag-and-drop to S3
   - Progress tracking
   - Max 100MB per file

5. Job Processing
   - Queue management
   - Real-time progress updates via WebSocket
   - Email notification when complete

6. Pricing
   - Free tier: 5 jobs/month, max 10MB
   - Starter: $19/month, unlimited jobs, 100MB max
   - Pro: $99/month, priority processing

7. Analytics (for you)
   - User signups
   - Jobs processed
   - Revenue tracking
```

---

## TIMELINE & EFFORT (with your skillset)

**Weeks 1-2: Setup & Architecture**
- Project scaffolding (Next.js, Express, PostgreSQL)
- Database schema
- Authentication setup
- Deployment pipeline

**Weeks 3-4: Frontend**
- Dashboard layout
- Job creation form
- File upload UI
- Job status tracking

**Weeks 5-6: Backend API**
- REST endpoints for jobs
- Database models
- Bull queue integration
- File upload handler

**Weeks 7-8: Processing Engine**
- ConvertAPI integration
- Job worker setup
- Error handling & retries
- Result delivery

**Weeks 9-10: Payments**
- Stripe integration
- Subscription logic
- Tier enforcement

**Weeks 11-12: Polish & Launch**
- Testing
- Performance optimization
- Security hardening
- Bug fixes

**Total: 12 weeks → Production MVP**

---

## COST BREAKDOWN (Year 1)

**Development**
- Your time: $0 (founder-driven)
- Freelance help (optional): $5,000-10,000

**Infrastructure (monthly)**
- Render.com or Railway: $100-200
- PostgreSQL: $50 (included in Render)
- Redis: $50
- S3 storage: $10
- ConvertAPI (pay-per-use): Variable ($100-500/month at scale)
- Stripe fees: 2.9% + $0.30 per transaction
- **Total monthly: $210-350 (MVP phase)**

**Tools & Services**
- GitHub Pro: $4/month
- Sentry: Free tier (or $29/month pro)
- Axiom logging: Free tier
- Domain: $10/year
- SSL: Free (Let's Encrypt)

**Year 1 Total: ~$3,000-6,000** (before revenue)

At 300 paying users spending $40/month average = $120,000 ARR
Minus infrastructure & payment processing (30% of revenue) = $84,000 net
**Break-even at ~75 paying customers**

---

## DEPLOYMENT CHECKLIST

- [ ] Environment variables configured
- [ ] Database migrations run
- [ ] Stripe webhooks configured
- [ ] S3 bucket policies set
- [ ] ConvertAPI credentials added
- [ ] Email service configured (SendGrid/Mailgun)
- [ ] CDN (Cloudflare) in front of app
- [ ] SSL certificates installed
- [ ] Monitoring/logging enabled
- [ ] Backup strategy documented
- [ ] Disaster recovery plan
- [ ] Terms of Service / Privacy Policy

---

## NEXT STEPS

1. **Fork this architecture** on GitHub
2. **Set up Next.js + Express locally** (1 hour)
3. **Create Render.com account** and deploy skeleton app (1 hour)
4. **Validate with users** before building (1 week)
5. **Build MVP according to timeline** (12 weeks)
6. **Launch to beta users** (week 13)
7. **Iterate based on feedback** (ongoing)
