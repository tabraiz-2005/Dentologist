# Dentologist — Dental Marketing Agency Website

A high-end, SEO-ready lead-generation site for a dental-only digital marketing agency.
Next.js 15 (App Router, TypeScript, Tailwind) + a Python FastAPI service + a Grok-powered chat assistant.

## Run it (VS Code)

1. Install Node.js 20+ (https://nodejs.org).
2. Open this folder in VS Code → Terminal → New Terminal:
   ```bash
   npm install
   cp .env.example .env.local     # Windows: copy .env.example .env.local
   npm run dev
   ```
3. Open http://localhost:3000

Everything works without any keys:
- Lead forms save to `data/leads.json` until Supabase is connected.
- The chatbot uses built-in demo replies until you add `XAI_API_KEY`.

## Optional: Python service
```bash
cd backend
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
- `POST /score`: lead scoring (hot / warm / nurture). The site calls it automatically and falls back to the same rules in TypeScript if it's offline.
- `POST /quick-audit` with `{"url": "somepractice.com"}`: a first-pass SEO check of a prospect's website, useful for preparing free audits.
- API docs: http://localhost:8000/docs · Tests: `pytest`

## Connecting things later
| What | How |
|---|---|
| Grok chatbot | Put your key from https://console.x.ai in `XAI_API_KEY`. Edit the bot's personality in `app/api/chat/route.ts`. |
| Supabase | Run `supabase/schema.sql` in the Supabase SQL editor, then set `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY`. |
| Lead alerts | Set `LEAD_WEBHOOK_URL` (Slack/Zapier/Make). |
| Booking link | Set `NEXT_PUBLIC_CALENDAR_URL`. |
| Live domain | Set `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` (used for canonical URLs, sitemap and schema). |

## Where to edit content
- `lib/site.ts`: brand name, email, phone, address, social links, SEO keywords
- `lib/services.ts`: the 6 service pages
- `lib/content.ts`: city pages, FAQs, process steps, pricing plans
- `app/page.tsx`: homepage sections

## Design
Light, airy layout on a rounded "sheet" inside a soft grey frame. Lavender/iris accents (`tailwind.config.ts`), Geist + Geist Mono type, oversized thin headlines, mono uppercase labels, a floating dark pill navigation with active-section highlight, and a drifting constellation background (`components/Constellation.tsx`).

## Signature features
- **3D hero board** (`components/HeroScene.tsx`): patient "pulses" flow along glowing traces into a crown.
- **Proof panel** (`components/ProofPanel.tsx`): live-style call readout (clearly marked as a sample) + growth plan card.
- **3D implant scroll story** (`components/ImplantStory.tsx`, three.js): as visitors scroll, an implant screws into the jaw, the abutment connects and the crown lands, each stage tied to part of the marketing system. It loads lazily, pauses when off-screen, follows the mouse and falls back gracefully if WebGL isn't available.
- **Scroll reveal** animations: add `data-reveal` to any element.

## SEO included
Per-page titles/descriptions/canonicals, Open Graph + generated share image, `sitemap.xml`, `robots.txt`,
JSON-LD (Organization, Service, FAQPage, BreadcrumbList), 10 local city landing pages, static pre-rendering,
self-hosted fonts, accessible markup and security headers.

## Before launch: replace the placeholders
- [ ] Real email, phone (the 555 number is fake) and social links in `lib/site.ts`
- [ ] Founder story on `app/about/page.tsx`
- [ ] Prices in `lib/content.ts` if yours differ
- [ ] Have a lawyer review `/privacy` and `/terms`
- [ ] Add real testimonials/case studies only once you have real, consenting clients. The site uses an honest
      "Founding partner program" section instead. Fake reviews break FTC rules and destroy trust with dentists.

## Scripts
`npm run dev` · `npm run build` · `npm start` · `npm run typecheck`
