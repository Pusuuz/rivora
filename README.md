 

# RIVORA Web Platform & Lead CRM

Marketing platform, interactive product showcase, localized SEO routes (`/`, `/en`, `/ru`, `/uz`), and lead management CRM (`/admin`) for **RIVORA**.

> **Scope Transparency:** The live production backend powers multilingual landing pages, interactive ROI estimation, validated lead submission into Supabase, Telegram notifications, and the `/admin` lead pipeline CRM. The Command Center dashboard and module previews (`Rivora CRM`, `Rivora ERP`, `Rivora Clinic`, `Rivora HR`, `Rivora AI`) on the landing page are interactive client-side product demonstrations.

## Stack

- **Framework:** TanStack Start (React 19 + TanStack Router SSR + Server Functions)
- **Styling & Motion:** Tailwind CSS v4 + Framer Motion (`motion/react`) + Lucide icons
- **Database & Alerts:** Supabase PostgreSQL (REST + RLS) & Telegram Bot API
- **Runtime / Edge Target:** Vite 8 + Nitro (`3.0.260603-beta`, `cloudflare-module` preset — pinned to match `@tanstack/react-start` v1.168+)
- **License:** Proprietary (see [LICENSE](./LICENSE))

## Lead Flow Architecture

```text
Visitor Form (/en, /ru, /uz)
  ├─ Client validation + Privacy consent checkbox + Honeypot
  └─ POST Server Function (submitContact)
       ├─ Same-Origin / Sec-Fetch-Site check
       ├─ CF-Connecting-IP rate limit (Upstash Redis or memory fallback)
       ├─ Optional Cloudflare Turnstile verification
       ├─ 1) Persist lead -> Supabase `public.leads` (RLS insert-only, 8s timeout)
       └─ 2) Best-effort alert -> Telegram Bot API (5s timeout, non-blocking)
                                    │
                                    ▼
                        Admin CRM (/admin)
               HMAC-SHA256 HttpOnly cookie + Supabase Secret Key
```

## Implemented vs. Roadmap

### Live Today
- Localized SSR routes: `/`, `/en`, `/ru`, `/uz` with canonical tags, `hreflang`, JSON-LD (`Organization`, `FAQPage`), `sitemap.xml`, `robots.txt`, and `og-image.svg`
- Dual theme (`Obsidian` dark & `Daylight` architectural light) with theme-reactive UI elements
- Interactive IDE code execution window, Command Center preview, and ROI calculator
- Supabase RLS schema (`supabase/migrations/20261130000000_create_leads.sql`) + Telegram alerts
- Protected `/admin` leads CRM with status tracking, search, filter, safe deletion confirmation, and formula-escaped CSV export

### Planned / Next Phase
- Migrate `/admin` single-password auth to Supabase Auth with individual accounts, MFA, and audit logs
- Enforce Cloudflare WAF Rate Limiting rules & Turnstile widget in production DNS
- Dedicated standalone deployments for `Rivora Clinic`, `Rivora CRM`, and `Rivora ERP` client portals

## Local Setup

Requires Node.js `>=20` (`.nvmrc` targets `22`) and `npm`.

```bash
npm install
cp .env.example .env
npm run dev
```

Apply the database migration in `supabase/migrations/20261130000000_create_leads.sql` to your Supabase project before testing lead submissions.

## Scripts

- `npm run dev` — Start SSR development server
- `npm run lint` — Run ESLint + Prettier checks
- `npm run typecheck` — Run TypeScript compiler check (`tsc --noEmit`)
- `npm test` — Run unit tests (`node --test tests/*.test.ts`)
- `npm run build` — Build client, SSR, and Cloudflare Nitro bundle

## Security

See [SECURITY.md](./SECURITY.md) for the security architecture and vulnerability disclosure instructions.
