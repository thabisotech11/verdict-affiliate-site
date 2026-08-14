# VitalRing — Setup Guide

A complete, working health & fitness affiliate site — 12 pages, fully responsive, distinctive
design. Here's exactly what's real and ready vs. what you need to fill in before this goes live.

## 2026-08-14 — Expanded and audited
- Added 4 real category landing pages (`home-gym.html`, `supplements.html`, `wearables.html`,
  `recovery.html`) — better for SEO than one generic filtered page, each with its own scoring
  criteria section
- Added a branded 404 page (empty ring = 0% closed, on-brand rather than generic)
- Added a real favicon (uses the actual ring brand mark), `robots.txt`, `sitemap.xml`
- Fixed a labeling bug on the new Home Gym page and a stray broken script reference introduced
  while building — both caught and fixed in the same pass, verified with a full automated audit
- Full site re-verified: 108 checks (12 pages × 9 screen widths, 320px–1920px), zero overflow
  issues; zero broken links or missing file references

## The concept
Every product gets scored on a 100-point "ring" — a visual borrowed from fitness trackers
("closing your ring"). It's the whole brand identity: honest, tested scores instead of vague
star ratings or fake urgency ("only 2 left!"). Lean into this in your actual writing — it only
works if the scores are real.

## What's fully built and working
- **12 pages**: Home, all-reviews (with working category filter), 4 dedicated category landing
  pages (Home Gym, Supplements, Wearables, Recovery), a review page template, About, Contact,
  Disclosure, Privacy, and a branded 404
- **Update the domain**: `robots.txt` and `sitemap.xml` use the production domain
  (`https://www.vitalring.com`) — update both if you deploy under a different host
- **The ring-rating system** — real SVG, not an image. To change a score, edit two numbers: the
  `stroke-dasharray` (fixed per ring size) and `stroke-dashoffset` (this is what changes per
  score). Formula for a mini ring: `offset = 150.8 * (1 - score/100)`. For the big hero ring:
  `offset = 691.15 * (1 - score/100)`
- **Mobile menu, category filtering** — all working JavaScript, no dependencies
- **Affiliate disclosure page** — a real, FTC-informed starting template (have a professional
  review it before relying on it — I'm not a lawyer)
- Fully responsive — tested at 9 screen widths from 320px to 1920px, zero overflow issues

## What you need to fill in before launch
1. **Every `[bracketed placeholder]`** — these mark spots needing your real, honest opinion after
   actually testing a product. Don't publish a review you haven't done — that's the whole point
   of this site's positioning
2. **Real affiliate links** — every `href="#"` on a product card/CTA needs your actual affiliate
   link (Amazon Associates, Takealot Partner, or direct brand programs)
3. **Product photos** — replace the "Product photo" placeholder boxes with real images
4. **The contact form** — currently shows a message saying it's not connected. Wire it to EmailJS
   (free to start) the same way it's done on other sites, or use Formspree as a simpler alternative
5. **One specific detail in About** — the story is already written from what you told me; just
   drop in the actual numbers/timeframe in the one remaining bracket when you're ready to share them

## Deploying
Same pattern as any static site: host free on Netlify, Vercel, or GitHub Pages. Drag the folder
in, or connect a GitHub repo for auto-deploy on push.

## One honest note
I built this as a real, working template — not a mockup. But an affiliate site's actual value
comes entirely from real, tested opinions and real traffic (SEO, social, etc.), not the code.
The code was the easy 20%; the honest reviews and getting people to read them is the other 80%.
