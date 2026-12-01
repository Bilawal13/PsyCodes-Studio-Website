# PsyCodes Studio — Production Web Platform

> **Tagline:** Code. Create. Automate.  
> **Headquarters:** Karachi, Pakistan  
> **Contact:** [psycodestech@gmail.com](mailto:psycodestech@gmail.com)

---

## 1. Architecture Overview

PsyCodes Studio is a React 18 + TypeScript + Vite 6 + Tailwind CSS + Supabase web platform featuring:
- **Homepage**: Editorial Hero, Value & Digital Product Ecosystem, Animated 5-Pillar Service Stacking Deck, PsyCodes Lab Showcase (backed by the canonical project registry), Global Reach (Natural Earth 110m vector map), Why PsyCodes, Five-Stage Delivery Timeline, and Psycho Mascot showcase.
- **Services (`/services` & `/services/:pillarId`)**: Five service pillars (`development`, `ai-automation`, `content-media`, `design-branding`, `devops-cloud`) unified with Supabase `public.services` overrides and additional offerings.
- **PsyCodes Lab (`/lab` & `/lab/:slug`)**: Published portfolio & live game prototypes backed by Supabase `public.projects` and `public.games`.
- **PsyCodes Arcade (`/arcade` & `/arcade/:slug`)**: Browser-playable HTML5 games & upcoming builds backed by Supabase `public.games`.
- **Studio / Manifesto (`/about`)**: Studio philosophy, verified team roster, and workflow.
- **Contact (`/contact`) & Legal (`/privacy`, `/terms`)**: Zod-validated inquiry submission persisted to Supabase `public.inquiries` with server-authoritative Resend email dispatch via Supabase Edge Functions, durable Postgres rate limiting, optional Cloudflare Turnstile verification, and persisted newsletter signup (`public.newsletter_subscribers`).
- **Admin Dashboard (`VITE_ADMIN_PATH`, default `/admin-vault`)**: Server-verified Supabase Auth + `profiles.role === 'admin'` authorization with full React Hook Form + Zod CRUD for Projects, Arcade Games, Services, Inquiries, and Settings.

---

## 2. Runtime & Local Development Setup

- **Node.js Requirement:** `>= 22.12.0` (enforced via `package.json` `engines`, `.nvmrc`, and GitHub Actions CI).

```bash
npm ci
cp .env.example .env
npm run dev
```

### Scripts
- `npm run dev` — Start Vite dev server (port 3000)
- `npm run typecheck` — Strict TypeScript check (`tsc --noEmit`)
- `npm run test` — Run Vitest unit & integration test suite
- `npm run build` — Typecheck, Vite production build, and static route SEO metadata prerendering (`tsc --noEmit && vite build && node scripts/prerender-meta.mjs`)

---

## 3. Environment Variables

### Client-Side (`.env` and Vercel Environment Variables)
Never place private secrets in `VITE_*` variables.
- `VITE_SUPABASE_URL` — Your Supabase Project URL
- `VITE_SUPABASE_ANON_KEY` — Your Supabase public anon/publishable key (protected by PostgreSQL RLS)
- `VITE_SITE_URL` — Canonical domain (e.g., `https://www.psycodestudio.tech`)
- `VITE_STUDIO_EMAIL` — Public studio contact email (`psycodestech@gmail.com`)
- `VITE_ADMIN_PATH` — Configurable admin route path (default `/admin-vault`)
- `VITE_TURNSTILE_SITE_KEY` — **Required in production:** Cloudflare Turnstile public site key (production deployments block inquiry submission if missing)
- `VITE_ENABLE_DEMO_DATA` — *(Optional, default `false`)* Explicit opt-in for local mock data only

### Server-Side Secrets (Supabase Secrets ONLY — never in `.env`)
**Required in production** (never set `ANTI_SPAM_MODE="development"` in production):
```bash
npx supabase secrets set RESEND_API_KEY=re_your_api_key_here
npx supabase secrets set RESEND_FROM_EMAIL="PsyCodes Studio <noreply@psycodestudio.tech>"
npx supabase secrets set STUDIO_EMAIL="psycodestech@gmail.com"
npx supabase secrets set TURNSTILE_SECRET_KEY="0x_your_turnstile_secret"
npx supabase secrets set TURNSTILE_EXPECTED_HOSTNAMES="www.psycodestudio.tech,psycodestudio.tech"
npx supabase secrets set TURNSTILE_EXPECTED_ACTION="inquiry_submit"
npx supabase secrets set ALLOWED_ORIGINS="https://www.psycodestudio.tech,https://psycodestudio.tech"
```

---

## 4. Supabase Database Migrations, Admin Bootstrap & Edge Function Deployment

1. **Apply forward-only migrations** (via Supabase SQL Editor or `npx supabase db push`):
   - `supabase/migrations/20261201000000_canonical_production_schema.sql` — Canonical tables, triggers, hardened RLS, `newsletter_subscribers`, storage MIME/size limits.
   - `supabase/migrations/20261201120000_second_audit_hardening.sql` — Independent email delivery tracking columns, durable Postgres rate limiter (`edge_rate_limits` + `check_and_increment_rate_limit`), auto-`member` signup trigger (`on_auth_user_created`), trusted `bootstrap_admin_by_email` helper, `NOT NULL` backfills, and `site_settings.is_public` allowlist.
   - `supabase/migrations/20261201180000_final_production_hardening.sql` — Atomic Postgres email dispatch claim/lock table (`inquiry_email_dispatches`) + `claim_inquiry_email_dispatch` / `finalize_inquiry_email_dispatch` RPCs for concurrency-safe Resend idempotency.
   - `supabase/migrations/20261201200000_final_remaining_fixes.sql` — Single-trip `get_public_services_catalog()` RPC + initialization trigger, removes direct anonymous `inquiries` INSERT RLS, and adds `'uncertain'` email dispatch state with 24h Resend idempotency window checks.

2. **First-Admin Provisioning (Trusted Dashboard / `service_role` Only)**:
   - Public users cannot insert profiles with arbitrary roles or self-promote.
   - Create the user in **Supabase Dashboard → Authentication → Users** (with Auto Confirm enabled), then run in **SQL Editor** (which runs with privileged access):
   ```sql
   SELECT * FROM public.bootstrap_admin_by_email('your-admin@domain.com');
   ```
   This safely **creates the `public.profiles` row if it does not yet exist** or upgrades an existing profile to `role = 'admin'`.

3. **Deploy the inquiry Edge Functions**:
   ```bash
   npx supabase functions deploy submit-inquiry
   npx supabase functions deploy send-inquiry-email
   ```

---

## 5. CI & GitHub Branch Protection

GitHub Actions (`.github/workflows/ci.yml`) runs on every push and pull request to `main` using Node 22:
1. `npm ci`
2. `npm run typecheck`
3. `npm run test`
4. `npm run build`

### Recommended GitHub Branch Protection (`main`)
In **GitHub → Settings → Branches → Branch protection rules** for `main`:
- Enable **Require a pull request before merging** (optional for solo maintainer, recommended for teams).
- Enable **Require status checks to pass before merging** and select the **`verify`** job from `.github/workflows/ci.yml`.
- Enable **Require branches to be up to date before merging**.
- Enable **Do not allow bypassing the above settings** for production safety.

---

## 6. Deployment (Vercel)

1. Connect the GitHub repository in Vercel and set **Node.js Version** to `22.x` in Project Settings.
2. Configure `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_SITE_URL`, `VITE_STUDIO_EMAIL`, `VITE_ADMIN_PATH`, and **required** `VITE_TURNSTILE_SITE_KEY` in Vercel Environment Variables (as non-sensitive **Config** values).
3. `vercel.json` handles SPA rewrites to `/index.html`, while `dist/<route>/index.html` files generated by `scripts/prerender-meta.mjs` serve route-specific SEO & OpenGraph metadata directly.
