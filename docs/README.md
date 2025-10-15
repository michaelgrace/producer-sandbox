# Interface Package (ShipFree SaaS Boilerplate)

**Package**: `@monorepo/interface`  
**Type**: Next.js 15 SaaS Frontend + Authentication + Payments  
**Tech Stack**: Next.js 15, TypeScript, TailwindCSS, Drizzle ORM, Supabase, Stripe/LemonSqueezy  
**Port**: 3000 (default Next.js)

---

## Overview

The interface package is based on **ShipFree** - a free, open-source alternative to ShipFast. It provides a production-ready SaaS boilerplate with user authentication, payment processing (Stripe & LemonSqueezy), email notifications, and a modern UI built with Next.js 15 and TailwindCSS.

### Key Features

- 🔐 **Authentication**: Supabase Auth with SSR support
- 💳 **Payments**: Dual payment provider support (Stripe + LemonSqueezy)
- 📧 **Email**: Mailgun integration for transactional emails
- 🎨 **Modern UI**: TailwindCSS + Radix UI components
- 📱 **Responsive**: Mobile-first design with dark mode
- 🗄️ **Database**: PostgreSQL via Drizzle ORM
- 🔍 **SEO**: Optimized meta tags, sitemaps, robots.txt
- 🐳 **Docker**: Dev & prod containerization ready

---

## Quick Start

### Prerequisites

- Node.js 20+
- pnpm 9.15.3+
- Docker Desktop (for database)
- Supabase account
- Stripe/LemonSqueezy account (for payments)

### Local Development

```bash
# 1. Navigate to package
cd packages/interface

# 2. Install dependencies
pnpm install

# 3. Copy environment template
cp .env.example .env

# 4. Configure environment variables
# Edit .env with your Supabase, Stripe, Mailgun credentials

# 5. Start development server
pnpm dev
# Opens on http://localhost:3000

# 6. Database setup
pnpm db:setup  # Push schema and seed data
```

### Docker Development

```bash
# Base setup (no database)
docker-compose -f docker/dev/docker-compose.yml up --build

# With PostgreSQL
docker-compose -f docker/dev/docker-compose.yml -f docker/dev/docker-compose.postgres.yml up --build

# With MongoDB (alternative)
docker-compose -f docker/dev/docker-compose.yml -f docker/dev/docker-compose.mongodb.yml up --build
```

---

## Configuration

### Environment Variables

Key settings in `.env`:

```bash
# Next.js
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=ShipFree

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Database (Drizzle)
DATABASE_URL=postgresql://user:password@localhost:5432/shipfree

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# LemonSqueezy
NEXT_PUBLIC_LEMON_SQUEEZY_STORE_ID=your_store_id
LEMON_SQUEEZY_API_KEY=your_api_key
LEMON_SQUEEZY_WEBHOOK_SECRET=your_webhook_secret

# Mailgun
MAILGUN_API_KEY=your_api_key
MAILGUN_DOMAIN=mg.yourdomain.com
MAILGUN_FROM_EMAIL=noreply@yourdomain.com
```

---

## Key Scripts

```bash
# Development
pnpm dev              # Start dev server with Turbopack
pnpm build            # Build for production
pnpm start            # Start production server
pnpm lint             # Run ESLint
pnpm format           # Format code with Prettier

# Database
pnpm db:migrate       # Push schema changes to database
pnpm db:generate      # Generate migrations
pnpm db:seed          # Seed database with test data
pnpm db:setup         # Full setup (migrate + seed)
```

---

## Features

### Authentication (Supabase)
- Email/Password authentication
- OAuth providers (GitHub, Google)
- SSR support via `@supabase/ssr`
- Protected routes with middleware
- Automatic session management

### Payments
- **Stripe**: Checkout sessions, webhooks, customer portal
- **LemonSqueezy**: Product variants, webhooks, license keys

### Email (Mailgun)
- Transactional emails (welcome, password reset, receipts)
- HTML templates
- Bounce/complaint tracking

### Database (Drizzle ORM)
- Type-safe schema definitions
- Automatic migrations
- Seed data utilities

---

## Recent Changes (October 2025)

### Cleanup & Organization
- ✅ Archived `README.md.orig.backup`
- ✅ Moved `prod.md` → `docs/production-notes.md`
- ✅ Archived nginx log files
- ✅ **Cleaned up corrupted Git structure** (removed root-level Git files)
- ✅ Created comprehensive documentation

---

## Integration Plans

### Phase 2: Monorepo Integration (Q4 2025)
- 📋 Absorb docling-ui package (document processing UI)
- 📋 Integrate with downloader package (YouTube ingestion)
- 📋 Connect to publisher pipeline
- 📋 Link transcript-processor, text-to-speech services

### Phase 3: Unified Platform
- 📋 Single Next.js frontend for all services
- 📋 Unified authentication across packages
- 📋 Shared component library

---

## Documentation

- **README.md** (this file) - Package overview and quick start
- **production-notes.md** - Nginx vs Kong comparison, production setup

---

**Maintainer**: Michael Grace  
**Last Updated**: October 4, 2025  
**Status**: Active Development  
**Based On**: ShipFree (Open Source SaaS Boilerplate)
