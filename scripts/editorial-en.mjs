// 英文版内容页（/en/…）的正文。每页对应一个中文页，事实以 skill/schools.json 为准；
// 工作台界面与导出的代码提示词、DESIGN.md 均提供英文版。
import { esc } from "../site/catalog.mjs";
import { ISSUES, REPO, PRIVACY_UPDATED, ABOUT_UPDATED } from "./editorial.mjs";

export const EN_PATHS = {
  home: "/en/",
  guide: "/en/guides/art-movement-web-design/",
  about: "/en/about/",
  privacy: "/en/privacy/",
  custom: "/en/custom/",
  redesign: "/en/guides/tasteux-redesign/",
  school: (id) => `/en/schools/${id}/`,
};

// 首页模板（site/index.html）的英文文案：[中文原文, 英文]，构建英文首页时逐段替换。
export const HOME_EN = [
  ["跳到混合工作台", "Skip to mixer"],
  ['<nav aria-label="页面">', '<nav aria-label="Pages">'],
  ['<a href="#workbench">混合</a>', '<a href="#workbench">Mix</a>'],
  ['<a href="#plates">图鉴</a>', '<a href="#plates">Catalog</a>'],
  ['<a href="#install">安装</a>', '<a href="#install">Install</a>'],
  ['<a href="en/" hreflang="en" lang="en">EN</a>', '<a href="/" hreflang="zh-CN" lang="zh-CN">中文</a>'],
  ["<p>网页设计风格与 AI 提示词生成器</p>", "<p>Web design style &amp; AI prompt generator</p>"],
  ["<span>把两个艺术流派，</span><span>混成一套网页风格。</span>", "<span>Two art movements,</span><span>one web design system.</span>"],
  ["一个流派当骨架，管排版、字体和动效；另一个当表皮，管配色、质感和母题。规则写死，不取平均，同一组合每次结果一样。", "One movement sets the structure—layout, type, and motion. The other sets the surface—color, texture, and motifs. Fixed rules, no averaging: the same pairing produces the same system every time."],
  ["乔治·巴比耶《科莫湖》：两位裹着条纹长外套的女子站在湖边栏杆前，深蓝夜空里飞着白鸽", "George Barbier, Lac de Côme: two women wrapped in striped coats stand at a lakeside balustrade under a deep-blue night sky with white doves"],
  ['乔治·巴比耶《科莫湖》，1924 年，时装插画。<a href="https://commons.wikimedia.org/wiki/File:George_Barbier_-_Gazette_du_bon_ton_-_Lac_de_Come.jpg">维基共享资源</a>，公有领域。', 'George Barbier, <cite>Lac de Côme</cite>, 1924, fashion plate. <a href="https://commons.wikimedia.org/wiki/File:George_Barbier_-_Gazette_du_bon_ton_-_Lac_de_Come.jpg">Wikimedia Commons</a>, public domain.'],
  ["去混合你的风格", "Mix your own style"],
  ["先选骨架定排版，再选表皮定颜色", "Pick a structure for layout, then a surface for color"],
  ["<b>骨架</b>决定排版、字体和动效；<b>表皮</b>决定配色、质感和画面。", "<b>Structure</b> governs layout, type, and motion; <b>surface</b> governs color, texture, and imagery."],
  ['实时预览，导出代码提示词、生图提示词、DESIGN.md 和示例 HTML。<a href="guides/art-movement-web-design/">第一次使用？看教程 →</a>', `Live preview with ready-to-use coding prompts, image prompts, DESIGN.md, and sample HTML. <a href="${EN_PATHS.guide}">New here? Read the guide →</a>`],
  ["工作台需要 JavaScript；下方图鉴、流派用法和使用教程无需 JavaScript 也能阅读。", "The mixer requires JavaScript; the catalog, movement guides, and walkthrough below work without it."],
  ["<h2>预览 <span>一家独立书店的首页</span></h2>", "<h2>Preview <span>an independent bookstore homepage</span></h2>"],
  [">对比本次改动<", ">Compare changes<"],
  ["这次变了什么", "What changed"],
  ["认识这两个流派 ↓", "Meet the two movements ↓"],
  [">认识这两个流派<", ">Meet the two movements<"],
  ["</span>选骨架</h3>", "</span>Pick a structure</h3>"],
  ["定排版、字体、动效", "layout, type, motion"],
  ["</span>选表皮</h3>", "</span>Pick a surface</h3>"],
  ["定配色、质感、画面", "color, texture, imagery"],
  ['aria-label="跳到分组"', 'aria-label="Jump to a group"'],
  ["</span>复制提示词，下载文件</h3>", "</span>Copy prompts or download files</h3>"],
  ['aria-label="提示词用途"', 'aria-label="Prompt type"'],
  [">写代码用<", ">For code<"],
  [">生图用<", ">For images<"],
  [">复制<", ">Copy<"],
  ["贴给 Claude、Cursor、v0", "Paste into Claude, Cursor, or v0"],
  ['贴给 Midjourney、GPT-Image、Stable Diffusion · <span lang="en">English</span>', "Paste into Midjourney, GPT-Image, or Stable Diffusion"],
  ["<span>画面主题</span>", "<span>Subject</span>"],
  [">下载文件<", ">Downloads<"],
  ["下载书店示例 .html", "Download bookstore sample .html"],
  ["下载 DESIGN.md", "Download DESIGN.md"],
  ["示例页是独立的 HTML 文件，主视觉已内嵌，可以直接打开或改。字体从 Google Fonts 联网加载，离线时会用系统字体。", "A standalone HTML file with the hero image embedded—open or edit it right away. Fonts load from Google Fonts and fall back to system fonts offline."],
  ["或者把整套规则装进 Agent →", "Or install the rule set as an agent skill →"],
  ["骨架和表皮互换", "Swap structure &amp; surface"],
  ["随机一组", "Random pair"],
  ["每张图版讲清一个画派：年代、主张、颜色和质感。看中哪个，点“用作骨架”或“用作表皮”，回到上面的工作台。", "Each plate breaks down one movement: era, ethos, palette, and texture. Spot one you like? Click “Use as structure” or “Use as surface” to load it into the mixer."],
  ["这些画派自带一套版面语法：网格怎么分，标题放哪，元素朝哪个方向倾斜。图鉴预览是它们的纯粹形态，骨架和表皮都用自己的。", "These movements bring their own page grammar—grid logic, typographic hierarchy, and directional tension. Each preview shows the movement in pure form, serving as both structure and surface."],
  ["这些画派的力量在颜色、笔触和画面题材上，没有可以照搬的版面结构，所以要借别人的骨架。色块从左到右是面板色、主色、两个辅色和文字色。", "Their power lies in color, brushwork, and imagery rather than page grids, so they pair with another movement's structure. Swatches, left to right: surface, primary, two accents, and ink."],
  ["从流派到网页", "From movement to web page"],
  ["不只认识画派，也看它们怎样变成布局、配色和可执行的提示词。主视觉是 AI 生成的风格示意，不是历史作品的复制。", "See how art movements translate into grids, palettes, and runnable prompts. Hero visuals are AI-generated style studies, not reproductions of historical works."],
  ["安装：把整套规则装进 Agent", "Install: add the full rule set to your agent"],
  ["提供 Pi、Claude Code 和 Codex 版本，共用标准 SKILL.md、24 个流派的数据与混合规则。装好后可以在 Agent 里直接生成 DESIGN.md、代码和生图提示词；技能本身不需要额外 API key。", "Packages for Pi, Claude Code, and Codex share one standard SKILL.md, data for all 24 movements, and the mixing rules. Once installed, your agent generates DESIGN.md, coding prompts, and image prompts directly—in whichever language you prompt in. No API key required."],
  ["<h3>一行安装</h3>", "<h3>One-line install</h3>"],
  ["已装 Node 的话，在终端运行下面这行。skills 命令行会找到本机的 Claude Code、Codex 等 Agent，按提示选择装到哪里。", "With Node installed, run this command in your terminal. The skills CLI detects Claude Code, Codex, and other local agents and lets you pick where to install."],
  ["<span>终端</span>", "<span>Terminal</span>"],
  ['没有 Node：<a class="btn btn-sm" href="/skill/downloads/style-mix.zip" download="style-mix.zip">下载技能包 .zip</a>，解压后把 <code>style-mix</code> 文件夹放进 Agent 的 skills 目录。', 'No Node? <a class="btn btn-sm" href="/skill/downloads/style-mix.zip" download="style-mix.zip">Download style-mix.zip</a>, unzip it, and place the <code>style-mix</code> folder in your agent\'s skills directory.'],
  ["装好以后这样说", "Try prompts like"],
  ['想知道新版本？在 GitHub 上关注<a href="https://github.com/tokensflow/tasteux">仓库</a>的版本发布：Watch → Custom → Releases。', 'Want to hear about new versions? Watch <a href="https://github.com/tokensflow/tasteux">the repository</a> on GitHub for releases: Watch → Custom → Releases.'],
  ["用包豪斯 × 野兽派给我的咖啡店做一个落地页", "Build a landing page for my café in Bauhaus × Fauvism"],
  ["敦煌壁画风格，生图提示词：一只猫蹲在屋顶上", "Dunhuang Murals style, image prompt: a cat sitting on a rooftop"],
  ["至上主义 × 青绿山水，只要 DESIGN.md", "Suprematism × Blue-Green Landscape—just give me DESIGN.md"],
  ["风格派的骨架，配点彩派的颜色，改一下现在这个设置页", "Restyle this settings page with a De Stijl structure and Pointillist palette"],
  ["高级：按 Agent 下载、终端脚本、单独文件", "Advanced: per-agent downloads, shell script, and single files"],
  ["三个下载包内容相同，安装目录和调用方式不同；只需安装你使用的版本。下方命令适用于 macOS / Linux，遇到已有技能目录会停止，不覆盖你的修改。", "All three archives contain the same files and differ only in install path and invocation syntax—grab the one for your agent. The shell script targets macOS and Linux and stops if the folder already exists, so it never overwrites local edits."],
  ['aria-label="安装位置"', 'aria-label="Install target"'],
  ["下载当前版本 .zip", "Download this version .zip"],
  ["单独下载：", "Single files:"],
  ['<span><b>tasteux</b> 出品 · 流派混合 <em lang="en">Style Mix</em></span>', "<span>Style Mix by <b>tasteux</b></span>"],
  ["数据：skill/schools.json", "Data: skill/schools.json"],
  ['<a href="custom/">定制</a>', `<a href="${EN_PATHS.custom}">Commissions</a>`],
  ['<a href="about/">关于</a>', `<a href="${EN_PATHS.about}">About</a>`],
  ['<a href="privacy/">隐私政策</a>', `<a href="${EN_PATHS.privacy}">Privacy</a>`],
];

// 示例书店页（#pv-tpl）的英文文案，用在英文流派页的网页预览里。
export const SAMPLE_EN = [
  ["新书", "New"], ["活动", "Events"], ["会员", "Members"],
  ["独立书店 · 2026 秋", "Independent bookstore · Autumn 2026"],
  ["每周三晚上，我们关掉一半的灯，只留下书和读书的人。", "Every Wednesday night, we dim half the lights and leave the room to books and readers."],
  ["预约到店", "Book a visit"],
  ["本周新书", "New this week"], ["从诗集到菜谱，店员每周亲手挑选。", "From poetry to cookbooks, handpicked by staff every week."],
  ["周三", "Wed"], ["夜读会", "Night reading"], ["二十个座位，一本书，读到打烊。", "Twenty seats, one book, open until closing."],
  ["¥99", "$15"], ["年度会员", "Membership"], ["全年九折，生日送一本店员推荐。", "10% off all year, plus a staff pick on your birthday."],
  ["上海 · 徐汇区 · 每天 10:00–22:00", "Shanghai · Xuhui · Open daily 10:00–22:00"],
];

// 英文页用到的骨架网格，一句话。
export const GRID_EN = {
  bauhaus: "a 12-column modular grid where every element snaps to a column line",
  memphis: "a loose collage with elements deliberately offset and tilted 2–6°",
  "art-deco": "strict central symmetry, with content centered and mirrored left and right",
  dunhuang: "horizontal registers—full-width stacked bands with items repeating side by side inside each band",
  minimalism: "a single flush-left column with body text capped at 60 characters per line",
};

export const enSchoolNotes = {
  bauhaus: {
    era: "1919–1933 · Germany",
    lede: "Organize pages with a modular grid, geometric primitives, and crisp typographic hierarchy—then decide whether to keep the primary colors.",
    subject: "an independent bookstore",
    intro: "Walter Gropius founded the Bauhaus in Weimar in 1919 as a school uniting art, craft, and industry. Holding that form follows function, it built clear visual order out of typography, flat color blocks, and geometric primitives.",
    uses: ["Landing pages for bookstores, cafés, and cultural projects: place the intro, events, and booking actions inside modules of distinct proportions.", "Portfolios and product pages: let headings, heavy rules, and imagery carry the hierarchy without leaning on rounded cards."],
    caution: "Use geometric shapes to group content and anchor navigation—nothing more. Long-form reading still needs a comfortable line length. Swap the surface and the primaries disappear, while the modular grid and type scale stay intact.",
    layout: "Oversized flush-left headlines, occasionally rotated 90° along the vertical edge. Circles, squares, and triangles partition the page. Solid color blocks carry content directly with zero shadows; heavy 4–8px black bars separate sections. No corner radius and no outlines.",
    color: "Each primary fills a solid plane carrying content or a geometric shape. Black is strictly for heavy dividing bars and text, never outlines.",
    texture: "fine lithographic grain, barely perceptible",
    mixes: [
      { s: "bauhaus", f: "fauvism", why: "Keep the modular grid and Jost display type while letting Fauvism's palette drive the mood. Bauhaus's texture cap dials back the brushwork so reading stays effortless." },
      { s: "bauhaus", f: "ukiyo-e", why: "Geometric modules frame a woodblock hero and Edo palette. Waves and pine branches stay inside the illustration rather than reshaping buttons or cards." },
    ],
    related: ["fauvism", "ukiyo-e", "memphis"],
  },
  memphis: {
    era: "1981–1987 · Italy",
    lede: "Clashing colors, tilted blocks, and hard drop shadows for lively event pages—while body copy stays clean and scannable.",
    subject: "a weekend craft market",
    intro: "Memphis was the design collective Ettore Sottsass convened in Milan in late 1980, debuting in 1981 and named after a Bob Dylan song. Defying modernist good taste, it built furniture and patterns from clashing colors, squiggles, and plastic laminates.",
    uses: ["Craft markets, live shows, and limited drops: offset modules and oversized headlines create immediate energy.", "Short landing pages for playful brands: focus the graphic shapes on the hero and a handful of callout blocks."],
    caution: "Don't turn every piece of information into a shape competing for attention. Dense tables, long explanations, and high-stakes decisions prioritize scannability—dial back the tilt there.",
    layout: "Cards wear a 3px black outline and a 6px hard shadow with zero blur. Neighboring cards tilt slightly in opposite directions. Squiggles, dots, and triangle shards scatter across the background; sharp 0px corners mix with full 999px pills.",
    color: "Pink, cyan, and yellow clash freely; neighboring blocks need not harmonize, and every color block gets a heavy black outline.",
    texture: "sparse oversized dots and confetti patterns",
    mixes: [
      { s: "memphis", f: "fauvism", why: "Tilted blocks, hard shadows, and Fauvist hues amplify a festival mood. Body text rests on a steady ground while brushwork stays in the background and illustrations." },
      { s: "bauhaus", f: "memphis", why: "Want Memphis color and motifs without a restless layout? Pair it with a Bauhaus structure: every block snaps to the grid while Memphis supplies color and graphic accents." },
    ],
    related: ["bauhaus", "fauvism", "art-deco"],
  },
  "art-deco": {
    era: "1920s–1930s · France / USA",
    lede: "Central symmetry, stepped tiers, and hairline rules for poster-like covers and editorial pacing—theaters, exhibitions, and brand stories.",
    subject: "an intimate theater production",
    intro: "Art Deco takes its name from the 1925 Paris Exposition of Decorative Arts and flourished between the wars. Blending machine-age streamlining with classical symmetry, it defined skyscrapers, posters, and ocean liners.",
    uses: ["Theater, exhibition, and cultural event pages: aligning title, date, and CTA on one central axis creates a poster-like opening screen.", "Boutique hotels and brand narratives: hairline rules, breathing room, and disciplined pacing replace generic shadowed cards."],
    caution: "Symmetry never replaces hierarchy. Use decorative rules sparingly and with purpose. High-contrast display faces break down at small caption sizes—set body copy in the system's body font.",
    layout: "Every section centers inside a double-rule frame. Title blocks step upward in layered tiers; sunburst or fan motifs divide sections. Headlines sit in all-caps with wide tracking; 1px gold hairlines, zero corner radius, and zero shadows.",
    color: "Light type on a dark ground. Gold is reserved for hairlines, frames, and the CTA; emerald appears only as a sparing accent.",
    texture: "fine vertical lines like brushed metal",
    mixes: [
      { s: "art-deco", f: "dunhuang", why: "The central axis and stepped tiers preserve Deco discipline while Dunhuang contributes mineral pigments and mural texture, thinned down by the structure's texture cap." },
      { s: "art-deco", f: "fauvism", why: "Pair strict symmetry with a loud surface palette. Stronger colors shouldn't pull elements off the central axis." },
    ],
    related: ["dunhuang", "bauhaus", "fauvism"],
  },
  "ukiyo-e": {
    era: "17th–19th century · Edo Japan",
    lede: "Woodblock palettes, fine keylines, and landscape motifs for the hero visual, paired with a dedicated layout structure.",
    subject: "a travel bookstore",
    intro: "Ukiyo-e—literally 'pictures of the floating world'—flourished in Edo-period Japan as woodblock prints of city life, kabuki theater, and landscapes. In Under the Wave off Kanagawa, Hokusai printed his towering wave in Prussian blue, and Japanese prints went on to profoundly influence European Impressionism.",
    uses: ["Travel, bookstore, and cultural sites: a woodblock-inspired hero sets the atmosphere while body copy sits on clean color fields.", "Posters and event heroes: flat color planes, crisp keylines, and a tight palette anchored by a concrete composition."],
    caution: "Ukiyo-e is surface-only here and supplies no web grid of its own. Never layer full-page copy over a wave illustration or turn every button into an ornament. When you need crisp typography, typeset it in HTML rather than baking text into generated art.",
    color: "Prussian blue anchors primary planes and the CTA; vermilion appears only in small seal-like accents; ochre warms secondary panels.",
    texture: "washi paper fibers with the pressed grain of a woodblock",
    mixes: [
      { s: "minimalism", f: "ukiyo-e", why: "Minimalist whitespace and a single focal point give the woodblock hero room to breathe. Fewer accents and subtler texture let the illustration carry the visual richness." },
      { s: "bauhaus", f: "ukiyo-e", why: "A modular grid organizes events and titles cleanly while Ukiyo-e brings the palette and hero visual—never letting the imagery disrupt the grid." },
    ],
    related: ["bauhaus", "dunhuang", "art-deco"],
  },
  dunhuang: {
    era: "4th–14th century · Gansu, China",
    lede: "Mineral pigments, weathered plaster, and flowing ribbons for cultural features, while keeping reading zones clean and legible.",
    subject: "a cultural exhibition",
    intro: "The murals of the Mogao Caves at Dunhuang were painted between the 4th and 14th centuries. Over a millennium, mineral pigments on clay plaster have oxidized and weathered, leaving mottled flying apsaras, lotus caisson ceilings, and Buddhist narrative scenes.",
    uses: ["Exhibitions and editorial features: mineral hues and a single mural-inspired hero establish tone while information blocks remain steady.", "Cultural campaigns and illustration: anchor the prompt with a concrete subject and keep ribbons and lotuses in the artwork—never behind body text."],
    caution: "AI visuals here are style studies, not historical documentation of real murals or artifacts. Never let plaster texture obscure text, and never ask intricate motifs to act as navigation, buttons, or UI icons.",
    layout: "The page stacks full-width horizontal registers divided by thin colored rules or a narrow ornamental strip. Within each register, parallel items repeat side by side at equal spacing. One central subject per screen sits in a circular halo; a narrow frieze of small figures runs along the bottom.",
    color: "An ochre plaster ground, earth red for the primary plane and CTA, and paired azurite and malachite on patterns and secondary panels—every hue slightly faded by age.",
    texture: "weathered plaster patches and mineral grit",
    mixes: [
      { s: "minimalism", f: "dunhuang", why: "When an exhibition carries heavy reading, a restrained Minimalist structure reduces visual load and caps the plaster texture." },
      { s: "art-deco", f: "dunhuang", why: "For a poster-like opening screen, center the title and entry points on an Art Deco axis while keeping Dunhuang's mineral colors and imagery." },
    ],
    related: ["art-deco", "ukiyo-e", "bauhaus"],
  },
  fauvism: {
    era: "1905–1910 · France",
    lede: "Unapologetic color fields and expressive brushwork set the mood, paired with a disciplined layout structure.",
    subject: "a neighborhood café",
    intro: "The Fauves debuted at the 1905 Salon d'Automne in Paris, where a critic dubbed them 'wild beasts' for their untamed color. Led by Henri Matisse and André Derain, they freed color from imitating nature to express feeling directly.",
    uses: ["Cafés, arts events, and concise brand pages: bold color marks entry points and sections without relying on stock photography.", "Expressive poster heroes: define a concrete subject and let color tension outweigh realistic lighting."],
    caution: "Fauvism is surface-only—it supplies color, texture, and illustration while your chosen structure governs the layout. Place the loudest hues in the accent slots the structure allows, and verify text contrast pair by pair.",
    color: "Complementaries collide head-on: a vermilion CTA on an emerald panel, deep violet replacing black for text, and cobalt for bold outlines.",
    texture: "coarse brushwork patches with colliding colors",
    mixes: [
      { s: "bauhaus", f: "fauvism", why: "The lead pairing on the homepage carousel: Bauhaus geometry brings order while Fauvism brings color and hero art. Swap only the surface to see layout and type stay locked in place." },
      { s: "minimalism", f: "fauvism", why: "A single accent slot and lighter texture make a bold palette feel poised—without muting the colors or adding extra grays." },
    ],
    related: ["bauhaus", "memphis", "art-deco"],
  },
};

export function enGuideBody(byId) {
  const S = byId.bauhaus;
  const F = byId.fauvism;
  const school = (id, label) => `<a href="${EN_PATHS.school(id)}">${esc(label ?? byId[id].en)}</a>`;
  const example = `Build a responsive landing page for an independent bookstore using ${S.en} structure and ${F.en} color and texture.\nKeep our existing tech stack and real copy.\nFollow the attached DESIGN.md for layout, typography, and CSS variables.\nNever place the hero image behind body copy; keep focus rings visible and verify body and button contrast.`;
  return `<article lang="en">
    <header class="article-head"><p class="article-kicker">Guide · Web design &amp; AI prompts</p><h1>How to turn art movements into web design systems and AI prompts</h1><p class="article-lede">Pick a structure for the layout, then pair a surface for color and texture. Verify in the comparison preview that each layer does its job, then hand the spec to your coding or image tool.</p><a class="btn" href="${EN_PATHS.home}#mix=bauhaus+fauvism">Start with Bauhaus × Fauvism</a></header>
    <div class="article-body">
      <section><h2>What Style Mix does</h2><p>Style Mix translates art-movement traits into concrete web design rules. The mixer runs entirely in your browser and calls no external model; you paste the output straight into Claude Code, Cursor, v0, or an image generator.</p><p>The <b>structure</b> owns layout, typography, corner radius, borders, shadows, and motion. The <b>surface</b> owns the color palette, texture, motifs, and illustration medium. Each dimension belongs to one movement only—the two are never averaged.</p><p>The <a href="${EN_PATHS.home}">English mixer</a> outputs everything in English: UI controls, coding prompts, image prompts, and DESIGN.md. Prefer to work inside your editor? <a href="${EN_PATHS.home}#install">Install the agent skill</a> so your coding agent writes the same specs directly.</p></section>
      <section><h2>1. Pick a structure: how content is organized</h2><p>In the <a href="${EN_PATHS.home}#workbench">mixer</a>, compare the monochrome wireframes—grids, diagonals, central axes, and modules—ignoring color for now. Ask what your page actually is: a concise brand story, an event landing page, or a content-heavy layout that needs clear grouping?</p><p>${school("bauhaus")} organizes content in crisp modules, ${school("memphis")} leans into offset playfulness, and ${school("art-deco")} builds around a centered axis and stepped tiers. Here, a structure describes web layout rules rather than an entire art-history textbook.</p></section>
      <section><h2>2. Pick a surface: color and imagery</h2><p>Next, pick a color palette, texture, and visual language from the surface cards. ${school("fauvism")} drives mood through clashing color, ${school("ukiyo-e")} brings woodblock flatness and keylines, and ${school("dunhuang", "Dunhuang Murals")} introduce mineral pigments and weathered plaster.</p><p>Ukiyo-e and Fauvism are surface-only in this system: they don't define a web grid of their own. To use either on its own, pair it with the Minimalism structure—you can't swap “Ukiyo-e × Fauvism” as two competing grids. Dunhuang works in both roles: as a structure it stacks full-width horizontal registers; as a surface it contributes color and texture only.</p></section>
      <section><h2>3. Open Compare changes to verify layer ownership</h2><p>Change one layer at a time, then click “Compare changes.” Swapping the structure should transform layout and typography; swapping the surface should change palette and hero imagery while leaving the grid rules untouched.</p><p>Structure rules can constrain surface intensity: only the structure's allowed <code>accentSlots</code> are active, and texture strength takes the lower of the surface's level and the structure's <code>textureCap</code>. A loud surface can read surprisingly poised under a restrained structure.</p></section>
      <section><h2>Worked example: Bauhaus × Fauvism</h2><dl class="article-facts"><dt>Structure</dt><dd>${esc(GRID_EN.bauhaus)}</dd><dt>Type</dt><dd>Display ${esc(S.structure.type.display.family)}; body ${esc(S.structure.type.body.family)}</dd><dt>Color</dt><dd>${esc(enSchoolNotes.fauvism.color)}</dd><dt>Accents</dt><dd>${S.structure.accentSlots}, set by Bauhaus</dd><dt>Texture</dt><dd>${esc(enSchoolNotes.fauvism.texture)}; ${F.texture.level} capped at ${S.structure.textureCap} by the structure, yielding ${Math.min(F.texture.level, S.structure.textureCap)}</dd></dl><p>Color words like “black bars” or “white cells” in a structure's rules name semantic roles, not literal pigments to preserve. In any mix, rules use the surface's <code>--line</code>, text uses <code>--ink</code>, and grounds use <code>--bg</code>. Whenever a motif conflicts with layout rules, confine it to illustrations.</p></section>
      <section><h2>4. Hand the spec to your coding agent</h2><ol><li>Copy the full prompt from the “For code” tab. For an existing codebase, specify your stack, the page's purpose, and real copy.</li><li>To iterate over multiple rounds or share one spec across tools, download DESIGN.md and treat it as the page's source of truth.</li><li>Once built, verify that layout and typography follow the structure and color follows the surface—don't settle for a vague resemblance to the movement.</li></ol><pre>${esc(example)}</pre><p>The full prompt in the mixer includes exact CSS variables, font stacks, layout rules, and don'ts. This short snippet illustrates how to frame your request.</p></section>
      <section><h2>5. Need artwork? Copy the image prompt</h2><p>Switch to the “For images” tab, describe a concrete subject and setting, and copy the prompt. Vague asks like “a nice artistic illustration” leave too much to guesswork.</p><p>Try something specific: <code>a quiet independent bookstore on a rainy evening, books visible through the window</code>. Your pairing automatically fills in movement, medium, composition, palette, and motifs. Avoid naming specific artists, and never ask an image model to render text that requires exact typesetting.</p><p>Inspect generated images for stray lettering, numbers, or watermarks. The hero illustrations on this site are AI-generated style studies, not historical reproductions; consult museum collections for authentic art-historical references.</p></section>
      <section><h2>Sample HTML, DESIGN.md, or the agent skill?</h2><p>The bookstore sample HTML gives you a standalone reference page ready to open: hero embedded, layout wired up, with demo copy to swap out. Google Fonts still require a network connection and fall back to system fonts offline.</p><p>DESIGN.md drops cleanly into an existing project without forcing a framework change. If you want your coding agent to apply the same library automatically, <a href="${EN_PATHS.home}#install">install the agent skill</a>. Generating prompts requires no API key; accounts and usage for external AI models remain with those providers.</p></section>
      <section><h2>Pre-ship checklist</h2><ul><li>Clear hierarchy: headlines, body copy, and CTAs never compete for attention.</li><li>Zero horizontal overflow on mobile; comfortable measure and font size.</li><li>Texture stays strictly on the page ground; hero imagery sits in its own frame, never behind body text.</li><li>Body text reaches at least 4.5:1 contrast against its background; verify text on accent colors pair by pair.</li><li>Visible keyboard focus rings, press feedback on buttons, and motion that respects <code>prefers-reduced-motion</code>.</li><li>The coding agent hasn't snuck in rounded corners, soft shadows, or card grids forbidden by the structure.</li></ul></section>
      <section><h2>Keep exploring</h2><div class="related-links">${school("bauhaus", "Bauhaus web design")}${school("fauvism", "Fauvism color & prompts")}${school("ukiyo-e", "Ukiyo-e hero visuals & prompts")}</div><p class="article-provenance">This guide documents Style Mix's design rules and workflow. Movement tokens come from <a href="/skill/schools.json">schools.json</a> (bilingual); layer ownership, texture caps, and prohibitions follow <a href="/skill/references/mixing.md">mixing.md</a> (in Chinese).</p><p>Want to know when the rules or movements change? Watch <a href="https://github.com/tokensflow/tasteux">the repository</a> on GitHub for releases: Watch → Custom → Releases.</p></section>
    </div>
  </article>`;
}

export function enAboutBody(data) {
  const skeletons = data.schools.filter((s) => s.roles.includes("structure")).length;
  return `<article lang="en">
    <header class="article-head"><p class="article-kicker">About · updated <time datetime="${ABOUT_UPDATED}">${ABOUT_UPDATED}</time></p><h1>About tasteux and Style Mix</h1><p class="article-lede">tasteux builds design tools focused on craft and taste. Style Mix is its first product: a deterministic system that pairs two art movements—one for structure, one for surface—into a single web design language. Use it in the browser or install it as an Agent Skill for Claude Code and Codex.</p><a class="btn" href="${ISSUES}">Open an issue on GitHub</a></header>
    <div class="article-body">
      <section><h2>Who builds it</h2><p>tasteux is created and maintained by <a href="https://github.com/tokensflow">tokensflow</a> at tasteux.com. The Agent Skill is named <code>style-mix</code>, and all source code for both the site and the skill is public in the <a href="${REPO}">tokensflow/tasteux repository</a>.</p></section>
      <section><h2>Where the rules come from</h2><p>Palettes, typography, layout rules, and prohibitions for all ${data.schools.length} movements live in a single data file, <a href="/skill/schools.json">schools.json</a>; ${skeletons} of those movements provide page structures. The mixing logic lives in <a href="/skill/references/mixing.md">mixing.md</a>: every design dimension belongs strictly to one movement, with zero averaging.</p><p>The artworks displayed beside each movement are public-domain originals credited with artist, date, collection, and license. We study a movement's underlying grammar rather than copying famous compositions; image prompts name the movement, never an individual artist.</p><p>This site follows its own rules: its shell is Constructivism × Ukiyo-e, and every redesign is verified with the skill's built-in browser audit at 1440px and 390px.</p></section>
      <section><h2>Is it free?</h2><p>Both the web mixer and the Agent Skill are free. The site runs Google AdSense ads to cover hosting costs; see our <a href="${EN_PATHS.privacy}">privacy policy</a> for details on how data is handled.</p></section>
      <section id="contact"><h2>Contact</h2><p>For questions, suggestions, factual corrections in the movement library, or questions about an original artwork's source or license, please open a <a href="${ISSUES}">GitHub issue</a>. We don't offer email support.</p></section>
    </div>
  </article>`;
}

export function enPrivacyBody() {
  return `<article lang="en">
    <header class="article-head"><p class="article-kicker">Privacy policy · updated <time datetime="${PRIVACY_UPDATED}">${PRIVACY_UPDATED}</time></p><h1>Privacy policy</h1><p class="article-lede">Style Mix requires no account and collects none of your choices in the mixer. This page explains what data third-party services see when you visit.</p></header>
    <div class="article-body">
      <section><h2>The mixer uploads nothing</h2><p>Selecting a structure and surface, previewing changes, and generating prompts or DESIGN.md all happen locally in your browser. Nothing calls a model or sends data to our server. Shared pairings live after the <code>#</code> fragment in the URL, which browsers never send over the network.</p><p>This site sets no first-party cookies, uses no <code>localStorage</code>, and runs no visitor analytics. Clicking “Copy” simply writes text to your clipboard.</p></section>
      <section><h2>Hosting: Cloudflare</h2><p>The site is hosted on Cloudflare. As with any website, each request exposes your IP address, browser user agent, and requested URL to Cloudflare so it can serve cached pages and mitigate attacks. See the <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare Privacy Policy</a>.</p></section>
      <section><h2>Fonts: Google Fonts</h2><p>Page and preview typefaces load from Google Fonts. Your browser fetches font files directly from Google's servers, which exposes your IP address to Google. See the <a href="https://policies.google.com/privacy">Google Privacy Policy</a>.</p></section>
      <section id="ads"><h2>Ads: Google AdSense</h2><p>The site displays Google AdSense ads to cover operating costs; the mixer and skill remain free. Ads appear only in fixed placements (mid-catalog on the homepage and above the footer), each labeled “Advertisement.” The opening hero and mixer carry no ads. Every page loads Google's ad script (<code>adsbygoogle.js</code>). Google and its partners may use cookies and similar technologies to serve ads based on your visits to this and other sites and to measure impressions and clicks. Google processes this data directly; we have no access to individual visitor records.</p><p>You can opt out of personalized ads in <a href="https://adssettings.google.com/">Google Ad Settings</a>, or opt out of third-party personalized advertising cookies via <a href="https://www.aboutads.info/choices/">aboutads.info</a>. Learn how Google uses data from partner sites on <a href="https://policies.google.com/technologies/partner-sites">this page</a>.</p><p>Visitors in the European Economic Area, the UK, and Switzerland first see a Google-certified consent dialog to choose whether to allow personalized ads; without consent, only non-personalized or limited ads appear. To update your preference later, use the “Change ad consent” button below once the consent module loads, or clear tasteux.com cookies in your browser to be prompted again on your next visit.</p><p><button class="btn" type="button" id="ad-consent" hidden>Change ad consent</button></p><script>(function () { var b = document.getElementById("ad-consent"); window.googlefc = window.googlefc || {}; window.googlefc.callbackQueue = window.googlefc.callbackQueue || []; window.googlefc.callbackQueue.push({ CONSENT_API_READY: function () { b.hidden = false; b.onclick = function () { window.googlefc.showRevocationMessage(); }; } }); })();</script></section>
      <section><h2>Installing the skill</h2><p>Running <code>npx skills add</code> downloads files from GitHub; installing via curl or the ZIP downloads files from this site, generating only the standard Cloudflare access logs described above. Once installed, the skill runs locally on your machine and never transmits your projects or conversations to us.</p></section>
      <section><h2>Images</h2><p>The public-domain artworks shown on the homepage and in the catalog are hosted directly on this site rather than hotlinked from museum servers. Source links in captions open only when you click them.</p></section>
      <section id="contact"><h2>Contact</h2><p>For questions about this policy or your data, please open a <a href="${ISSUES}">GitHub issue</a>. The site is maintained by <a href="${EN_PATHS.about}">tokensflow</a>. We don't offer email support.</p></section>
      <section><h2>Changes</h2><p>Whenever this policy is updated, we revise the date at the top of this page.</p></section>
    </div>
  </article>`;
}

// Redesign case study, English. Same facts as redesignBody() in editorial.mjs.
const enShot = (src, alt, caption, w, h) => `<figure class="case-shot"><img src="/redesign/${src}.webp" alt="${alt}" width="${w}" height="${h}" loading="lazy" decoding="async"><figcaption>${caption}</figcaption></figure>`;
const enPair = (a, b) => `<div class="case-pair">${a}${b}</div>`;
export function enRedesignBody() {
  return `<article lang="en">
    <header class="article-head"><p class="article-kicker">Case study · our own site</p><h1>Redesigning tasteux.com with Style Mix</h1><p class="article-lede">In four days this site went from Minimalism × Chinese Ink Wash to Constructivism × Ukiyo-e. Every step used our own skill and passed its own checks. Here is how we chose, what we changed, and what the reviews caught.</p><a class="btn" href="${EN_PATHS.home}#mix=constructivism+ukiyo-e">Open this pairing in the mixer</a></header>
    <div class="article-body">
      <section><h2>Where we started: rejected as a cliché</h2><p>The first version of the site never chose a style on purpose. When the skill wrote a DESIGN.md from the existing CSS, the closest match among the 24 movements was Minimalism × Chinese Ink Wash: off-white ground, serif headlines, a touch of seal red.</p><p>The verdict was short: too safe. Plenty of Chinese design tools look like that. A tool that sells style can't wear the safest one.</p>${enPair(enShot("before-1440", "The old homepage: off-white ground, serif headline, an AI illustration of a person reading", "Before, 1440 wide.", 1200, 750), enShot("before-390", "The old homepage on a phone", "Before, 390 wide.", 600, 1298))}</section>
      <section><h2>Look at the originals first</h2><p>Before picking a new direction we downloaded 20 public-domain works from the Art Institute of Chicago's open collection and Wikimedia Commons: Hokusai, Hiroshige, Lissitzky, Malevich, Mondrian, Seurat, Mucha, Mogao Cave 428 at Dunhuang and others. Side by side, they disagreed with our habits in four ways:</p><ul><li><b>One dominant move.</b> Hokusai's wave, Lissitzky's red wedge. Everything else serves it.</li><li><b>Very few colors.</b> Lissitzky uses cream, black and red; Mondrian's color covers less than 10% of the canvas.</li><li><b>Big jumps in scale.</b> One huge element against many tiny ones, nothing in between.</li><li><b>No white grounds.</b> Warm gray, silk gold, red earth walls.</li></ul><p>They also showed our own problem: all 24 AI illustrations on the site showed "a person reading", and a few were a famous painting with some books added. That is copying masterpieces, not learning from movements.</p></section>
      <section><h2>Three directions</h2><p>We mixed three pairings in the mixer and built a hero for each. Each draft answered one question: would you recognize this site at a glance?</p>${enShot("direction-a", "Direction A: Constructivism × Ukiyo-e, a tilted headline over a Prussian-blue band with a vermilion rule", "A　Constructivism × Ukiyo-e: one diagonal band pushes the eye to the button.", 1200, 750)}${enShot("direction-b", "Direction B: De Stijl × Dunhuang Murals, heavy black rules dividing earth-red and azurite blocks", "B　De Stijl × Dunhuang: heavy grid, too many color blocks, no clear lead.", 1200, 650)}${enShot("direction-c", "Direction C: Suprematism × Blue-Green Landscape, geometric shapes floating on cream", "C　Suprematism × Blue-Green Landscape: shapes tilt each their own way, with no shared direction.", 1200, 750)}<p>Measured against "one dominant move", A came closest; B and C had too much going on. We picked A and cut it down: one band, one headline, one original, color on no more than 10% of the page. The AI wave-with-books from the draft was replaced by Hokusai's Under the Wave off Kanagawa, credited to the Art Institute of Chicago, CC0.</p></section>
      <section><h2>What the structure and the surface each own</h2><p>Every decision belongs to exactly one movement; nothing is averaged.</p><ul><li><b>Constructivism is the structure:</b> a diagonal grid with headlines tilted −8° (−4° on phones); Oswald uppercase headings and PT Sans body; square corners, no shadows; 3–5 px rules; buttons are solid blocks with a black arrow block.</li><li><b>Ukiyo-e is the surface:</b> Prussian blue for large planes and buttons, vermilion only in small patches and thin rules, ochre for secondary panels; a washi ground with a faint paper texture; real originals with credits.</li></ul><p>The mixer itself follows the inverted-section rule: dark blue ground, cream text, no colors outside the palette. Reading pages (guide, about, privacy) keep the colors and type but drop the band and the tilt, run in one column, and halve the texture.</p>${enPair(enShot("after-en-1440", "The homepage after the redesign: tilted headline, Prussian-blue band and Hokusai's original", "After, 1440 wide.", 1200, 750), enShot("after-en-390", "The redesigned homepage on a phone", "After, 390 wide.", 600, 1298))}</section>
      <section><h2>How the skill and the site keep each other honest</h2><p>The site's DESIGN.md isn't handwritten. The skill generated it for Constructivism × Ukiyo-e; the project only adds its own scope table and iteration log. The redesign followed the skill's rules for iterating on an existing site:</p><ul><li>DESIGN.md wins. One change per round: one section, one template, or one rule.</li><li>Style rounds don't touch SEO, copy, analytics or ad code.</li><li>Every round runs the check, takes screenshots at 1440 and 390, and adds a line to the iteration log.</li></ul><p>It works both ways. Problems the site ran into went back to the skill: the check reported unused font weights as "font not loaded" and treated ad iframes, whose URLs change on every load, as content changes; both false alarms were fixed in the skill. After studying the Dunhuang murals' horizontal registers, Dunhuang became usable as a structure, not just a surface. Suprematism's tilt angles, De Stijl's color coverage and the rule against copying famous compositions in image prompts were corrected from the originals too. In the other direction, each new skill rule (seamless textures, page types, button anatomy, font loading, 32 px tap targets on phones) meant regenerating DESIGN.md and bringing the site into line, one round at a time. Today the mixer's exports call the skill's own code, so what you download here matches what your agent generates, word for word.</p></section>
      <section><h2>How check.mjs signs off a round</h2><p>The skill ships a browser check. Each round we hand it every page template (now 12 sample pages in Chinese and English). It opens each at 1440 and 390 and compares against DESIGN.md:</p><ul><li>contrast for body text and buttons;</li><li>corner radius, shadows, colors outside the palette;</li><li>whether declared fonts actually loaded;</li><li>horizontal overflow and tap target size;</li><li>whether every page shares the same navigation.</li></ul><p>It also keeps a baseline of each page's title, meta, structured data, links and scripts. If a style round changes any of them, the check fails; we save a new baseline only for changes we meant. Areas that show other pairings (the carousel, the catalog, the mixer preview) are excluded in DESIGN.md.</p><p>The check covers what can be measured. Texture, motifs and the overall feel still come down to looking at the screenshots it leaves each round.</p></section>
      <section><h2>Two reviews from a visitor's point of view</h2><p>Passing every check isn't the same as being good to use. At the end of the first day we asked two reviewers who hadn't worked on the site to go through it as first-time visitors, on desktop and phone, and report problems without touching code.</p><p><b>The first review</b> said the hero, Ukiyo-e under a Constructivist band, felt like an exhibition catalog rather than a typical AI tool site. It also listed ten things that looked cheap. We fixed, roughly in order:</p><ul><li>visible seams where the paper texture tiled, replaced with a seamless texture;</li><li>Oswald loading only once you scrolled to the catalog, so headings switched fonts mid-scroll; it now loads with the first screen;</li><li>subpages with a different menu from the homepage; one menu everywhere, and single-column reading pages for the guide, about and privacy;</li><li>heavy outlined buttons that looked like an old operating system, replaced by solid blocks with an arrow block;</li><li>a privacy page that still called ads "planned", now accurate;</li><li>a mixer that opened on a different pairing from the hero, now Constructivism × Ukiyo-e; one main install path; every tap target on phones at least 32 px.</li></ul><p><b>The second review</b> formed its own view first, then compared notes, and caught what the first missed:</p><ul><li>On desktop the preview scrolled away, so "Random pair" had no visible effect; on phones it took half the screen. It now sticks on desktop and shrinks on phones.</li><li>All 24 surfaces sat in one sideways strip with no arrows; on desktop they're now a grid in three groups.</li><li>The guide said Dunhuang could only be a surface, and the English page said exports were in English. Both were wrong and were corrected.</li><li>Movement pages didn't show what that movement looks like as a web page; each now has a sample bookstore page.</li><li>Surrealism and Pop Art, whose key works are still in copyright, used uncaptioned AI images; they're now labeled as AI style sketches.</li></ul><p>The reviews disagreed twice. The second argued for keeping step 3's code visible, because that's what convinces developers to install, and for keeping structure thumbnails black and white, because "black-and-white structure, colored surface" is the core idea. We went with both: the code stays open, and the thumbnails became black-and-white geometric wireframes.</p></section>
      <section><h2>Do it on your own site</h2><p>The same process works on any existing site: let the skill write a DESIGN.md from your current CSS so you can see what you look like now, look at a few originals before choosing a direction, then change one thing per round, run the check and keep the screenshots.</p><div class="related-links"><a href="${EN_PATHS.guide}">Guide: from art movements to AI prompts</a><a href="${EN_PATHS.custom}">Have us do it for you</a><a href="${EN_PATHS.school("ukiyo-e")}">Ukiyo-e web design</a></div></section>
    </div>
  </article>`;
}

// Commissions page, English. Same decisions as customBody() in editorial.mjs.
export function enCustomBody(inquiry) {
  const book = (label) => `<p><a class="btn" href="${inquiry}">${label}</a></p>`;
  return `<article lang="en">
    <header class="article-head"><p class="article-kicker">COMMISSIONS</p><h1>We mix it for you.</h1><p class="article-lede">Tell us the product and the feeling you want. We pick two movements, split the work between them, and hand back a DESIGN.md and prompts you can use. If you want, the homepage too.</p><a class="btn" href="#brief">See the two options</a></header>
    <div class="article-body">
      <section id="brief"><p class="article-kicker">01 BRIEF</p><h2>Style brief　$300</h2><p>Two candidate pairings. You choose one. The full rule set arrives in three working days.</p><ul><li>DESIGN.md</li><li>Code prompt</li><li>3 image prompts</li><li>1 preview image</li><li>1 change of pairing, 2 rounds of edits</li></ul><p class="price-note">Launch price $240 for the first 3 projects, in exchange for showing the work on our site. Paid in full up front.</p>${book("Book a style brief")}</section>
      <section id="build"><p class="article-kicker">02 BUILD</p><h2>Homepage build　$1,200</h2><p>The style brief, plus a finished homepage that passes our checks at desktop and phone widths.</p><ul><li>Everything in the brief</li><li>Homepage source</li><li>1440 and 390 screenshots</li><li>Check report</li><li>2 rounds of edits</li><li>10 working days</li></ul><p class="price-note">Launch price $960 for the first 3 projects, in exchange for showing the work on our site. 50% up front, the rest on approval.</p>${book("Book a homepage build")}</section>
      <section id="process"><p class="article-kicker">03 PROCESS</p><h2>Four steps, nothing hidden</h2><p>Open an inquiry issue about the product, settle the details in the comments, pay to start, then revise as agreed.</p>${book("Open an inquiry")}</section>
      <section id="case"><p class="article-kicker">04 CASE</p><h2>tasteux.com: Constructivism × Ukiyo-e</h2><p>Constructivism sets the layout and rhythm, Ukiyo-e the color and imagery, with the originals beside the page.</p><p><a class="btn" href="${EN_PATHS.redesign}">Read the redesign</a></p></section>
      <section id="terms"><p class="article-kicker">05 TERMS</p><h2>Before you book</h2><p>We don't copy a brand or a famous painting. Images are public-domain originals or generated, always credited. The finished design is yours to use commercially. The skill stays free, and you can do all of this yourself.</p><p><a class="btn" href="${EN_PATHS.home}#install">Install the free skill</a></p></section>
      <section id="contact"><p class="article-kicker">06 CONTACT</p><h2>Two projects a month</h2><p>Open an inquiry issue on GitHub with the product, a link and the feeling you want. We reply within two working days. Issues are public, so keep confidential material out of them: we bill through PayPal, and you can put it in the note on the invoice.</p>${book("Open an inquiry on GitHub")}</section>
    </div>
  </article>`;
}
