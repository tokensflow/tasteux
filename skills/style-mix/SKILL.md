---
name: style-mix
description: "Mixes two art movements (Bauhaus, Ukiyo-e, Fauvism, Dunhuang murals, ...) into a web design system: one movement sets the structure (layout, type, motion), the other the surface (color, texture, motifs). Outputs DESIGN.md, a coding-agent prompt, an image-generation prompt, and optionally builds a page, or restyles and iterates an existing site against its DESIGN.md. Use when the user names a painting school or art movement for a web page or image, says X × Y, X structure with Y colors, restyle my site as an art movement, keep iterating the site from DESIGN.md, or in Chinese 流派混合, 画派风格, 包豪斯风格, 浮世绘风格, 敦煌壁画风格, 水墨风格, X 的骨架配 Y 的颜色, 用艺术流派改版网站, 按 DESIGN.md 继续迭代官网."
allowed-tools: Bash(node "${CLAUDE_SKILL_DIR}/scripts/mix.mjs" *) Bash(node "${CLAUDE_SKILL_DIR}/scripts/check.mjs" *)
license: MIT. LICENSE has the full terms; artworks and fonts keep their own licenses.
metadata:
  keywords: "style mix, art movement style, art movement web design, Bauhaus page, Ukiyo-e website, Constructivism, De Stijl, Mondrian, Art Deco, Memphis, Minimalism, Fauvism, Pop art, Art Nouveau, Baroque, Rococo, Impressionism, Pointillism, Expressionism, Surrealism, Dada, Cubism, Futurism, Suprematism, Dunhuang murals, blue-green landscape, Chinese ink wash, gongbi, X × Y, restyle website, iterate website, 流派混合, 画派风格, 艺术流派, 立体主义, 未来主义, 至上主义, 构成主义, 达达, 风格派, 蒙德里安, 包豪斯, 装饰艺术, 极简主义, 孟菲斯, 敦煌壁画, 青绿山水, 水墨, 宋画, 工笔花鸟, 浮世绘, 巴洛克, 洛可可, 印象派, 点彩派, 新艺术运动, 野兽派, 表现主义, 超现实主义, 波普, X 风格的网页, 网站改版, 迭代官网"
---

# Style Mix: mix two art movements into one web style

`${CLAUDE_SKILL_DIR}` below is this skill's directory (Claude Code fills it in; in other agents use the path of the folder that holds this file). The movement data is `schools.json` in this directory; the mixing rules are in `references/mixing.md`. Never describe a movement from memory: every color, font and rule comes from the data.

## Output language

Answer in the language the user writes in. If they write in Chinese, run `mix.mjs` with `--lang zh` and write the label, thesis and notes in Chinese. If they write in English, or you cannot tell, use English (the default, no flag). When iterating an existing site, keep the language its DESIGN.md is already in (`x-style-mix-lang: en` in the front matter, or Chinese section names such as `## 无障碍`) unless the user asks to switch. The image prompt is always English, because image models follow English more reliably.

## Scripts

Two scripts, both need only Node 22+ and no dependencies (`scripts/style.mjs` is the rules module mix.mjs uses; it is not run on its own):

- `scripts/mix.mjs` computes the full DESIGN.md (including the code prompt and image prompt) from the chosen movements per mixing.md. The body matches what the tasteux.com workbench exports. It also writes Google Stitch-style YAML front matter (colors, type, radius and component tokens) that passes `npx @google/design.md lint DESIGN.md`, so Stitch, Impeccable and other DESIGN.md readers can use it directly. The image prompt drops motifs that image models render as garbled text (inscriptions, title slips, newspaper clippings).
- `scripts/check.mjs` checks pages against DESIGN.md in local Chrome; see "Verify".

Whenever Node is available, use mix.mjs; do not compute by hand:

```
node "${CLAUDE_SKILL_DIR}/scripts/mix.mjs" bauhaus fauvism --subject "a poster for an independent bookstore"
node "${CLAUDE_SKILL_DIR}/scripts/mix.mjs" 包豪斯 野兽派 --subject "a poster for an independent bookstore" --lang zh
```

- Argument order is structure, then surface: first the movement that owns layout, then the one that owns color. Movements can be given by English name, Chinese name or id. One movement gives the pure form; a third one only contributes motifs.
- `--lang zh` writes the Chinese DESIGN.md and code prompt; without it the output is English. Front matter, the mix and the checks are the same in both. English DESIGN.md writes the exclusion line as `` Exclude from checks: `selector` `` and the iteration log header as `| Date | This round | Rules departed from |`; Chinese writes `` 检查时排除：`选择器` `` and `| 日期 | 这一轮 | 偏离的规则 |`.
- `--json` prints only structure, surface, texture level, accents, don'ts, negatives and what each accent can carry; useful for checks.
- An unknown movement makes the script fail and list the available ones. Suggest the closest one and wait for the user to confirm.
- `x-style-mix: "structure+surface"` in the front matter records the mix; check.mjs and the next iteration rely on it. Do not delete it.

Without Node, read all of `references/mixing.md` and `references/format.md` and compute by hand in the format.md layout (format.md is written in Chinese; translate the section names to the English ones above when answering in English).

## First decide the task

- **Proposal**: the user only wants a style, a DESIGN.md or prompts. Follow steps 1–4 of "Workflow".
- **New page**: the user wants a page, and the project has no DESIGN.md from this skill yet. Follow steps 1–5.
- **Iterate an existing site**: the project already has pages and the user wants a restyle or another round. Follow "Iterate an existing site".

## Workflow

1. **Identify the movements and their roles**: decide the structure movement and surface movement per rule 2 in `mixing.md`, which fixes the argument order. When the user says "pure", "as is" or "just X style", pass only X.
2. **Generate**: run `mix.mjs` (with `--lang zh` for a Chinese user). Below the label the script states any substitution it made (for example Minimalism as the structure when both movements are surface-only); keep it.
3. **Fill in what needs judgment**:
   - Thesis: the script gives a template sentence. You may rewrite it into one more specific sentence that says where the structure and the surface come from. No filler like "blends the essence of A and B".
   - Hero visual: for portfolios and product sites, first use the user's own work or screenshots, arranged by the structure's image rules (for example Constructivism's cropped montage blocks). When the surface has a dark ground (Baroque, Art Deco), use the project's dark-mode screenshots; if it has no dark mode, say so in the report. Otherwise, when the surface movement has public-domain originals (the "Originals" section of DESIGN.md), prefer an original and follow that section's rules for placement and caption. Use the image prompt only when neither fits.
   - Image subject: write `--subject` in English even with `--lang zh`, because it goes into the English image prompt as is (mix.mjs warns on Chinese, Japanese or Korean). When the user gave none, write one concrete scene for the context (for a landing page, the product's hero visual) and replace the `{subject: ...}` placeholder (Chinese: `{主题：...}`). No empty subjects like "beautiful artwork", no artist names, and do not copy the composition of a famous work (the prompt already asks for an original composition).
   - When the user asks to depart from the data (for example "Bauhaus but with rounded corners"), do it and state in one sentence below the label which rule you departed from.
4. **Output**: the label, DESIGN.md, the code prompt and the image prompt, in that order. When the user wants only part of it, give only that part.
5. **Build the page** (only when asked): save DESIGN.md at the project root; it is the only design source. Only Google Stitch reads DESIGN.md on its own, so also add one line to the project's AGENTS.md (or CLAUDE.md for Claude Code): `Read DESIGN.md before changing any UI.` Without it, later sessions and other agents ignore the file. Use the project's existing stack; without a project, write a single dependency-free HTML file. Then run "Verify".

## Iterate an existing site

The same site gets changed again and again. Every round starts from the project's DESIGN.md; do not reinvent the style each round.

1. **Read the current state**: look for `DESIGN.md` at the project root. If AGENTS.md or CLAUDE.md does not point to it yet, add the one line from "Build the page".
   - If its front matter has `x-style-mix: "structure+surface"` (older files: `<!-- style-mix: structure+surface -->` on the first line), this skill generated it. Read "Scope" and "Iteration log" first. Then write fresh `mix.mjs` output (same language as the file) to a temp file and compare. When the data changed, take the new output for everything except "Scope" and "Iteration log", and tell the user what changed.
   - Without a DESIGN.md, read the page's CSS variables, fonts and layout, and tell the user which mix it is closest to. Many sites have a shell (nav, sections, buttons) and exhibits (works, screenshots, previews of other styles) in different styles; confirm with the user which part DESIGN.md governs. Once confirmed, generate DESIGN.md at the project root: in "Scope" state what it governs, and list the areas it does not govern on an `Exclude from checks:` line. List what the page already does against the rules (for example serif headings, 2px radius) as "Rules departed from" in the first iteration log row, and let the user decide whether to keep or change each one. Do not silently revert them.
   - **List the page templates**: for a multi-page site, first list every page template (home, article, list, privacy, each language version...), with one example URL each, and state in "Scope" for each whether it is governed and whether it is a showcase or a reading page (see the DESIGN.md "Page types" section: signature moves such as diagonal bands and tilted headings go only on home and showcase pages; docs, guides, about and privacy pages use the quiet variant). Nav and footer are one set site-wide. Pages that share the home page's shell (same CSS, same nav and footer) count as governed by default: changing only the home page silently leaves them in the old style, and check.mjs mostly reports WARN for them, which does not stop you. Give the reason for any page left out and record it as a to-do in the iteration log. Add new page templates to this list when they appear.
2. **Fix this round's scope**: one thing per round, stated before you start:
   - **Change the mix**: a new structure movement changes layout, type, radius and motion; a new surface movement changes only color, texture, motifs and the hero visual. Say what will and will not change before touching anything.
   - **Fix against the rules**: the mix stays; fix what the pages do against DESIGN.md (hard-coded colors, extra accents, banned shadows or radius, texture over body text).
   - **Change one block**: touch only the block the user named, nothing else.
   - When changing the mix or fixing against the rules, the scope is every page template marked governed in "Scope", not just the home page.
3. **Keep what is not style**: copy, links and URLs, `<title>`, meta description, canonical, Open Graph, JSON-LD, `lang`, heading levels, forms, analytics and ad code stay unless the user asks. Colors and fonts enter the page only through the DESIGN.md CSS variables, never as values hard-coded in components.
4. **Verify**: see the next section.
5. **Record**: add a row to the "Iteration log" table at the end of DESIGN.md (`| Date | This round | Rules departed from |`, or the Chinese header in a Chinese file). Write "None" (Chinese: "无") when nothing departs; write departures as "rule → what the page does now (confirmed by user / to confirm)". Deliberately added or changed headings, links and meta also go in "This round" (for example "added H3 'One-line install', 2 download links"); then run `--save-baseline` again. The next round reads this section first and does not revert departures the user confirmed; skip their checks with `--allow`.

## Verify

Whenever a page is built or changed, actually open it. Do not call it done from reading the code.

1. **Run the check** whenever the page opens in a browser (local preview URL or HTML file):

   ```
   node "${CLAUDE_SKILL_DIR}/scripts/check.mjs" http://localhost:3000/ [more page URLs...] --design DESIGN.md --shot "#hero"
   ```

   It screenshots at 1440px and 390px and checks: text contrast (against whatever is actually painted behind the text, including absolutely positioned color planes; text over an image or gradient, or over a background painted by ::before / ::after such as a skewed card, is measured against the worst background pixel with the glyphs hidden; set `STYLE_MIX_PX_DEBUG=<dir>` to save each measured strip when a result looks wrong), radius, shadow, buttons (bevels, double borders), texture tile seams, gradient text, glass effects, extra accents and off-palette colors, heading and body fonts, one font family loaded with two font-display values, horizontal overflow, tap target size on phones (the threshold comes from the "Tap targets" line under DESIGN.md "Accessibility": 32px in new files, 24px for old files without that line; `--min-target 32` overrides it; inline links inside body sentences are exempt), `lang` / `title` / h1 / image alt, originals (`[data-original]` gets no filter or transparency, nothing is drawn over it or its caption, and the caption links the source), Tab focus rings, animations still running with reduced motion, a missing "Play motion" button on the first screen under reduced motion when an animation runs longer than 1s or loops, or a button that starts nothing when pressed (WARN; motion must hang under html.motion, see the motion switch in DESIGN.md "Motion"), empty grid cells that show the grid's background color (WARN), horizontal overflow at any scroll position (the page is scrolled in half-viewport steps, so scroll-driven camera zooms are caught), and emoji-capable characters in rendered text (Unicode Emoji=Yes characters render as color emoji on iPhone; use inline SVG icons), and elements inside main that scroll on their own. Tension WARNs (only on the first page passed, so put the showcase page first): largest type below the structure's ratio to body text, more than two large high-contrast blocks competing, 8+ identical ornament copies (icons inside buttons and forms are exempt), scattered accent color over the structure's cap (the single largest accent-filled shape, the lead, is exempt). Contrast and originals overlap are measured with reduced motion emulated, so scroll-driven animations are at rest; the camera check waits for finite entrances to finish and skips elements still playing one, so entrances never count as camera motion. The first line is `CHECK: PASS` or `CHECK: FAIL`; the exit code is 1 when anything fails. The report is in English for an English DESIGN.md and in Chinese for a Chinese one; `--lang en|zh` overrides that.
   - `--shot selector` (repeatable) screenshots the blocks changed this round. Before screenshots the script loads every lazy image; images that fail report images FAIL, so a blank image in a screenshot really is broken. Screenshots go to `.style-mix/check/`; do not commit them.
   - For a multi-page site pass the example URL of every governed page template together (`check.mjs http://localhost:3000/ http://localhost:3000/guide/ http://localhost:3000/en/ ...`) for one verdict; each page's screenshots go into their own subfolder. Checking only the home page is not verification. Pages in the same language with different navs report nav FAIL; give language-switch links hreflang, since they point to each page's translation and are not compared.
   - When iterating an existing site, run once with `--save-baseline .style-mix/baseline.json` on these pages before changing anything, and with `--baseline .style-mix/baseline.json` after: any change in title, meta, canonical, JSON-LD, h1–h3, links, scripts (analytics and ads), iframes or forms reports FAIL. Scripts and iframes are compared only as written in the page HTML; iframes and child scripts that ads insert at runtime do not count. The baseline stores pages by path in this one file (changing domain or port does not matter), and `--save-baseline` overwrites only the pages checked this time. Pages added this round are not in the baseline and only WARN; once their content is confirmed, run `--save-baseline` on them to add them.
   - Skip checks for departures the user confirmed with `--allow radius,shadow` and similar, and record them in the iteration log. Areas listed on the DESIGN.md exclusion line are skipped automatically; `--ignore selector` excludes one temporarily. Exclude only the exhibit itself: controls inside an excluded area (carousel arrows, page numbers, tabs) raise a `scope` WARN, because they belong to the shell. An `entrance` WARN means nothing on the first page's first screen moves until the visitor scrolls.
   - Without Chrome, or when the page will not open, check by hand with the list at the end of `references/format.md`, and say that no automatic check ran.
2. **Look at the screenshots**: go through the first screen at both widths (`*-fold.png`) and the `--shot` blocks one by one. `*-overview-*.png` are the whole page scaled down in parts, only for spotting broken layout. Texture strength, whether motifs are used right, and whether the whole thing reads as this mix cannot be scripted; they need your eyes. Then ask the five tension questions (DESIGN.md "Tension"):
   1. **Squint**: shrink the first screen to 15%. Where does the eye land first? Is that what should be seen?
   2. **Name the force**: say in one sentence where the force comes from and where it goes. If you cannot, there is no dominant move.
   3. **Cover test**: hide one element at a time. If the screen does not get weaker, remove that element.
   4. **Breathing**: point to one tight place and one loose place. If you cannot, the rhythm is even.
   5. **Watch a recording, not a still**: does the camera wind up, push and rest? Is reading comfortable once it rests?
3. **Report**: end with the `CHECK:` line, every FAIL, a line `Dominant move: ...` naming the one line of force on the first screen (if you cannot write it, this round is not done), and your visual verdict. Fix failures and check again, at most three rounds; report any that remain honestly. Read each WARN; one that does not make sense may stay once you explain why.

## Rules

- Never add colors to the palette or change color values. Every palette in the data passed contrast checks.
- Never give a movement a structure it does not have. Surface-only movements (`roles` holds only `surface`) cannot set the layout.
- When a page needs a dark block, only invert: `--ink` as background, `--bg` as text, at the contrast computed under "Accessibility". Do not invent another dark color.
- Set large Chinese headings as the "Typography" section says; do not imitate Latin condensed or italic type with font-stretch, scaleX or faux italics.
- Use `references/textures.css` for texture; do not write another one.
- One scroll per page: nothing inside main scrolls on its own (no overflow-y: auto with a max-height); only horizontal code lines and modal dialogs are exempt.
- Mix at most two movements at once. When the user gives three, the first two become structure and surface, the third contributes motifs only; say why.
- Image prompts are English; page UI copy and every other output follow the user's language (see "Output language").

## License

The skill (instructions, data and scripts) is MIT-licensed; see `LICENSE`. The original artworks it points to keep their own public-domain or CC0 status (each entry in `schools.json` records it), and fonts keep their own licenses.
