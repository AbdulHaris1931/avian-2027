# AVIAN 2027 — The Crimson Serpent Kingdom

**Flagship Intercollegiate Management Meet & Registration Platform**  
Organized by the **Department of Management Studies, Annai Vailankanni Arts and Science College, Thanjavur**.

> **Born to Lead. Destined to Rule.** — *Strategize. Compete. Conquer.*

---

## Features Implemented

- **Untouched Official Brand Identity:** Static, uncropped institutional header banner (`/assets/college-banner.png`), central official AVIAN 2027 Crimson Serpent & Golden Crown Crest (`/assets/avian-crest.png`), and official college logo (`/assets/college-logo.png`).
- **8-Second Optional Cinematic Opening:** Once-per-session reveal with `Skip Intro`, optional video URL support, reduced-motion accessibility compliance, and zero interference with registration.
- **13-Section Flagship Public Website:** Hero, Live/Coming-Soon Royal Countdown, The Legacy, 8-Arena Battleground Posters, Royal Treasures, Royal Timeline, Royal Code Accordions, Royal Council, Hall of Champions, Configurable FAQs, Venue & Contact, Monumental CTA, and Footer.
- **7-Step Registration Wizard & Digital Event Pass:** Zod-validated Personal & Institution steps, live capacity/deadline/schedule-conflict enforcement, dynamic Team Registration step, Free / Manual Verification / Razorpay Payment modes, atomic `AV27-XXXXXX` ID generation, QR-verified Digital Event Pass, and one-click PDF download.
- **Participant Portal (`/participant/*`):** View registration status, request corrections, download Digital Event Pass PDF, read announcements, and download official verified certificates.
- **Role-Protected Admin Console (`/admin/*`):** Analytics charts (`recharts`), Participant CRUD + Excel (`.xlsx`) & CSV export + Audit Log, Event Manager, Teams, Payments, Attendance, Mobile Camera QR Scanner (`html5-qrcode`) + Manual ID check-in with duplicate prevention, Results Publisher, Certificate Issuer, Announcements, and No-Code Site Settings CMS.
- **Full Supabase Backend Package (`supabase/`):** 19 normalized PostgreSQL tables, strict RLS policies for 5 user roles, atomic `rpc_register_participant` & `rpc_verify_pass_public` functions, demo seed SQL, and 5 Deno Edge Functions (registration, pass verification, Razorpay order, HMAC-SHA256 Razorpay webhook, Resend email).

---

## Local Development Setup

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

> **Isolated Demo Preview Mode:** Without `.env` configured, the app runs against an isolated in-browser store (`localStorage`) so you can test the entire registration flow, PDF pass, QR check-in scanner, Participant Portal (`AV27-000001`), and Admin Console (`super_admin`, `faculty_coordinator`, `student_coordinator`, `volunteer`) without affecting any external database.

---

## Connecting a Dedicated Supabase Backend

1. Create a **new, dedicated Supabase project** for AVIAN 2027.
2. Run the SQL migrations in order inside the Supabase SQL Editor (or via `supabase db push`):
   - `supabase/migrations/0001_initial_schema.sql`
   - `supabase/migrations/0002_rls_policies.sql`
   - `supabase/migrations/0003_atomic_rpc.sql`
   - *(Optional for initial editable events)* `supabase/seed/demo_seed.sql`
3. Deploy the Edge Functions in `supabase/functions/`:
   - `register-participant`
   - `verify-pass`
   - `create-razorpay-order`
   - `razorpay-webhook`
   - `send-confirmation-email`
4. Configure Edge Function secrets in Supabase (`SUPABASE_SERVICE_ROLE_KEY`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL`).
5. Copy `.env.example` to `.env` and populate only the public `VITE_*` variables (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_RAZORPAY_KEY_ID`).

---

## Deploying to Netlify

The repository includes a production-ready `netlify.toml` with SPA routing, security headers, camera permission policy for the QR scanner, and `X-Robots-Tag: noindex, nofollow` for `/admin/*` and `/participant/*`.

```bash
npm run build
```

Upload `dist/` or connect the Git repository to Netlify and configure the `VITE_*` environment variables in Netlify Site Settings.

---

## Verification & Testing Checklist

- `npm run typecheck` — verifies zero TypeScript errors across all routes and services.
- `npm run build` — verifies production Vite bundle and code-split chunks.
- End-to-end manual verification:
  1. Register a participant for both an individual and team event at `/register` → verify `AV27-000002` generation, duplicate prevention, schedule conflict guard, and PDF pass download.
  2. Open `/verify/<token>` to confirm sanitized verification (no phone/email exposed).
  3. Log in to `/participant/login` with the new Registration ID → view pass, request correction, check announcements.
  4. Log in to `/admin/login` → inspect Analytics charts, export Excel/CSV, test `/admin/scanner` duplicate check-in prevention, publish a result in `/admin/results`, and configure an official event date in `/admin/settings` to activate the live homepage countdown.
