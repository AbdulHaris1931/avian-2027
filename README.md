# AVIAN 2027 — Official Event Portfolio Website

**Intercollegiate Management Meet — The Crimson Serpent Kingdom**  
Organized by the **Department of Management Studies, Annai Vailankanni Arts and Science College, Thanjavur**.

> **Born to Lead. Destined to Rule.** — *Strategize. Compete. Conquer.*

---

## Pure Static Portfolio Architecture

- **Zero Backend Required:** 100% static React + Vite + TypeScript + Tailwind CSS v4 website — ultra-fast, offline-resilient, and deploys cleanly on GitHub Pages, Netlify, Vercel, or Cloudflare Pages with zero environment variables.
- **Google Form Registration:** Every **Register Now** / **Claim Your Throne** button across the navbar, mobile bottom app bar, hero, event posters, and event detail pages opens your official Google Form.
- **Mobile-First App Layout:** Compact expandable mobile institutional header, persistent thumb-reachable bottom navigation bar (`Home`, `Events`, `Register`, `Schedule`, `Venue`), and wide Safari 14 / Android compatibility.

---

## How to Set Your Google Form Link & Event Details

1. Open `src/config/site.ts` and replace `GOOGLE_FORM_REGISTRATION_URL` with your official Google Form URL:
   ```ts
   export const GOOGLE_FORM_REGISTRATION_URL = 'https://forms.gle/your-form-link';
   ```
2. Update `event_date`, `contact_email`, `contact_phone`, or `brochure_url` in `src/config/site.ts` whenever confirmed.
3. Edit competitions, rules, schedule timings, coordinators, or FAQs directly in `src/config/demoData.ts`.

---

## Local Development & Build

```bash
npm install
npm run dev
npm run build
```
