# Differences & Decisions — Adapting bonito.in → Srinjoy Interiors

A short record of how the Srinjoy build adapts (never copies) the reference, and why.

## Brand & identity
- **New brand throughout.** Name "Srinjoy Interiors", original wordmark + emblem, tagline
  *"Designing homes that grow with you."* Navy `#14233A` + brass `#C9A24B` palette derived from the
  provided brand icon — distinct from the reference's charcoal/beige.
- **No celebrity association.** The reference centers a celebrity design advisor (Gauri Khan). We removed
  this entirely and replaced the angle with a **studio craft + "LifeGrowth"** philosophy. (Original.)

## Information architecture
| Reference | Srinjoy | Why |
|---|---|---|
| `/design` | `/portfolio` | Clearer, conventional naming for a project gallery. |
| `/design-atlas` (themes) | `/collections` | "Collections" reads as curated style languages, brand-owned. |
| *(no products/store)* | `/services` | Reference has **no e-commerce**; we made the offering explicit as Services. |
| `/why-bonito` | `/why-srinjoy` | Direct rebrand. |
| `/about-us` | `/about` | Simplified. |
| `/blog` | `/journal` | "Journal" suits an editorial design studio. Includes 1 sample article template. |
| `/contact-us` | `/contact` | Simplified. |
| city landing pages | folded into Contact/Portfolio | Two cities (Hyderabad, Bengaluru) handled via filters + studio list instead of separate SEO doorways. |
| investor relations, refer-and-earn, press | omitted | Out of scope for a brand/portfolio demo; easy to add later. |

## Content
- **All copy is original.** Stats, philosophy, process steps, FAQs, service descriptions, timeline and
  journal articles were written fresh for Srinjoy.
- **Testimonials & team are clearly labelled placeholders.** Quotes say "Placeholder Client"; team are
  illustrative profiles with abstract avatars. This avoids fabricating endorsements or depicting real
  people. Replace with verified content before launch.
- **Cities changed** to Hyderabad + Bengaluru (away from the reference's Mumbai + Bengaluru) with
  original studio addresses (clearly placeholder).

## Sections faithfully adapted
Hero, stat band, philosophy cards, curated-theme catalog, 5-step process, before/after slider, testimonials,
partner marquee, FAQ accordion, global consultation modal + closing form, filterable portfolio with
"Load more", inner-page heroes with breadcrumbs, milestone timeline, team grid. These mirror the
reference's **structure and interaction quality**, re-expressed in Srinjoy's brand.

## Sections intentionally NOT reproduced (flagged)
- **Celebrity advisor block** → replaced with studio philosophy (see above).
- **Experience-centre slot booking** (city/center/slot picker) → simplified to studio locations + a single
  consultation flow. A scheduling widget can be added when a real booking backend exists.
- **Certifications/ISO block** → omitted (would be fabricated). Add genuine certifications when available.
- **Video home tours** → the hero has a video slot with graceful fallback; tour videos are documented in
  `MEDIA_PROMPTS.md` as slots rather than fabricated.

## Media
- Shipped media are **original SVG/vector interior illustrations** + a rasterized hero, not photographs,
  because this environment has no image/video generator. Exact regeneration prompts, dimensions, aspect
  ratios and alt text are in `docs/MEDIA_PROMPTS.md`. Every asset slot maps to a file path for easy
  drop-in replacement with photoreal renders.

## Technical decisions
- **Next.js 14 (App Router) + Tailwind + TypeScript + Framer Motion** — for image optimization, per-page
  SEO/OG metadata, componentization, and a route tree matching the sitemap.
- **Forms are client-validated with a placeholder submit handler** (`ConsultationForm.tsx`). They do not
  send or store data. ⚠️ Before production, wire to an authenticated endpoint with server-side validation,
  spam protection and storage.
- **Accessibility:** semantic landmarks, skip link, visible focus rings, ARIA on nav/modal/accordion/forms,
  `prefers-reduced-motion` support, alt text on all media, AA-minded contrast.
- **SEO:** per-page `metadata` + OpenGraph/Twitter cards, JSON-LD `InteriorDesigner` schema, `sitemap.xml`,
  `robots.txt`.

## Pre-production checklist (must-do before launch)
1. Replace placeholder testimonials, team, addresses, phone/email and the `SITE.url`.
2. Wire forms to a real, authenticated backend (storage + spam protection).
3. Swap vector media for final photography/renders (or keep illustrations if intended).
4. Add genuine certifications/press if used; review legal pages with counsel.
5. Add the hero `hero.webm`/`hero.mp4` if a motion hero is desired.
