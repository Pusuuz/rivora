# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in the RIVORA platform, please report it responsibly to **hello@rivora.uz** instead of opening a public issue.

Please include:
- A clear description of the vulnerability and potential impact
- Steps or a minimal proof of concept to reproduce the issue
- Any relevant headers, route paths, or payload details

We aim to acknowledge reports within 24 hours and remediate confirmed issues promptly.

## Implemented Controls

- **Database:** Supabase Row-Level Security (`supabase/migrations/20261130000000_create_leads.sql`) restricts `anon` keys strictly to `INSERT` (`status = 'new'`, `consent_accepted = true`) with length constraints. Admin reads/writes use `SUPABASE_SECRET_KEY` on the server only.
- **Session Auth:** HMAC-SHA256 signed expiring cookies (`HttpOnly`, `SameSite=Strict`, `Secure` on HTTPS) verified with constant-time comparison.
- **Abuse & CSRF Protection:** `Origin` / `Sec-Fetch-Site` validation on mutating server functions, `CF-Connecting-IP` rate limiting (Upstash Redis distributed support with memory fallback), optional Cloudflare Turnstile verification, and an invisible form honeypot.
- **Browser & Output Hardening:** Strict CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `no-store` & `noindex` on `/admin` and `/_serverFn`, input control-char stripping, and CSV formula-injection escaping.
