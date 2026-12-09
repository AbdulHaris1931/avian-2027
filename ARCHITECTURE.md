# AVIAN 2027 — System Architecture

## 1. High-Level Overview

AVIAN 2027 is a full-stack event showcase, registration, participant portal, and administration platform built with:

- **Frontend:** React 19, Vite, TypeScript, Tailwind CSS v4, React Router v7, React Hook Form + Zod, GSAP + ScrollTrigger, Motion (`motion/react`), Lucide Icons, Recharts, `qrcode`, `html5-qrcode`, `jspdf`, `xlsx`.
- **Backend:** Supabase (PostgreSQL 15+, Supabase Auth, Supabase Storage, Row Level Security, and Deno Edge Functions).
- **Hosting:** Netlify (SPA + security headers via `netlify.toml`) + Supabase managed backend.

> **Isolation Guarantee:** All database schemas, RLS policies, seed scripts, and Edge Functions live locally inside `supabase/` in this repository. No external or unrelated database is modified automatically.

---

## 2. Directory Structure

```text
AVIAN 2027/
├── public/
│   ├── assets/
│   │   ├── avian-crest.png          # Official untouched AVIAN 2027 crest
│   │   ├── college-banner.png       # Official untouched AVASC college header
│   │   └── college-logo.png         # Official untouched AVASC logo
│   ├── robots.txt
│   └── sitemap.xml
├── supabase/
│   ├── migrations/
│   │   ├── 0001_initial_schema.sql  # 19 normalized tables, constraints, indexes
│   │   ├── 0002_rls_policies.sql    # Role-based RLS helper functions & policies
│   │   └── 0003_atomic_rpc.sql      # Atomic registration, capacity lock, QR verification
│   ├── seed/
│   │   └── demo_seed.sql            # Clearly marked demonstration data (is_demo = true)
│   └── functions/
│       ├── register-participant/    # Server-side validated registration & atomic ID generation
│       ├── verify-pass/             # Secure QR token verification & duplicate-safe check-in
│       ├── create-razorpay-order/   # Server-side Razorpay order creation
│       ├── razorpay-webhook/        # HMAC-SHA256 webhook verification & idempotent update
│       └── send-confirmation-email/ # Resend transactional email dispatch
├── src/
│   ├── config/                      # Site configuration, routes, brand tokens, demo dataset
│   ├── types/                       # Strongly typed domain & database interfaces
│   ├── lib/                         # Supabase client, PDF pass/certificate generator, Excel/CSV export, QR helpers
│   ├── services/                    # Data access layer (Supabase-first with graceful local demo mode)
│   ├── context/                     # Auth & RBAC context, SiteConfig context, Toast notifications
│   ├── hooks/                       # Reduced motion, SEO metadata, debounce
│   ├── components/
│   │   ├── layout/                  # CollegeBanner, Navbar, Footer, PublicLayout, PortalLayout, AdminLayout
│   │   ├── cinematic/               # CinematicIntro, CrimsonAtmosphere, OrnamentalDivider, MagneticButton
│   │   ├── ui/                      # Button, Input, Select, Modal, Badge, Accordion, Skeleton
│   │   ├── pass/                    # DigitalEventPass (interactive + printable/PDF)
│   │   └── auth/                    # ProtectedRoute (role-guarded)
│   └── pages/
│       ├── public/                  # Home, About, Events, EventDetail, Schedule, Rules, Results, Contact, Register, RegistrationSuccess, Privacy, Terms, VerifyPass
│       ├── participant/             # Login, Dashboard, Registration, Pass, Certificates
│       └── admin/                   # Login, Dashboard, Participants, Events, Teams, Payments, Attendance, Scanner, Results, Certificates, Announcements, Settings
├── DESIGN.md
├── ARCHITECTURE.md
├── README.md
├── .env.example
└── netlify.toml
```

---

## 3. Data & Execution Modes

The service layer (`src/services/avianService.ts`) supports two clean modes:

1. **Production Mode (Supabase Connected):**
   - Activated automatically when `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are configured in `.env`.
   - All reads, writes, authentication, RBAC checks, storage uploads, and atomic registration RPCs execute against Supabase PostgreSQL + Edge Functions.
   - Never simulates success if a backend call fails; surfaces explicit error states.
2. **Demo / Preview Mode (Unconfigured Environment):**
   - When Supabase credentials are not yet supplied, the app runs against an isolated, clearly labeled in-browser demonstration store (`is_demo: true`, persisted in `localStorage` under `avian27_demo_v1`) so every route, registration wizard, PDF pass, QR check-in scanner, participant portal, and admin CRUD flow can be tested end-to-end immediately.
   - A subtle, dismissible banner clearly indicates when the platform is running in **Demo Preview Mode** vs **Live Supabase Mode**.

---

## 4. Security & RBAC Model

| Role | Scope | Enforced At |
| :--- | :--- | :--- |
| `super_admin` | Full read/write across all tables, settings, roles, audit logs | PostgreSQL RLS + Edge Functions |
| `faculty_coordinator` | Approve/reject registrations, manage payments, view/export reports, publish results | PostgreSQL RLS + Edge Functions |
| `student_coordinator` | Manage assigned events, view event participants, publish event results | PostgreSQL RLS + Edge Functions |
| `volunteer` | Scan QR passes and record attendance check-ins only | PostgreSQL RLS + Edge Functions |
| `participant` | Read own profile, registration, pass, certificates, announcements; request corrections | PostgreSQL RLS (`auth.uid()`) |

### Key Security Invariants
- **No exposed secrets:** Only `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_RAZORPAY_KEY_ID` (public key) are ever read by the frontend. `SUPABASE_SERVICE_ROLE_KEY`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, and `RESEND_API_KEY` exist exclusively in Supabase Edge Function secrets.
- **Atomic Registration & Capacity Lock:** `rpc_register_participant` acquires `FOR UPDATE` row locks on selected events inside a single PostgreSQL transaction, checks capacity, deadline, schedule conflicts, and duplicate `(email, event_id)` constraints, and issues sequential `AV27-000001` IDs via a Postgres sequence.
- **Privacy-Safe QR Tokens:** QR codes encode an opaque, signed/high-entropy `verification_token` (`/verify/<token>`) rather than raw PII (no phone/email embedded in the QR payload).
- **Payment Integrity:** Manual payment proofs always enter `pending_verification` status; Razorpay payments are confirmed only via HMAC-SHA256 verified webhooks with idempotent `provider_event_id` deduplication.

---

## 5. Performance & Accessibility Strategy

- Route-level code splitting via `React.lazy` + `Suspense` (admin charts, QR scanner, PDF generator, and Excel exporter are never loaded on the public homepage).
- Self-hosted / preconnected Google Fonts (`Cinzel Decorative`, `Cinzel`, `Cormorant Garamond`, `Manrope`, `Inter`) with `display=swap`.
- Full `prefers-reduced-motion` support across GSAP ScrollTrigger, Motion transitions, particle canvas, and the optional 8-second cinematic intro.
- Private `/participant/*` and `/admin/*` routes include `<meta name="robots" content="noindex, nofollow" />`.
