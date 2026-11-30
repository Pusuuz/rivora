# RIVORA Platform

Full-stack web platform and lead management CRM for **RIVORA** — AI business automation, custom CRM/ERP, clinic systems, and Telegram bots.

## Architecture & Stack

- **Framework:** TanStack Start (React 19 + TanStack Router + SSR Server Functions)
- **Styling & Motion:** Tailwind CSS v4 + Framer Motion (`motion/react`) + Lucide icons
- **Backend Storage & Alerts:** Supabase REST API (`leads` table) + Telegram Bot API notifications
- **Runtime / Deploy Target:** Vite 8 + Nitro (`cloudflare-module` preset)

## Key Features

- **Multilingual UI (`EN / RU / UZ`):** Instant language switching across navigation, hero preview, services, ROI calculator, pricing, FAQ, legal modals, and contact form.
- **Interactive Product Demos:**
  - 3-tab Command Center preview in Hero (`Operations`, `AI Qualifier`, `Clinic & Bot`)
  - Modular suite switcher (`Rivora CRM`, `Rivora ERP`, `Rivora Clinic`, `Rivora HR`, `Rivora AI`)
  - Interactive ROI Estimator with dynamic tier recommendation and direct pre-fill into the lead form
- **Admin CRM (`/admin`):**
  - Pipeline KPIs (`Total`, `New`, `Contacted`, `In progress`, `Completed`)
  - Search, status filtering, status updates, safe lead deletion confirmation, and formula-safe CSV export

## Security Model

- **Session Auth:** HMAC-SHA256 signed expiring session tokens (`HttpOnly`, `SameSite=Strict`, `Secure` on HTTPS) verified with constant-time comparison.
- **Abuse & CSRF Protection:** Same-origin (`Origin` / `Sec-Fetch-Site`) verification on mutating server functions, sliding-window IP rate limiting on `/admin` login and contact submission, and an invisible anti-bot honeypot field.
- **Transport & Browser Hardening:** Strict `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `no-store` cache policy, and `X-Robots-Tag: noindex, nofollow` on `/admin` and server RPCs.
- **Sanitization:** Control-character stripping on lead fields and CSV formula-injection escaping (`=`, `+`, `-`, `@`) on exports.

## Local Development

```bash
npm install
cp .env.example .env
npm run dev
```

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Build client, SSR, and Nitro production bundle
- `npm run preview` — Preview production build locally
- `npm run lint` — Run ESLint + Prettier checks
- `npm run format` — Format source files with Prettier

## Required Environment Variables

See `.env.example` for required server-side secrets. Never expose `SUPABASE_SECRET_KEY`, `TELEGRAM_BOT_TOKEN`, or `RIVORA_ADMIN_*` variables with a `VITE_` prefix.

### Expected Supabase `leads` Table Schema

```sql
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  company text not null,
  email text not null,
  phone text,
  message text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);
```
