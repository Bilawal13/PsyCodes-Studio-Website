# PsyCodes Studio — Production Web Platform

> **Tagline:** Code. Create. Automate.  
> **Headquarters:** Karachi, Pakistan  
> **Contact:** [psycodestech@gmail.com](mailto:psycodestech@gmail.com)

---

## 1. Architecture Overview

PsyCodes Studio is a React 18 + TypeScript + Vite 6 + Tailwind CSS + Supabase web platform featuring:
- **Homepage**: Editorial Hero, Value & Digital Product Ecosystem, Interactive 5-Pillar Service Discovery, PsyCodes Lab Showcase (backed by the canonical project registry), Global Reach (Natural Earth 110m vector map), Why PsyCodes, Five-Stage Delivery Timeline, and Psycho Mascot showcase.
- **Services (`/services` & `/services/:pillarId`)**: Five service pillars (`development`, `ai-automation`, `content-media`, `design-branding`, `devops-cloud`) with dedicated detail pages, bespoke 3D category visuals, and pre-filled contact routing.
- **PsyCodes Lab (`/lab` & `/lab/:slug`)**: Published portfolio & prototypes backed by Supabase `public.projects`.
- **PsyCodes Arcade (`/arcade` & `/arcade/:slug`)**: Browser-playable HTML5 games & upcoming builds backed by Supabase `public.games`.
- **Studio / Manifesto (`/about`)**: Studio philosophy, verified team roster, and workflow.
- **Contact (`/contact`) & Legal (`/privacy`, `/terms`)**: Zod-validated inquiry submission persisted to Supabase `public.inquiries` with server-side Resend email dispatch via Supabase Edge Functions, plus persisted newsletter signup (`public.newsletter_subscribers`).
- **Admin Dashboard (`VITE_ADMIN_PATH`, default `/admin-vault`)**: Server-verified Supabase Auth + `profiles.role === 'admin'` authorization protecting Projects, Games, Services, Inquiries, and Settings.

---

## 2. Local Development Setup

```bash
npm install
cp .env.example .env
npm run dev
```

### Scripts
- `npm run dev` — Start Vite dev server (port 3000)
- `npm run typecheck` — Strict TypeScript check (`tsc --noEmit`)
- `npm run test` — Run Vitest unit & integration test suite
- `npm run build` — Full TypeScript + Vite production build (`tsc -b && vite build`)

---

## 3. Environment Variables

### Client-Side (`.env` and Vercel Environment Variables)
Never place private secrets in `VITE_*` variables.
- `VITE_SUPABASE_URL` — Your Supabase Project URL
- `VITE_SUPABASE_ANON_KEY` — Your Supabase public anon/publishable key (protected by PostgreSQL RLS)
- `VITE_SITE_URL` — Canonical domain (e.g., `https://www.psycodestudio.tech`)
- `VITE_STUDIO_EMAIL` — Public studio contact email (`psycodestech@gmail.com`)
- `VITE_ADMIN_PATH` — Configurable admin route path (default `/admin-vault`)

### Server-Side Secrets (Supabase Secrets ONLY — never in `.env`)
```bash
supabase secrets set RESEND_API_KEY=re_your_api_key_here
supabase secrets set RESEND_FROM_EMAIL="PsyCodes Studio <noreply@psycodestudio.tech>"
supabase secrets set STUDIO_EMAIL="psycodestech@gmail.com"
```

---

## 4. Supabase Database Migration & Edge Function Deployment

1. **Link your active Supabase project**:
   ```bash
   supabase link --project-ref <your-project-ref>
   ```
2. **Apply migrations (non-destructive forward migration)**:
   - `supabase/migrations/20260101000000_psycodes_schema.sql` (base schema)
   - `supabase/migrations/20261201000000_canonical_production_schema.sql` (canonical columns, triggers, hardened RLS, `newsletter_subscribers`, storage MIME/size limits)
   ```bash
   supabase db push
   ```
3. **Assign an Admin user** (in Supabase Dashboard SQL Editor using `service_role`):
   ```sql
   UPDATE public.profiles SET role = 'admin' WHERE email = 'your-admin@domain.com';
   ```
4. **Deploy the inquiry email Edge Function**:
   ```bash
   supabase functions deploy send-inquiry-email
   ```

---

## 5. Deployment (Vercel)

1. Connect the GitHub repository in Vercel.
2. Configure `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_SITE_URL`, `VITE_STUDIO_EMAIL`, and `VITE_ADMIN_PATH` in Vercel Project Settings → Environment Variables.
3. `vercel.json` handles SPA rewrites to `/index.html`.
