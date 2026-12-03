import fs from "node:fs/promises";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { FEATURED_IDS, esc, plateMarkup, structurePickerMarkup, surfacePickerMarkup, groupPickerMarkup } from "../site/catalog.mjs";
import { schoolNotes, guideBody, privacyBody, aboutBody, customBody, redesignBody, REDESIGN, INQUIRY, ISSUES, REPO } from "./editorial.mjs";
import { imageMarkup } from "../site/images.mjs";
import { buildAssets, versionPage } from "./assets.mjs";
import { heroMarkup } from "../site/hero.mjs";
import { writeShowcase } from "./showcase.mjs";
import { paletteVars } from "../site/palette.mjs";
import { fontsHref } from "../site/fonts.mjs";
import { skillVersionsMarkup } from "../site/install.mjs";
import { buildSkillPackages } from "./skill-packages.mjs";
import { EN_PATHS, SAMPLE_EN, GRID_EN, HOME_EN, enSchoolNotes, enGuideBody, enAboutBody, enPrivacyBody, enCustomBody, enRedesignBody } from "./editorial-en.mjs";
import { localize } from "../skill/scripts/style.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const ORIGIN = "https://tasteux.com";
const HOME = "/";
const GUIDE = "/guides/art-movement-web-design/";
const PRIVACY = "/privacy/";
const ABOUT = "/about/";
const CUSTOM = "/custom/";
const EN = "/en/";
// 中英页面两两互为 hreflang 备选，x-default 指英文页（英文优先，网址不动）。
const hreflangPair = (zh, en) => `<link rel="alternate" hreflang="zh-CN" href="${ORIGIN}${zh}">\n  <link rel="alternate" hreflang="en" href="${ORIGIN}${en}">\n  <link rel="alternate" hreflang="x-default" href="${ORIGIN}${en}">`;
const hreflang = hreflangPair(HOME, EN);
const GUIDE_TITLE = "如何把艺术流派变成网页设计与 AI 提示词";
// Google AdSense 发布商 ID（ca-pub-…）。留空则不输出广告代码和 ads.txt。
const ADSENSE_CLIENT = "ca-pub-7118095537154296";
// 固定广告位（AdSense 后台"按广告单元"建的展示广告的 data-ad-slot）。留空的广告位不输出。不用自动广告：代码里不写 enable_page_level_ads。
const AD_SLOTS = { plates: "", footer: "" };
// 广告位：固定高度占位，标注「广告」；没有广告 ID 或广告位 ID 时返回空字符串。
export function adSlotMarkup(client, slot, en = false) {
  if (!client || !slot) return "";
  return `<aside class="ad-slot" aria-label="${en ? "Advertisement" : "广告"}"><p class="ad-label">${en ? "Advertisement" : "广告"}</p><ins class="adsbygoogle" data-ad-client="${esc(client)}" data-ad-slot="${esc(slot)}" data-full-width-responsive="false"></ins><script>(adsbygoogle = window.adsbygoogle || []).push({});</script></aside>`;
}
const isStructure = (s) => s.roles.includes("structure");
const schoolPath = (id) => `${HOME}schools/${id}/`;
const list = (items) => `<ul>${items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>`;
// 页面内容最后一次改动的日期，取自 git 提交；没有 git 历史时不写 lastmod，避免把构建时间当成更新时间。
const CONTENT_SOURCES = ["site", "skill/schools.json", "scripts/editorial.mjs", "scripts/build-site.mjs"];
function contentDate() {
  try { return execFileSync("git", ["log", "-1", "--format=%cs", "--", ...CONTENT_SOURCES], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim() || null; } catch { return null; }
}
const json = (value) => JSON.stringify(value).replace(/</g, "\\u003c");

function seo({ title, description, url, image = "fauvism", imageAlt, graph, article = false, en = false, alt }) {
  const absolute = ORIGIN + url;
  const imageUrl = `${ORIGIN}/img/${image}.jpg`;
  return `<title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${absolute}">${alt ? `\n  ${hreflangPair(alt.zh, alt.en)}` : ""}
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="${article ? "article" : "website"}">
  <meta property="og:site_name" content="tasteux">
  <meta property="og:locale" content="${en ? "en_US" : "zh_CN"}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${absolute}">
  <meta property="og:image" content="${imageUrl}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="800">
  <meta property="og:image:alt" content="${esc(imageAlt ?? (en ? "AI-generated illustration in the Fauvism style" : "野兽派风格的 AI 生成示意图"))}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${imageUrl}">
  <script type="application/ld+json">${json({ "@context": "https://schema.org", "@graph": graph })}</script>`;
}

function breadcrumbs(url, name, en = false) {
  return { "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "tasteux Style Mix", item: ORIGIN + (en ? EN : HOME) },
    { "@type": "ListItem", position: 2, name, item: ORIGIN + url },
  ] };
}

function page(template, metadata, name, content) {
  const en = metadata.en;
  const assets = template.match(/<link rel="preconnect"[\s\S]*?<link rel="stylesheet" href="preview.css">/)[0]
    .replace('href="style.css"', 'href="/style.css"').replace('href="preview.css"', 'href="/preview.css"');
  return `<!doctype html>
<html lang="${en ? "en" : "zh-CN"}" class="doc${metadata.reading ? " doc-reading" : ""}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  ${seo(metadata)}
  ${assets}
</head>
<body>
  <div class="pv doc-tex" data-texture="sky" aria-hidden="true"><div class="pv-tex"></div></div>
  <a class="skip" href="#article">${en ? "Skip to content" : "跳到正文"}</a>
  <header class="bar"><a class="brand" href="${en ? EN : "/"}"><b>tasteux</b><em lang="en">Style Mix</em></a><nav aria-label="${en ? "Pages" : "页面"}">${en ? `<a href="${EN}#workbench">Mix</a><a href="${EN}#plates">Catalog</a><a href="${EN}#install">Install</a><a href="${metadata.alt?.zh ?? HOME}" hreflang="zh-CN" lang="zh-CN">中文</a>` : `<a href="/#workbench">混合</a><a href="/#plates">图鉴</a><a href="/#install">安装</a><a href="${metadata.alt?.en ?? EN}" hreflang="en" lang="en">EN</a>`}</nav></header>
  <main class="article-page" id="article">
    ${en ? (metadata.url === EN ? "" : `<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="${EN}">tasteux Style Mix</a><span aria-hidden="true"> / </span><span aria-current="page">${esc(name)}</span></nav>`) : `<nav class="breadcrumbs" aria-label="面包屑"><a href="/">tasteux Style Mix</a><span aria-hidden="true"> / </span><span aria-current="page">${esc(name)}</span></nav>`}
    ${content}
  </main>
  ${en ? `<footer class="colophon"><span>Style Mix by <b>tasteux</b></span><a href="${EN_PATHS.guide}">Guide</a><a href="${EN}#install">Install skill</a><a href="${EN_PATHS.custom}">Commissions</a><a href="${EN_PATHS.about}">About</a><a href="${EN_PATHS.privacy}">Privacy</a><a href="${metadata.alt?.zh ?? HOME}" hreflang="zh-CN" lang="zh-CN">中文版</a></footer>` : `<footer class="colophon"><span><b>tasteux</b> 出品 · 流派混合 <em lang="en">Style Mix</em></span><a href="${GUIDE}">使用教程</a><a href="/#install">安装 Agent 技能</a><a href="/skill/schools.json">流派数据</a><a href="${CUSTOM}">定制</a><a href="${ABOUT}">关于</a><a href="${PRIVACY}">隐私政策</a></footer>`}
</body>
</html>
`;
}

// 流派页上的网页预览：与工作台同一个示例页（index.html 的 #pv-tpl），按骨架和表皮在构建时上色，不靠 JS。
function previewMarkup(template, S, F, imageBase, en = false) {
  const st = S.structure;
  const level = Math.min(F.texture.level, st.textureCap);
  const vars = {
    ...paletteVars(F.palette, st.accentSlots),
    "--font-display": `"${st.type.display.family}", ${st.type.zh}`,
    "--font-body": `"${st.type.body.family}", ${st.type.zh}`,
    "--display-weight": st.type.display.weight,
    "--display-transform": st.type.display.transform,
    "--display-tracking": st.type.display.tracking,
    "--tex-level": level,
  };
  const style = Object.entries(vars).map(([k, v]) => `${k}:${v}`).join(";");
  const tpl = template.match(/<template id="pv-tpl">\s*([\s\S]*?)\s*<\/template>/)[1];
  const pv = replaceOnce(tpl, /<div class="pv" [^>]*>/, `<div class="pv" data-structure="${esc(S.id)}" data-texture="${level ? esc(F.texture.kind) : "none"}"${F.img === false ? ' data-img="none"' : ""} style="${esc(style)}" aria-hidden="true">`)
    .replace(/<figure class="pv-img"[\s\S]*?<\/figure>/, () => `<figure class="pv-img" aria-hidden="true">${F.img === false ? "" : imageMarkup(F.id, { imageBase, alt: "", sizes: "(max-width: 640px) 160px, 320px" })}</figure>`);
  const text = en ? SAMPLE_EN.reduce((html, [zh, eng]) => html.split(`>${zh}<`).join(`>${eng}<`), pv) : pv;
  return `<link rel="stylesheet" href="${esc(fontsHref(st.type.google))}"><div class="thumb">${text}</div>`;
}

function schoolPage(template, s, byId, imageBase) {
  const note = schoolNotes[s.id];
  const S = isStructure(s) ? s : byId.minimalism;
  const url = schoolPath(s.id);
  const title = `${s.name}网页设计：配色、${isStructure(s) ? "布局" : "质感"}与 AI 提示词｜tasteux Style Mix`;
  const description = `${s.name}（${s.en}）怎样用于网页设计？查看${isStructure(s) ? "布局和字体" : "配色和质感"}规则、适用场景与搭配建议，并在工作台预览、复制提示词和下载 DESIGN.md。`;
  const mixUrl = `${HOME}#mix=${S.id}+${s.id}`;
  const colors = Object.entries(s.palette).map(([key, color]) => `<li><span class="palette-swatch" style="background:${esc(color)}" aria-hidden="true"></span><code>--${esc(key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`))}</code><code>${esc(color)}</code></li>`).join("");
  const prompt = `请为${note.subject}设计一个响应式网页。\n骨架使用${S.name}：${S.structure.grid}。\n标题用 ${S.structure.type.display.family}，正文用 ${S.structure.type.body.family}。\n表皮使用${s.name}：${s.colorUsage}\n质感只放在背景，强度不超过 ${Math.min(s.texture.level, S.structure.textureCap)}；使用 ${S.structure.accentSlots} 个强调色。\n不要改变骨架布局，不要让质感覆盖正文；保留键盘焦点和足够的文字对比度。`;
  const recommendations = note.mixes.map(({ s: sid, f: fid, why }) => `<li><a href="/#mix=${sid}+${fid}">${esc(byId[sid].name)} × ${esc(byId[fid].name)}</a><p>${esc(why)}</p></li>`).join("");
  const related = note.related.map((id) => `<a href="${schoolPath(id)}">${esc(byId[id].name)}网页设计用法</a>`).join("");
  const layout = isStructure(s)
    ? `<p>${esc(s.structure.grid)}</p>${list(s.structure.rules)}<dl class="article-facts"><dt>标题字体</dt><dd>${esc(s.structure.type.display.family)} · ${s.structure.type.display.weight}</dd><dt>正文字体</dt><dd>${esc(s.structure.type.body.family)}</dd><dt>中文回退</dt><dd>${esc(s.structure.type.zh)}</dd><dt>界面形状</dt><dd>圆角 ${esc(s.structure.radius)}；边框 ${esc(s.structure.border)}；阴影 ${esc(s.structure.shadow)}</dd><dt>动效</dt><dd>${esc(s.structure.motion.desc)} · ${esc(s.structure.motion.duration)}</dd></dl>`
    : `<p>${esc(s.name)}在这套工具里只做表皮：管配色、肌理、母题和生图画材，不管网页怎么分栏、用什么字体。单独拿出来用时，默认借极简主义的骨架；你也可以在工作台里给它换上别的骨架。</p><p>默认借用的极简骨架：${esc(S.structure.grid)}。标题用 ${esc(S.structure.type.display.family)}，正文用 ${esc(S.structure.type.body.family)}。这里的“骨架 / 表皮”是我们为网页设计做的分工，不是艺术史上的分类。</p>`;
  const content = `<article>
    <header class="article-head"><p class="article-kicker">${esc(s.en)} · ${esc(s.era)}</p><h1>${esc(s.name)}怎样放进网页设计</h1><p class="article-lede">${esc(note.lede)}</p><a class="btn" href="${mixUrl}">在工作台试用${esc(s.name)}</a></header>
    <figure class="school-pv">${previewMarkup(template, S, s, imageBase)}<figcaption>书店示例页预览：${esc(S.name)}骨架 × ${esc(s.name)}表皮。${isStructure(s) ? `版式、字体和用色全部取自${esc(s.name)}。` : `${esc(s.name)}负责色板、底纹和插图，版面结构借用${esc(S.name)}。`}<a href="${mixUrl}">去工作台换一副${isStructure(s) ? "表皮" : "骨架"}</a></figcaption></figure>
    <figure class="article-visual">${imageMarkup(s.id, { imageBase, alt: `${s.name}风格的 AI 生成示意图`, sizes: "(max-width: 640px) calc(100vw - 40px), 900px", loading: "eager", priority: "high" })}<figcaption>AI 生成的风格示意，并非历史原作。画面呈现${esc(s.name)}的用色、肌理与母题，实际网页版式则由骨架决定。</figcaption></figure>
    <div class="article-body">
      <section><h2>先认识${esc(s.name)}</h2><p>${esc(s.intro)}</p><p>${esc(s.essence)}</p></section>
      <section><h2>适合什么页面</h2>${list(note.uses)}<p>${esc(note.caution)}</p></section>
      <section><h2>${isStructure(s) ? "版式与字体怎么落到网页上" : "表皮与骨架怎样分工"}</h2>${layout}</section>
      <section><h2>${esc(s.name)}的色板与底纹</h2><p>${esc(s.colorUsage)}</p><ul class="palette-list">${colors}</ul><p>底纹：${esc(s.texture.desc)}。流派原始强度为 ${s.texture.level}，混合时如果超过骨架的 textureCap 上限会自动调淡。底纹只铺在背景层，绝不压在文字上。</p><p>这套色板已过对比度校验，但写进页面时仍要按实际的前景与底色成对检查，别把小号正文直接排在浅辅色块上。</p></section>
      <section><h2>主视觉与生图画材</h2><p>常见母题：${esc(s.motifs.join("、"))}。</p><p>下面这行英文媒介词可以直接放进生图提示词，再补上你要画的具体事物；想拿带构图约束和负向词的完整版，去工作台切到“生图用”标签。</p><pre>${esc(s.medium)}</pre><p>底纹只铺页面底色，主视觉单独装进画框、不当正文底图。万一表皮的母题跟骨架规矩犯冲，母题一律留在插图里。</p></section>
      <section><h2>代码提示词示例</h2><p>下面是一段开场写法。要拿带齐 CSS 变量、字体栈、排版规则和禁忌的完整提示词，请在<a href="${mixUrl}">工作台复制“写代码用”提示词</a>，或直接下载 DESIGN.md。</p><pre>${esc(prompt)}</pre></section>
      <section><h2>值得试的几组搭配</h2><ul class="mix-recommendations">${recommendations}</ul></section>
      <section><h2>别踩这些坑</h2>${list([...S.structure.dont, ...s.dont])}<p>版式禁忌归骨架管，用色与画面禁忌归表皮管；两边各司其职，不取平均。</p></section>
      <section><h2>继续看</h2><p><a href="${GUIDE}">使用教程：怎么把画派拆成网页规则</a>，或者直接<a href="/#install">把整套 Agent 技能装进本地</a>。</p><div class="related-links">${related}</div><p class="article-provenance">流派简介与色值参数取自<a href="/skill/schools.json">流派库 schools.json</a>；各维度的归属、底纹上限与冲突处理见<a href="/skill/references/mixing.md">混合规则 mixing.md</a>。</p></section>
    </div>
  </article>`;
  return page(template, { title, description, url, alt: { zh: url, en: EN_PATHS.school(s.id) }, image: s.id, imageAlt: `${s.name}风格的 AI 生成示意图`, graph: [
    { "@type": "WebPage", url: ORIGIN + url, name: title, description, inLanguage: "zh-CN" },
    breadcrumbs(url, `${s.name}网页设计`),
  ] }, `${s.name}网页设计`, content);
}

function enSchoolPage(template, s, byId, imageBase) {
  const note = enSchoolNotes[s.id];
  const structure = isStructure(s);
  const S = structure ? s : byId.minimalism;
  const enS = localize(S, "en");
  const url = EN_PATHS.school(s.id);
  const mixUrl = `${EN}#mix=${S.id}+${s.id}`;
  const title = `${s.en} web design: color, ${structure ? "layout" : "texture"}, and AI prompts | tasteux Style Mix`;
  const description = `How to translate ${s.en} into web design: ${structure ? "layout and typography" : "color and texture"} rules, ideal use cases, pairings worth trying, and a starter AI prompt.`;
  const colors = Object.entries(s.palette).map(([key, color]) => `<li><span class="palette-swatch" style="background:${esc(color)}" aria-hidden="true"></span><code>--${esc(key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`))}</code><code>${esc(color)}</code></li>`).join("");
  const prompt = `Design a responsive web page for ${note.subject}.\nStructure: ${S.en}, ${GRID_EN[S.id]}.\nHeadings in ${S.structure.type.display.family}, body in ${S.structure.type.body.family}.\nSurface: ${s.en}. ${note.color}\nKeep texture on the background only, strength at most ${Math.min(s.texture.level, S.structure.textureCap)}; use ${S.structure.accentSlots} accent color${S.structure.accentSlots > 1 ? "s" : ""}.\nDo not alter the structure's layout, never place texture over body copy, keep keyboard focus visible, and verify text contrast.`;
  const recommendations = note.mixes.map(({ s: sid, f: fid, why }) => `<li><a href="${EN}#mix=${sid}+${fid}">${esc(byId[sid].en)} × ${esc(byId[fid].en)}</a><p>${esc(why)}</p></li>`).join("");
  const related = note.related.map((id) => `<a href="${EN_PATHS.school(id)}">${esc(byId[id].en)} in web design</a>`).join("");
  const layout = structure
    ? `<p>${esc(note.layout)}</p><dl class="article-facts"><dt>Grid</dt><dd>${esc(GRID_EN[s.id])}</dd><dt>Display type</dt><dd>${esc(s.structure.type.display.family)} · ${s.structure.type.display.weight}</dd><dt>Body type</dt><dd>${esc(s.structure.type.body.family)}</dd><dt>Accent slots</dt><dd>${s.structure.accentSlots}</dd><dt>Texture cap</dt><dd>${s.structure.textureCap}</dd><dt>Motion</dt><dd>${esc(enS.structure.motion.desc)} · ${esc(s.structure.motion.duration)}</dd></dl>`
    : `<p>In Style Mix, ${esc(s.en)} works as a surface: it sets color, texture, motifs, and illustration style, while leaving page grids and typography to a structure movement. Used on its own, it pairs with Minimalism by default, or you can match it with any other structure in the mixer.</p><p>Default Minimalist structure: ${esc(GRID_EN.minimalism)}, with ${esc(S.structure.type.display.family)} for headings and ${esc(S.structure.type.body.family)} for body copy. Splitting movements into structures and surfaces is a practical choice for web layout, not an art-historical claim.</p>`;
  const content = `<article lang="en">
    <header class="article-head"><p class="article-kicker">${esc(s.en)} · ${esc(note.era)}</p><h1>${esc(s.en)} in web design</h1><p class="article-lede">${esc(note.lede)}</p><a class="btn" href="${mixUrl}">Try ${esc(s.en)} in the mixer</a></header>
    <figure class="school-pv">${previewMarkup(template, S, s, imageBase, true)}<figcaption>Sample bookstore preview: ${esc(S.en)} structure × ${esc(s.en)} surface. ${structure ? `Layout, typography, and color all come from ${esc(s.en)}.` : `${esc(s.en)} supplies color, texture, and illustration, while ${esc(S.en)} provides the layout.`}<a href="${mixUrl}">Try another ${structure ? "surface" : "structure"} in the mixer</a></figcaption></figure>
    <figure class="article-visual">${imageMarkup(s.id, { imageBase, alt: `AI-generated style study inspired by ${s.en}`, sizes: "(max-width: 640px) calc(100vw - 40px), 900px" })}<figcaption>An AI-generated style study rather than a historical work. It shows ${esc(s.en)}'s palette, texture, and motifs, while the page layout comes from the chosen structure.</figcaption></figure>
    <div class="article-body">
      <section><h2>Meet ${esc(s.en)}</h2><p>${esc(note.intro)}</p></section>
      <section><h2>Where it fits</h2>${list(note.uses)}<p>${esc(note.caution)}</p></section>
      <section><h2>${structure ? "Layout and typography on the web" : "How surface and structure divide the work"}</h2>${layout}</section>
      <section><h2>${esc(s.en)} color and texture</h2><p>${esc(note.color)}</p><ul class="palette-list">${colors}</ul><p>Texture: ${esc(note.texture)}. The movement's native strength is ${s.texture.level}; in a mix, it is capped at the structure's <code>textureCap</code> if that is lower. Texture stays strictly on the page background, never over text.</p><p>Every palette passes WCAG AA contrast checks in the library, though you should still check foreground and background pairs when placing text on accent blocks.</p></section>
      <section><h2>Hero visuals and medium</h2><p>Common motifs: ${esc(s.motifsEn.join(", "))}.</p><p>Drop the medium phrase below into an image prompt and add a concrete subject. For the full prompt with composition rules and negatives, switch to the “For images” tab in the mixer.</p><pre>${esc(s.medium)}</pre><p>Keep texture on the page background and place hero artwork in its own frame, never behind body text. If a motif clashes with the grid rules, keep it inside the illustration.</p></section>
      <section><h2>Starter coding prompt</h2><p>A short starting point. For all CSS variables, font stacks, layout rules, and taboos, install the skill or copy the full prompt from the <a href="${mixUrl}">mixer</a>.</p><pre>${esc(prompt)}</pre></section>
      <section><h2>Pairings worth trying</h2><ul class="mix-recommendations">${recommendations}</ul></section>
      <section><h2>Keep reading</h2><p><a href="${EN_PATHS.guide}">Guide: turning art movements into web rules</a>, or <a href="${EN}#install">install the Agent Skill</a>.</p><div class="related-links">${related}</div><p class="article-provenance">Movement data lives in <a href="/skill/schools.json">schools.json</a>; layer rules and conflict resolution are in <a href="/skill/references/mixing.md">mixing.md</a>.</p></section>
    </div>
  </article>`;
  return page(template, { title, description, url, en: true, alt: { zh: schoolPath(s.id), en: url }, image: s.id, imageAlt: `AI-generated style study inspired by ${s.en}`, graph: [
    { "@type": "WebPage", url: ORIGIN + url, name: title, description, inLanguage: "en" },
    breadcrumbs(url, `${s.en} web design`, true),
  ] }, `${s.en} web design`, content);
}

function replaceOnce(html, pattern, value) {
  if ([...html.matchAll(new RegExp(pattern.source, "g"))].length !== 1) throw new Error(`页面模板应有且只有一个 ${pattern}`);
  return html.replace(pattern, () => value);
}

export async function buildSite(output) {
  output = path.resolve(output);
  const protectedPaths = [root, ...["site", "skill", "scripts"].map((dir) => path.join(root, dir))];
  if (output === path.parse(output).root || protectedPaths.some((dir) => output === path.resolve(dir)) || root.startsWith(output + path.sep) || ["site", "skill", "scripts"].some((dir) => output.startsWith(path.join(root, dir) + path.sep))) throw new Error("生成目录不能覆盖源码或仓库根目录");
  const data = JSON.parse(await fs.readFile(path.join(root, "skill/schools.json"), "utf8"));
  const byId = Object.fromEntries(data.schools.map((s) => [s.id, s]));
  for (const id of FEATURED_IDS) {
    if (!byId[id] || !schoolNotes[id]) throw new Error(`缺少流派或编辑内容：${id}`);
    for (const related of schoolNotes[id].related) if (!FEATURED_IDS.includes(related)) throw new Error(`尚未发布相关流派：${related}`);
    for (const mix of schoolNotes[id].mixes) if (!byId[mix.s]?.structure || !byId[mix.f]) throw new Error(`无效组合：${mix.s} + ${mix.f}`);
  }
  await fs.mkdir(output, { recursive: true });
  const filter = (source) => path.basename(source) !== ".DS_Store";
  const legacyAssets = path.join(output, "site/assets");
  if ((await fs.stat(legacyAssets).catch(() => null))?.isDirectory()) await fs.cp(legacyAssets, path.join(output, "assets"), { recursive: true, filter });
  await fs.cp(path.join(root, "site"), output, { recursive: true, filter });
  await fs.cp(path.join(root, "skill"), path.join(output, "skill"), { recursive: true, filter });
  await buildSkillPackages(output);
  await writeShowcase(output, data.schools);
  const assets = await buildAssets(output, data);
  const adsense = ADSENSE_CLIENT ? `  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}" crossorigin="anonymous"></script>\n</head>` : "</head>";
  // 语言路由（viki 2026-12-01）：地址不变，中文在 /，英文在 /en/。浏览器语言里没有中文的访客第一次打开中文页，在 <head> 里直接 location.replace 到对应英文页；
  // 点过语言切换链接（a[hreflang]）就记进 localStorage，以后按这个选择走、不再自动跳。爬虫、无头浏览器和拿不到语言信息的访问不跳。
  // 只在浏览器里跳，服务端照常返回 200，hreflang、canonical 和 sitemap 都不变，不产生服务器重定向。
  const langRoute = (html) => {
    const en = html.includes('<html lang="zh-CN"') && html.match(/hreflang="en" href="https:\/\/tasteux\.com([^"]+)"/)?.[1];
    const go = en ? `if (p === "zh") return; if (!p) { if (/bot|crawl|spider|slurp|preview|lighthouse|headless|google|mediapartners|inspection/i.test(navigator.userAgent)) return; var l = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""]; if (!l[0] || l.some(function (x) { return /^zh/i.test(x); })) return; } location.replace(${JSON.stringify(en)} + location.search + location.hash);` : "";
    return html.replace(/<meta charset="utf-8">/, (m) => `${m}
  <script>(function () { var k = "tasteux-lang", p; try { p = localStorage.getItem(k); } catch (e) {} document.addEventListener("click", function (e) { var a = e.target.closest && e.target.closest("a[hreflang]"); if (a) try { localStorage.setItem(k, /^zh/i.test(a.hreflang) ? "zh" : "en"); } catch (x) {} }); ${go} })();</script>`);
  };
  const publish = (file, html) => {
    html = langRoute(html);
    const footerAd = adSlotMarkup(ADSENSE_CLIENT, AD_SLOTS.footer, html.includes('<html lang="en"'));
    return fs.writeFile(file, versionPage(html, assets).replace("</head>", adsense).replace('<footer class="colophon">', `${footerAd}<footer class="colophon">`));
  };
  const template = await fs.readFile(path.join(root, "site/index.html"), "utf8");
  let home = template;
  home = replaceOnce(home, /<!-- ad:plates -->/, adSlotMarkup(ADSENSE_CLIENT, AD_SLOTS.plates));
  home = replaceOnce(home, /<link rel="canonical" href="https:\/\/tasteux\.com\/">/, `<link rel="canonical" href="${ORIGIN}${HOME}">\n  ${hreflang}`);
  home = replaceOnce(home, /<div class="skill-versions" id="skill-versions"><\/div>/, `<div class="skill-versions" id="skill-versions">${skillVersionsMarkup()}</div>`);
  home = replaceOnce(home, /<div id="hero-carousel"><\/div>/, `<div id="hero-carousel">${heroMarkup(data.schools, assets.imageBase)}</div>`);
  home = replaceOnce(home, /<div class="skels" id="pick-structure"><\/div>/, `<div class="skels" id="pick-structure">${structurePickerMarkup(data.schools)}</div>`);
  home = replaceOnce(home, /<div class="skins" id="pick-surface"><\/div>/, `<div class="skins" id="pick-surface">${surfacePickerMarkup(data.schools, data.groups, assets.imageBase)}</div>`);
  home = replaceOnce(home, /<div class="skin-groups" id="skin-groups" role="group" aria-label="跳到分组"><\/div>/, `<div class="skin-groups" id="skin-groups" role="group" aria-label="跳到分组">${groupPickerMarkup(data.schools, data.groups)}</div>`);
  for (const role of ["structure", "surface"]) {
    const cards = data.schools.flatMap((s, i) => isStructure(s) === (role === "structure") ? [plateMarkup(s, i, assets.imageBase)] : []).join("\n");
    home = replaceOnce(home, new RegExp(`<div class="plates plates-${role}" id="plates-${role}"></div>`), `<div class="plates plates-${role}" id="plates-${role}">${cards}</div>`);
  }
  const nSkel = data.schools.filter(isStructure).length;
  home = replaceOnce(home, /<p class="bench-summary">[^<]*<\/p>/, `<p class="bench-summary">混合工作台 · ${nSkel} 副骨架 × ${data.schools.length} 种表皮</p>`);
  home = replaceOnce(home, /<span id="colophon-count"><\/span>/, `<span id="colophon-count">${data.schools.length} 个艺术流派 · 全部色板均通过 WCAG AA 对比度校验</span>`);
  const reading = `<a class="reading-item" href="guides/art-movement-web-design/"><h3>使用教程：怎么把画派拆成网页规则</h3><p>选骨架、换表皮、对照预览，再把 DESIGN.md 和提示词交给代码或生图工具。</p></a><a class="reading-item" href="guides/tasteux-redesign/"><h3>改版实录：拿 Style Mix 改我们自己的官网</h3><p>推翻最初温吞的“极简 × 水墨”，先看二十件馆藏原作，再一轮轮跑检查、过盲评。</p></a>` + FEATURED_IDS.map((id) => `<a class="reading-item" href="schools/${id}/"><h3>${esc(byId[id].name)}网页设计</h3><p>${esc(schoolNotes[id].lede)}</p></a>`).join("");
  // 阅读区（改进方案第 5 条）：每条前面放对应流派的原作小图；孟菲斯的原作还在版权期，用站里的流派示意图
  const art = new Set((await fs.readdir(path.join(root, "site/art"))).map((f) => f.split(".")[0]));
  const READING_ART = ["de-stijl", "ink", ...FEATURED_IDS];
  const thumb = (id) => `<span class="reading-thumb" aria-hidden="true">${art.has(id) ? `<picture><source type="image/webp" srcset="/art/${id}.800.webp"><img src="/art/${id}.jpg" alt="" width="1200" height="900" loading="lazy" decoding="async"></picture>` : imageMarkup(id, { imageBase: assets.imageBase, sizes: "220px" })}</span>`;
  const withThumbs = (html) => { let i = 0; return html.replace(/<a class="reading-item" href="([^"]+)">(.*?)<\/a>/g, (_, href, inner) => `<a class="reading-item" href="${href}">${thumb(READING_ART[i++])}<span class="reading-text">${inner}</span></a>`); };
  home = replaceOnce(home, /<div class="reading-list" id="reading-list"><\/div>/, `<div class="reading-list" id="reading-list">${withThumbs(reading)}</div>`);
  await publish(path.join(output, "index.html"), home);
  for (const id of FEATURED_IDS) {
    const dir = path.join(output, "schools", id);
    await fs.mkdir(dir, { recursive: true });
    await publish(path.join(dir, "index.html"), schoolPage(template, byId[id], byId, assets.imageBase));
  }
  const description = "用流派混合选择网页布局和配色，生成代码提示词、生图提示词与 DESIGN.md，再交给 Claude Code、Cursor 或 v0。包含包豪斯 × 野兽派示例和检查清单。";
  const guide = page(template, { title: `${GUIDE_TITLE}｜tasteux Style Mix`, description, url: GUIDE, alt: { zh: GUIDE, en: EN_PATHS.guide }, article: true, reading: true, graph: [
    { "@type": "Article", headline: GUIDE_TITLE, description, inLanguage: "zh-CN", mainEntityOfPage: ORIGIN + GUIDE, image: `${ORIGIN}/img/fauvism.jpg`, author: { "@type": "Organization", "@id": `${ORIGIN}/#org`, name: "tasteux", url: ORIGIN + HOME } },
    breadcrumbs(GUIDE, "使用教程"),
  ] }, "使用教程", guideBody(byId));
  const guideDir = path.join(output, "guides/art-movement-web-design");
  await fs.mkdir(guideDir, { recursive: true });
  await publish(path.join(guideDir, "index.html"), guide);
  const privacyDescription = "流派混合不需要注册，工作台在浏览器里计算、不上传选择。本页说明托管、字体、Google AdSense 广告与同意设置，以及安装 Skill 时数据会经过谁。";
  const privacy = page(template, { title: "隐私政策｜tasteux Style Mix", description: privacyDescription, url: PRIVACY, alt: { zh: PRIVACY, en: EN_PATHS.privacy }, reading: true, graph: [
    { "@type": "WebPage", name: "隐私政策", description: privacyDescription, inLanguage: "zh-CN", url: ORIGIN + PRIVACY },
    breadcrumbs(PRIVACY, "隐私政策"),
  ] }, "隐私政策", privacyBody());
  await fs.mkdir(path.join(output, "privacy"), { recursive: true });
  await publish(path.join(output, "privacy/index.html"), privacy);
  // 英文首页：同一个首页模板，换英文文案，工作台跑英文界面（app.js 按 <html lang> 选语言）。
  const enSchools = data.schools.map((x) => localize(x, "en"));
  const enGroups = { ...data.groups, ...data.i18n?.en?.groups };
  const enDescription = "Pair two art movements into one web design system: one sets structure (layout, type, and motion), the other sets surface (color, texture, and motifs). Live preview; exports DESIGN.md, coding prompts, and image prompts. Also an agent skill for Claude Code and Codex.";
  let enHome = replaceOnce(template, /<title>[\s\S]*?<\/script>/, seo({ title: "Web design style & AI prompt generator | tasteux Style Mix", description: enDescription, url: EN, en: true, alt: { zh: HOME, en: EN }, image: "ukiyo-e", imageAlt: "AI-generated style study inspired by Ukiyo-e", graph: [
    { "@type": "WebPage", "@id": `${ORIGIN}${EN}#page`, url: ORIGIN + EN, name: "Style Mix", description: enDescription, inLanguage: "en", mainEntity: { "@id": `${ORIGIN}${EN}#app` } },
    { "@type": "WebApplication", "@id": `${ORIGIN}${EN}#app`, name: "Style Mix", url: ORIGIN + EN, publisher: { "@type": "Organization", "@id": `${ORIGIN}/#org`, name: "tasteux", url: ORIGIN + HOME }, applicationCategory: "DesignApplication", operatingSystem: "Web", inLanguage: "en", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Style Mix", item: ORIGIN + EN }] },
  ] }));
  enHome = replaceOnce(enHome, /<html lang="zh-CN"/, '<html lang="en"');
  for (const [zh, en] of [...HOME_EN, ...SAMPLE_EN.map(([a, b]) => [`>${a}<`, `>${b}<`])]) {
    if (!enHome.includes(zh)) throw new Error(`首页模板里找不到要翻译的文字：${zh}`);
    enHome = enHome.split(zh).join(en);
  }
  enHome = replaceOnce(enHome, /<!-- ad:plates -->/, adSlotMarkup(ADSENSE_CLIENT, AD_SLOTS.plates, true));
  enHome = replaceOnce(enHome, /<div class="skill-versions" id="skill-versions"><\/div>/, `<div class="skill-versions" id="skill-versions">${skillVersionsMarkup("en")}</div>`);
  enHome = replaceOnce(enHome, /<div id="hero-carousel"><\/div>/, `<div id="hero-carousel">${heroMarkup(enSchools, assets.imageBase, "en")}</div>`);
  enHome = replaceOnce(enHome, /<div class="skels" id="pick-structure"><\/div>/, `<div class="skels" id="pick-structure">${structurePickerMarkup(enSchools)}</div>`);
  enHome = replaceOnce(enHome, /<div class="skins" id="pick-surface"><\/div>/, `<div class="skins" id="pick-surface">${surfacePickerMarkup(enSchools, enGroups, assets.imageBase)}</div>`);
  enHome = replaceOnce(enHome, /<div class="skin-groups" id="skin-groups" role="group" aria-label="Jump to a group"><\/div>/, `<div class="skin-groups" id="skin-groups" role="group" aria-label="Jump to a group">${groupPickerMarkup(enSchools, enGroups)}</div>`);
  for (const role of ["structure", "surface"]) {
    const cards = enSchools.flatMap((x, i) => isStructure(x) === (role === "structure") ? [plateMarkup(x, i, assets.imageBase, "en")] : []).join("\n");
    enHome = replaceOnce(enHome, new RegExp(`<div class="plates plates-${role}" id="plates-${role}"></div>`), `<div class="plates plates-${role}" id="plates-${role}">${cards}</div>`);
  }
  enHome = replaceOnce(enHome, /<p class="bench-summary">[^<]*<\/p>/, `<p class="bench-summary">Interactive mixer · ${nSkel} structures × ${data.schools.length} surfaces</p>`);
  enHome = replaceOnce(enHome, /<h2 id="plates-title">[^<]*<\/h2>/, `<h2 id="plates-title">Catalog: ${data.schools.length} movements</h2>`);
  enHome = replaceOnce(enHome, /<h3 id="structure-title">[^<]*<\/h3>/, `<h3 id="structure-title">${nSkel} movements with their own layout structure</h3>`);
  enHome = replaceOnce(enHome, /<h3 id="surface-title">[^<]*<\/h3>/, `<h3 id="surface-title">${data.schools.length - nSkel} movements for color &amp; imagery</h3>`);
  enHome = replaceOnce(enHome, /<span id="colophon-count"><\/span>/, `<span id="colophon-count">${data.schools.length} movements · every palette passes WCAG AA contrast</span>`);
  const enReading = `<a class="reading-item" href="${EN_PATHS.guide}"><h3>Guide: turning art movements into web rules</h3><p>Pick a structure, pair a surface, check the diff in the preview, and hand the spec to your coding or image tool.</p></a>` + `<a class="reading-item" href="${EN_PATHS.redesign}"><h3>Case study: redesigning tasteux.com with Style Mix</h3><p>Why we threw out our safe first draft, studied twenty museum originals, and rebuilt the site round by round.</p></a>` + FEATURED_IDS.map((id) => `<a class="reading-item" href="${EN_PATHS.school(id)}"><h3>${esc(byId[id].en)} web design</h3><p>${esc(enSchoolNotes[id].lede)}</p></a>`).join("");
  enHome = replaceOnce(enHome, /<div class="reading-list" id="reading-list"><\/div>/, `<div class="reading-list" id="reading-list">${withThumbs(enReading)}</div>`);
  // 模板里的相对路径按 / 写的，放到 /en/ 下要改成绝对路径（../skill/ 从 /en/ 解析也是 /skill/，不用改）。
  enHome = enHome.replace(/(src|srcset)="art\//g, '$1="/art/').replace(/, art\//g, ", /art/");
  const leftover = enHome.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<(a|span)[^>]*lang="zh(-CN)?"[^>]*>[^<]*<\/\1>/g, "").match(/[\u4e00-\u9fff][^<"]*/g);
  if (leftover) throw new Error(`英文首页还有中文：${leftover.slice(0, 5).join(" | ")}`);
  await fs.mkdir(path.join(output, "en"), { recursive: true });
  await publish(path.join(output, "en/index.html"), enHome);
  const aboutDescription = "流派混合（Style Mix）是 tasteux 出品的工具，由 tokensflow 制作，源码公开在 GitHub。本页说明规则和原作从哪里来、是否收费，以及怎样通过 GitHub Issues 联系我们。";
  const about = page(template, { title: "关于｜tasteux Style Mix", description: aboutDescription, url: ABOUT, alt: { zh: ABOUT, en: EN_PATHS.about }, reading: true, graph: [
    { "@type": "AboutPage", name: "关于 tasteux 和流派混合", description: aboutDescription, inLanguage: "zh-CN", url: ORIGIN + ABOUT, mainEntity: { "@id": `${ORIGIN}/#org` } },
    { "@type": "Organization", "@id": `${ORIGIN}/#org`, name: "tasteux", url: ORIGIN + HOME, sameAs: [REPO, "https://github.com/tokensflow"], contactPoint: { "@type": "ContactPoint", contactType: "customer support", url: ISSUES } },
    breadcrumbs(ABOUT, "关于"),
  ] }, "关于", aboutBody(data));
  await fs.mkdir(path.join(output, "about"), { recursive: true });
  await publish(path.join(output, "about/index.html"), about);
  // 英文内容页：教程、流派、关于、隐私，各自和中文页互为 hreflang。
  const enPage = async (url, html) => {
    await fs.mkdir(path.join(output, url), { recursive: true });
    await publish(path.join(output, url, "index.html"), html);
  };
  for (const id of FEATURED_IDS) await enPage(EN_PATHS.school(id), enSchoolPage(template, byId[id], byId, assets.imageBase));
  const enGuideTitle = "How to turn art movements into web design systems and AI prompts";
  const enGuideDescription = "Pick a structure for layout and a surface for color, verify layer ownership in a comparison preview, then hand DESIGN.md and prompts to Claude Code, Cursor, or v0. Includes a Bauhaus × Fauvism walkthrough and pre-ship checklist.";
  await enPage(EN_PATHS.guide, page(template, { title: `${enGuideTitle} | tasteux Style Mix`, description: enGuideDescription, url: EN_PATHS.guide, en: true, alt: { zh: GUIDE, en: EN_PATHS.guide }, article: true, reading: true, imageAlt: "AI-generated style study inspired by Fauvism", graph: [
    { "@type": "Article", headline: enGuideTitle, description: enGuideDescription, inLanguage: "en", mainEntityOfPage: ORIGIN + EN_PATHS.guide, image: `${ORIGIN}/img/fauvism.jpg`, author: { "@type": "Organization", "@id": `${ORIGIN}/#org`, name: "tasteux", url: ORIGIN + HOME } },
    breadcrumbs(EN_PATHS.guide, "Guide", true),
  ] }, "Guide", enGuideBody(byId)));
  const enAboutDescription = "Style Mix is a tasteux tool created by tokensflow, with full source code on GitHub. Learn how the rules and public-domain originals work, why it's free, and how to reach us on GitHub Issues.";
  await enPage(EN_PATHS.about, page(template, { title: "About | tasteux Style Mix", description: enAboutDescription, url: EN_PATHS.about, en: true, alt: { zh: ABOUT, en: EN_PATHS.about }, reading: true, graph: [
    { "@type": "AboutPage", name: "About tasteux and Style Mix", description: enAboutDescription, inLanguage: "en", url: ORIGIN + EN_PATHS.about, mainEntity: { "@id": `${ORIGIN}/#org` } },
    breadcrumbs(EN_PATHS.about, "About", true),
  ] }, "About", enAboutBody(data)));
  const enPrivacyDescription = "Style Mix requires no account and computes everything locally in your browser without uploading your choices. Details on Cloudflare hosting, Google Fonts, Google AdSense consent, and skill installation.";
  await enPage(EN_PATHS.privacy, page(template, { title: "Privacy policy | tasteux Style Mix", description: enPrivacyDescription, url: EN_PATHS.privacy, en: true, alt: { zh: PRIVACY, en: EN_PATHS.privacy }, reading: true, graph: [
    { "@type": "WebPage", name: "Privacy policy", description: enPrivacyDescription, inLanguage: "en", url: ORIGIN + EN_PATHS.privacy },
    breadcrumbs(EN_PATHS.privacy, "Privacy policy", true),
  ] }, "Privacy policy", enPrivacyBody()));
  // 定制服务页（阅读页）：中英两页互为 hreflang，询价走 GitHub Issue 模板 commission.yml。
  const offers = (currency, [a, b]) => [{ "@type": "Offer", name: currency === "CNY" ? "风格方案" : "Style brief", price: a, priceCurrency: currency }, { "@type": "Offer", name: currency === "CNY" ? "首页落地" : "Homepage build", price: b, priceCurrency: currency }];
  const service = (url, name, description, lang, offerList) => ({ "@type": "Service", name, description, inLanguage: lang, url: ORIGIN + url, serviceType: "Web design", provider: { "@type": "Organization", "@id": `${ORIGIN}/#org`, name: "tasteux", url: ORIGIN + HOME }, offers: offerList });
  const customDescription = "我们按两个艺术流派给你的网站定风格，交付 DESIGN.md、提示词和可上线的首页。每月接两单。";
  await fs.mkdir(path.join(output, "custom"), { recursive: true });
  await publish(path.join(output, "custom/index.html"), page(template, { title: "定制：给你的品牌混一套流派风格｜Style Mix", description: customDescription, url: CUSTOM, alt: { zh: CUSTOM, en: EN_PATHS.custom }, reading: true, graph: [
    service(CUSTOM, "定制：给你的品牌混一套流派风格", customDescription, "zh-CN", offers("CNY", ["1200", "4800"])),
    breadcrumbs(CUSTOM, "定制"),
  ] }, "定制", customBody()));
  const enCustomDescription = "We set your site's style from two art movements and deliver a DESIGN.md, prompts and a homepage ready to ship. Two projects a month.";
  await enPage(EN_PATHS.custom, page(template, { title: "Commissions: a two-movement style for your brand | Style Mix", description: enCustomDescription, url: EN_PATHS.custom, en: true, alt: { zh: CUSTOM, en: EN_PATHS.custom }, reading: true, graph: [
    service(EN_PATHS.custom, "Commissions: a two-movement style for your brand", enCustomDescription, "en", offers("USD", ["300", "1200"])),
    breadcrumbs(EN_PATHS.custom, "Commissions", true),
  ] }, "Commissions", enCustomBody(INQUIRY)));
  // 改版实录（阅读页，也是定制服务的第一个案例）：中英两页互为 hreflang。
  const redesignTitle = "tasteux.com 改版实录：用 Style Mix 改自己的官网";
  const redesignDescription = "tasteux.com 从被否掉的极简 × 水墨换成构成主义 × 浮世绘：先看公有领域原作，三个方向里选一个做减法，骨架和表皮分工，每轮用 check.mjs 在 1440 和 390 验收，两轮用户视角评审挑出的问题怎么改。";
  await fs.mkdir(path.join(output, REDESIGN), { recursive: true });
  await publish(path.join(output, REDESIGN, "index.html"), page(template, { title: `${redesignTitle}｜tasteux Style Mix`, description: redesignDescription, url: REDESIGN, alt: { zh: REDESIGN, en: EN_PATHS.redesign }, article: true, reading: true, image: "ukiyo-e", imageAlt: "浮世绘风格的 AI 生成示意图", graph: [
    { "@type": "Article", headline: redesignTitle, description: redesignDescription, inLanguage: "zh-CN", mainEntityOfPage: ORIGIN + REDESIGN, image: `${ORIGIN}/redesign/after-zh-1440.webp`, author: { "@type": "Organization", "@id": `${ORIGIN}/#org`, name: "tasteux", url: ORIGIN + HOME } },
    breadcrumbs(REDESIGN, "改版实录"),
  ] }, "改版实录", redesignBody()));
  const enRedesignTitle = "Redesigning tasteux.com with Style Mix";
  const enRedesignDescription = "How tasteux.com went from a rejected Minimalism × Ink Wash to Constructivism × Ukiyo-e: public-domain originals first, three directions cut down to one, structure and surface split, check.mjs at 1440 and 390 every round, and two visitor reviews.";
  await enPage(EN_PATHS.redesign, page(template, { title: `${enRedesignTitle} | tasteux Style Mix`, description: enRedesignDescription, url: EN_PATHS.redesign, en: true, alt: { zh: REDESIGN, en: EN_PATHS.redesign }, article: true, reading: true, image: "ukiyo-e", imageAlt: "AI-generated illustration in the Ukiyo-e style", graph: [
    { "@type": "Article", headline: enRedesignTitle, description: enRedesignDescription, inLanguage: "en", mainEntityOfPage: ORIGIN + EN_PATHS.redesign, image: `${ORIGIN}/redesign/after-en-1440.webp`, author: { "@type": "Organization", "@id": `${ORIGIN}/#org`, name: "tasteux", url: ORIGIN + HOME } },
    breadcrumbs(EN_PATHS.redesign, "Case study", true),
  ] }, "Case study", enRedesignBody()));
  const pages = [HOME, EN, ...FEATURED_IDS.map(schoolPath), GUIDE, REDESIGN, ABOUT, PRIVACY, CUSTOM, ...FEATURED_IDS.map(EN_PATHS.school), EN_PATHS.guide, EN_PATHS.redesign, EN_PATHS.about, EN_PATHS.privacy, EN_PATHS.custom];
  const lastmod = contentDate();
  await fs.writeFile(path.join(output, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((url) => `  <url><loc>${ORIGIN}${url}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`).join("\n")}\n</urlset>\n`);
  await fs.writeFile(path.join(output, "llms.txt"), `# Style Mix by tasteux（流派混合）

> Pair two art movements into one web design system: one movement builds the structure (layout, type, motion), the other dresses the surface (color, texture, motifs). Neither side gets watered down, and the same pair yields the exact same design system every time, complete with DESIGN.md, a coding prompt, and an image prompt for illustrations. Also available as an agent skill: \`npx skills add tokensflow/tasteux\`.
>
> 把两个艺术流派混成一套网页设计系统：一副骨架管版式、字体与动效，一层表皮给色彩、肌理与母题。两边各管各的，不折中、不拼凑，同一组搭配每次结果都一样。中文版在网站根目录。

${data.schools.length} movements in the library, ${data.schools.filter(isStructure).length} with their own layout structure. English site: ${ORIGIN}${EN} · 中文：${ORIGIN}${HOME}

## English
- [Style Mix in English](${ORIGIN}${EN}): interactive mixer for pairing movement structure and surface, 24-movement catalog, and agent skill setup
- [Guide: How to turn art movements into web design systems and AI prompts](${ORIGIN}${EN_PATHS.guide})
- [Case study: Redesigning tasteux.com with Style Mix](${ORIGIN}${EN_PATHS.redesign}): how we scrapped our first draft, studied 20 museum originals, built Constructivism × Ukiyo-e and later Art Deco × Surrealism, and audited every round with check.mjs
${FEATURED_IDS.map((id) => `- [${byId[id].en} web design](${ORIGIN}${EN_PATHS.school(id)}): ${enSchoolNotes[id].lede}`).join("\n")}
- [About tasteux and Style Mix](${ORIGIN}${EN_PATHS.about}): who makes it, where the rules and public-domain originals come from, and how to reach us
- [Privacy policy](${ORIGIN}${EN_PATHS.privacy}): local-only browser mixer, Cloudflare hosting, Google Fonts, and AdSense consent
- [Commissions](${ORIGIN}${EN_PATHS.custom}): a custom style brief ($300) or a finished homepage ($1,200) built from two art movements; inquiries via GitHub Issues

## Skill
- [SKILL.md](${ORIGIN}/skill/SKILL.md): skill entry point and workflow
- [mixing.md](${ORIGIN}/skill/references/mixing.md): how structure and surface divide the work (in Chinese)
- [format.md](${ORIGIN}/skill/references/format.md): DESIGN.md specification
- [schools.json](${ORIGIN}/skill/schools.json): palettes, typography, layout rules, and public-domain originals for all 24 movements (bilingual)

## 中文 · 教程与实录
- [${GUIDE_TITLE}](${ORIGIN}${GUIDE})
- [tasteux.com 改版实录](${ORIGIN}${REDESIGN}): 推翻最初的“极简 × 水墨”，先看二十件馆藏原作，落地“构成主义 × 浮世绘”与“装饰艺术 × 超现实主义”的全过程

## 关于与服务
- [关于 tasteux 和流派混合](${ORIGIN}${ABOUT}): 维护者 tokensflow、流派规则与公有领域原作来历、GitHub Issues 联系方式
- [隐私政策](${ORIGIN}${PRIVACY}): 工作台本地计算不上传、Cloudflare 托管、Google Fonts 字体与 AdSense 广告说明
- [定制服务](${ORIGIN}${CUSTOM}): 挑两个艺术流派替你的产品定风格，风格方案 ¥1,200、首页落地 ¥4,800，每月两单

## 流派用法笔记
${FEATURED_IDS.map((id) => `- [${byId[id].name}网页设计](${ORIGIN}${schoolPath(id)}): ${schoolNotes[id].lede}`).join("\n")}
`);
  await fs.writeFile(path.join(output, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);
  if (ADSENSE_CLIENT) await fs.writeFile(path.join(output, "ads.txt"), `google.com, ${ADSENSE_CLIENT.replace(/^ca-/, "")}, DIRECT, f08c47fec0942fa0\n`);
  // 旧的 /site/ 路径一跳直达最终网址（不经过 /index.html 再 307），Search Console 不会看到重定向链。
  await fs.writeFile(path.join(output, "_redirects"), "/site / 301\n/site/ / 301\n/site/index.html / 301\n/site/* /:splat 301\n");
  return pages;
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  const output = path.resolve(process.argv[2] ?? path.join(root, ".cache/seo-preview"));
  const pages = await buildSite(output);
  console.log(`已生成 ${pages.length} 个内容页、robots.txt、sitemap.xml 和 llms.txt：${output}`);
}
