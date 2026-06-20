# Site Analysis Report — Reference: bonito.in

> Phase 1 deliverable. The reference site was used **only as structural/UX inspiration**.
> No reference text, photography, logos, or proprietary assets were copied into Srinjoy Interiors.

## 0. Executive summary
Bonito Designs is a premium **full-home interior design** brand site. It is **lead-generation-first**,
not e-commerce: there is no cart, checkout, product SKUs, or transactional flow. Every page funnels
toward one conversion — **"Book a consultation."** The site leans on celebrity association (Gauri Khan),
heavy social proof (14,000+ homes, testimonials, press, before/after), and a curated "design themes"
gallery instead of a product catalog. Visual language is editorial, photography-led, large serif type,
generous whitespace, warm/dark luxury palette.

## 1. Navigation & sitemap (observed)
Primary sticky nav: Logo → Design → Cities ▾ (Mumbai, Bengaluru) → Why Bonito → About Us → Careers →
Contact Us, plus persistent **Book Consultation** CTA (opens modal).

Full observed page tree:
```
/
├── /design/                          portfolio + themes + projects
│   └── /design-atlas/                5 curated design themes
├── /why-bonito/                      value props, process, certifications
├── /about-us/                        history timeline, leadership, partners
├── /contact-us/                      forms, offices, map links
├── /interior-designers-in-mumbai/    city landing page
├── /interior-designers-in-bangalore/ city landing page
├── /careers/   /blog/   /refer-and-earn/   /investor-relations/
├── /media-releases/                  press
└── /privacy-policy/   /terms-conditions/
```

## 2. Page-by-page breakdown
### Home (`/`)
Hero (celebrity portrait) → Global Design Advisor → 6 stat cards (14000+ homes, 10M+ sqft, 14+ years,
150+ team, 90-day delivery, 10-yr warranty) → 5 "LifeDesign" philosophy cards → Design Atlas carousel →
press cards → 5-step process → city events banner → before/after transformations → testimonials (+video) →
partners logo strip → experience-centre booking → 9-item FAQ accordion → consultation form → footer.

### Design (`/design/`)
Hero → advisor video block → Design Atlas 3×3 grid → **filterable "Signature Projects"** gallery
(filters: City, Location, Typology 2/3/4BHK/Villa, Room Type) with hover-zoom tiles + "Load More" →
video home-tour cards with metadata → 7-step process → tabbed gallery by typology → form → footer.

### Design Atlas (`/design-atlas/`)
Hero + sticky theme tabs (Modern Zen, Abstract Luxury, Timeless Casa, Art Deco Revival, Industrial Poetry).
Each theme: image cluster + descriptive paragraph + "who it's for" paragraph.

### Why Bonito (`/why-bonito/`)
Hero + breadcrumb → 6 legacy stat icons → philosophy block → 3 differentiator cards →
5-step horizontal stepper → contact form.

### About Us (`/about-us/`)
Hero → vertical milestone timeline (2012→2025) → 4 impact stats → 12-person leadership grid (photo,
role, bio, LinkedIn) → certifications → partner logos grouped by category.

### Contact (`/contact-us/`)
Hero → tabbed form (New/Existing users) → quick contact (toll-free, email) → offices by city with
addresses + map links.

### Supporting / SEO pages
City landing, Careers, Blog index, Refer & Earn, Investor Relations, Press, Privacy, Terms.

## 3. Layout, grid & spacing
- Container ~1200–1280px, centered, generous gutters.
- 12-col responsive grid; 3- and 4-up card rows collapse to 1-up on mobile.
- Large vertical section padding (~96–128px desktop), 8px base spacing scale.
- Mobile-first; hamburger nav; swipeable carousels; sticky CTA persists.

## 4. Design tokens (⚠️ inferred from rendered visual style; CSS not scraped)
- **Palette:** deep charcoal/near-black, ivory/off-white, warm beige, muted gold/brass accent.
- **Type:** high-contrast serif display + clean sans body; large fluid display scale; uppercase
  letter-spaced eyebrow labels.
- **Buttons:** pill/rounded, solid-dark or outline, arrow affordance, hover fill.
- **Radii:** 8–16px cards, circular icon badges. **Shadows:** soft low-opacity elevation.
- **Icons:** thin line icons; prominent numeric stats.

## 5. Interaction patterns (observed types)
Sticky shrink-on-scroll header · scroll-reveal fades · horizontal carousels · hover-zoom gallery tiles ·
before/after slider · tabbed & filtered galleries · accordion FAQ · global modal form · click-to-play
video with poster fallback.

## 6. Content hierarchy
Per band: serif headline → subhead → body → CTA. Heavy use of numeric proof, named social proof,
named themes, and stepper narratives. Emotional-first ("how you live") then rational (process, warranty).

## 7. Key takeaway for the rebuild
Model Srinjoy as a **portfolio + lead-gen brochure site** (no store). Replace "products" with a
**Services** page and "design atlas" with style **Collections**. Keep the conversion spine
(global consultation modal + closing form on every page), the filterable portfolio, the curated
theme catalog, the stat/process/testimonial/FAQ rhythm, and the editorial luxury aesthetic — all
re-expressed in Srinjoy's navy + brass brand.
