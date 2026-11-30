# RIVORA Engineering Guidelines

## Stack & Structure
- **Framework:** TanStack Start (`src/routes/`) + React 19 + Vite 8 + Tailwind CSS v4
- **Routes:** `src/routes/index.tsx` (`/`), `en.tsx` (`/en`), `ru.tsx` (`/ru`), `uz.tsx` (`/uz`), `admin.tsx` (`/admin`)
- **Server Functions:** `src/lib/contact.ts`, `src/lib/admin.ts`, `src/lib/security.ts`
- **Database Schema:** `supabase/migrations/`

## Commands
- `npm run dev` — start SSR dev server
- `npm run lint` — run ESLint & Prettier checks
- `npm run typecheck` — run `tsc --noEmit`
- `npm test` — run Node native TypeScript unit tests (`tests/*.test.ts`)
- `npm run build` — build production client, SSR, and Cloudflare Nitro bundle

## Security Rules
- Never expose `SUPABASE_SECRET_KEY`, `TELEGRAM_BOT_TOKEN`, `RIVORA_ADMIN_PASSWORD`, `RIVORA_ADMIN_SESSION_SECRET`, `UPSTASH_REDIS_REST_TOKEN`, or `TURNSTILE_SECRET_KEY` via `VITE_*` or client bundles.
- All mutating server functions must verify `isSameOriginRequest()` and enforce rate limiting (`checkRateLimit` / distributed store).
- Keep RLS enabled on all Supabase tables (`supabase/migrations/`). Public `anon` access may only `INSERT` leads with `status = 'new'`, never `SELECT`, `UPDATE`, or `DELETE`.
- Always sanitize user inputs before Telegram/log formatting and escape CSV formulas (`=`, `+`, `-`, `@`) on admin exports.
- Never force-push or rewrite published git history.
