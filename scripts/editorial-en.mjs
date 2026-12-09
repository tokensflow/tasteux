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
  ["<p>24 个艺术流派 · 网页设计系统与 Agent 技能</p>", "<p>24 art movements · Web design systems &amp; agent skill</p>"],
  ["<span>把两个艺术流派，</span><span>混成一套网页风格。</span>", "<span>Two art movements,</span><span>one web design system.</span>"],
  ["一副骨架管版式、字体与动效；一层表皮给色彩、肌理与母题。两边各管各的，不折中、不拼凑，同一组搭配每次结果都一样。", "One movement builds the structure: layout, type, and motion. The other dresses the surface: color, texture, and motifs. Neither gets watered down, and the same pair always yields the same design system."],
  ["乔治·巴比耶《科莫湖》：两位裹着条纹长外套的女子站在湖边栏杆前，深蓝夜空里飞着白鸽", "George Barbier, Lac de Côme: two women wrapped in striped coats stand at a lakeside balustrade under a deep-blue night sky with white doves"],
  ['乔治·巴比耶《科莫湖》，1924 年，时装插画。<a href="https://commons.wikimedia.org/wiki/File:George_Barbier_-_Gazette_du_bon_ton_-_Lac_de_Come.jpg">维基共享资源</a>，公有领域。', 'George Barbier, <cite>Lac de Côme</cite>, 1924, fashion plate. <a href="https://commons.wikimedia.org/wiki/File:George_Barbier_-_Gazette_du_bon_ton_-_Lac_de_Come.jpg">Wikimedia Commons</a>, public domain.'],
  ["去工作台试搭一组", "Try a pairing in the mixer"],
  ["挑一副骨架，配一层表皮", "Choose a structure, then dress the surface"],
  ["<b>骨架</b>定下网格、字号和动势，<b>表皮</b>换上色板、底纹和插图。单换其中一层，就能看出它们怎么分工。", "<b>Structure</b> locks in the grid, typography, and motion; <b>surface</b> swaps the palette, texture, and artwork. Change one layer at a time to see where the boundary lies."],
  ['右边实时看书店样稿的变化，满意了就能复制代码提示词、生图提示词，或带走 DESIGN.md 与示例 HTML。<a href="guides/art-movement-web-design/">第一次用？先看教程 →</a>', `Watch the sample bookstore update live, then grab the coding prompt, image prompt, DESIGN.md, or standalone HTML. <a href="${EN_PATHS.guide}">First time here? Read the guide →</a>`],
  ["交互工作台需要开启 JavaScript；下面的流派图鉴、用法笔记和教程可以直接读。", "The interactive mixer needs JavaScript enabled, though you can read the full catalog, movement notes, and guide below without it."],
  ["<h2>预览 <span>一家独立书店的首页</span></h2>", "<h2>Preview <span>an independent bookstore homepage</span></h2>"],
  [">对比刚才的改动<", ">Compare with previous<"],
  ["这次变了什么", "What changed"],
  ["认识这两个流派 ↓", "About these two movements ↓"],
  [">认识这两个流派<", ">About these two movements<"],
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
  ["下载的 HTML 已把主视觉内嵌进去，双击就能在浏览器里打开或直接改代码。字体走 Google Fonts，断网时自动回退到系统字体。", "The downloaded HTML embeds the hero illustration, so you can open it in a browser or edit the source right away. Fonts load from Google Fonts and fall back to system fonts offline."],
  ["常在终端写代码？把整套规则装进 Agent →", "Working in the terminal? Install the full rule set as an agent skill →"],
  ["骨架和表皮互换", "Swap structure &amp; surface"],
  ["随机一组", "Random pair"],
  ["二十四个流派按年代排开，每张图版列出它的来历、主张、色板与肌理。看中哪一个，点“用作骨架”或“用作表皮”就能带回工作台。", "Twenty-four movements arranged by era, with their history, palette, texture, and key traits. Spot one you like? Click “Use as structure” or “Use as surface” to send it up to the mixer."],
  ["这十一个流派本来就有鲜明的版面主张：怎么切网格、标题摆在哪、字往哪个角度斜。图版里的书店预览不掺别的流派，骨架和表皮都用它自己。", "These eleven movements have strong opinions about layout: how a grid divides the page, where a headline sits, which way a block tilts. Each preview shows the movement solo, acting as both structure and surface."],
  ["这些流派长于色彩、笔触和画面意象，本身不规定版面怎么分栏，适合搭在别的骨架上。底下的色块从左到右依次是面板色、主色、两个辅色和正文色。", "These movements live in color, brushwork, and subject matter rather than page grids, so they borrow another movement's structure. Swatches run left to right: surface, primary, two accents, and ink."],
  ["从流派到网页", "From movement to web page"],
  ["画派挂在美术馆里是历史，拆成网格、字号和色值就是能落地的网页规则。下面几篇写我们怎么拆解流派、怎么拿它改自己的官网。页内无馆藏出处的配图为 AI 绘制的流派示意，并非历史原作。", "In a museum, a movement is art history; broken down into grids, type scales, and color tokens, it becomes a working design system. These notes cover how we translate each movement and how we used the tool to redesign this site. Uncredited illustrations are AI-generated style studies rather than historical works."],
  ["安装：把整套规则装进 Agent", "Install: add the full rule set to your agent"],
  ["支持 Pi、Claude Code、Codex 等工具，底层共用同一份 SKILL.md、24 个流派的数据和混合规则。装好后不用打开网页，直接在对话框里让 Agent 生成 DESIGN.md、写页面或出生图提示词，你用中文问就出中文，用英文问就出英文。技能本身在本地跑，不需要额外配 API key。", "Works with Pi, Claude Code, Codex, and other agents that read SKILL.md. Every package shares the same 24-movement dataset and mixing rules. Once installed, your agent can generate DESIGN.md, write page code, or draft image prompts right in your editor, matching whichever language you ask in. Everything runs locally with no extra API key."],
  ["<h3>一行安装</h3>", "<h3>One-line install</h3>"],
  ["电脑上有 Node，在终端跑下面这一行就行。skills 工具会自动扫出本机的 Claude Code、Codex 等 Agent，让你勾选装到哪几个目录。", "If you have Node installed, run this one-liner in your terminal. The skills CLI finds Claude Code, Codex, and other local agents on your machine and asks which ones to install to."],
  ["<span>终端</span>", "<span>Terminal</span>"],
  ['没有 Node：<a class="btn btn-sm" href="/skill/downloads/style-mix.zip" download="style-mix.zip">下载技能包 .zip</a>，解压后把 <code>style-mix</code> 文件夹放进 Agent 的 skills 目录。', 'No Node? <a class="btn btn-sm" href="/skill/downloads/style-mix.zip" download="style-mix.zip">Download style-mix.zip</a>, unzip it, and place the <code>style-mix</code> folder in your agent\'s skills directory.'],
  ["装好以后这样说", "Try prompts like"],
  ['想知道新版本？在 GitHub 上关注<a href="https://github.com/tokensflow/tasteux">仓库</a>的版本发布：Watch → Custom → Releases。', 'Want to hear about new versions? Watch <a href="https://github.com/tokensflow/tasteux">the repository</a> on GitHub for releases: Watch → Custom → Releases.'],
  ["用包豪斯 × 野兽派给我的咖啡店做一个落地页", "Build a landing page for my café in Bauhaus × Fauvism"],
  ["敦煌壁画风格，生图提示词：一只猫蹲在屋顶上", "Dunhuang Murals style, image prompt: a cat sitting on a rooftop"],
  ["至上主义 × 青绿山水，只要 DESIGN.md", "Suprematism × Blue-Green Landscape, just the DESIGN.md"],
  ["风格派的骨架，配点彩派的颜色，改一下现在这个设置页", "Restyle this settings page with a De Stijl structure and Pointillist palette"],
  ["高级：按 Agent 下载、终端脚本、单独文件", "Advanced: per-agent downloads, shell script, and single files"],
  ["三个压缩包里的文件一模一样，只是安装路径和唤醒命令不同，按你平时用的工具挑一个就行。下面的终端脚本适用于 macOS 和 Linux；如果目录已经存在会直接停下，不会覆盖你改过的文件。", "All three zip files pack the exact same skill; only the target folder and slash command differ. Pick the one for your agent. The shell script below runs on macOS and Linux and aborts if the folder already exists, so your local tweaks stay safe."],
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
  ["店员书单", "Staff picks"],
  ["看不见的城市", "Invisible Cities"], ["卡尔维诺", "Italo Calvino"],
  ["夜航西飞", "West with the Night"], ["柏瑞尔·马卡姆", "Beryl Markham"],
  ["海浪", "The Waves"], ["弗吉尼亚·伍尔夫", "Virginia Woolf"],
  ["关掉一半的灯，书页就亮了。", "Dim half the lights, and the pages light up."], ["周三夜读会", "Wednesday night reading"],
];

// 英文页用到的骨架网格，一句话。
export const GRID_EN = {
  bauhaus: "a 12-column modular grid where every element snaps to a column line",
  memphis: "a loose collage with elements deliberately offset and tilted 2–6°",
  "art-deco": "strict central symmetry, with content centered and mirrored left and right",
  dunhuang: "horizontal registers: full-width stacked bands with items repeating side by side inside each band",
  minimalism: "a single flush-left column with body text capped at 60 characters per line",
};

export const enSchoolNotes = {
  bauhaus: {
    era: "1919–1933 · Germany",
    lede: "Build the page on a strict modular grid with heavy dividing bars and geometric type, then decide whether to keep the primary colors or swap in another palette.",
    subject: "an independent bookstore",
    intro: "Walter Gropius founded the Bauhaus in Weimar in 1919 to reunite fine art, craft, and industrial production. Guided by the conviction that form follows function, the school stripped away ornament and built visual order from typography, flat color planes, and basic geometry.",
    uses: ["Landing pages for bookstores, cafés, and cultural spaces: slot the intro, event schedule, and booking CTA into rectangular modules of contrasting sizes.", "Portfolios and product pages: let type scale, thick dividing bars, and imagery do the organizing instead of falling back on rounded cards."],
    caution: "Circles, squares, and triangles are there to group content and direct the eye, not to decorate empty corners. Long passages still need a comfortable reading measure. When you swap the surface, the red-yellow-blue primaries step aside while the 12-column grid and type hierarchy stay put.",
    layout: "Oversized flush-left headlines, occasionally rotated 90° along the vertical edge. Circles, squares, and triangles partition the page. Solid color blocks carry content directly with zero shadows; heavy 4–8px black bars separate sections. No corner radius and no outlines.",
    color: "Each primary fills a solid plane carrying content or a geometric shape. Black is strictly for heavy dividing bars and text, never outlines.",
    texture: "fine lithographic grain, barely perceptible",
    mixes: [
      { s: "bauhaus", f: "fauvism", why: "Bauhaus's modular grid and Jost headlines hold the page together while Fauvism brings the heat in color. Because Bauhaus caps texture strength, the heavy brushwork softens in the background and leaves body text clean." },
      { s: "bauhaus", f: "ukiyo-e", why: "Modernist grid modules frame an Edo woodblock palette and illustration. The waves and pine branches stay inside the picture frame instead of turning buttons and cards into period ornaments." },
    ],
    related: ["fauvism", "ukiyo-e", "memphis"],
  },
  memphis: {
    era: "1981–1987 · Italy",
    lede: "Tilted cards, thick black outlines, and zero-blur drop shadows built for loud event pages, while keeping the reading columns calm and legible.",
    subject: "a weekend craft market",
    intro: "Memphis was the design collective Ettore Sottsass convened in Milan in late 1980, debuting in 1981 and named after a Bob Dylan song. Defying modernist good taste, it built furniture and patterns from clashing colors, squiggles, and plastic laminates.",
    uses: ["Craft markets, gigs, and limited drops: crooked cards, squiggles, and chunky headlines set the mood the second the page loads.", "Short brand pages with a sense of humor: concentrate the confetti geometry around the hero and a few callouts, and leave the rest breathing room."],
    caution: "If everything on the page is shouting, nothing lands. Straighten the cards back out when you hit pricing tables, long copy, or checkout forms.",
    layout: "Cards wear a 3px black outline and a 6px hard shadow with zero blur. Neighboring cards tilt slightly in opposite directions. Squiggles, dots, and triangle shards scatter across the background; sharp 0px corners mix with full 999px pills.",
    color: "Pink, cyan, and yellow clash freely; neighboring blocks need not harmonize, and every color block gets a heavy black outline.",
    texture: "sparse oversized dots and confetti patterns",
    mixes: [
      { s: "memphis", f: "fauvism", why: "Memphis's tilted blocks and hard shadows team up with Fauvist color for a street-poster feel. Body copy sits on a quiet ground while the loose brushwork stays in the illustration." },
      { s: "bauhaus", f: "memphis", why: "Love Memphis's bubblegum colors and squiggles, but need a calmer page? Put Bauhaus in charge of the structure: every card snaps to the grid while Memphis supplies the palette and motifs." },
    ],
    related: ["bauhaus", "fauvism", "art-deco"],
  },
  "art-deco": {
    era: "1920s–1930s · France / USA",
    lede: "Strict central symmetry, stepped ziggurat tiers, and double hairline frames that give opening screens the poise of a 1920s theater poster.",
    subject: "an intimate theater production",
    intro: "Art Deco takes its name from the 1925 Paris Exposition of Decorative Arts and flourished between the wars. Blending machine-age streamlining with classical symmetry, it defined skyscrapers, posters, and ocean liners.",
    uses: ["Theaters, exhibitions, and cultural events: stack the title, dates, and ticket button along a single central axis so the first screen reads like a framed poster.", "Boutique hotels, spirits, and editorial brand stories: double hairline borders and measured pacing take the place of generic shadowed cards."],
    caution: "Centering everything is not the same as designing a hierarchy. Keep gold rules scarce so they still feel special, and never force tall, spindly display type down to caption sizes; let the body font handle anything small.",
    layout: "Every section centers inside a double-rule frame. Title blocks step upward in layered tiers; sunburst or fan motifs divide sections. Headlines sit in all-caps with wide tracking; 1px gold hairlines, zero corner radius, and zero shadows.",
    color: "Light type on a dark ground. Gold is reserved for hairlines, frames, and the CTA; emerald appears only as a sparing accent.",
    texture: "fine vertical lines like brushed metal",
    mixes: [
      { s: "art-deco", f: "dunhuang", why: "Art Deco's centered double frames keep the ceremonial order, while Dunhuang supplies earth red, azurite, and ochre. The structure's texture cap softens the rough cave plaster into a subtle grain." },
      { s: "art-deco", f: "fauvism", why: "Evening-dress symmetry meets Fauvism's wildest colors. The louder the palette gets, the more the central axis and wide letterspacing earn their keep." },
    ],
    related: ["dunhuang", "bauhaus", "fauvism"],
  },
  "ukiyo-e": {
    era: "17th–19th century · Edo Japan",
    lede: "Prussian blue, seal red, washi paper grain, and crisp woodblock keylines for color and artwork, paired with a clean layout structure.",
    subject: "a travel bookstore",
    intro: "Ukiyo-e ('pictures of the floating world') flourished in Edo-period Japan through woodblock prints of city life, kabuki actors, and landscapes. Hokusai printed his Great Wave in imported Prussian blue, and the flat planes and cropped compositions of Japanese prints later reshaped European Impressionism.",
    uses: ["Bookstores, travel journals, and cultural sites: let a woodblock-style landscape set the mood while body text rests on calm washi-toned planes.", "Event posters and editorial headers: flat color blocks, fine black keylines, and graduated bokashi skies cut through the noise of stock photography."],
    caution: "Ukiyo-e acts only as a surface here and brings no web grid of its own. Don't wallpaper the whole page with a wave and lay paragraphs over the foam, and don't dress every button in cloud scrolls. Set real type in HTML instead of asking an image model to draw lettering.",
    color: "Prussian blue anchors primary planes and the CTA; vermilion appears only in small seal-like accents; ochre warms secondary panels.",
    texture: "washi paper fibers with the pressed grain of a woodblock",
    mixes: [
      { s: "minimalism", f: "ukiyo-e", why: "Minimalism clears the page down to one column and a single accent, giving the woodblock illustration all the room it needs to breathe." },
      { s: "bauhaus", f: "ukiyo-e", why: "A crisp Bauhaus grid keeps book listings and event dates in line, while Ukiyo-e warms the modules with indigo, ochre, and washi paper grain." },
    ],
    related: ["bauhaus", "dunhuang", "art-deco"],
  },
  dunhuang: {
    era: "4th–14th century · Gansu, China",
    lede: "Works either as a stacked horizontal-scroll structure or as a mineral-pigment surface of earth red, azurite, and weathered plaster.",
    subject: "a cultural exhibition",
    intro: "The murals of the Mogao Caves at Dunhuang were painted between the 4th and 14th centuries. Over a millennium, mineral pigments on clay plaster have oxidized and weathered, leaving mottled flying apsaras, lotus caisson ceilings, and Buddhist narrative scenes.",
    uses: ["Museum features and exhibition microsites: stack full-width horizontal bands like narrative mural registers, or pair the mineral palette with a quiet reading layout.", "Cultural campaigns and editorial art: keep flying ribbons and lotus motifs inside the illustration frame so body text stays crisp on the ochre ground."],
    caution: "Generated images only borrow the palette and line quality of the murals; never pass them off as photographs of real Mogao caves or historical artifacts. Keep the weathered plaster texture strictly behind the background plane, never over text.",
    layout: "The page stacks full-width horizontal registers divided by thin colored rules or a narrow ornamental strip. Within each register, parallel items repeat side by side at equal spacing. One central subject per screen sits in a circular halo; a narrow frieze of small figures runs along the bottom.",
    color: "An ochre clay-wall ground, earth red for primary planes and the CTA, and paired azurite blue and malachite green on secondary panels, all softened as if oxidized over time.",
    texture: "weathered plaster patches and mineral grit",
    mixes: [
      { s: "minimalism", f: "dunhuang", why: "When an exhibition page has long curatorial essays to read, a Minimalist structure clears the clutter and dials back the plaster grit." },
      { s: "art-deco", f: "dunhuang", why: "For a grand, ceremonial opening screen, lock the title and entry points onto an Art Deco central axis and dress them in Dunhuang's mineral pigments." },
    ],
    related: ["art-deco", "ukiyo-e", "bauhaus"],
  },
  fauvism: {
    era: "1905–1910 · France",
    lede: "Vermilion, emerald, and cobalt colliding at full strength with raw brushwork, held in check by whatever layout structure you pair it with.",
    subject: "a neighborhood café",
    intro: "The Fauves debuted at the 1905 Salon d'Automne in Paris, where a critic dubbed them 'wild beasts' for their untamed color. Led by Henri Matisse and André Derain, they freed color from imitating nature to express feeling directly.",
    uses: ["Roasteries, arts festivals, and short brand pages: let bold color blocks and loose illustration carry the page instead of generic stock photos.", "Poster-style heroes: name a concrete subject, like a bookshop window in the rain, and let complementary colors do the talking rather than realistic shading."],
    caution: "Fauvism only supplies color, texture, and artwork; your structure runs the grid. Keep the loudest hues inside the accent slots the structure allows, and check text contrast on every colored plane.",
    color: "Complementaries collide head-on: a vermilion CTA on an emerald panel, deep violet replacing black for text, and cobalt for bold outlines.",
    texture: "coarse brushwork patches with colliding colors",
    mixes: [
      { s: "bauhaus", f: "fauvism", why: "Our lead carousel pairing: Bauhaus geometry locks the modules in place while Fauvism floods them with color. Try swapping only the surface in the mixer to see the grid hold steady." },
      { s: "minimalism", f: "fauvism", why: "Capping the page at a single accent and a whisper of texture turns a fiery palette surprisingly calm, without muddying the colors with gray." },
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
    <header class="article-head"><p class="article-kicker">Guide · Web design &amp; AI prompts</p><h1>How to turn art movements into web design systems and AI prompts</h1><p class="article-lede">Pick a structure to run the layout, then pair a surface for color and texture. Check the side-by-side preview to see what each layer changes, and hand the resulting DESIGN.md or prompt to your coding or image tool.</p><a class="btn" href="${EN_PATHS.home}#mix=bauhaus+fauvism">Start with Bauhaus × Fauvism</a></header>
    <div class="article-body">
      <section><h2>What Style Mix actually does</h2><p>Ask an AI for a “Bauhaus website” out of the blue and you usually get a few primary-colored circles floating on a generic template. Style Mix breaks 24 art movements down into explicit web rules. The mixer runs locally in your browser with no model calls; you paste the output straight into Claude Code, Cursor, v0, or an image generator.</p><p>One rule holds the system together: the <b>structure</b> owns layout, typography, corner radius, borders, shadows, and motion; the <b>surface</b> owns the color palette, texture, motifs, and illustration medium. Each decision belongs to one side only, never an average of the two.</p><p>The <a href="${EN_PATHS.home}">English mixer</a> outputs everything in English: UI controls, coding prompts, image prompts, and DESIGN.md. If you work in the terminal, <a href="${EN_PATHS.home}#install">install the agent skill</a> so your coding agent can generate the same specs on the spot.</p></section>
      <section><h2>1. Pick a structure: how the page is built</h2><p>In Step 1 of the <a href="${EN_PATHS.home}#workbench">mixer</a>, the thumbnails are black-and-white wireframes on purpose. Set color aside first and look at the bones: are you building a short manifesto, a lively event page, or an editorial layout with lots of sections?</p><p>${school("bauhaus")} locks content into rectangular modules and thick bars, ${school("memphis")} tilts cards and throws hard shadows, and ${school("art-deco")} centers everything on a ceremonial axis with stepped tiers. Here, a “structure” simply means a set of web layout rules, not a complete summary of art history.</p></section>
      <section><h2>2. Pick a surface: palette, texture, and art</h2><p>Once the bones are set, pick a surface card for color, grain, and imagery. ${school("fauvism")} brings high-voltage complementary colors, ${school("ukiyo-e")} supplies Edo woodblock indigo, vermilion, and washi paper grain, and ${school("dunhuang", "Dunhuang Murals")} bring weathered mineral pigments.</p><p>Keep one distinction in mind: Ukiyo-e and Fauvism are surface-only here and don't define a page grid of their own. To use either movement solo, pair it with Minimalism as the structure; you cannot swap “Ukiyo-e × Fauvism” as if both had layout grids. Dunhuang is the exception that plays both roles: as a structure it stacks full-width horizontal bands like cave registers, and as a surface it contributes only its mineral colors and plaster grain.</p></section>
      <section><h2>3. Use Compare with previous to check the split</h2><p>Change one layer at a time and click “Compare with previous” above the preview. When you swap the structure, the grid, fonts, and spacing shift while the palette stays put; when you swap the surface, colors and artwork change while the layout grid doesn't budge.</p><p>When a loud surface meets a quiet structure, the structure reins it in: only the structure's allowed <code>accentSlots</code> are used, and texture strength is capped at the lower of the surface's <code>level</code> and the structure's <code>textureCap</code>. That is why even a wild Fauvist palette looks calm inside a Minimalist frame.</p></section>
      <section><h2>Inside a pair: Bauhaus × Fauvism</h2><dl class="article-facts"><dt>Structure</dt><dd>${esc(GRID_EN.bauhaus)}</dd><dt>Type</dt><dd>Display ${esc(S.structure.type.display.family)}; body ${esc(S.structure.type.body.family)}</dd><dt>Color</dt><dd>${esc(enSchoolNotes.fauvism.color)}</dd><dt>Accents</dt><dd>${S.structure.accentSlots}, set by Bauhaus</dd><dt>Texture</dt><dd>${esc(enSchoolNotes.fauvism.texture)}; native ${F.texture.level} capped at ${S.structure.textureCap} by the structure, giving ${Math.min(F.texture.level, S.structure.textureCap)}</dd></dl><p>One detail worth noting: phrases like “black bars” or “white cells” in a structure's rules describe structural roles, not literal colors you are stuck with. In a mix, dividing rules automatically use the surface's <code>--line</code>, body copy uses <code>--ink</code>, and page grounds use <code>--bg</code>. If a surface motif clashes with the grid rules, it stays inside the illustration frame.</p></section>
      <section><h2>4. Hand the spec to your coding tool</h2><ol><li>Open the “For code” tab and copy the full prompt. If you are restyling an existing app, mention your framework, the page's job, and your real copy.</li><li>For multi-round work or when several tools touch the same repo, download <code>DESIGN.md</code> into the project root as the single source of truth.</li><li>When the code comes back, check two things: did the layout and type actually follow the structure, and did the colors come from the surface? Don't let a pretty hero image hide a generic card grid underneath.</li></ol><pre>${esc(example)}</pre><p>The snippet above shows how to frame your request; the full prompt copied from the mixer includes every CSS variable, font stack, layout rule, and taboo.</p></section>
      <section><h2>5. Getting illustrations that actually fit</h2><p>Switch to the “For images” tab, type a concrete scene in “Subject,” and copy the prompt. Asking an image model for “a nice artistic background” leaves it guessing.</p><p>Give it something specific to stage, like <code>a quiet independent bookstore on a rainy evening, books visible through the window</code>. The mixer fills in the movement, medium, composition, palette, and negative prompt automatically. Two ground rules: never name individual artists in the prompt, and always set real headlines and button labels in HTML rather than asking an image generator to spell words.</p><p>Check generated images for stray gibberish, fake signatures, or watermarks. Any uncredited illustration on this site is likewise an AI-generated style study rather than a historical work; turn to museum archives when you need primary art-historical sources.</p></section>
      <section><h2>Sample HTML, DESIGN.md, or the agent skill?</h2><p>“Download bookstore sample .html” gives you a single self-contained file with the hero image embedded: double-click to open it in a browser, swap out the bookstore demo text, and start editing. Google Fonts load over the network and fall back to system fonts offline.</p><p><code>DESIGN.md</code> slots into an existing repository without touching your build setup. And if you live in Claude Code, Codex, or Pi, <a href="${EN_PATHS.home}#install">install the agent skill</a> once so your agent knows all 24 movements out of the box. Generating rules and prompts costs nothing and needs no API key; model usage only bills against your own AI provider account.</p></section>
      <section><h2>Pre-ship checklist</h2><ul><li>Clear hierarchy: headlines, body copy, and buttons don't fight for the eye.</li><li>No horizontal scrollbar at 390px mobile width; comfortable line length and font size.</li><li>Texture sits strictly on the page background, and the hero image stays in its own frame rather than behind paragraphs.</li><li>Body text hits at least 4.5:1 contrast against its background, with every accent-color text pair verified.</li><li>Visible keyboard focus rings, clear button press states, and animations that respect <code>prefers-reduced-motion</code>.</li><li>The coding agent hasn't snuck in rounded cards, soft drop shadows, or centered layouts forbidden by the structure.</li></ul></section>
      <section><h2>Keep exploring</h2><div class="related-links">${school("bauhaus", "Bauhaus web design")}${school("fauvism", "Fauvism color & prompts")}${school("ukiyo-e", "Ukiyo-e hero visuals & prompts")}</div><p class="article-provenance">All movement tokens live in <a href="/skill/schools.json">schools.json</a> (bilingual); layer ownership, texture caps, and conflict rules are documented in <a href="/skill/references/mixing.md">mixing.md</a>.</p><p>Want a heads-up when movements or rules are updated? Watch <a href="https://github.com/tokensflow/tasteux">the repository</a> on GitHub for releases: Watch → Custom → Releases.</p></section>
    </div>
  </article>`;
}

export function enAboutBody(data) {
  const skeletons = data.schools.filter((s) => s.roles.includes("structure")).length;
  return `<article lang="en">
    <header class="article-head"><p class="article-kicker">About · updated <time datetime="${ABOUT_UPDATED}">${ABOUT_UPDATED}</time></p><h1>About tasteux and Style Mix</h1><p class="article-lede">tasteux makes small design tools built around visual taste. Style Mix is our first release: pick two art movements, let one run the structure and the other dress the surface, and get a repeatable web design system. Use it in the browser or install it as a local skill for Claude Code, Codex, and Pi.</p><a class="btn" href="${ISSUES}">Open an issue on GitHub</a></header>
    <div class="article-body">
      <section><h2>Who makes it</h2><p>tasteux is built and maintained by Mia (on GitHub as <a href="https://github.com/tokensflow">tokensflow</a>) at tasteux.com. The agent skill package is called <code>style-mix</code>, and all source code and movement data for both the site and the skill are open in the <a href="${REPO}">tokensflow/tasteux repository</a>.</p></section>
      <section><h2>Where the rules come from</h2><p>Color palettes, font pairings, layout rules, and taboos for all ${data.schools.length} movements live in one file, <a href="/skill/schools.json">schools.json</a>; ${skeletons} of those movements carry full page structures. How the two layers divide the work without averaging is spelled out in <a href="/skill/references/mixing.md">mixing.md</a>.</p><p>The museum originals shown on the homepage and in the catalog are in the public domain, each credited with artist, date, institution, and license. We study a movement's formal grammar rather than copying famous paintings, so our image prompts name only the movement and medium, never individual artists.</p><p>This website is built with its own tool: an earlier edition wore Constructivism × Ukiyo-e, and the current shell wears Art Deco × Surrealism, verified at 1440px and 390px with the skill's built-in browser check on every round.</p></section>
      <section><h2>Does it cost anything?</h2><p>Both the web mixer and the Agent Skill are free and open source, released under the <a href="${REPO}/blob/main/LICENSE">MIT License</a>. The site runs a small number of fixed Google AdSense placements to cover hosting and maintenance; our <a href="${EN_PATHS.privacy}">privacy policy</a> explains what data third parties see. If you want us to put together a custom style system or homepage for your product, see <a href="${EN_PATHS.custom}">Commissions</a>.</p></section><section><h2>Can I use what I export commercially?</h2><p>Everything you export (DESIGN.md, prompts, sample HTML) is yours to use, including for client work. Artworks and fonts keep their own licenses. Check the credit and license note on each movement page before using them commercially.</p></section>
      <section id="contact"><h2>Contact</h2><p>For bug reports, suggestions, corrections to the movement data, or questions about an artwork's source or license, open an issue on <a href="${ISSUES}">GitHub Issues</a>. We don't run a support inbox; everything is tracked in the open repository.</p></section>
    </div>
  </article>`;
}

export function enPrivacyBody() {
  return `<article lang="en">
    <header class="article-head"><p class="article-kicker">Privacy policy · updated <time datetime="${PRIVACY_UPDATED}">${PRIVACY_UPDATED}</time></p><h1>Privacy policy</h1><p class="article-lede">Style Mix requires no account. Previews, prompts, and exported files are generated in your browser and never uploaded; a few actions send an anonymous count. Here is a plain-English breakdown of what data passes through which service when you visit.</p></header>
    <div class="article-body">
      <section><h2>Previews and exports stay in your browser</h2><p>Choosing a structure and surface, comparing previews, and exporting prompts, DESIGN.md, or sample HTML all happen locally in your browser. Nothing calls a remote model, and the previews, prompts, and files you make are never uploaded. A few actions send an anonymous count with only the action and the movement names; the Hosting section below explains it. Shared pairings sit after the <code>#</code> hash in the URL, which browsers do not send in HTTP requests.</p><p>We set no first-party cookies. Only if you click the 中文 / EN switch does your browser keep “zh” or “en” in <code>localStorage</code>, so the site opens in the language you chose next time; that value is never sent to any server. Clicking “Copy” only writes text to your local clipboard.</p></section>
      <section><h2>Hosting: Cloudflare</h2><p>This site runs on Cloudflare. Like any website on the public internet, every request passes your IP address, browser user agent, and requested URL to Cloudflare so it can deliver pages, cache assets, and block abusive traffic. See the <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare Privacy Policy</a>.</p><p>We use <a href="https://www.cloudflare.com/web-analytics/">Cloudflare Web Analytics</a> to count visits. It sets no cookies and does not track you across sites; it only collects aggregate data such as page URL, referrer, country, device type, and page-load performance.</p><p>The mixer on the home page also keeps our own anonymous tally: when you stay on a pairing for 2 seconds, copy a prompt, or download DESIGN.md or the sample HTML, your browser sends a message containing only the action and the two movements, and the server adds one to that pairing’s count for the day. We use it to see which pairings people pick most. It sets no cookies and records no IP address, user agent, or anything else that could identify you.</p></section>
      <section><h2>Fonts: Google Fonts</h2><p>Display and body typefaces on the site and in the preview load from Google Fonts. Your browser fetches those font files directly from Google's servers, which means Google sees your IP address. See the <a href="https://policies.google.com/privacy">Google Privacy Policy</a>.</p></section>
      <section id="ads"><h2>Ads: Google AdSense</h2><p>To keep the web tool and skill free, the site displays Google AdSense ads in fixed slots (mid-catalog on the homepage and above the footer), each clearly labeled “Advertisement.” The opening hero and interactive mixer never carry ads. Pages load Google's ad script (<code>adsbygoogle.js</code>). Google and its partners may use cookies and similar technologies to serve ads based on your visits to this and other websites and to measure impressions and clicks. Google processes this data directly; we have no access to individual visitor records.</p><p>You can turn off personalized ads at any time in <a href="https://adssettings.google.com/">Google Ad Settings</a>, or opt out of third-party personalized advertising cookies at <a href="https://www.aboutads.info/choices/">aboutads.info</a>. Read how Google uses information from sites that use its services on <a href="https://policies.google.com/technologies/partner-sites">this page</a>.</p><p>Visitors from the European Economic Area, the UK, and Switzerland are shown a Google-certified consent prompt on their first visit to choose whether to allow personalized ads; declining leaves only non-personalized or limited ads. To change your choice later, click the “Change ad consent” button below once the consent script has loaded, or clear cookies for tasteux.com in your browser to be asked again next time.</p><p><button class="btn" type="button" id="ad-consent" hidden>Change ad consent</button></p><script>(function () { var b = document.getElementById("ad-consent"); window.googlefc = window.googlefc || {}; window.googlefc.callbackQueue = window.googlefc.callbackQueue || []; window.googlefc.callbackQueue.push({ CONSENT_API_READY: function () { b.hidden = false; b.onclick = function () { window.googlefc.showRevocationMessage(); }; } }); })();</script></section>
      <section><h2>Installing the skill</h2><p>Installing with <code>npx skills add</code> fetches files from GitHub; installing via curl or the ZIP archive downloads them from this site, leaving only the standard Cloudflare request logs noted above. Once installed, the skill runs entirely on your own machine and never sends your code or chats back to us.</p></section>
      <section><h2>Museum images</h2><p>Public-domain artworks shown on the homepage and in the catalog are hosted directly on our own domain rather than hotlinked from museum servers. External collection links in captions open only when you click them.</p></section>
      <section id="contact"><h2>Contact</h2><p>Questions about this policy or your data? Open an issue on <a href="${ISSUES}">GitHub Issues</a>. This site is maintained by <a href="${EN_PATHS.about}">tokensflow</a>, and we do not handle inquiries by email.</p></section>
      <section><h2>Updates to this policy</h2><p>If this policy changes, we will update the revision date at the top of the page.</p></section>
    </div>
  </article>`;
}

// Redesign case study, English. Same facts as redesignBody() in editorial.mjs.
const enShot = (src, alt, caption, w, h) => `<figure class="case-shot"><img src="/redesign/${src}.webp" alt="${alt}" width="${w}" height="${h}" loading="lazy" decoding="async"><figcaption>${caption}</figcaption></figure>`;
const enPair = (a, b) => `<div class="case-pair">${a}${b}</div>`;
export function enRedesignBody() {
  return `<article lang="en">
    <header class="article-head"><p class="article-kicker">Case study · our own site</p><h1>Redesigning tasteux.com with Style Mix</h1><p class="article-lede">Here is how we first used our own skill to rebuild this site from scratch: four days to scrap a safe Minimalism × Chinese Ink Wash draft, study twenty museum originals, commit to Constructivism × Ukiyo-e, and run every round through automated checks and two blind critiques. (We later used the exact same workflow to dress the site in its current Art Deco × Surrealism shell.)</p><a class="btn" href="${EN_PATHS.home}#mix=constructivism+ukiyo-e">Open Constructivism × Ukiyo-e in the mixer</a></header>
    <div class="article-body">
      <section><h2>Where we started: a safe cliché that had to go</h2><p>The first version of tasteux.com never picked a style on purpose. When we asked the skill to reverse-engineer a DESIGN.md from our existing stylesheet and matched it against all 24 movements, it came back as Minimalism × Chinese Ink Wash: warm off-white background, serif headlines, a polite dab of seal red.</p><p>Looking at it honestly, it was far too safe. Half the literary and design tools in China wear that exact outfit. A tool built to give websites a distinct visual spine shouldn't play it safe on its own front door.</p>${enPair(enShot("before-1440", "The old homepage: off-white ground, serif headline, an AI illustration of a person reading", "Before, 1440 wide.", 1200, 750), enShot("before-390", "The old homepage on a phone", "Before, 390 wide.", 600, 1298))}</section>
      <section><h2>Putting twenty museum originals on the table first</h2><p>Before touching a line of CSS, we pulled 20 public-domain works from the Art Institute of Chicago and Wikimedia Commons: Hokusai, Hiroshige, Lissitzky, Malevich, Mondrian, Seurat, Mucha, Mogao Cave 428 at Dunhuang, and others. Spread side by side across the screen, they exposed four habits we had been getting wrong:</p><ul><li><b>One unmistakable move.</b> Great works don't hedge: Hokusai gives you one towering wave, Lissitzky drives one red wedge into a white circle, and every other detail gets out of the way.</li><li><b>Stingy with color.</b> Lissitzky works with cream, black, and red; Mondrian's primary colors cover less than a tenth of the canvas.</li><li><b>Extreme jumps in scale.</b> One giant form against a scatter of tiny ones, with almost nothing medium-sized in the middle.</li><li><b>Not a single dead-white ground.</b> Warm gray, aged silk, sun-baked clay, fibrous washi: the ground always has a temperature of its own.</li></ul><p>The originals also made our own blind spot obvious: all 24 AI illustrations on the site depicted “a person reading a book,” and several were famous paintings with a paperback awkwardly collaged in. That isn't learning from a movement; it's tracing a postcard.</p></section>
      <section><h2>Three prototypes, cut down to the sharpest one</h2><p>We spun up three pairings in the mixer and mocked up an opening screen for each, asking a single question: if you closed the tab and came back tomorrow, would you recognize this page at a glance?</p>${enShot("direction-a", "Direction A: Constructivism × Ukiyo-e, a tilted headline over a Prussian-blue band with a vermilion rule", "A　Constructivism × Ukiyo-e: one diagonal band drives the eye straight to the CTA.", 1200, 750)}${enShot("direction-b", "Direction B: De Stijl × Dunhuang Murals, heavy black rules dividing earth-red and azurite blocks", "B　De Stijl × Dunhuang: heavy black grid, too many competing color blocks, no clear lead.", 1200, 650)}${enShot("direction-c", "Direction C: Suprematism × Blue-Green Landscape, geometric shapes floating on cream", "C　Suprematism × Blue-Green Landscape: floating shapes tilting every which way with no shared thrust.", 1200, 750)}<p>Judged by the “one unmistakable move” test, Direction A won outright; B chopped the screen into too many boxes, and C drifted in three directions at once. We took A and stripped it back further: one diagonal band, one tilted headline, one museum original, and bright accent color held under 10% of the viewport. We also threw out the AI wave-with-books draft and hung Hokusai's actual 1831 print <i>Under the Wave off Kanagawa</i> from the Art Institute of Chicago (CC0).</p></section>
      <section><h2>Who owns what between structure and surface</h2><p>Every rule in the shell answers to one movement or the other, with no splitting the difference:</p><ul><li><b>Constructivism owns the structure:</b> a diagonal grid with display headlines tilted −8° (−4° on phones); all-caps Oswald headings paired with PT Sans body copy; crisp 0px corners and zero drop shadows; 3–5px dividing bars; solid color-block buttons finished with a square black arrow cap.</li><li><b>Ukiyo-e owns the surface:</b> Prussian blue for major planes and primary buttons, vermilion saved for small seal-like accents and thin rules, ochre for secondary panels, and a warm washi ground with subtle woodblock paper grain, paired with credited museum originals.</li></ul><p>The mixer itself uses the skill's inverted-section rule: deep indigo ground, cream text, and zero off-palette grays. Long-form reading pages (the guide, about, and privacy policy) keep the same fonts and palette but drop the diagonal band, level the headlines, narrow to a single column, and cut the paper texture in half so you can read in peace.</p>${enPair(enShot("after-en-1440", "The homepage after the redesign: tilted headline, Prussian-blue band and Hokusai's original", "After, 1440 wide.", 1200, 750), enShot("after-en-390", "The redesigned homepage on a phone", "After, 390 wide.", 600, 1298))}</section>
      <section><h2>How the site and the skill sharpened each other</h2><p>The <code>DESIGN.md</code> in our repo wasn't written by hand; <code>mix.mjs</code> generated it directly, and we only appended the project scope table and iteration log. Every round of the redesign followed the skill's own playbook for existing sites:</p><ul><li><code>DESIGN.md</code> is the law, and each round changes one thing only: one section, one template, or one rule.</li><li>Visual rounds never touch SEO tags, analytics, or ad scripts.</li><li>Every round finishes by running the browser check, saving 1440px and 390px screenshots, and logging a line in <code>DESIGN.md</code>.</li></ul><p>The feedback loop ran both ways. Bugs we hit on the site went straight back into the skill: when the checker flagged unused font weights as missing fonts or treated dynamic AdSense iframe URLs as unexpected DOM mutations, we fixed the checker; after studying the horizontal narrative registers in Mogao Cave 428, we promoted Dunhuang from surface-only to a full structure; Suprematism's single dominant diagonal, De Stijl's 10% color cap, and the ban on copying famous paintings in image prompts all came out of reviewing those 20 originals. Conversely, every time the skill gained a new rule (seamless SVG noise tiles, quiet reading-page variants, button anatomy, 32px minimum tap targets on mobile), we regenerated <code>DESIGN.md</code> and brought the site into compliance round by round. Today, the web mixer imports the skill's own pure module, so what you export in the browser matches what the CLI prints byte for byte.</p></section>
      <section><h2>What check.mjs enforces on every round</h2><p>The skill ships with a zero-dependency browser audit script, <code>check.mjs</code>. At the end of each round we point it at all 12 Chinese and English page templates. It opens each page in headless Chrome at 1440px and 390px and checks against <code>DESIGN.md</code>:</p><ul><li>actual rendered contrast for body copy and buttons;</li><li>rogue border radii, drop shadows, or colors outside the palette;</li><li>whether declared web fonts actually loaded and rendered;</li><li>horizontal overflow on mobile and 32×32px tap targets;</li><li>consistent navigation and footer links across the whole site.</li></ul><p>It also snapshots a baseline of each page's <code>&lt;title&gt;</code>, meta tags, JSON-LD, links, and scripts. If a CSS round accidentally drops a meta tag or link, the build fails immediately; we update the baseline only when a content change is deliberate. Zones that intentionally showcase other movements (the hero carousel, catalog plates, and live mixer preview) are listed as explicit exclusions in <code>DESIGN.md</code>.</p><p>A script only catches what can be counted, of course. Whether the paper grain feels quiet enough or the opening screen has real presence still comes down to inspecting the full-page screenshots after every round.</p></section>
      <section><h2>Two blind critiques from first-time visitors</h2><p>Green checkmarks don't guarantee a pleasant site. At the end of Day 1, we asked two reviewers who had never seen the codebase to walk through the site on desktop and mobile as first-time visitors, reporting friction without reading the source.</p><p><b>Review 1</b> liked the bones right away, saying Hokusai's wave under a Constructivist diagonal “feels like an exhibition catalog rather than another cookie-cutter AI SaaS page,” and then handed us ten places where the execution still looked cheap. We fixed them in order of impact:</p><ul><li>Visible vertical seams in the tiled paper texture → rewrote the SVG turbulence filter so tiles stitch seamlessly.</li><li>Oswald display type only loaded when scrolling down to the catalog, causing headlines to snap mid-scroll → preloaded in the initial head.</li><li>Subpages had a different top bar from the homepage → unified the navigation bar everywhere and switched guide, about, and privacy pages to single-column reading layouts.</li><li>Double-bordered buttons looked like a 1990s admin panel → replaced with solid accent blocks and a black arrow cap.</li><li>The privacy policy still described AdSense as “planned” → updated to reflect the live setup.</li><li>The mixer opened on a different pairing from the hero → aligned the default to Constructivism × Ukiyo-e, simplified the install section to one primary one-liner, and enlarged every mobile tap target to at least 32px.</li></ul><p><b>Review 2</b> did a cold walkthrough before reading Review 1's notes, and caught what the first pass missed:</p><ul><li>On desktop, clicking “Random pair” scrolled the preview out of sight so you couldn't see what changed, while on phones the preview ate half the viewport → made the preview sticky on desktop and compact on mobile.</li><li>All 24 surfaces were crammed into a single horizontal strip with no scroll arrows → laid them out as a three-group grid on desktop.</li><li>The guide still claimed Dunhuang was surface-only and the English page claimed exports were Chinese-only → fixed both.</li><li>Movement detail pages explained the rules in prose without showing a web page → added a live-rendered bookstore preview to every movement page.</li><li>Surrealism and Pop Art (whose canonical works are still under copyright) showed uncaptioned AI stand-ins → added explicit captions explaining the copyright status and labeling them as AI style studies.</li></ul><p>Where the two reviews clashed, we weighed the trade-offs: Review 1 wanted to collapse the prompt box in Step 3 to save space, while Review 2 argued that seeing the real prompt is the whole reason a developer installs the skill; Review 2 also insisted that structure picker thumbnails should never be colored, because “monochrome structure, colored surface” is the core mental model of the product. Review 2 was right on both counts: the prompt stays open, and all 11 structure thumbnails are now stark black-and-white geometric wireframes.</p></section>
      <section><h2>Next coat: Art Deco × Surrealism</h2><p>Once that pipeline was in place, giving the site its next coat of paint took a fraction of the time. The live shell you are looking at right now is our fifth direction (v5), <b>Art Deco × Surrealism</b>: centered double gold frames and stepped Poiret One typography from Art Deco, paired with a midnight-blue ground, terracotta sun, and de Chirico perspective horizon from Surrealism, anchored by George Barbier's 1924 public-domain fashion plate <i>Lac de Côme</i>.</p><p>You can run the exact same loop on your own site: let the skill write a baseline <code>DESIGN.md</code> from your current CSS, study a handful of museum originals before picking a pairing, change one thing per round, and let <code>check.mjs</code> and side-by-side screenshots keep you honest.</p><div class="related-links"><a href="${EN_PATHS.guide}">Guide: turning art movements into web rules</a><a href="${EN_PATHS.custom}">Have us do it for you</a><a href="${EN_PATHS.school("art-deco")}">Art Deco web design</a><a href="${EN_PATHS.school("ukiyo-e")}">Ukiyo-e web design</a></div></section>
    </div>
  </article>`;
}

// Commissions page, English. Same decisions as customBody() in editorial.mjs.
export function enCustomBody(inquiry) {
  const book = (label) => `<p><a class="btn" href="${inquiry}">${label}</a></p>`;
  return `<article lang="en">
    <header class="article-head"><p class="article-kicker">COMMISSIONS</p><h1>Like the approach? We can mix and build it for you.</h1><p class="article-lede">Tell us about your product and the mood you are after. We pair two movements (one for the bones, one for the surface) and hand back a production-ready DESIGN.md and prompt kit. If you want the finished homepage code too, we build that as well.</p><a class="btn" href="#brief">See the two tiers</a></header>
    <div class="article-body">
      <section id="brief"><p class="article-kicker">01 BRIEF</p><h2>Style brief　$300</h2><p>We put together two distinct candidate pairings for you to choose between, then deliver the full design system within three working days.</p><ul><li>DESIGN.md</li><li>Code prompt</li><li>3 image prompts</li><li>1 preview image</li><li>1 change of pairing, 2 rounds of edits</li></ul><p class="price-note">Launch price $240 for the first 3 projects, in exchange for featuring the finished work as a case study on our site. Paid in full up front.</p>${book("Book a style brief")}</section>
      <section id="build"><p class="article-kicker">02 BUILD</p><h2>Homepage build　$1,200</h2><p>Everything in the style brief, plus a finished, responsive homepage audited with our browser check at both desktop and mobile widths.</p><ul><li>Everything in the brief</li><li>Homepage source</li><li>1440 and 390 screenshots</li><li>Check report</li><li>2 rounds of edits</li><li>10 working days</li></ul><p class="price-note">Launch price $960 for the first 3 projects, in exchange for featuring the finished work as a case study on our site. 50% up front, the rest on approval.</p>${book("Book a homepage build")}</section>
      <section id="process"><p class="article-kicker">03 PROCESS</p><h2>Four steps, nothing hidden</h2><p>Open an inquiry issue describing your product → align on scope and timeline in the thread → pay to kick off → review and revise within the agreed rounds.</p>${book("Open an inquiry")}</section>
      <section id="case"><p class="article-kicker">04 CASE</p><h2>Work sample: two editions of tasteux.com</h2><p>This site is our own proving ground: we first rebuilt it in Constructivism × Ukiyo-e (documented step by step in our case study), and later used the exact same workflow to dress it in its current Art Deco × Surrealism shell.</p><p><a class="btn" href="${EN_PATHS.redesign}">Read the redesign case study</a></p></section>
      <section id="terms"><p class="article-kicker">05 TERMS</p><h2>Ground rules</h2><p>We translate the formal grammar of art movements; we never clone a competitor's brand or copy a copyrighted painting. Illustrations use either credited public-domain originals or custom generated artwork. Once delivered, the design and code are yours for commercial use. And the Style Mix skill itself stays free, so you can always do the whole thing on your own.</p><p><a class="btn" href="${EN_PATHS.home}#install">Install the free skill</a></p></section>
      <section id="contact"><p class="article-kicker">06 CONTACT</p><h2>Two projects a month</h2><p>Open an inquiry issue on GitHub with your product, a link if one exists, and the atmosphere you have in mind; we reply within two working days. Keep in mind that GitHub issues are public, so hold back confidential details until we kick off. International billing runs through PayPal, and Chinese VAT invoices are available for domestic clients.</p>${book("Open an inquiry on GitHub")}</section>
    </div>
  </article>`;
}

// "Which fonts fit…" section on movement pages: why each structure uses its two Google Fonts (facts from schools.json structure.type).
export const FONT_NOTES_EN = {
  cubism: "Abril Fatface is a high-contrast Didone display face in the spirit of 19th-century newspaper and poster headlines, the same kind of type Picasso and Braque glued into their still lifes. Libre Franklin revives Franklin Gothic from 1902, so the body copy comes from the same decade as the movement.",
  futurism: "Saira Extra Condensed has narrow, squared-off letters that look stretched by speed when set in capitals. Body copy uses Saira from the same family, so headings and text share one set of proportions.",
  suprematism: "Unbounded is wide and blocky; in capitals it reads like a row of geometric slabs on a white field. PT Sans was drawn for Russia's public type project and covers Cyrillic and Latin, which suits a movement born in Moscow.",
  constructivism: "Oswald is a condensed bold sans, and in capitals it comes closest to the stencil and woodblock lettering on Soviet posters. PT Sans handles body copy and also covers Cyrillic.",
  dada: "Alfa Slab One is a heavy slab serif that behaves like poster wood type; Courier Prime is a typewriter face. Dada printed matter mixed exactly those two: wood type and typescript.",
  "de-stijl": "Archivo Black in capitals sets as solid black blocks, the same visual weight as the black bars of the grid. Body copy uses Archivo from the same family.",
  bauhaus: "Jost follows Paul Renner's Futura of 1927, letters built from circles and straight lines in the spirit of the Bauhaus workshops. It sets both headings and body; hierarchy comes from weight and size alone.",
  "art-deco": "Poiret One is a thin geometric display face meant for large sizes only. Josefin Sans carries the body copy: geometric, tall, with a hint of the 1920s.",
  minimalism: "Instrument Sans is a neutral modern sans used for both headings and body in two weights, 500 and regular, so the type never competes with the content.",
  memphis: "Bungee is drawn after vertical city signage and is at its loudest in capitals. Rubik's slightly rounded corners match Memphis dots and capsule shapes in the body copy.",
  dunhuang: "Cormorant Garamond and EB Garamond are classical serifs with a calm texture. They sit comfortably next to Song-style Chinese type and hold up in long exhibition captions.",
};

// English homepage FAQ (plain visible Q&A, no FAQPage markup). Inserted before the install chapter.
export const HOME_FAQ_EN = [
  ["What is Style Mix?", "Style Mix by tasteux is an art movement mixer for web design. You pick two of 24 art movements: one sets the structure (grid, type, and motion), the other the surface (palette, texture, and imagery). It gives you a DESIGN.md, a coding prompt, and an image prompt, and the same pair always produces the same result."],
  ["How is it different from frontend-design, Impeccable, or Taste Skill?", "Those skills mostly steer a coding agent away from generic AI layouts and review what it built. Style Mix gives the agent a specific look to aim for, taken from art history. They don't overlap, so you can use Style Mix to choose the style and one of them to review the page. Style Mix does ship a browser check against its own DESIGN.md, but it doesn't scan an existing site for generic AI patterns."],
  ["What is a DESIGN.md?", "A plain Markdown file that describes a design system for coding agents: color tokens, fonts, layout rules, and things to avoid. Our files follow the token format from Google Stitch. Drop one into your project root and Claude Code, Cursor, or Codex will build to it."],
  ["Is it free? Why are there ads?", "Yes. The web mixer and the agent skill are both free, with no account. A few clearly labeled Google AdSense slots pay for hosting; they never appear in the opening screen or the mixer."],
  ["Can I use the results in commercial work?", "Everything you export (DESIGN.md, prompts, sample HTML) is yours to use, including for client work. Artworks and fonts keep their own licenses. Check the credit and license note on each movement page before using them commercially."],
  ["Which agents does it work with?", "Claude Code, Codex, and Pi have ready-made packages, and <code>npx skills add tokensflow/tasteux</code> installs it into any agent the skills CLI finds on your machine. Ask in English and you get English output."],
];
