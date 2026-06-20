# Srinjoy Interiors — Image & Video Generation Prompt Pack

Ready-to-use prompts for any text-to-image / text-to-video model (Midjourney, DALL·E 3,
Firefly, Imagen, Flux, SDXL, Runway, Kling, Sora, Veo, etc.). Each entry maps to a real
slot in the site, with the exact **file path**, **dimensions**, **aspect ratio**, and **alt text**.

> Drop generated files into `public/media/` using the filenames below and they appear
> automatically — no code changes. Keep SVGs as fallback or delete once replaced.

---

## 0. SHARED STYLE SYSTEM  (paste into every image prompt)

**Style preamble (prepend to each prompt):**
> "Editorial interior design photograph for a luxury Indian studio. Architectural Digest /
> AD India aesthetic. Natural soft daylight, warm golden-hour fill, gentle shadows, realistic
> global illumination. Refined, uncluttered, expensive but liveable. Shot on a full-frame
> camera, 35mm lens, f/4, eye-level, one-point perspective, high dynamic range, photorealistic,
> ultra-detailed materials (oak, brushed brass, linen, marble, plaster), tasteful styling."

**Brand palette (reference in prompts for cohesion):**
> "Colour story: deep ink-navy (#14233A), warm brass/gold accents (#C9A24B), warm ivory
> plaster walls (#F6F1E7), oak timber, stone. Brass used sparingly as accents, not everywhere."

**Negative prompt (use everywhere):**
> "no people, no faces, no text, no watermark, no logo, no clutter, no fisheye distortion,
> no HDR halos, no oversaturation, no cartoon, no CGI look, no warped lines, no duplicated
> furniture, no visible brand names, not cluttered, not messy, no plastic sheen."

**Consistency tips**
- Lock a **seed** per model and reuse it across rooms so lighting/character matches.
- Generate at the largest native size, then downscale to the target below.
- Keep the **same camera height + lens** across all room shots for a unified set.
- Export master as PNG/TIFF; the project pipeline emits WebP/AVIF automatically for raster.

---

## 1. HERO  (the single most important asset)

**File:** `public/media/hero-living.svg` → replace with `hero-living.jpg` (and update the
`<img>`/background in `src/app/page.tsx` if you switch extension) · **3360×2048, 16:10** ·
master; also export `hero-living-1600.jpg` and `hero-living-800.jpg` for the srcset.
**Alt:** "Sunlit modern-luxury living room with a low navy sofa, oak floor and brass accents."

> [STYLE PREAMBLE] A serene, modern-luxury living room in an upscale Indian apartment at golden
> hour. A long low navy linen sofa with two brass-gold and terracotta cushions, a slim brushed-
> brass floor lamp glowing warmly, a low oak coffee table with a single ceramic vase and a stack
> of design books, a large floor-to-ceiling window on the left with sheer ivory curtains and a
> soft green garden view beyond, a triptych of framed abstract art in navy and gold on the right
> wall, a large monstera plant in a terracotta pot, a tonal wool rug, warm ivory plaster walls,
> wide oak flooring with gentle reflection. Calm, airy, expensive, lots of negative space.
> [BRAND PALETTE] [NEGATIVE PROMPT]

---

## 2. PORTFOLIO ROOM TILES  ·  4:3 · target **1200×900** each

General alt pattern (already set in code): "{Project title}, {room} interior by Srinjoy Interiors".

| File | Room / mood | Prompt body (prepend STYLE + append PALETTE/NEGATIVE) |
|---|---|---|
| `room-living.svg→.jpg` | Living, warm ivory | "Modern-luxury living room, sectional navy sofa, brass coffee table, tonal rug, gallery wall, large window with sheer curtains, warm ivory walls, oak floor, one tall plant." |
| `room-kitchen.svg→.jpg` | Kitchen, sage | "Premium modular kitchen, matte sage-green cabinetry, honed marble island with waterfall edge, two brass pendant lights, brushed-brass tapware, integrated appliances, oak shelving with ceramics." |
| `room-bedroom.svg→.jpg` | Bedroom, terracotta | "Calm master bedroom, upholstered headboard, layered cream and clay linens, two brass bedside sconces, soft terracotta accent wall, sheer curtains, warm morning light, wool rug." |
| `room-dining.svg→.jpg` | Dining, navy noir | "Elegant dining room, solid oak table for six, sculptural dining chairs, a statement brass pendant above, deep ink-navy walls, art-deco sideboard, moody evening light, single floral stem." |
| `room-foyer.svg→.jpg` | Foyer, ivory | "Welcoming entry foyer, slim oak console table, round brass-framed mirror, sculptural pendant, a vase with branches, warm ivory plaster, patterned floor tile, soft directional light." |
| `room-study.svg→.jpg` | Study, sage/industrial | "Quiet home study, built-in oak shelving with books and objects, a desk by the window, leather task chair, muted palette, brass desk lamp, concrete-look accents softened with wood." |
| `room-living-2.svg→.jpg` | Living, earthen | "Earthen-toned living room, terracotta and clay palette, low-slung sofa, jute rug, rattan accents, large leafy plants, sun-baked neutral walls, warm afternoon light." |
| `room-bedroom-2.svg→.jpg` | Bedroom, navy | "Refined bedroom in deep navy and brass, low platform bed, crisp white linens with a navy throw, pendant reading lights, large window with city dusk view, plush rug." |

---

## 3. COLLECTIONS  ·  portrait 4:5 · target **1100×1375** each

Alt pattern (in code): "{Collection name} interior styling by Srinjoy Interiors".

| File | Collection | Prompt body |
|---|---|---|
| `collection-modern-zen.svg→.jpg` | Modern Zen | "Minimal zen living space, clean lines, natural oak and stone, soft diffuse light, a single bonsai, low furniture, uncluttered calm, neutral palette with a thin brass accent. Vertical composition." |
| `collection-warm-minimal.svg→.jpg` | Warm Minimal | "Warm minimalist bedroom corner, pared-back, linen and timber, sunlit ivory walls, one woven artwork, soft shadows, cosy yet restrained. Vertical." |
| `collection-art-deco.svg→.jpg` | Art Deco Revival | "Art-deco living vignette, bold geometry, deep emerald-green walls, brass inlay, fluted cabinetry, marble side table, velvet armchair, dramatic warm lighting, glamorous. Vertical." |
| `collection-industrial-calm.svg→.jpg` | Industrial Calm | "Industrial-calm study, micro-cement walls, blackened steel and warm oak, a leather chair, soft north light, muted palette, honest materials made cosy. Vertical." |
| `collection-earthen.svg→.jpg` | Earthen | "Earthen interior, terracotta and clay plaster, jute and rattan textures, leafy plants, sun-baked neutrals, handmade ceramics, grounded and tactile, warm golden light. Vertical." |

---

## 4. BEFORE / AFTER SLIDER  ·  4:3 · target **1000×750**

**Critical:** identical camera angle, lens and framing for both, so the slider reads honestly.

- **`after.svg→.jpg`** — Alt: "Living room transformation, after."
  > [STYLE PREAMBLE] The SAME living room as the 'before', now fully designed and styled:
  > navy sofa, brass lamp, rug, art, plants, warm golden light, polished and complete.
- **`before.svg→.jpg`** — Alt: "Living room transformation, before."
  > [STYLE PREAMBLE] An empty, undesigned version of the SAME room: bare walls, no furniture,
  > flat cool daylight, exposed wiring, builder-finish floor, slightly dull. Identical camera
  > position, lens and framing as the 'after'. [NEGATIVE PROMPT]

---

## 5. TEAM PORTRAITS  ·  square 1:1 · target **800×800**

These are shipped as **abstract avatars on purpose** (no real or synthetic person). If you use
real photos, get explicit consent. Alt pattern (in code): "Portrait illustration of {name}, {role}".

> Studio headshot, upper body, soft key light from a large window, plain warm-ivory or muted
> navy backdrop, natural skin tones, friendly and approachable, shallow depth of field, 85mm,
> editorial business portrait. [NEGATIVE PROMPT] — only with the subject's consent.

Files: `team-anika.jpg`, `team-rohan.jpg`, `team-meera.jpg`, `team-dev.jpg`.

---

## 6. JOURNAL COVERS  ·  ~16:10 · target **1000×700**

Alt pattern (in code): "Cover illustration for '{title}'".

| File | Article | Prompt body |
|---|---|---|
| `journal-light.svg→.jpg` | Designing With Light | "Sunlit interior corner with strong directional light, long soft shadows across an oak floor, sheer curtains glowing, a single chair, atmospheric and calm." |
| `journal-color.svg→.jpg` | Colour That Lasts | "Interior vignette exploring a considered colour palette, swatches of clay, sage and navy against ivory plaster, a styled shelf, warm natural light." |
| `journal-small-space.svg→.jpg` | Small Spaces, Big Living | "Clever compact living space, built-in oak joinery, dual-purpose furniture, smart storage, bright and airy, feels larger than it is." |

---

## 7. SOCIAL / OPEN GRAPH  ·  **1200×630**

**File:** `public/og-image.png` (currently generated from `og-image.svg`).
**Alt:** "Srinjoy Interiors · Designing homes that grow with you."
> [STYLE PREAMBLE] Wide hero composition of a luxury living room, generous empty wall space on
> the right for a logo/title overlay, navy and brass colour story, warm light. Leave the right
> third uncluttered. [NEGATIVE PROMPT]

---

## 8. HERO VIDEO  (background loop)

**Slots already wired** in `src/app/page.tsx`:
`/media/hero.webm` (preferred) and `/media/hero.mp4`, with `hero-poster.svg` as the poster and
the animated SVG as fallback. `preload="none"`, `autoPlay muted loop playsInline`.

**Spec**
- **Duration:** 8–12 s, seamless loop (first and last frame match).
- **Resolution:** master 3840×2160; ship 1920×1080. Provide a 1280×720 lightweight variant.
- **Frame rate:** 24 fps (cinematic). **No audio** (muted autoplay).
- **Look:** matches the hero image — warm golden hour, navy + brass + ivory, no people.

**Text-to-video prompt (Runway / Kling / Sora / Veo):**
> "Slow, smooth cinematic dolly-in through a sunlit modern-luxury Indian living room at golden
> hour. A low navy linen sofa with brass and terracotta cushions, a brushed-brass floor lamp
> glowing softly, an oak coffee table with a ceramic vase, sheer ivory curtains drifting gently
> in a breeze by a large window, dust motes floating in warm light, a monstera plant, a tonal
> rug, ivory plaster walls. Calm, premium, editorial, photorealistic, shallow depth of field,
> 35mm, subtle camera motion only, seamless 10-second loop. No people, no text, no logos, no
> fast cuts, no warping."

**Alternative (no AI video): CSS/Ken-Burns montage**
If you can't generate video, I can build a slow cross-fading Ken-Burns slideshow across 3–4 of
the hero-quality stills (e.g. living → kitchen → bedroom) to fake motion. Ask and I'll wire it.

**Encoding (after you have `hero-master.mp4`):**
```bash
# 1080p H.264 MP4 (broad support), no audio, web-optimized
ffmpeg -i hero-master.mp4 -an -vf "scale=1920:-2,fps=24" -c:v libx264 -profile:v high \
  -crf 24 -preset slow -pix_fmt yuv420p -movflags +faststart public/media/hero.mp4

# 1080p VP9 WebM (smaller, modern browsers)
ffmpeg -i hero-master.mp4 -an -vf "scale=1920:-2,fps=24" -c:v libvpx-vp9 \
  -b:v 0 -crf 33 -row-mt 1 public/media/hero.webm

# Poster frame (replaces hero-poster.svg)
ffmpeg -i hero-master.mp4 -vf "select=eq(n\,0),scale=1920:-2" -frames:v 1 public/media/hero-poster.jpg
```
**Targets:** webm < 2.5 MB, mp4 < 4 MB at 1080p. Then point the poster to `hero-poster.jpg`.

---

## 8b. PORTFOLIO SHOWCASE REEL  (project walkthrough video)

A cinematic reel that glides through several finished Srinjoy rooms — the kind of "home tour"
clip you put at the top of the Portfolio page, or as a section on the Home page. Most AI video
tools render 5–10s clips, so build it as **6 short shots stitched into one ~40–50s reel**, all
sharing the hero's look (golden hour, navy + brass + ivory, no people).

**Spec**
- **Total duration:** 40–50 s (six 7–8 s shots). For a silent background loop, keep one 10 s shot.
- **Resolution:** 1920×1080 master; ship 1080p. **24 fps.** **16:9.**
- **Audio:** optional soft ambient/music bed; if used, the on-page `<video>` must stay **muted**
  unless the user clicks play. For an autoplay background, **no audio**.
- **Transitions:** slow cross-dissolves between shots (0.5–0.8 s). No hard/fast cuts.

**Shared video style (prepend to every shot):**
> "Cinematic interior walkthrough for a luxury Indian design studio, golden-hour natural light,
> photorealistic, shallow depth of field, 35mm, smooth slow camera motion only (dolly/gimbal),
> no people, no text, no logos, navy + brass + warm ivory colour story, AD India editorial look."

**Negative prompt:** "no people, no text, no watermark, no logo, no fast cuts, no shaky cam,
no warping, no morphing furniture, no fisheye, no flicker, no oversaturation, no CGI look."

**Per-shot prompts (stitch in this order):**
1. **Living (establish):** "Slow dolly-in through a sunlit living room: low navy linen sofa, brass
   floor lamp, oak coffee table, sheer curtains drifting, dust motes in warm light, monstera plant."
2. **Kitchen:** "Smooth lateral glide across a sage-green modular kitchen, honed marble island,
   two brass pendants gently swaying, brushed-brass tapware catching light."
3. **Dining:** "Slow push toward an oak dining table under a sculptural brass pendant, deep
   ink-navy walls, moody warm evening light, a single floral stem on the table."
4. **Bedroom:** "Gentle rise revealing a calm bedroom, upholstered headboard, layered clay and
   cream linens, brass bedside sconces, soft morning light through sheer curtains."
5. **Study/foyer detail:** "Close, slow detail pass over built-in oak shelving with ceramics and
   books, brass desk lamp, micro-cement wall, warm side light."
6. **Pull-back (close):** "Slow dolly-out from a styled living room toward a bright window,
   ending on a calm, airy wide shot — natural loop point back to shot 1."

**Single-shot alternative (one 10 s loop, no editing):**
> "[shared video style] One continuous slow gimbal walk through a luxury Indian home — from a
> sunlit navy-and-oak living room, past a sage modular kitchen, toward a window with sheer
> curtains drifting in golden light. Seamless, calm, premium, 10-second loop. [negative prompt]"

**Stitch + encode (after rendering shots as `shot1.mp4 … shot6.mp4`, all 1080p/24fps):**
```bash
# Cross-dissolve stitch (repeat xfade for each pair; offset = cumulative duration - 0.6s)
ffmpeg -i shot1.mp4 -i shot2.mp4 -filter_complex \
  "[0][1]xfade=transition=fade:duration=0.6:offset=7.4" reel_tmp.mp4
# ...chain remaining shots into reel_master.mp4, then:
ffmpeg -y -i reel_master.mp4 -an -vf "scale=1920:-2,fps=24" -c:v libx264 -crf 23 \
  -preset slow -pix_fmt yuv420p -movflags +faststart public/media/portfolio-reel.mp4
ffmpeg -y -i reel_master.mp4 -an -vf "scale=1920:-2,fps=24" -c:v libvpx-vp9 \
  -b:v 0 -crf 34 -row-mt 1 public/media/portfolio-reel.webm
ffmpeg -y -i reel_master.mp4 -vf "select=eq(n\,0),scale=1920:-2" -frames:v 1 \
  public/media/portfolio-reel-poster.jpg
```
Place the files in `public/media/` as `portfolio-reel.{mp4,webm}` + `portfolio-reel-poster.jpg`.
Ask me and I'll wire a video slot into the Portfolio page (autoplay-muted background, or a
click-to-play tour card with the poster).

---

## 9. Optimization checklist
- Export image masters at 2× target, downscale with sharpening.
- Let Next.js emit AVIF/WebP for raster (`next.config.mjs` already lists those formats).
- Keep all below-the-fold media `loading="lazy"` (already set in components).
- Run the hero video through the ffmpeg commands above; keep it muted and `preload="none"`.
