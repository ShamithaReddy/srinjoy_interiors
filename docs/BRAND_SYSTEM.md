# Brand Design System — Srinjoy Interiors

Derived from the brand mark (a circular brass emblem on a deep-navy field). The system mirrors the
reference's editorial polish but is distinctly Srinjoy's: **Ink Navy + Brass Gold on Warm Ivory.**

## Logo
- **Concept:** a ring enclosing three ascending rooflines — "homes that grow with you."
- **Files:** `public/icon.svg` (master), rendered as inline SVG in `src/components/Logo.tsx`.
- **Favicons:** `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png` (180), `icon-192.png`,
  `icon-512.png`, `favicon.ico` — generated from `icon.svg` via `rsvg-convert`.
- **Social card:** `public/og-image.svg` → `public/og-image.png` (1200×630).
- Original artwork; inspired by the reference icon's spirit, not reproduced.

## Colour tokens (`tailwind.config.ts`)
| Token | Hex | Use |
|---|---|---|
| `navy` / `navy-900` | `#14233A` / `#0E1A2B` | Primary brand, dark surfaces, footer |
| `navy-700` / `navy-600` | `#1E3251` / `#2A4571` | Elevated dark panels |
| `brass` | `#C9A24B` | Accent, CTAs, emblem |
| `brass-600/400/200` | `#B68B36` / `#D9BC73` / `#EBD9A8` | Accent shades |
| `ivory` | `#F6F1E7` | Page background / light text on dark |
| `stone` / `stone-300/500/700` | `#D9CFC0` … | Muted neutrals, section bands |
| `ink` | `#1C1C1C` | Body text |

Contrast: navy/ivory and brass/navy combinations meet WCAG AA for text sizes used.

## Typography
- **Display:** Fraunces (serif), weights 400–700 — `font-display`, CSS var `--font-display`.
- **Body:** Inter (sans) — `font-sans`, CSS var `--font-sans`.
- **Fluid scale:** `display-xl` (clamp 2.75→5rem), `display-lg`, `display-md`.
- **Eyebrow label:** `.eyebrow` — 12px, uppercase, `tracking-label` (0.22em), brass-600.

## Components (CSS in `globals.css`)
- Buttons: `.btn-primary` (brass), `.btn-dark` (navy), `.btn-outline`, `.btn-ghost-light`. Pill shape, 300ms brand ease.
- `.card` — white, `rounded-card` (14px), soft ring + `shadow-soft`.
- `.container-x` — max 1280px + responsive gutters. `.section-y` — fluid vertical rhythm.
- `.link-underline` — animated underline on hover.
- Motion: `animate-fade-up`, `animate-kenburns`, `animate-marquee`; all gated by `prefers-reduced-motion`.

## Accessibility
- Visible brass focus rings on all interactive elements (`:focus-visible`).
- Skip-to-content link, semantic landmarks, `aria-*` on nav/menu/accordion/modal/forms.
- `prefers-reduced-motion` disables animation and smooth scroll.
