# The Kasserine Project

A subscription web app where leaders chat privately with a Socratic AI coach that only asks questions.

## Stack

- Next.js 16 (App Router) + TypeScript + Tailwind CSS
- [Clerk](https://clerk.com) — auth + organizations
- [Supabase](https://supabase.com) — Postgres
- [Anthropic](https://anthropic.com) — Claude (`claude-sonnet-4-6`)
- [Stripe](https://stripe.com) — individual plan ($30/mo)
- [Vercel](https://vercel.com) — hosting

## Local development

```bash
npm install
cp .env.example .env.local   # fill in values
```

Run Supabase migrations in order (SQL Editor):

1. `sql/schema.sql`
2. `sql/stripe.sql`

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environments

| Environment | Branch | URL | Purpose |
|-------------|--------|-----|---------|
| **Preview (test)** | any PR / branch | `*.vercel.app` | Staging with test API keys |
| **Production (live)** | `main` | your custom domain | Live users |

Use **separate** Clerk apps, Supabase projects, and Stripe modes for preview vs production. Never share production secrets with preview deployments.

### Vercel env vars

Set these in **Project → Settings → Environment Variables**:

- **Production**: live Clerk keys, production Supabase, Stripe **live** keys, `NEXT_PUBLIC_APP_URL=https://yourdomain.com`
- **Preview**: test Clerk keys, staging Supabase, Stripe **test** keys, leave `NEXT_PUBLIC_APP_URL` unset (Vercel URL is used automatically)

Required variables: see [`.env.example`](.env.example).

### Stripe webhooks (per environment)

| Environment | Endpoint |
|-------------|----------|
| Preview | `https://<preview-url>/api/stripe/webhook` |
| Production | `https://yourdomain.com/api/stripe/webhook` |

Events: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`

Local: `stripe listen --forward-to localhost:3000/api/stripe/webhook`

### Clerk

Enable Organizations. Add Supabase third-party auth in both Clerk and Supabase dashboards.

## Scripts

```bash
npm run dev      # local server
npm run build    # production build
npm run lint     # ESLint
```

## Privacy

- Coach system prompt and `ANTHROPIC_API_KEY` are server-only
- All API routes scope data to the signed-in Clerk user
- Org admins see aggregate counts only — never message content
