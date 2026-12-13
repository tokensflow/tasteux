---
version: alpha
name: "Bauhaus × Pointillism"
description: "Bauhaus sets the structure: 12-column modular grid. Pointillism brings the color: a sunlit ground stippled with three dot hues."
x-style-mix: "bauhaus+pointillism" # regenerate: node scripts/mix.mjs bauhaus pointillism --lang en; data schools.json v1
x-style-mix-lang: en
colors:
  primary: "oklch(0.5 0.12 260)" # --accent
  on-primary: "oklch(0.97 0.015 95)" # --on-accent
  secondary: "oklch(0.75 0.12 140)" # --accent2
  tertiary: "oklch(0.8 0.12 60)" # --accent3
  background: "oklch(0.95 0.02 95)" # --bg
  on-background: "oklch(0.3 0.06 270)" # --ink
  surface: "oklch(0.9 0.04 200)" # --surface
  on-surface: "oklch(0.3 0.06 270)" # --ink
  on-surface-variant: "oklch(0.45 0.06 260)" # --muted
  outline: "oklch(0.75 0.05 220)" # --line
typography:
  display:
    fontFamily: "Jost"
    fontWeight: 700
    letterSpacing: -0.02em
  body:
    fontFamily: "Jost"
    fontWeight: 400
rounded:
  none: 0px
omitted:
  - spacing
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.on-background}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.none}"
  caption:
    backgroundColor: "{colors.background}"
    textColor: "{colors.on-surface-variant}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.none}"
  secondary-block:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-background}"
  tertiary-block:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-background}"
  divider:
    backgroundColor: "{colors.outline}"
---
# Bauhaus × Pointillism

## Label
Structure · Bauhaus; surface · Pointillism

**Bauhaus** · structure · 1919–1933 · Germany

Walter Gropius founded the Bauhaus in Weimar in 1919 as a school uniting art, craft, and industry. Holding that form follows function, it built clear visual order out of typography, flat color blocks, and geometric primitives.

Role in this mix:
- Layout: 12-column modular grid
- Display type: Jost

**Pointillism** · surface · 1886–1900s · France

Georges Seurat pioneered Pointillism in the 1880s, culminating in A Sunday on La Grande Jatte. Grounded in optical color theory, it places small dots of pure pigment side by side on the canvas so the viewer's eye mixes them from afar.

Role in this mix:
- Color: a sunlit ground stippled with three dot hues
- Texture: dense stipple of pure color dots, strength 0.4 (Pointillism's 0.6, capped at 0.4 by Bauhaus)
- Hero visual: juxtaposed dots of pure color, riverbanks and parasols

## Thesis
Bauhaus sets the structure: 12-column modular grid. Pointillism brings the color: a sunlit ground stippled with three dot hues.

## Scope
Tallyrow marketing site (a fictional product used for a tasteux demo). One page template so far:

| Template | Sample URL | In scope | Page type |
|---|---|---|---|
| Landing page | `/` | yes | showcase |

The hero artwork is a public-domain original in `figure[data-original]` and follows "Originals". No areas are excluded from checks.

## Color
```css
:root {
  --bg: oklch(0.95 0.02 95);
  --surface: oklch(0.9 0.04 200);
  --ink: oklch(0.3 0.06 270);
  --muted: oklch(0.45 0.06 260);
  --line: oklch(0.75 0.05 220);
  --accent: oklch(0.5 0.12 260);
  --on-accent: oklch(0.97 0.015 95);
  --accent2: oklch(0.75 0.12 140);
  --accent3: oklch(0.8 0.12 60);
}
```
Usage: A sunlit ground stippled with three dot hues; ultramarine carries the CTA and emphasized text; no broad solid blocks of color.
Limit the palette to 3 accent colors.

## Typography
- Display: font-family: "Jost", sans-serif; weight 700; letter-spacing -0.02em
- Body: font-family: "Jost", sans-serif; weight 400
- Google Fonts: Jost:wght@400;700
- Loading: Use a single font-display strategy site-wide (swap recommended) and request each font family only once: load the same Google Fonts stylesheet in the <head> of every page with a preconnect to fonts.gstatic.com, and never re-request a family inside a section or lazy-loaded module

## Layout
- Grid: 12-column modular grid; every element snaps to a column line
- Rules:
  - Set an oversized flush-left headline; it may rotate 90° along the vertical edge
  - Partition zones with the three geometric primitives: circle, square, and triangle
  - Let solid color blocks carry content directly—never rely on shadows for hierarchy
  - Divide sections with heavy 4–8px black bars
  - Color names in these layout rules denote semantic roles only: "black" lines = --line, "black" text = --ink, "white" cells = --bg, and "color" cells = the accent tokens.
- Corners: 0 (pure geometric circles permitted as graphic accents); borders: no outlines; zone layouts with solid color blocks and heavy black bars; shadows: none; density: medium
- Buttons: Primary: a solid --accent rectangle with no border and no shadow; may pair with a solid circle or triangle icon. Secondary: --ink text underlined by a heavy 4px black bar

## Tension
- Dominant move (Bauhaus): one large off-center circle or color mass tips the balance, and many small shapes on the other side push back (Kandinsky's Composition VIII). The whole screen has this one line of force; everything else gives way to it.
- Tension from the surface (Pointillism): a few small diagonals cutting into horizontal and vertical calm. Where it fights the structure's force, it becomes the one exception on the screen: it must have a visible cause, agree with the light and direction, and point toward the next step (the CTA or the next section).
- Scale: the largest type on the first screen is at least 5× the body size; at most 2 medium-sized blocks on the first screen, the rest very large or very small. Scattered accents cover at most 25% of the first screen; the one lead shape in an accent color (a cropped sun, a red wedge) does not count.
- Breathing: small shapes gather into a dense cluster while the large form gets open space. Section spacing uses at least two sizes, tight and loose in turn.
- Exception: one geometric shape per screen breaks off the column lines. At most one rule broken per screen.
- Irregularity: the interface stays aligned; only lines in illustrations may vary in length; only in ornament and illustrations. Buttons, forms and navigation stay exact.
- Camera with wind-up: hold still for the first 10–15vh, then push (ease-in), then rest; keep one large element still while anything moves.
- Idle motion: at most one slow infinite loop on the first screen.

## Page types
- Showcase pages (home, landing pages, portfolios, and movement showcases): apply every layout rule above.
- One scroll per page: nothing inside main scrolls on its own (no overflow-y: auto or scroll with a max-height, no overscroll-behavior: contain panels that trap the wheel). Let tall content grow with the page; only horizontal scrolling of code lines and modal dialogs are exempt.
- Reading pages (docs, guides, about, privacy, terms, and articles): keep the same color tokens, typography, corner radius, borders, and button styles as showcase pages; keep headlines horizontal (never rotated 90°) and omit circle-square-triangle zoning; retain oversized flush-left headlines and 4–8px black dividing bars. Use a single column of 60–75 characters per line (35–45 for Chinese), cut texture strength in half, and never layer hero art or ornament over body text.
- Consistent chrome site-wide: keep the same navigation and footer items, order, and wording across every page (translated only between locales).

## Texture
Dense stipple of pure color dots, strength 0.4 (Pointillism's 0.6, capped at 0.4 by Bauhaus)
Texture strength runs from 0 to 1, judged visually: 0.15 is barely perceptible, 0.3 noticeable, 0.5 prominent, 0.6 heavy. Keep the texture layer on the page background behind body copy—never inside cards, over text, or over original artworks.
Implementation: copy references/textures.css from this skill, put `<div class="texture" data-texture="stipple" aria-hidden="true"></div>` in the page, and set `--tex-level: 0.4;` on :root.

## Motifs
Juxtaposed dots of pure color, Riverbanks and parasols, Sunny park afternoon, Silhouetted figures
Use motifs primarily in hero visuals and illustrations. Where they don't conflict with the structure rules, they may also appear as isolated graphic accents in the UI, but never as repeating background patterns. If a motif clashes with the structure, confine it to illustrations (mixing.md §4).

UI frames (apply directly to header bars, card borders, or image frames; omit from image prompts):
- A dark painted dot border framing the composition (echoing the border Seurat added to La Grande Jatte)

## Originals
Prefer public-domain Pointillism originals for the hero visual; fall back to the image prompt below only when none fits the subject. Rules:
- Wrap each artwork in `<figure data-original>` with `<picture>` or `<img>`; include artist, title, date, collection, license, and a source link in `<figcaption>`.
- Never crop out inscriptions or seals, and never apply filters, blend modes, opacity, texture, or overlaid text. Scaling the full work is fine; a handscroll may show a single section if noted as a detail in the caption.
- Download files into the project rather than hotlinking museum servers.

- *A Sunday on La Grande Jatte — 1884*, Georges Seurat, 1884–86. Art Institute of Chicago, CC0. Source: https://www.artic.edu/artworks/27992
- *Les Andelys, Côte d'Aval*, Paul Signac, 1886. Art Institute of Chicago, CC0. Source: https://www.artic.edu/artworks/122130
- *Beach at Cabasson*, Henri-Edmond Cross, 1891–92. Art Institute of Chicago, CC0. Source: https://www.artic.edu/artworks/100476

## Motion
Mechanical and direct: elements slide or snap 90° with zero bounce (200ms cubic-bezier(0.2, 0, 0, 1)). Provide tactile feedback on press. Skip transitions for keyboard-shortcut state changes, and respect prefers-reduced-motion. Showcase pages play one entrance on the first screen (or the showcase area) as soon as it loads, without waiting for scroll, then rest; a visitor who never scrolls still sees the page come alive. Under reduced motion show the settled frame with a small "Play motion" button and one line saying motion is paused because the device asked for less motion; it plays only when pressed.
- Scroll camera (showcase pages only, pullback): a short pull-back as each section enters; shapes slide onto the column lines and stop. Amplitude: scale 1.06 → 1 and at most 4vh translate per section; the grid itself never moves.
- It moves only between sections and settles before anything is read or used. Elements shorter than about 40vh use a fixed range such as animation-range: cover 0% cover 45% (never entry 0% entry 90%, which squeezes the move into a few dozen pixels of scroll on small cards); a section taller than the viewport settles within 60vh of scrolling (a length range such as cover 0vh cover 60vh; entry % breaks on tall sections). Nothing inside forms, tools or other controls moves. Reading pages stay still.
- Speed, not just size: nothing moves more than 1px per px of scroll (divide the travel by the scroll length of its animation-range). Entrances travel at most 14vw sideways. An overshoot keeps the same lean (no skew or rotation sign flip such as −26° → +7°) and goes at most 3° past rest; otherwise fast wheel scrolling reads as shaking.
- Animate only transform and opacity (or the scale and translate properties) with CSS animation-timeline: scroll() / view(), plus a requestAnimationFrame fallback that writes 0–1 progress variables.
- Originals (figure[data-original]) may only scale and translate, via the scale and translate properties so they compose with other transforms; never fade them.
- Wrap it all in @media (prefers-reduced-motion: no-preference) so the page is static under reduced motion. Give every section with moving or scaled children overflow-x: clip (not hidden, which breaks sticky children).

## Icons
Icons are always inline SVG (stroke or fill in currentColor), never characters that are Emoji=Yes in Unicode (for example the arrows, play buttons, check marks, copyright and trademark signs in U+00A9, U+00AE, U+203C, U+2049, U+2122, U+2139, U+2194–U+2199, U+21A9, U+21AA, U+25B6, U+25C0, U+2600, U+26A0, U+2714, U+2716, U+2764, U+27A1, U+2B05–U+2B07): iPhone renders them as color emoji squares, and U+FE0E does not reliably prevent it. → ← ↑ ↓ ✓ ★ are not Emoji=Yes and may stay as text.

## Don't
- Soft shadows
- Rounded cards
- Centered, stacked layouts
- Large flat color blocks
- Heavy black outlines
- Muddy blended colors
- Gradient text, default glassmorphic cards, or generic rounded card grids with soft drop shadows

## Accessibility
- Body text contrast ≥ 4.5:1 (--ink on --bg 11.89:1, --muted on --bg 6.45:1).
- Text on --accent uses --on-accent (5.57:1).
- Text on --accent2 uses --ink (6.44:1).
- Text on --accent3 uses --ink (7.16:1).
- --accent passes as body text on --bg (5.25:1).
- Never use --accent2 for text on --bg (1.85:1); style links and emphasis with --ink plus an underline or heavier weight.
- Never use --accent3 for text on --bg (1.66:1); style links and emphasis with --ink plus an underline or heavier weight.
- Inverse sections (dark full-width bands such as galleries or footers): use --ink as the background and --bg for text (11.89:1); use --bg for secondary text too (--muted falls short at 1.84:1); keep buttons --accent with --on-accent. Never invent dark colors outside the palette.
- 2px focus ring in whichever of --ink or --accent reaches ≥ 3:1 against its background—required even when the structure forbids outlines.
- Tap targets: interactive controls on mobile ≥ 32×32px (buttons, nav links, tabs, artwork source links, and carousel dots); inline links within body paragraphs are exempt.

## Prompts

### Code prompt
```text
Build the page with this design system: Bauhaus structure × Pointillism color and texture.
Bauhaus sets the structure: 12-column modular grid. Pointillism brings the color: a sunlit ground stippled with three dot hues.

[CSS variables]
:root {
  --bg: oklch(0.95 0.02 95);
  --surface: oklch(0.9 0.04 200);
  --ink: oklch(0.3 0.06 270);
  --muted: oklch(0.45 0.06 260);
  --line: oklch(0.75 0.05 220);
  --accent: oklch(0.5 0.12 260);
  --on-accent: oklch(0.97 0.015 95);
  --accent2: oklch(0.75 0.12 140);
  --accent3: oklch(0.8 0.12 60);
}
Color: A sunlit ground stippled with three dot hues; ultramarine carries the CTA and emphasized text; no broad solid blocks of color.
Limit the palette to 3 accent colors.

[Type]
Display: Jost 700, letter-spacing -0.02em
Body: Jost 400
Google Fonts: Jost:wght@400;700
Loading: Use a single font-display strategy site-wide (swap recommended) and request each font family only once: load the same Google Fonts stylesheet in the <head> of every page with a preconnect to fonts.gstatic.com, and never re-request a family inside a section or lazy-loaded module

[Layout]
Grid: 12-column modular grid; every element snaps to a column line
- Set an oversized flush-left headline; it may rotate 90° along the vertical edge
- Partition zones with the three geometric primitives: circle, square, and triangle
- Let solid color blocks carry content directly—never rely on shadows for hierarchy
- Divide sections with heavy 4–8px black bars
Color names in these layout rules denote semantic roles only: "black" lines = --line, "black" text = --ink, "white" cells = --bg, and "color" cells = the accent tokens.
Corners 0 (pure geometric circles permitted as graphic accents); borders no outlines; zone layouts with solid color blocks and heavy black bars; shadows none; density medium
Buttons: Primary: a solid --accent rectangle with no border and no shadow; may pair with a solid circle or triangle icon. Secondary: --ink text underlined by a heavy 4px black bar

[Tension]
- Dominant move (Bauhaus): one large off-center circle or color mass tips the balance, and many small shapes on the other side push back (Kandinsky's Composition VIII). The whole screen has this one line of force; everything else gives way to it.
- Tension from the surface (Pointillism): a few small diagonals cutting into horizontal and vertical calm. Where it fights the structure's force, it becomes the one exception on the screen: it must have a visible cause, agree with the light and direction, and point toward the next step (the CTA or the next section).
- Scale: the largest type on the first screen is at least 5× the body size; at most 2 medium-sized blocks on the first screen, the rest very large or very small. Scattered accents cover at most 25% of the first screen; the one lead shape in an accent color (a cropped sun, a red wedge) does not count.
- Breathing: small shapes gather into a dense cluster while the large form gets open space. Section spacing uses at least two sizes, tight and loose in turn.
- Exception: one geometric shape per screen breaks off the column lines. At most one rule broken per screen.
- Irregularity: the interface stays aligned; only lines in illustrations may vary in length; only in ornament and illustrations. Buttons, forms and navigation stay exact.
- Camera with wind-up: hold still for the first 10–15vh, then push (ease-in), then rest; keep one large element still while anything moves.
- Idle motion: at most one slow infinite loop on the first screen.

[Page types]
- Showcase pages (home, landing pages, portfolios, and movement showcases): apply every layout rule above.
- One scroll per page: nothing inside main scrolls on its own (no overflow-y: auto or scroll with a max-height, no overscroll-behavior: contain panels that trap the wheel). Let tall content grow with the page; only horizontal scrolling of code lines and modal dialogs are exempt.
- Reading pages (docs, guides, about, privacy, terms, and articles): keep the same color tokens, typography, corner radius, borders, and button styles as showcase pages; keep headlines horizontal (never rotated 90°) and omit circle-square-triangle zoning; retain oversized flush-left headlines and 4–8px black dividing bars. Use a single column of 60–75 characters per line (35–45 for Chinese), cut texture strength in half, and never layer hero art or ornament over body text.
- Consistent chrome site-wide: keep the same navigation and footer items, order, and wording across every page (translated only between locales).

[Texture] Dense stipple of pure color dots, strength 0.4 (Pointillism's 0.6, capped at 0.4 by Bauhaus); background only, never over text
[Motifs] Juxtaposed dots of pure color, Riverbanks and parasols, Sunny park afternoon, Silhouetted figures. Use motifs primarily in hero visuals and illustrations. Where they don't conflict with the structure rules, they may also appear as isolated graphic accents in the UI, but never as repeating background patterns. If a motif clashes with the structure, confine it to illustrations (mixing.md §4).
[UI frames] A dark painted dot border framing the composition (echoing the border Seurat added to La Grande Jatte)
[Hero visual] Prefer public-domain Pointillism originals first (see "Originals" in DESIGN.md), credited with source and license; no filters, texture, or cropped inscriptions.
[Motion] Mechanical and direct: elements slide or snap 90° with zero bounce (200ms cubic-bezier(0.2, 0, 0, 1)). Provide tactile feedback on press. Skip transitions for keyboard-shortcut state changes, and respect prefers-reduced-motion. Showcase pages play one entrance on the first screen (or the showcase area) as soon as it loads, without waiting for scroll, then rest; a visitor who never scrolls still sees the page come alive. Under reduced motion show the settled frame with a small "Play motion" button and one line saying motion is paused because the device asked for less motion; it plays only when pressed.
- Scroll camera (showcase pages only, pullback): a short pull-back as each section enters; shapes slide onto the column lines and stop. Amplitude: scale 1.06 → 1 and at most 4vh translate per section; the grid itself never moves.
- It moves only between sections and settles before anything is read or used. Elements shorter than about 40vh use a fixed range such as animation-range: cover 0% cover 45% (never entry 0% entry 90%, which squeezes the move into a few dozen pixels of scroll on small cards); a section taller than the viewport settles within 60vh of scrolling (a length range such as cover 0vh cover 60vh; entry % breaks on tall sections). Nothing inside forms, tools or other controls moves. Reading pages stay still.
- Speed, not just size: nothing moves more than 1px per px of scroll (divide the travel by the scroll length of its animation-range). Entrances travel at most 14vw sideways. An overshoot keeps the same lean (no skew or rotation sign flip such as −26° → +7°) and goes at most 3° past rest; otherwise fast wheel scrolling reads as shaking.
- Animate only transform and opacity (or the scale and translate properties) with CSS animation-timeline: scroll() / view(), plus a requestAnimationFrame fallback that writes 0–1 progress variables.
- Originals (figure[data-original]) may only scale and translate, via the scale and translate properties so they compose with other transforms; never fade them.
- Wrap it all in @media (prefers-reduced-motion: no-preference) so the page is static under reduced motion. Give every section with moving or scaled children overflow-x: clip (not hidden, which breaks sticky children).
[Icons] Icons are always inline SVG (stroke or fill in currentColor), never characters that are Emoji=Yes in Unicode (for example the arrows, play buttons, check marks, copyright and trademark signs in U+00A9, U+00AE, U+203C, U+2049, U+2122, U+2139, U+2194–U+2199, U+21A9, U+21AA, U+25B6, U+25C0, U+2600, U+26A0, U+2714, U+2716, U+2764, U+27A1, U+2B05–U+2B07): iPhone renders them as color emoji squares, and U+FE0E does not reliably prevent it. → ← ↑ ↓ ✓ ★ are not Emoji=Yes and may stay as text.
[Don't] Soft shadows, Rounded cards, Centered, stacked layouts, Large flat color blocks, Heavy black outlines, Muddy blended colors. Avoid gradient text, default glassmorphic cards, or generic rounded card grids with soft drop shadows.
[Accessibility]
- Body text contrast ≥ 4.5:1 (--ink on --bg 11.89:1, --muted on --bg 6.45:1).
- Text on --accent uses --on-accent (5.57:1).
- Text on --accent2 uses --ink (6.44:1).
- Text on --accent3 uses --ink (7.16:1).
- --accent passes as body text on --bg (5.25:1).
- Never use --accent2 for text on --bg (1.85:1); style links and emphasis with --ink plus an underline or heavier weight.
- Never use --accent3 for text on --bg (1.66:1); style links and emphasis with --ink plus an underline or heavier weight.
- Inverse sections (dark full-width bands such as galleries or footers): use --ink as the background and --bg for text (11.89:1); use --bg for secondary text too (--muted falls short at 1.84:1); keep buttons --accent with --on-accent. Never invent dark colors outside the palette.
- 2px focus ring in whichever of --ink or --accent reaches ≥ 3:1 against its background—required even when the structure forbids outlines.
- Tap targets: interactive controls on mobile ≥ 32×32px (buttons, nav links, tabs, artwork source links, and carousel dots); inline links within body paragraphs are exempt.
```

### Image prompt
```text
a freelance designer's desk by an open window, a sketchbook, a coffee cup and a neat stack of blank paper, afternoon light, Pointillist painting, Neo-Impressionism, thousands of small dots of pure color, optical mixing, calm luminous scene, strict modular grid composition, asymmetric balance of geometric blocks, palette of ultramarine dots, spring green dots, orange dots, violet shadow, sunlit cream, featuring juxtaposed dots of pure color, riverbank with parasols, a park on a sunny afternoon, silhouetted figures, original composition, do not reproduce any famous artwork
Negative: soft shadow, cluttered layout, flat color, black outlines, muddy colors, brush strokes, text, letters, calligraphy, watermark, signature
```

## Iteration log

| Date | This round | Rules departed from |
|---|---|---|
| 2026-12-13 | Generated: Bauhaus × Pointillism. Baseline saved on the template as it stood (Tailwind Toolbox Landing Page with Tallyrow copy). | Already on the page before this round: pink-to-orange gradient ground → replace with --bg and stipple texture; pill buttons with soft shadows → square --accent buttons, no shadow; centered stacked hero → flush-left headline on the 12-column grid; Source Sans Pro → Jost; isometric stock illustration → public-domain Seurat original (the brief asks to drop all five) |
| 2026-12-13 | Change the mix: restyled the landing page as Bauhaus × Pointillism. Replaced the Tailwind CDN classes with one stylesheet on the DESIGN.md variables, Jost, the stipple texture, a flush-left 104px headline, one dotted sun as the lead mass, the Seurat original as hero, square --accent buttons, 6px --line section bars, an inverse CTA band, one entrance on load and a pull-back as shapes enter. Deliberate non-style changes: card and pricing titles promoted to H3 (6 headings); dropped the undraw.co and Freepik credit links with the illustrations they credited; added the Art Institute of Chicago source link, the template source link and a demo note linking to the case study; added meta robots noindex because the demo is hosted on tasteux.com. Baseline re-saved. | None |
