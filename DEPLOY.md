# Deploy: GitHub + Vercel (live + test)

Everything is committed locally on branch `main`. Two commits are ready to push. You need **one-time browser login** for GitHub and Vercel (this machine is not authenticated yet).

---

## Part 1 — Push to GitHub (~5 min)

### 1. Log in to GitHub CLI

Open PowerShell in the project folder:

```powershell
cd "G:\Kasserine Project"
gh auth login
```

Choose:

- **GitHub.com**
- **HTTPS**
- **Login with a web browser** (easiest)

### 2. Create the repo and push

```powershell
gh repo create kasserine-project --public --source=. --remote=origin --push --description "Socratic AI coach for leaders"
```

If the repo name is taken, pick another:

```powershell
gh repo create the-kasserine-project --public --source=. --remote=origin --push
```

Verify: open `https://github.com/YOUR_USERNAME/kasserine-project`

CI runs automatically on push (`.github/workflows/ci.yml`).

---

## Part 2 — Vercel: test (preview) + live (production)

### 1. Log in to Vercel CLI

```powershell
npm install -g vercel
vercel login
```

Complete the browser/device login when prompted.

### 2. Link the project

```powershell
cd "G:\Kasserine Project"
vercel link
```

- Set up and deploy? **Y**
- Which scope? your account/team
- Link to existing project? **N** (first time)
- Project name: `kasserine-project`

### 3. Connect GitHub in Vercel Dashboard (recommended)

1. [vercel.com/new](https://vercel.com/new) → Import `kasserine-project` from GitHub
2. Framework: **Next.js** (auto-detected)
3. Deploy

This gives you:

| Environment | Trigger | URL |
|-------------|---------|-----|
| **Preview (test)** | every push to a branch / PR | `https://kasserine-project-xxx.vercel.app` |
| **Production (live)** | push to `main` | `https://kasserine-project.vercel.app` (+ custom domain later) |

### 4. Environment variables in Vercel

**Project → Settings → Environment Variables**

Add every variable from `.env.example`. Use **different values** for Preview vs Production:

| Variable | Preview | Production |
|----------|---------|------------|
| Clerk keys | **Test** app (`pk_test_`, `sk_test_`) | **Live** app (`pk_live_`, `sk_live_`) |
| Supabase | **Staging** project URL + keys | **Production** project URL + keys |
| Stripe | **Test** mode keys + test `price_` | **Live** keys + live `price_` |
| `ANTHROPIC_API_KEY` | your key | your key |
| `NEXT_PUBLIC_APP_URL` | leave empty (Vercel URL auto) | `https://yourdomain.com` |

Scope each var: check **Production**, **Preview**, and **Development** as appropriate.

### 5. Redeploy after env vars

```powershell
vercel --prod
```

Or push to `main` if GitHub integration is connected.

---

## Part 3 — Backend services (do once per environment)

### Supabase (run separately for staging + production)

In each project's **SQL Editor**, run in order:

1. `sql/schema.sql`
2. `sql/stripe.sql`

### Clerk (separate apps recommended)

**Test app** (Preview/local):

- Configure → Integrations → **Supabase** → Enable
- Add allowed redirect URLs: `http://localhost:3000/*`, `https://*.vercel.app/*`

**Live app** (Production):

- Same Supabase integration
- Redirect URLs: `https://yourdomain.com/*`, production Vercel URL

In **Supabase → Authentication → Third-party auth**, add Clerk for each Supabase project.

### Stripe webhooks (one endpoint per deployed URL)

| Environment | Webhook URL |
|-------------|-------------|
| Preview | `https://YOUR-PREVIEW-URL.vercel.app/api/stripe/webhook` |
| Production | `https://yourdomain.com/api/stripe/webhook` |

Events: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`

Local dev:

```powershell
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

---

## Part 4 — Verify

1. **Preview**: open the Vercel preview URL → landing → sign up → `/coach` (or `/upgrade` if individual)
2. **Production**: same on production URL after `main` deploy
3. GitHub **Actions** tab shows green CI on `main`

---

## Quick reference — local only

```powershell
npm install
cp .env.example .env.local   # fill in test keys
npm run dev
```

---

## Repo status (local)

```
main @ d2b0998 — CI workflow + full app
main @ 695bb92 — MVP application
```

Run Part 1 once; Vercel auto-deploys on every future `git push`.
