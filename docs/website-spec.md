# Clean Water: website spec (shared contract for every build agent)

Two static pages for the SDG 6 campaign of **Clean Water**, a nationwide NGO in the Philippines.
Plain HTML/CSS/vanilla JS, no build step, hosted on Vercel. Every agent works ONLY in the files it owns
(see "Ownership") and follows the class names, file names and copy in this document exactly.

## Hard content rule
Use ONLY the copy in the "Copy deck" below. Do not write new story, slogans, statistics, testimonials,
partner logos, donation/volunteer flows, quotes or claims. Structural labels (section headings, nav
labels, button labels, alt text, captions like "Poster 03 of 10") are the only text an agent may write,
and they must be plain and literal. The campaign has **no slogan**: do not invent one.

## Pages
- `index.html` (landing): who Clean Water is in one line, the 10 posters as the centrepiece, the two-sided
  mandate (people / aquatic animals), links to page 2.
- `about.html` (second page, served at `/about`): NGO introduction, the logo (elements, message,
  colour + black-and-white versions), design rationale (art style, palette, fonts, elements).

## Visual system (from the brand kit + manual)

### Colour tokens (`css/tokens.css`)
| Token | Hex | Use |
|---|---|---|
| `--navy` | `#282E75` | primary text, wordmark, buttons, rules (the manual's "#OB1783" is a typo; the brand kit files use #282E75) |
| `--sky` | `#99CAEA` | shapes, secondary fills |
| `--steel` | `#6499C1` | shapes, links on light bg hover, secondary text on light |
| `--sun` | `#F8B52E` | accent shapes, focus ring, ONE highlight per view max |
| `--butter` | `#FAEFAF` | rare accent fill (palette swatch, small shape) |
| `--sand` | `#F0ECDA` | small panels behind logo versions only (never page background) |
| `--paper` | `#FCFDFF` | page background |
| `--ink` | `#000000` | poster band background |
| `--poster-blue` | `#2F6DB5` | text/rules/shapes inside the black poster band |

Two surfaces only: **paper** (light, navy text) and **ink band** (black, poster-blue + paper text) for
the poster section. No gradients anywhere. No shadows. No glass/blur.

### Type
- Display: `--font-display: "CW Display", "Archivo", "Arial Narrow", sans-serif;` where "CW Display" is an @font-face alias for the local "Gill Sans Ultra Bold Condensed" (declared weight 100–900 so the browser never fakes bold). Free fallback **Archivo** (Google Fonts, variable `wdth`/`wght`) with `font-stretch: 70%`, weight 800–900. The light "Gill Sans MT Condensed" is deliberately left out: faux-bolded it looks thin. Display tracking `-0.02em`, line-height 0.95.
- Body: `--font-body: "Gill Sans MT", "Gill Sans", "Canva Sans", "Figtree", system-ui, sans-serif;` Free fallback **Figtree** (Google Fonts, 400/500/700). Body line-height 1.55, max line length ~62ch.
- Google Fonts link (in both pages' `<head>`, with preconnect):
  `https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,500..900&family=Figtree:wght@400;500;700&display=swap`
- Scale (fluid, `clamp`): `--fs-0` 0.875rem, `--fs-1` 1rem, `--fs-2` 1.25rem, `--fs-3` clamp(1.5rem,2.2vw,2rem), `--fs-4` clamp(2rem,4vw,3.25rem), `--fs-5` clamp(3rem,8vw,7rem) (hero display only).
- Headings (h1–h6) and the hero subheading are set in capitals with CSS `text-transform: uppercase`; the HTML text stays in normal case.
- Weight contrast: display 800–900 vs body 400. Labels 700 body font, sentence case, no letter-spaced uppercase eyebrows, no monospace.

### Grid & spacing
- 12-column CSS grid: `.grid { display:grid; grid-template-columns: repeat(12, minmax(0,1fr)); column-gap: var(--gutter); }`, `--gutter: clamp(16px, 2vw, 24px)`, container `.wrap { max-width: 1360px; margin-inline: auto; padding-inline: clamp(16px, 4vw, 48px); }`.
- Spacing scale (8px base): `--s-1` 8px, `--s-2` 16px, `--s-3` 24px, `--s-4` 40px, `--s-5` 64px, `--s-6` 104px.
- Layout is **asymmetric and left-aligned** (Bauhaus): splits like 7/5, 8/4, 5/7, offsets of 1–2 columns. Never centre whole sections. Below 760px everything collapses to one column (`grid-column: 1 / -1`).
- Corners: 0 everywhere (`border-radius: 0`). Circles are the only round thing (true circles / semicircles as shapes).
- Thin rules: `2px solid var(--navy)` (or `--poster-blue` in the ink band) used as Bauhaus structure lines between rows, not boxes around text.

### Geometric shapes (`css/style.css`, class `.shape` + modifier)
Drawn with CSS (background + clip-path / border-radius), decorative, `aria-hidden="true"`, absolutely
or grid-positioned. Taken from the brand "Elements" slide:
`.shape--rect` (tall rectangle, sun), `.shape--half` (semicircle, navy), `.shape--hex` (hexagon, sand),
`.shape--para` (parallelogram, navy), `.shape--tri` (triangle, sky), `.shape--arc` (quarter ring, steel),
`.shape--diamond` (diamond, sun), `.shape--circle` (circle, any colour via `--shape-color`).
Size via `--shape-size` (default 96px). Use sparingly: max 3 per section, placed on the grid edge to
create tension, never floating/animated.

### Components (shared markup; copy exactly)
Header (both pages; add `aria-current="page"` on the active link):
```html
<header class="site-header wrap">
  <a class="brand" href="/" aria-label="Clean Water home">
    <img src="Assets/logo/logo-mark-color.png" alt="" width="40" height="40" />
    <span class="brand__name">Clean Water</span>
  </a>
  <nav class="site-nav" aria-label="Main">
    <a href="/#posters">The 10 posters</a>
    <a href="/about">About Clean Water</a>
  </nav>
</header>
```
Footer (both pages):
```html
<footer class="site-footer">
  <div class="wrap grid">
    <img class="site-footer__logo" src="Assets/logo/logo-bw.png" alt="Clean Water logo, black and white" width="160" height="..." />
    <p class="site-footer__text">Clean Water is a nationwide non-government organization in the Philippines working on SDG 6: Clean Water and Sanitation.</p>
    <nav class="site-footer__nav" aria-label="Footer"><a href="/#posters">The 10 posters</a><a href="/about">About Clean Water</a></nav>
  </div>
</footer>
```
Buttons/links: `.btn` (navy fill, paper text, 0 radius, 2px border; hover = sun fill + navy text, 120ms colour transition only), `.btn--ghost` (transparent, navy 2px border). Text links: navy, underline offset 3px, thickness 2px.
Focus: `outline: 3px solid var(--navy); outline-offset: 3px` on light surfaces; `var(--sun)` on dark ones (ink band, footer, lightbox), for contrast.
Section heading: `<h2 class="section-title">`: display font, `--fs-4`, left-aligned, preceded by a 2px rule spanning its grid columns.

### Posters
- Files (produced by the assets agent): `Assets/posters/poster-01-800.webp` … `poster-10-800.webp` (800px wide) and `-1600.webp` (1600px wide). Native aspect ratio **1190 : 1682** (width:height), so 800 → 1131 tall, 1600 → 2262 tall. Always set `width`/`height` attrs and `aspect-ratio: 1190 / 1682`.
- Markup for each poster in a grid (index page):
```html
<figure class="poster" data-index="1">
  <button class="poster__open" type="button" aria-label="Enlarge poster 1 of 10">
    <img src="Assets/posters/poster-01-800.webp"
         srcset="Assets/posters/poster-01-800.webp 800w, Assets/posters/poster-01-1600.webp 1600w"
         sizes="(max-width: 760px) 100vw, 33vw" width="800" height="1131"
         alt="Clean Water campaign poster 1 of 10, Bauhaus composition in black and blue" loading="lazy" />
  </button>
  <figcaption class="poster__cap">Poster 01 <span>of 10</span></figcaption>
</figure>
```
  (Poster numbering is a real sequence, so the number caption is allowed. Posters 1 in hero uses `loading="eager"` and `fetchpriority="high"`.)
- Lightbox (one per page, at end of `<body>` on index): native `<dialog class="lightbox" aria-label="Poster viewer">` containing `<img class="lightbox__img">`, `<p class="lightbox__count">`, and buttons `.lightbox__prev` ("Previous poster"), `.lightbox__next` ("Next poster"), `.lightbox__close` ("Close"). JS in `js/main.js` wires it (see JS section).

### Motion
None on scroll. Allowed: 120ms colour/outline transitions on hover/focus of interactive things, 150ms opacity fade when the lightbox opens. No translateY lifts, no springs, no loops. Respect `prefers-reduced-motion` (already in reset).

### Anti-slop rules (must pass review)
No purple/indigo/neon; no dark void + glow; no gradient text; no glassmorphism; no rounded cards with
shadows or nested cards; no beige+terracotta template; no gradient CTA wall; no SaaS funnel; no uniform
3-col icon cards; no bento; no cards around plain text/stats/quotes; no centred-everything; no padded
full-screen hero; no unstyled Inter/Jakarta/Space Grotesk; no serif-italic accent word; no uppercase
mono eyebrows; no emoji icons; no `border-left` callouts; no decorative 01/02/03 on non-sequential
lists; no fade-up on scroll; no bouncy easing; no ambient loops; no hover-lift on static items; no
"not just X, it's Y"; none of: elevate, empower, seamless, supercharge, unlock, next-gen, delve,
game-changer, effortless, all-in-one, streamline; no vague CTAs ("Get started", "Learn more",
"Explore"); no fake metrics, dashboards, 3D blobs or testimonials.

## Page layouts

### `index.html`
1. **Header** (shared).
2. **Hero** (`.hero`, NOT full-screen; height follows content). Grid 12: left cols 1–7: small label "SDG 6 · Clean Water and Sanitation" (body 700, steel), `<h1>` "Clean Water" in display `--fs-5` navy, then copy H1 (mandate sentence) in `--fs-3`, then two buttons: `.btn` "See the 10 posters" → `#posters`; `.btn--ghost` "Read the logo story" → `/about#identity`. Right cols 8–12: Poster 01 image on an ink block that bleeds to the right edge, offset down 1 row; a `.shape--half` sun and `.shape--tri` sky sit on the grid edge between the columns.
3. **Who we serve** (`#who`): left-aligned editorial block cols 2–8: section title "Who Clean Water works for", copy W1. Cols 9–12: a vertical stack of 3 plain lines (no cards, no icons) listing the uses named in the text: "Drinking water", "Running water for sinks", "Toilets and showers", separated by 2px rules.
4. **The 10 posters** (`#posters`, ink band, full-bleed black). Section title in paper colour "The 10 posters", one line P1. Asymmetric poster grid on 12 cols (desktop): row A: poster 1 spans 5 cols, posters 2 & 3 span 3.5? → use: row A `1: span 5`, `2: span 4 (offset down s-5)`, `3: span 3`; row B `4: span 3`, `5: span 4`, `6: span 5`; row C `7: span 4`, `8: span 4`, `9: span 4 (offset down s-5)`; row D `10: cols 4–9`. Tablet (760–1100px): 2 columns. Mobile: 1 column. Captions in poster-blue. Each poster opens the lightbox.
5. **Mandate** (`#mandate`): split 5/7 with a 2px vertical rule between. Left: heading "Water for people" + copy M1. Right (offset down one step): heading "Water for aquatic life" + copy M2. Below spanning cols 1–9: copy M3 in `--fs-3` navy (this is the mandate sentence; not in a card, not centred). One `.shape--arc` steel at the right grid edge.
6. **Next step** (`#next`): left-aligned, cols 1–8, heading "How the logo was built" + one line N1, `.btn` "Read the logo story" → `/about#identity` and text link "See the colour palette and fonts" → `/about#rationale`. A `.shape--diamond` sun + `.shape--rect` sky composition at cols 10–12. Not a full-bleed coloured wall.
7. **Footer** (shared). Lightbox dialog.

### `about.html`
1. **Header** (shared, "About Clean Water" current).
2. **Intro** (`#intro`): cols 1–8: `<h1>` "About Clean Water" display `--fs-4`; copy A1 then A2. Cols 9–12: `Assets/logo/logo-color.png` on paper, top-aligned, with a `.shape--circle` sky behind its lower-right corner.
3. **Identity** (`#identity`): section title "The logo". 
   - Elements of the logo: two rows (not cards), each a 4/8 split: left = image (`logo-mark-color.png` for the droplet; `logo-wordmark-color.png` for the Bauhaus "Clean"), right = short heading + copy E1 / E2.
   - Message behind the logo: three paragraphs L1, L2, L3 laid out as an editorial column cols 2–9 with headings "The droplet", "The Bauhaus lettering", "The blooming flower" (headings are labels for the existing paragraphs).
   - Versions: colour and black-and-white side by side on `--sand` panels (the only place sand is used), cols 1–6 and 7–12, captions "Colour version" / "Black-and-white version". If the assets agent also produced the secondary circular mark (`logo-alt-color.png`, `logo-alt-bw.png`), show them in a second row with captions "Secondary mark, colour" / "Secondary mark, black and white".
4. **Design rationale** (`#rationale`): section title "Design rationale".
   - Art style: cols 1–7 copy R1, R2 (citations kept as written); cols 9–12 a small composition of 4 `.shape` elements on a visible 2×2 grid (illustrates Bauhaus + negative space).
   - Colour palette: two groups on the grid, not cards: "Logo palette" (navy, sky, steel as primary; sun, butter as accents; sand, paper as supporting) and "Poster palette" (ink, poster-blue). Each swatch = square of colour (paper swatch gets a 1px navy outline) + name + hex in body font. Copy R3 beside it (cols 8–12).
   - Fonts: specimen lines "Gill Sans Condensed" in `--font-display` `--fs-4` and "Canva Sans" in `--font-body` `--fs-3`, each with a one-line caption from R4. Note under specimens (small, steel): "Web version uses Gill Sans when installed, with Archivo and Figtree as fallbacks." (literal, factual).
   - General design elements: copy R5, plus a row of all 8 `.shape` modifiers drawn in brand colours, captioned with their plain names (Rectangle, Semicircle, Hexagon, Parallelogram, Triangle, Quarter ring, Diamond, Circle).
5. **Back link row**: `.btn` "See the 10 posters" → `/#posters`.
6. **Footer** (shared).

## JS (`js/main.js`, ES module)
- Lightbox: if `.lightbox` exists, clicking `.poster__open` opens `dialog.showModal()` with the 1600w image of that poster, sets alt text and "Poster N of 10" in `.lightbox__count`; prev/next buttons and ArrowLeft/ArrowRight cycle (wrap 10→1); Escape closes (native); clicking the backdrop (event target is the dialog itself) closes; focus returns to the poster button that opened it. Preload neighbour images. No libraries.
- Nothing else. No scroll animations.

## Copy deck (the only body copy allowed; light punctuation fixes only)
- **H1** (hero, mandate): "Our mandate is to ensure water quality for humans and aquatic animals."
- **W1**: "Clean Water is a nationwide non-government organization in the Philippines that advocates and works for urban poor communities experiencing a lack of clean water and sanitation for everyday use, such as drinking water and running water for sinks, toilets and showers."
- **P1**: "Ten Bauhaus posters built on a grid, using only black and blue and the negative space between shapes."
- **M1**: "Clean water is an integral part of human flourishing and is a fundamental right."
- **M2**: "Clean Water extends its advocacy to animal welfare, particularly water creatures, seeing them as a beautiful creation and an essential part of keeping Earth's ecosystem and human survival running. Aquatic animals balance the ecosystem while being a food supply for humans."
- **M3**: "Our mandate is to ensure water quality for humans and aquatic animals so that society can better regulate food production, preserve biodiversity, and contribute to the overall welfare and management of their lives."
- **N1**: "The droplet, the hidden W and the shapes that spell Clean, explained."
- **A1**: = W1 + " Moreover, it extends its advocacy in animal welfare, particularly water creatures, as it sees them as a beautiful creation and an essential part of keeping Earth's ecosystem and human survival running."
- **A2**: = M1 + " Aquatic animals balance the ecosystem while being a food supply for humans. Therefore, " + M3 (lowercase "our").
- **E1** (droplet): "The negative space droplet with a layer of water that forms the letter W."
- **E2** (lettering): "The Bauhaus lettering that forms the word Clean."
- **L1**: "The logo is inspired by a water droplet. It represents the many water droplets that together form what we call water, and what we try to achieve as an organization: to ensure water quality for humans and aquatic animals. The droplet has a unique positioning. It is not only a water droplet: another layer of water surrounds it and uses negative space to form the letter W. Together they show the droplet being secured, securing its safeness and sanitation through the organization."
- **L2**: "The Bauhaus portion of the logo uses triangles, rectangles and circles to spell the word Clean. The placement of each shape has its own purpose. The circular shapes represent water molecules and are always enclosed or surrounded by other shapes, so they look secured, reflecting our mandate of ensuring a clean water environment for the people."
- **L3**: "The logo may also appear to be a blooming flower, which represents growth or renewal and reflects the mandate of the organization."
- **R1**: "Clean Water uses the Bauhaus art style: clean lines and minimalist aesthetics, asymmetrical layouts and grids, geometric structures and abstraction, and the symbolic use of the circle. Spatial relationships are governed by mathematical proportions and grid-based layouts, which permit dynamic arrangements while guaranteeing visual harmony. Bauhaus artists frequently used asymmetrical balance to create movement and tension that draws the viewer's attention through the whole space (Musso, 2026)."
- **R2**: "Clean Water also uses negative space: the unmarked spaces between and inside a design's visual elements, which balance the components and give content visual breathing room (What Is Negative Space?, 2026). Together, the two styles keep the focus on the problems of SDG 6. Minimal elements and a limited palette convey formality, a sense of responsibility, and a call to action."
- **R3**: "The palette is drawn from the colours of water in real life. The logo uses shades of blue as its primary colours, with warm yellows as accents and off-whites as supporting colours. The posters use only black and blue: the dark pairing gives urgency to the problems of SDG 6."
- **R4**: Gill Sans Condensed caption: "Used for the logo lettering and headlines." Canva Sans caption: "Used for supporting text." (literal descriptions of use, from the manual's font section)
- **R5**: "The logo and posters rely on shape elements: polygons, lines and patterns. Some polygons stand in for real objects, such as cups, water and water droplets in the posters, following the Bauhaus aim of connecting art with real-life functions such as architecture, interior design and everyday essentials (Archiol, 2019)."

## SEO / meta
- index title: "Clean Water: SDG 6 campaign"; about title: "About Clean Water: logo and design rationale".
- meta description = W1 (trimmed to ~155 chars) / A-page: "The Clean Water logo, its message, and the design rationale behind the SDG 6 campaign."
- Favicon: `Assets/logo/favicon-32.png`, apple-touch `Assets/logo/favicon-180.png`.
- `<html lang="en">`, one `<h1>` per page, landmarks, alt text on all meaningful images.

## Ownership (parallel agents: touch ONLY your files)
| Agent | Files |
|---|---|
| assets | `Assets/posters/*`, `Assets/logo/*` (new files only; never modify or delete existing `Assets/*.svg` / PDF) |
| foundation | `css/tokens.css`, `css/style.css` (tokens, reset kept, base type, `.wrap`, `.grid`, header, footer, buttons, links, focus, `.section-title`, `.shape*`, `.poster*`, `.lightbox*`) |
| home | `index.html`, `css/home.css` |
| about | `about.html`, `css/about.css` |
| js | `js/main.js` |
Pages link CSS in this order: Google Fonts, `css/tokens.css`, `css/style.css`, then the page CSS.

---

# Addendum: gallery redesign ("exhibition wall")

The user asked for the site to look like a gallery and chose the **exhibition wall** direction. This
addendum overrides the earlier poster section, hero media and about-page logo panels. Everything else
(tokens, copy rule, anti-slop rules, JS contract) still applies.

## Concept
The site is a white-walled gallery. The posters are framed prints hung on one shared eye-level line,
each with a small museum wall label. Big wall-text (vinyl lettering) introduces each wall. The lightbox
is the "up close" view and stays dark.

## Surfaces
- **Wall** = `--paper` (#FCFDFF). The posters section is no longer a black band: remove `.ink-band`
  from `#posters`. Black now appears only as picture frames and in the lightbox.
- **Mat** = pure white `#FFFFFF` (new token `--mat`). It is visible only inside a frame.
- **Frame** = `--ink` border, `--frame-w: clamp(5px, 0.55vw, 9px)` (new token). Mat padding
  `--mat-pad: clamp(12px, 2.4vw, 36px)` (new token). No shadows, no rounded corners, no glow.
- **Floor / skirting**: the posters section ends with a full-bleed 2px navy line (`.wall__floor`), with
  `--s-5` space above it. No other decoration.

## Shared components (owned by the foundation agent, in `css/style.css`)
```html
<!-- A framed work. Used for posters (with the button inside) and for logo exhibits. -->
<div class="frame"><div class="frame__mat"> …img or button… </div></div>

<!-- Museum wall label: small, left-aligned, sits beside or under a frame -->
<dl class="wall-label">
  <dt class="wall-label__title">Poster 01</dt>
  <dd>Clean Water, SDG 6 campaign</dd>
  <dd>Bauhaus and negative space on a grid</dd>
  <dd>18 × 24 in</dd>
</dl>
```
- `.frame`: `border: var(--frame-w) solid var(--ink); background: var(--mat); display: block;`
- `.frame__mat`: `padding: var(--mat-pad);` with an optional `.frame__mat--tight` (half padding) for small works.
- `.wall-label`: body font, `--fs-0`, line-height 1.4, navy; `__title` is 700 and `--fs-1`; `dd` margin 0.
  Max width 22ch. A 2px navy rule above it (`border-top`, NOT border-left), padding-top `--s-1`.
- `.poster` keeps its role for JS: `figure.poster[data-index]` containing `.frame > .frame__mat >
  button.poster__open > img`, plus the `.wall-label` (replaces `.poster__cap`; the figure's
  `<figcaption>` wraps the `<dl class="wall-label">`). Hover/focus on `.poster__open`: 3px navy outline
  around the mat edge, offset 4px; no transform.
- `.wall-text` (intro block of a wall): display font, `--fs-4`, navy, left-aligned, max 18ch; followed by
  a body paragraph max 46ch.
- Keep `.ink-band` in the CSS for the footer/lightbox if used, but `#posters` no longer uses it.

## Wall label text (facts only, all from the brief/manual)
Every poster label has exactly these four lines (NN = 01…10):
1. `Poster NN` (title)
2. `Clean Water, SDG 6 campaign`
3. `Bauhaus and negative space on a grid`
4. `18 × 24 in`
Logo exhibits on the about page use: title = the version name (e.g. `Colour version`), then
`Clean Water logo`, then `From the brand kit`.

## Landing page (`index.html`, home agent)
1. **Hero = gallery entrance signage.** Left cols 1–7: label "SDG 6 · Clean Water and Sanitation", the
   `<h1>` "Clean Water" as huge wall lettering (`--fs-5`), a plain line under it:
   "Ten posters" (`--fs-3`, display font), then the H1 mandate copy as a paragraph, then the two buttons.
   Right cols 8–12: Poster 01 hung as a framed work (`.poster` with `.frame`, eager, fetchpriority high)
   with its wall label to the LEFT-bottom of the frame on desktop (label in cols 6–7, aligned to the
   frame's bottom edge). No black bleed block. Keep at most two shapes (one sun semicircle, one sky
   triangle) placed low on the wall edge like an installation detail.
2. **#who** unchanged in content; restyle its heading as `.wall-text`.
3. **#posters = the exhibition wall.** Section heading `.wall-text` "The 10 posters" + P1 (left, cols 1–7).
   Then the hang: **rows of two framed posters hung on a shared centreline** (`align-items: center`),
   alternating sizes so it reads as a curated wall, not a uniform grid:
   - Row 1: 01 large (cols 1–6), 02 small (cols 8–11)
   - Row 2: 03 small (cols 2–5), 04 large (cols 7–12)
   - Row 3: 05 large (cols 1–6), 06 small (cols 8–11)
   - Row 4: 07 small (cols 2–5), 08 large (cols 7–12)
   - Row 5: 09 large (cols 1–6), 10 small (cols 8–11)
   Each poster's wall label sits directly BELOW its frame on mobile and on the desktop wall (≥1100px);
   the empty column beside a frame is too narrow for a readable label. Tablet (760–1099) puts it beside. Generous row
   gap `--s-6`. Tablet 760–1099: one poster per row, alternating left/right offset, label beside.
   Mobile: one column, label under. End the section with `.wall__floor`.
   Keep the exact `img` srcset/sizes/alt/width/height from before; sizes: large `(max-width: 760px) 100vw, 45vw`, small `(max-width: 760px) 100vw, 30vw`.
4. **#mandate** and **#next**: keep content; restyle headings as `.wall-text`; they read as wall texts
   between rooms. Remove the shapes from #mandate (keep the one in #next).
5. Lightbox unchanged (dark).

## About page (`about.html`, about agent)
- Logo images in **Elements** and **Versions** become framed exhibits: `.frame > .frame__mat` (mat
  `--mat-pad`, image centred inside the mat, max-height 240px) with a `.wall-label` (title, "Clean Water
  logo", "From the brand kit"). Sand panels are removed (no `--sand` backgrounds anymore). Versions: colour
  and B&W hang side by side on a shared centreline (cols 1–5 and 7–11), secondary marks below (same).
- The intro logo (top right) also hangs in a frame; remove the sky circle behind it.
- Palette swatches become "paint chips": each chip is a framed square? NO: keep plain chips (not frames)
  so frames stay reserved for artworks. Fonts and shapes rows unchanged.
- Section headings use `.wall-text`.
