# RIVORA Platform

RIVORA is a full-stack business automation platform focused on helping small and medium-sized businesses manage leads and streamline operational workflows. The project brings together CRM/ERP-oriented tools, clinic workflows, HR-related solutions, AI-assisted qualification, and Telegram integrations.

> **Project status:** Active development. Features and integrations may evolve as the platform is built and tested.

## What RIVORA aims to solve

Many growing businesses rely on disconnected tools and manual processes to manage customer inquiries and day-to-day operations. RIVORA aims to make these workflows easier to manage through an integrated, modular platform.

## Architecture & Stack

- **Framework:** TanStack Start (React 19 + TanStack Router + SSR Server Functions)
- **Styling & Motion:** Tailwind CSS v4 + Framer Motion (`motion/react`) + Lucide icons
- **Backend Storage & Alerts:** Supabase REST API (`leads` table) + Telegram Bot API notifications
- **Runtime / Deploy Target:** Vite 8 + Nitro (`cloudflare-module` preset)

## Key Features

- **Multilingual UI (EN / RU / UZ):** Language switching across navigation, hero preview, services, ROI calculator, pricing, FAQ, legal modals, and contact form.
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

## Screenshots

Screenshots of the running application will be added here.

Suggested structure:

```text
docs/
  screenshots/
    dashboard.png
    crm.png
    ai-assistant.png
    analytics.png
```

When the images are committed, embed them here with relative Markdown paths so they render directly on GitHub.

## Local Development

### Prerequisites

- Node.js (use a version compatible with the project dependencies)
- npm
- Supabase project credentials and Telegram credentials for the integrations you want to test

### Setup

```bash
npm install
cp .env.example .env
```

Add the required values to `.env` before starting the application. Keep secrets server-side and never commit a populated `.env` file.

Start the development server:

```bash
npm run dev
```

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Build client, SSR, and Nitro production bundle
- `npm run preview` — Preview production build locally
- `npm run lint` — Run ESLint checks
- `npm run format` — Format source files with Prettier

## Required Environment Variables

See [`.env.example`](.env.example) for required server-side secrets. Never expose `SUPABASE_SECRET_KEY`, `TELEGRAM_BOT_TOKEN`, or `RIVORA_ADMIN_*` variables with a `VITE_` prefix.

## Expected Supabase `leads` Table Schema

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

## Contributing

Issues and pull requests are welcome. For substantial changes, please open an issue first to discuss the proposed implementation. When submitting a pull request, include a clear summary, relevant testing details, and screenshots for user-facing UI changes.

## License

A license has not yet been added. Until a license is published, do not assume that the repository grants permission to use, modify, or redistribute its code.
