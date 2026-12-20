import fs from "node:fs/promises";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { fileURLToPath, pathToFileURL } from "node:url";
import { FEATURED_IDS, esc, originalMarkup, plateMarkup, structurePickerMarkup, surfacePickerMarkup, groupPickerMarkup } from "../site/catalog.mjs";
import { schoolNotes, FONT_NOTES, guideBody, privacyBody, aboutBody, customBody, redesignBody, saasBody, SAAS, contactBody, termsBody, REDESIGN, INQUIRY, ISSUES, REPO, EMAIL } from "./editorial.mjs";
import { imageMarkup } from "../site/images.mjs";
import { buildAssets, versionPage } from "./assets.mjs";
import { heroMarkup } from "../site/hero.mjs";
import { writeShowcase } from "./showcase.mjs";
import { paletteVars, oklchToHex, texAngle } from "../site/palette.mjs";
import { fontsHref } from "../site/fonts.mjs";
import { skillVersionsMarkup } from "../site/install.mjs";
import { buildSkillPackages } from "./skill-packages.mjs";
import { EN_PATHS, SAMPLE_EN, GRID_EN, HOME_EN, HOME_FAQ_EN, FONT_NOTES_EN, enSchoolNotes, PALETTE_NOTES_EN, FONT_PICKS_EN, enGuideBody, enAboutBody, enPrivacyBody, enCustomBody, enRedesignBody, enSaasBody, enComparedBody, enImpeccableBody, enTasteBody, HOME_SKILL_EN, SKILL_GUIDES_PUBLISHED, enContactBody, enTermsBody, enCreditsBody, COMPARED_PUBLISHED } from "./editorial-en.mjs";
import { localize } from "../skill/scripts/style.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const ORIGIN = "https://tasteux.com";
// 英文是主站（viki 2026-12-09）：英文在根目录，中文在 /zh/。旧的 /en/… 地址在 _redirects 里 301 到根目录。
const HOME = "/zh/";
const GUIDE = "/zh/guides/art-movement-web-design/";
const PRIVACY = "/zh/privacy/";
const ABOUT = "/zh/about/";
const CUSTOM = "/zh/custom/";
const CONTACT = "/zh/contact/";
const TERMS = "/zh/terms/";
const EN = "/";
// 中英页面两两互为 hreflang 备选，x-default 指英文页。
const hreflangPair = (zh, en) => `${zh ? `<link rel="alternate" hreflang="zh-CN" href="${ORIGIN}${zh}">\n  ` : ""}<link rel="alternate" hreflang="en" href="${ORIGIN}${en}">\n  <link rel="alternate" hreflang="x-default" href="${ORIGIN}${en}">`;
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
// sitemap lastmod、dateModified 和页面上的“更新于”：每页按可见文字算指纹，指纹变了才换日期（记在 scripts/lastmod.json）。
// 共用的 schools.json、模板改动不会把所有页刷成同一天。直接运行本脚本会把新指纹和今天的日期写回 lastmod.json，提交时一起提交。
const LASTMOD_FILE = path.join(root, "scripts/lastmod.json");
// 页脚导航不算页面内容：全站页脚加一个链接不该把每页的日期刷成同一天。
export const visibleText = (html) => html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<style[\s\S]*?<\/style>/g, "").replace(/<footer class="colophon">[\s\S]*?<\/footer>/g, "").replace(/@@UPDATED@@/g, "").replace(/.*<body[^>]*>/s, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
export const pageHash = (html) => createHash("sha256").update(visibleText(html)).digest("hex").slice(0, 16);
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
  <header class="bar"><a class="brand" href="${en ? EN : HOME}"><b>tasteux</b><em lang="en">Style Mix</em></a><nav aria-label="${en ? "Pages" : "页面"}">${en ? `<a href="${EN}#workbench">Mix</a><a href="${EN}#plates">Catalog</a><a href="${EN}#install">Install</a><a href="${metadata.alt?.zh ?? HOME}" hreflang="zh-CN" lang="zh-CN">中文</a>` : `<a href="${HOME}#workbench">混合</a><a href="${HOME}#plates">图鉴</a><a href="${HOME}#install">安装</a><a href="${metadata.alt?.en ?? EN}" hreflang="en" lang="en">EN</a>`}</nav></header>
  <main class="article-page" id="article">
    ${en ? (metadata.url === EN ? "" : `<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="${EN}">tasteux Style Mix</a><span aria-hidden="true"> / </span><span aria-current="page">${esc(name)}</span></nav>`) : `<nav class="breadcrumbs" aria-label="面包屑"><a href="${HOME}">tasteux Style Mix</a><span aria-hidden="true"> / </span><span aria-current="page">${esc(name)}</span></nav>`}
    ${metadata.updated ? `<p class="article-updated">${en ? "Updated" : "更新于"} <time datetime="@@UPDATED@@">@@UPDATED@@</time></p>` : ""}
    ${content}
  </main>
  ${en ? `<footer class="colophon"><span>Style Mix by <b>tasteux</b></span><a href="${EN_PATHS.guide}">Guide</a><a href="${EN}#install">Install skill</a><a href="${EN_PATHS.custom}">Commissions</a><a href="${EN_PATHS.about}">About</a><a href="${EN_PATHS.privacy}">Privacy</a><a href="${EN_PATHS.contact}">Contact</a><a href="${EN_PATHS.terms}">Terms</a><a href="${EN_PATHS.credits}">Image credits</a><a href="${metadata.alt?.zh ?? HOME}" hreflang="zh-CN" lang="zh-CN">中文版</a></footer>` : `<footer class="colophon"><span><b>tasteux</b> 出品 · 流派混合 <em lang="en">Style Mix</em></span><a href="${GUIDE}">使用教程</a><a href="${HOME}#install">安装 Agent 技能</a><a href="/skill/schools.json">流派数据</a><a href="${CUSTOM}">定制</a><a href="${ABOUT}">关于</a><a href="${PRIVACY}">隐私政策</a><a href="${CONTACT}">联系</a><a href="${TERMS}">使用条款</a><a href="${EN_PATHS.credits}">图片来源</a></footer>`}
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
    ...(level && texAngle(S, F.texture.kind) && { "--tex-angle": texAngle(S, F.texture.kind) }),
  };
  const style = Object.entries(vars).map(([k, v]) => `${k}:${v}`).join(";");
  const tpl = template.match(/<template id="pv-tpl">\s*([\s\S]*?)\s*<\/template>/)[1];
  const pv = replaceOnce(tpl, /<div class="pv" [^>]*>/, `<div class="pv" data-structure="${esc(S.id)}" data-texture="${level ? esc(F.texture.kind) : "none"}"${F.img === false ? ' data-img="none"' : ""} style="${esc(style)}" aria-hidden="true">`)
    .replace(/<figure class="pv-img"[\s\S]*?<\/figure>/, () => `<figure class="pv-img" aria-hidden="true">${F.img === false ? "" : imageMarkup(F.id, { imageBase, alt: "", sizes: "(max-width: 640px) 160px, 320px" })}</figure>`);
  const text = en ? SAMPLE_EN.reduce((html, [zh, eng]) => html.split(`>${zh}<`).join(`>${eng}<`), pv) : pv;
  return `<link rel="stylesheet" href="${esc(fontsHref(st.type.google))}"><div class="thumb">${text}</div>`;
}

// 流派对应的维基百科与 Wikidata 条目（2026-12-04 用 Wikipedia API 的 pageprops 核对过）；敦煌绘画只有中文维基。
const ENTITIES = {
  cubism: ["Q42934", "Cubism"], futurism: ["Q131221", "Futurism"], suprematism: ["Q191970", "Suprematism"], constructivism: ["Q207103", "Constructivism_(art)"],
  dada: ["Q6034", "Dada"], "de-stijl": ["Q207445", "De_Stijl"], bauhaus: ["Q124354", "Bauhaus"], "art-deco": ["Q173782", "Art_Deco"],
  minimalism: ["Q6865348", "Minimalism_(visual_arts)"], memphis: ["Q1273221", "Memphis_Group"], dunhuang: ["Q11079369", null, "敦煌绘画"],
  "blue-green": ["Q4928722", "Blue-green_shan_shui"], ink: ["Q756712", "Ink_wash_painting"], gongbi: ["Q5581733", "Gongbi"], "ukiyo-e": ["Q185905", "Ukiyo-e"],
  baroque: ["Q808561", "Baroque_painting"], rococo: ["Q122960", "Rococo"], impressionism: ["Q40415", "Impressionism"], pointillism: ["Q200034", "Pointillism"],
  "art-nouveau": ["Q34636", "Art_Nouveau"], fauvism: ["Q166593", "Fauvism"], expressionism: ["Q80113", "Expressionism"], surrealism: ["Q39427", "Surrealism"], pop: ["Q134147", "Pop_art"],
};
const LICENSE_URL = { CC0: "https://creativecommons.org/publicdomain/zero/1.0/", "Public domain": "https://creativecommons.org/publicdomain/mark/1.0/", 公有领域: "https://creativecommons.org/publicdomain/mark/1.0/" };
// 构建时先写占位，publish 按 scripts/lastmod.json 换成这一页可见内容最后改动的日期。
const UPDATED = "@@UPDATED@@";

function movementThing(s) {
  const [q, en, zh] = ENTITIES[s.id];
  return { "@type": "Thing", name: s.en, sameAs: [`https://www.wikidata.org/wiki/${q}`, en ? `https://en.wikipedia.org/wiki/${en}` : `https://zh.wikipedia.org/wiki/${zh}`] };
}

// 流派页里的原作：本地有图（site/art/<id>.jpg）才放图和 ImageObject；作品清单列出 schools.json 里的全部馆藏。
function originals(s, art, lang) {
  const w = s.works?.[0];
  if (!w || !art.has(s.id)) return { figure: "", list: "", image: null };
  const figure = originalMarkup(s, "(max-width: 640px) calc(100vw - 40px), 760px", lang).replace(/(src|srcset)="art\//g, '$1="/art/').replace('loading="lazy" ', "");
  const list = `<ul class="works-list">${s.works.map((x) => `<li>${lang === "en" ? `${esc(x.artist)}, <cite>${esc(x.en ?? x.title)}</cite>, ${esc(x.year)}` : `${esc(x.artist)}《${esc(x.title)}》，${esc(x.year)}`}. <a href="${esc(x.page)}">${esc(x.source)}</a> · ${esc(x.license)}</li>`).join("")}</ul>`;
  const credit = lang === "en" ? `${w.artist}, ${w.en ?? w.title}, ${w.year}. ${w.source}, ${w.license}.` : `${w.artist}《${w.title}》，${w.year}。${w.source}，${w.license}。`;
  const image = { "@type": "ImageObject", contentUrl: `${ORIGIN}/art/${s.id}.jpg`, name: lang === "en" ? (w.en ?? w.title) : w.title, creator: { "@type": "Person", name: w.artist }, creditText: credit, license: LICENSE_URL[w.license], acquireLicensePage: w.page };
  return { figure, list, image };
}

const paletteMarkup = (palette, copied) => `<ul class="palette-list">${Object.entries(palette).map(([key, color]) => { const hex = oklchToHex(color); return `<li><span class="palette-swatch" style="background:${esc(color)}" aria-hidden="true"></span><code>--${esc(key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`))}</code><button class="copy-hex" type="button" data-copy="${hex}" data-done="${esc(copied)}">${hex}</button><code>${esc(color)}</code></li>`; }).join("")}</ul>`;
// 英文配色表（四个流派页，见 PALETTE_NOTES_EN）：同样的色值，按 变量 / Hex / OKLCH / 用途 排成表格。
const PALETTE_USE_EN = { bg: "Page background", surface: "Panels and cards", ink: "Body text and headings", muted: "Secondary text", line: "Rules and borders", accent: "Primary buttons and links", onAccent: "Text on the primary accent", accent2: "Second accent", accent3: "Third accent" };
const paletteTable = (palette) => `<div class="table-scroll" tabindex="0" role="region" aria-label="Color palette"><table class="compare-table palette-table"><thead><tr><th scope="col">Variable</th><th scope="col">Hex</th><th scope="col">OKLCH</th><th scope="col">Use</th></tr></thead><tbody>${Object.entries(palette).map(([key, color]) => { const hex = oklchToHex(color); return `<tr><th scope="row"><span class="palette-swatch" style="background:${esc(color)}" aria-hidden="true"></span><code>--${esc(key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`))}</code></th><td><button class="copy-hex" type="button" data-copy="${hex}" data-done="Copied">${hex}</button></td><td><code>${esc(color)}</code></td><td>${PALETTE_USE_EN[key] ?? ""}</td></tr>`; }).join("")}</tbody></table></div>`;
// 表层流派页的字体建议（FONT_PICKS_EN）：字体取自 schools.json 里某个骨架的配对，按骨架 id 读，不手写字体名。
const fontPicks = (picks, s, byId) => picks ? `<p>Other pairings in the library that suit this surface. Pick the structure in the mixer and its fonts come with it.</p><ul class="mix-recommendations">${picks.picks.map(({ structure, why }) => { const st = byId[structure]; const t = st.structure.type; return `<li><a href="${EN}#mix=${structure}+${s.id}">${esc(st.en)} × ${esc(s.en)}</a>: headings in <a href="${specimen(t.display.family)}">${esc(t.display.family)}</a>, body in <a href="${specimen(t.body.family)}">${esc(t.body.family)}</a><p>${esc(why)}</p></li>`; }).join("")}</ul><h3>${esc(picks.q)}</h3><p>${esc(picks.a)}</p>` : "";
// 点色号复制；没有 JS 时按钮上的 hex 照样能读、能选中。
const COPY_SCRIPT = `<script>document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-copy]"); if (!b || !navigator.clipboard) return; navigator.clipboard.writeText(b.dataset.copy).then(function () { var t = b.textContent; b.textContent = b.dataset.done; setTimeout(function () { b.textContent = t; }, 1200); }); });</script>`;
const specimen = (family) => `https://fonts.google.com/specimen/${family.replace(/ /g, "+")}`;
const hexes = (p) => Object.fromEntries(Object.entries(p).map(([k, v]) => [k, oklchToHex(v)]));
// 没有编辑笔记的流派：骨架配野兽派、浮世绘两层表皮，表皮配包豪斯、装饰艺术、极简三副骨架。
const defaultMixes = (s) => isStructure(s) ? [[s.id, s.id], ...["fauvism", "ukiyo-e"].map((f) => [s.id, f])] : ["bauhaus", "art-deco", "minimalism"].map((sid) => [sid, s.id]);
const relatedIds = (s, schools) => { const same = schools.filter((x) => x.group === s.group && x.id !== s.id); const i = schools.indexOf(s); return [...same].sort((a, b) => Math.abs(schools.indexOf(a) - i) - Math.abs(schools.indexOf(b) - i)).slice(0, 3).map((x) => x.id); };

function schoolPage(template, s, byId, imageBase, art) {
  const note = schoolNotes[s.id];
  const structure = isStructure(s);
  const S = structure ? s : byId.minimalism;
  const url = schoolPath(s.id);
  const title = `${s.name}网页设计：配色、${structure ? "布局" : "质感"}与 AI 提示词｜tasteux Style Mix`;
  const description = `${s.name}（${s.en}）怎样用于网页设计？查看${structure ? "布局和字体" : "配色和质感"}规则、适用场景与搭配建议，并在工作台预览、复制提示词和下载 DESIGN.md。`;
  const mixUrl = `${HOME}#mix=${S.id}+${s.id}`;
  const h = hexes(s.palette);
  const type = S.structure.type;
  const answer = `${s.name}（${s.era}）在网页上${structure ? `既管版式也管配色：${s.structure.grid}。` : "只做表皮：管配色、底纹和插图，版式借另一个流派的骨架。"}${s.colorUsage}色号：底色 ${h.bg}，正文 ${h.ink}，主色 ${h.accent}，辅色 ${h.accent2} 和 ${h.accent3}。${structure ? `标题用 ${type.display.family}，正文用 ${type.body.family}。` : ""}`;
  const subject = note?.subject ?? "一家独立书店";
  const prompt = `请为${subject}设计一个响应式网页。\n骨架使用${S.name}：${S.structure.grid}。\n标题用 ${type.display.family}，正文用 ${type.body.family}。\n表皮使用${s.name}：${s.colorUsage}\n质感只放在背景，强度不超过 ${Math.min(s.texture.level, S.structure.textureCap)}；使用 ${S.structure.accentSlots} 个强调色。\n不要改变骨架布局，不要让质感覆盖正文；保留键盘焦点和足够的文字对比度。`;
  const mixes = note?.mixes ?? defaultMixes(s).map(([sid, fid]) => ({ s: sid, f: fid }));
  const recommendations = mixes.map(({ s: sid, f: fid, why }) => `<li><a href="${HOME}#mix=${sid}+${fid}">${esc(byId[sid].name)} × ${esc(byId[fid].name)}</a>${why ? `<p>${esc(why)}</p>` : ""}</li>`).join("");
  const related = (note?.related ?? relatedIds(s, Object.values(byId))).map((id) => `<a href="${schoolPath(id)}">${esc(byId[id].name)}网页设计用法</a>`).join("");
  const layout = structure
    ? `<p>${esc(s.structure.grid)}</p>${list(s.structure.rules)}<dl class="article-facts"><dt>界面形状</dt><dd>圆角 ${esc(s.structure.radius)}；边框 ${esc(s.structure.border)}；阴影 ${esc(s.structure.shadow)}</dd><dt>动效</dt><dd>${esc(s.structure.motion.desc)} · ${esc(s.structure.motion.duration)}</dd></dl>`
    : `<p>${esc(s.name)}在这套工具里只做表皮：管配色、肌理、母题和生图画材，不管网页怎么分栏、用什么字体。单独拿出来用时，默认借极简主义的骨架；你也可以在工作台里给它换上别的骨架。</p><p>默认借用的极简骨架：${esc(S.structure.grid)}。这里的“骨架 / 表皮”是我们为网页设计做的分工，不是艺术史上的分类。</p>`;
  const fonts = `${structure ? `<p>${esc(FONT_NOTES[s.id])}</p>` : `<p>${esc(s.name)}只做表皮，不规定字体。配默认的极简骨架时用下面这两款；在工作台换一副骨架，字体就跟着那副骨架走。</p>`}<dl class="article-facts"><dt>标题字体</dt><dd><a href="${specimen(type.display.family)}">${esc(type.display.family)}</a> · ${type.display.weight}${type.display.transform === "uppercase" ? " · 全大写" : ""}</dd><dt>正文字体</dt><dd><a href="${specimen(type.body.family)}">${esc(type.body.family)}</a></dd><dt>中文回退</dt><dd>${esc(type.zh)}</dd></dl><p>Google Fonts 链接：</p><pre>${esc(fontsHref(type.google))}</pre>`;
  const o = originals(s, art, "zh");
  const works = o.figure
    ? `${o.figure}<p>下面这些原作在来源处标为公有领域或 CC0，可以放进商业网站；不过各国的版权期限不同，印刷或售卖前请到来源页再确认一次。页面上其余配图都是 AI 画的流派示意，不是原作。</p>${o.list}`
    : `<p>${esc(s.name)}的代表作大多还在版权期内，所以这里只放 AI 画的流派示意。想用原作，需要联系版权方（通常是艺术家的遗产管理机构或设计工作室）取得授权。</p>`;
  const content = `<article>
    <header class="article-head"><p class="article-kicker">${esc(s.en)} · ${esc(s.era)}</p><h1>${esc(s.name)}怎样放进网页设计</h1><p class="article-lede">${esc(answer)}</p><a class="btn" href="${mixUrl}">在工作台试用${esc(s.name)}</a></header>
    <figure class="school-pv">${previewMarkup(template, S, s, imageBase)}<figcaption>书店示例页预览：${esc(S.name)}骨架 × ${esc(s.name)}表皮。${structure ? `版式、字体和用色全部取自${esc(s.name)}。` : `${esc(s.name)}负责色板、底纹和插图，版面结构借用${esc(S.name)}。`}<a href="${mixUrl}">去工作台换一副${structure ? "表皮" : "骨架"}</a></figcaption></figure>
    <figure class="article-visual">${imageMarkup(s.id, { imageBase, alt: `${s.name}风格的 AI 生成示意图`, sizes: "(max-width: 640px) calc(100vw - 40px), 900px", loading: "eager", priority: "high" })}<figcaption>AI 生成的风格示意，并非历史原作。画面呈现${esc(s.name)}的用色、肌理与母题，实际网页版式则由骨架决定。</figcaption></figure>
    <div class="article-body">
      <section><h2>先认识${esc(s.name)}</h2>${note ? `<p>${esc(note.lede)}</p>` : ""}<p>${esc(s.intro)}</p><p>${esc(s.essence)}</p></section>
      ${note ? `<section><h2>适合什么页面</h2>${list(note.uses)}<p>${esc(note.caution)}</p></section>` : ""}
      <section><h2>${structure ? "版式怎么落到网页上" : "表皮与骨架怎样分工"}</h2>${layout}</section>
      <section><h2>${esc(s.name)}的色板与底纹</h2><p>${esc(s.colorUsage)}</p>${paletteMarkup(s.palette, "已复制")}<p>点色号可以复制 hex。底纹：${esc(s.texture.desc)}。流派原始强度为 ${s.texture.level}，混合时如果超过骨架的 textureCap 上限会自动调淡。底纹只铺在背景层，绝不压在文字上。</p><p>这套色板已过对比度校验，但写进页面时仍要按实际的前景与底色成对检查，别把小号正文直接排在浅辅色块上。</p></section>
      <section><h2>${esc(s.name)}用什么字体</h2>${fonts}</section>
      <section><h2>能直接用的${esc(s.name)}原作</h2>${works}</section>
      <section><h2>主视觉与生图画材</h2><p>常见母题：${esc(s.motifs.join("、"))}。</p><p>下面这行英文媒介词可以直接放进生图提示词，再补上你要画的具体事物；想拿带构图约束和负向词的完整版，去工作台切到“生图用”标签。</p><pre>${esc(s.medium)}</pre><p>底纹只铺页面底色，主视觉单独装进画框、不当正文底图。万一表皮的母题跟骨架规矩犯冲，母题一律留在插图里。</p></section>
      <section><h2>代码提示词示例</h2><p>下面是一段开场写法。要拿带齐 CSS 变量、字体栈、排版规则和禁忌的完整提示词，请在<a href="${mixUrl}">工作台复制“写代码用”提示词</a>，或直接下载 DESIGN.md。</p><pre>${esc(prompt)}</pre></section>
      <section><h2>值得试的几组搭配</h2><ul class="mix-recommendations">${recommendations}</ul></section>
      <section><h2>别踩这些坑</h2>${list([...S.structure.dont, ...s.dont])}<p>版式禁忌归骨架管，用色与画面禁忌归表皮管；两边各司其职，不取平均。</p></section>
      <section><h2>继续看</h2><p><a href="${GUIDE}">使用教程：怎么把画派拆成网页规则</a>，或者直接<a href="${HOME}#install">把整套 Agent 技能装进本地</a>。</p><div class="related-links">${related}</div><p class="article-provenance">流派简介与色值参数取自<a href="/skill/schools.json">流派库 schools.json</a>；各维度的归属、底纹上限与冲突处理见<a href="/skill/references/mixing.md">混合规则 mixing.md</a>。</p></section>
      <p class="school-cta"><a class="btn" href="${HOME}#install">免费安装 skill</a> <a class="btn btn-sm" href="/zh/guides/tasteux-redesign/">看一个完整示例</a></p>
    </div>
  </article>${COPY_SCRIPT}`;
  return page(template, { title, description, url, updated: true, alt: { zh: url, en: EN_PATHS.school(s.id) }, image: s.id, imageAlt: `${s.name}风格的 AI 生成示意图`, graph: [
    { "@type": "WebPage", url: ORIGIN + url, name: title, description, inLanguage: "zh-CN", dateModified: UPDATED, about: movementThing(s), ...(o.image && { image: o.image }) },
    breadcrumbs(url, `${s.name}网页设计`),
  ] }, `${s.name}网页设计`, content);
}

// 英文网格一句话：编辑过的用 GRID_EN，其余取 schools.json 的英文 grid（首字母小写，去掉句号）。
const gridEn = (x) => GRID_EN[x.id] ?? localize(x, "en").structure.grid.replace(/\.$/, "").replace(/^./, (c) => c.toLowerCase()).replace(/: /, " where ").replace(/ where (sections|content blocks) /, " where $1 are ").replace(/ where overlapping clippings stacked/, " of overlapping clippings stacked").replace(/ are float /, " float ").replace(/^/, (_, i, g) => /^[aeiou]/i.test(g) ? "an " : "a ");

function enSchoolPage(template, s, byId, imageBase, art) {
  const note = enSchoolNotes[s.id];
  const structure = isStructure(s);
  const S = structure ? s : byId.minimalism;
  const enF = localize(s, "en");
  const enS = localize(S, "en");
  const url = EN_PATHS.school(s.id);
  const mixUrl = `${EN}#mix=${S.id}+${s.id}`;
  const era = (note?.era ?? enF.era).replace(/ · /g, ", ");
  const h = hexes(s.palette);
  const type = S.structure.type;
  const title = `${s.en} web design: color palette, fonts and AI prompt | tasteux`;
  const description = structure
    ? `${s.en} for websites: hex and OKLCH palette, Google Fonts pairing, layout rules and an image prompt, plus a DESIGN.md from the free art movement mixer.`
    : `${s.en} for websites: hex and OKLCH palette, texture, motifs and an image prompt, plus a DESIGN.md from the free art movement mixer once you pick a layout.`;
  const color = note?.color ?? enF.colorUsage;
  const pal = PALETTE_NOTES_EN[s.id];
  const answer = `${s.en} (${era}) ${structure ? `sets both the layout and the color of a website. The layout is ${gridEn(s)}.` : "works on a website as a surface: it sets the color, texture, and imagery, and takes its layout from a second movement."} ${color} In hex: background ${h.bg}, text ${h.ink}, primary ${h.accent}, accents ${h.accent2} and ${h.accent3}.${structure ? (type.display.family === type.body.family ? ` ${type.body.family} sets both headings and body copy.` : ` Headings are set in ${type.display.family}, body copy in ${type.body.family}.`) : ""}`;
  const subject = note?.subject ?? "an independent bookstore";
  const prompt = `Design a responsive web page for ${subject}.\nStructure: ${S.en}, ${gridEn(S)}.\nHeadings in ${type.display.family}, body in ${type.body.family}.\nSurface: ${s.en}. ${color}\nKeep texture on the background only, strength at most ${Math.min(s.texture.level, S.structure.textureCap)}; use ${S.structure.accentSlots} accent color${S.structure.accentSlots > 1 ? "s" : ""}.\nDo not alter the structure's layout, never place texture over body copy, keep keyboard focus visible, and verify text contrast.`;
  const mixes = note?.mixes ?? defaultMixes(s).map(([sid, fid]) => ({ s: sid, f: fid }));
  const recommendations = mixes.map(({ s: sid, f: fid, why }) => `<li><a href="${EN}#mix=${sid}+${fid}">${esc(byId[sid].en)} × ${esc(byId[fid].en)}</a>${why ? `<p>${esc(why)}</p>` : ""}</li>`).join("");
  const related = (note?.related ?? relatedIds(s, Object.values(byId))).map((id) => `<a href="${EN_PATHS.school(id)}">${esc(byId[id].en)} web design</a>`).join("");
  const layout = structure
    ? `${note?.layout ? `<p>${esc(note.layout)}</p>` : ""}${list(enS.structure.rules)}<dl class="article-facts"><dt>Grid</dt><dd>${esc(gridEn(s))}</dd><dt>Accent slots</dt><dd>${s.structure.accentSlots}</dd><dt>Texture cap</dt><dd>${s.structure.textureCap}</dd><dt>Motion</dt><dd>${esc(enS.structure.motion.desc)} · ${esc(s.structure.motion.duration)}</dd></dl>`
    : `<p>In Style Mix, ${esc(s.en)} works as a surface: it sets color, texture, motifs, and illustration style, while leaving page grids and typography to a structure movement. Used on its own, it pairs with Minimalism by default, or you can match it with any other structure in the mixer.</p><p>Default Minimalist structure: ${esc(GRID_EN.minimalism)}. Splitting movements into structures and surfaces is a practical choice for web layout, not an art-historical claim.</p>`;
  const fonts = `${structure ? `<p>${esc(FONT_NOTES_EN[s.id])}</p>` : `<p>${esc(s.en)} is a surface, so it doesn't set the type. With the default Minimalism structure you get the two fonts below; pick another structure in the mixer and the fonts change with it.</p>`}<dl class="article-facts"><dt>Headings</dt><dd><a href="${specimen(type.display.family)}">${esc(type.display.family)}</a> · ${type.display.weight}${type.display.transform === "uppercase" ? " · all caps" : ""}</dd><dt>Body</dt><dd><a href="${specimen(type.body.family)}">${esc(type.body.family)}</a></dd></dl><p>Google Fonts link:</p><pre>${esc(fontsHref(type.google))}</pre>${fontPicks(FONT_PICKS_EN[s.id], s, byId)}`;
  const o = originals(enF, art, "en");
  const works = o.figure
    ? `${o.figure}<p>Yes for the works below: their source marks them public domain or CC0, so they can go on a commercial site. Copyright terms differ between countries, though, so check the source page before you print or sell anything. Every other picture on this page is an AI-generated study of the style, not an original.</p>${o.list}`
    : `<p>Not freely. Most ${esc(s.en)} works are still under copyright, so this page shows only AI-generated studies of the style. To use an original you need permission from the rights holder, usually the artist's estate or the design studio.</p>`;
  const content = `<article lang="en">
    <header class="article-head"><p class="article-kicker">${esc(s.en)} · ${esc(note?.era ?? enF.era)}</p><h1>${esc(s.en)} web design</h1><p class="article-lede">${esc(answer)}</p><a class="btn" href="${mixUrl}">Try ${esc(s.en)} in the mixer</a></header>
    <figure class="school-pv">${previewMarkup(template, S, s, imageBase, true)}<figcaption>Sample bookstore preview: ${esc(S.en)} structure × ${esc(s.en)} surface. ${structure ? `Layout, typography, and color all come from ${esc(s.en)}.` : `${esc(s.en)} supplies color, texture, and illustration, while ${esc(S.en)} provides the layout.`}<a href="${mixUrl}">Try another ${structure ? "surface" : "structure"} in the mixer</a></figcaption></figure>
    <figure class="article-visual">${imageMarkup(s.id, { imageBase, alt: `AI-generated style study inspired by ${s.en}`, sizes: "(max-width: 640px) calc(100vw - 40px), 900px" })}<figcaption>An AI-generated style study rather than a historical work. It shows ${esc(s.en)}'s palette, texture, and motifs, while the page layout comes from the chosen structure.</figcaption></figure>
    <div class="article-body">
      <section><h2>What is ${esc(s.en)}?</h2>${note ? `<p>${esc(note.lede)}</p>` : ""}<p>${esc(note?.intro ?? enF.intro)}</p>${note ? "" : `<p>${esc(enF.essence)}</p>`}</section>
      ${note ? `<section><h2>Where does ${esc(s.en)} fit?</h2>${list(note.uses)}<p>${esc(note.caution)}</p></section>` : ""}
      <section><h2>${structure ? `How does ${esc(s.en)} lay out a web page?` : `Which layout goes with ${esc(s.en)}?`}</h2>${layout}</section>
      <section><h2>What colors does ${esc(s.en)} use?</h2>${pal ? `<p>${esc(pal.lead)} ${esc(color)}</p>${paletteTable(s.palette)}` : `<p>${esc(color)}</p>${paletteMarkup(s.palette, "Copied")}`}<p>Click a hex code to copy it. Texture: ${esc((note?.texture ?? enF.texture.desc).replace(/\.$/, ""))}. The movement's native strength is ${s.texture.level}; in a mix, it is capped at the structure's <code>textureCap</code> if that is lower. Texture stays strictly on the page background, never over text.</p><p>Every palette passes WCAG AA contrast checks in the library, though you should still check foreground and background pairs when placing text on accent blocks.</p>${pal ? `<h3>${esc(pal.q)}</h3><p>${esc(pal.a)}</p>` : ""}</section>
      <section><h2>Which fonts fit ${esc(s.en)}?</h2>${fonts}</section>
      <section><h2>Can I use ${esc(s.en)} artworks on a commercial website?</h2>${works}</section>
      <section><h2>How do I prompt AI for ${esc(s.en)} images?</h2><p>Common motifs: ${esc(s.motifsEn.join(", "))}.</p><p>Drop the medium phrase below into an image prompt and add a concrete subject. For the full prompt with composition rules and negatives, switch to the “For images” tab in the mixer.</p><pre>${esc(s.medium)}</pre><p>Keep texture on the page background and place hero artwork in its own frame, never behind body text. If a motif clashes with the grid rules, keep it inside the illustration.</p></section>
      <section><h2>Starter coding prompt</h2><p>A short starting point. Style Mix by tasteux, the art movement mixer this page belongs to, builds the full version with every CSS variable, font stack, layout rule, and taboo: copy it from the <a href="${mixUrl}">mixer</a> or install the free agent skill.</p><pre>${esc(prompt)}</pre></section>
      <section><h2>Pairings worth trying</h2><ul class="mix-recommendations">${recommendations}</ul></section>
      <section><h2>What should I avoid with ${esc(s.en)}?</h2>${list([...enS.structure.dont, ...enF.dont])}<p>Layout taboos belong to the structure, color and imagery taboos to the surface. Each side keeps its own rules instead of meeting in the middle.</p></section>
      <section><h2>Keep reading</h2><p><a href="${EN_PATHS.guide}">Guide: turning art movements into web rules</a>, or <a href="${EN}#install">install the Agent Skill</a>.</p><div class="related-links">${related}</div><p class="article-provenance">Movement data lives in <a href="/skill/schools.json">schools.json</a>; layer rules and conflict resolution are in <a href="/skill/references/mixing.md">mixing.md</a>.</p></section>
      <p class="school-cta"><a class="btn" href="${EN}#install">Install the free skill</a> <a class="btn btn-sm" href="/guides/tasteux-redesign/">See a finished example</a></p>
    </div>
  </article>${COPY_SCRIPT}`;
  return page(template, { title, description, url, en: true, updated: true, alt: { zh: schoolPath(s.id), en: url }, image: s.id, imageAlt: `AI-generated style study inspired by ${s.en}`, graph: [
    { "@type": "WebPage", url: ORIGIN + url, name: title, description, inLanguage: "en", dateModified: UPDATED, about: movementThing(s), ...(o.image && { image: o.image }) },
    breadcrumbs(url, `${s.en} web design`, true),
  ] }, `${s.en} web design`, content);
}

function replaceOnce(html, pattern, value) {
  if ([...html.matchAll(new RegExp(pattern.source, "g"))].length !== 1) throw new Error(`页面模板应有且只有一个 ${pattern}`);
  return html.replace(pattern, () => value);
}

// 最近一次 buildSite 算出的每页日期 { url: { hash, date } }，直接运行脚本时写回 scripts/lastmod.json。
export let lastBuildDates = {};

export async function buildSite(output) {
  output = path.resolve(output);
  const protectedPaths = [root, ...["site", "skill", "skills", "scripts"].map((dir) => path.join(root, dir))];
  if (output === path.parse(output).root || protectedPaths.some((dir) => output === path.resolve(dir)) || root.startsWith(output + path.sep) || ["site", "skill", "scripts"].some((dir) => output.startsWith(path.join(root, dir) + path.sep))) throw new Error("生成目录不能覆盖源码或仓库根目录");
  const data = JSON.parse(await fs.readFile(path.join(root, "skills/style-mix/schools.json"), "utf8"));
  const byId = Object.fromEntries(data.schools.map((s) => [s.id, s]));
  for (const id of FEATURED_IDS) {
    if (!byId[id] || !schoolNotes[id]) throw new Error(`缺少流派或编辑内容：${id}`);
    for (const related of schoolNotes[id].related) if (!byId[related]) throw new Error(`没有这个相关流派：${related}`);
    for (const mix of schoolNotes[id].mixes) if (!byId[mix.s]?.structure || !byId[mix.f]) throw new Error(`无效组合：${mix.s} + ${mix.f}`);
  }
  await fs.mkdir(output, { recursive: true });
  const filter = (source) => path.basename(source) !== ".DS_Store";
  const legacyAssets = path.join(output, "site/assets");
  if ((await fs.stat(legacyAssets).catch(() => null))?.isDirectory()) await fs.cp(legacyAssets, path.join(output, "assets"), { recursive: true, filter });
  await fs.cp(path.join(root, "site"), output, { recursive: true, filter });
  // 技能的真身在 skills/style-mix（skills.sh、Claude Code 和目录站爬虫都找这里）；根目录的 skill 只是指向它的软链接，复制真身，网站路径仍是 /skill/
  await fs.cp(path.join(root, "skills/style-mix"), path.join(output, "skill"), { recursive: true, filter });
  await buildSkillPackages(output);
  await writeShowcase(output, data.schools);
  const assets = await buildAssets(output, data);
  const adsense = ADSENSE_CLIENT ? `  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}" crossorigin="anonymous"></script>\n</head>` : "</head>";
  // 语言路由（viki 2026-12-09）：英文在 /，中文在 /zh/。浏览器语言里有中文的访客第一次打开英文页，在 <head> 里直接 location.replace 到对应中文页；
  // 点过语言切换链接（a[hreflang]）就记进 localStorage，以后按这个选择走、不再自动跳。爬虫、无头浏览器和拿不到语言信息的访问不跳。
  // 只在浏览器里跳，服务端照常返回 200，hreflang、canonical 和 sitemap 都不变，不产生服务器重定向。
  // 动效开关（skill 的 DESIGN.md"动效"，viki 2026-12-20 同意按新规则改）：所有动效挂在 html.motion 下；设备允许动效时自动加上，
  // 减少动态效果时在 [data-motion-note]（首页首屏导语）后面插一行说明和"播放动效"按钮，按了才加。文字按页面语言取。
  const MOTION_SWITCH = `
  <script>(() => { const root = document.documentElement; const mq = matchMedia("(prefers-reduced-motion: reduce)"); let asked = false; const sync = () => root.classList.toggle("motion", asked || !mq.matches); mq.addEventListener("change", sync); sync(); addEventListener("DOMContentLoaded", () => { const spot = document.querySelector("[data-motion-note]"); if (!spot || !mq.matches) return; const en = root.lang === "en"; const note = Object.assign(document.createElement("p"), { className: "motion-note", textContent: en ? "Motion is paused because your device asks for less motion. " : "设备要求减少动态效果，所以动效暂停了。" }); const play = Object.assign(document.createElement("button"), { type: "button", textContent: en ? "Play motion" : "播放动效" }); play.addEventListener("click", () => { asked = true; sync(); note.remove(); }); note.append(play); spot.after(note); }); })();</script>`;
  const langRoute = (html) => {
    const zh = html.includes('<html lang="en"') && html.match(/hreflang="zh-CN" href="https:\/\/tasteux\.com([^"]+)"/)?.[1];
    const go = zh ? `if (p === "en") return; if (!p) { if (/bot|crawl|spider|slurp|preview|lighthouse|headless|google|mediapartners|inspection/i.test(navigator.userAgent)) return; var l = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""]; if (!l.some(function (x) { return /^zh/i.test(x); })) return; } location.replace(${JSON.stringify(zh)} + location.search + location.hash);` : "";
    return html.replace(/<meta charset="utf-8">/, (m) => `${m}${MOTION_SWITCH}
  <script>(function () { var k = "tasteux-lang", p; try { p = localStorage.getItem(k); } catch (e) {} document.addEventListener("click", function (e) { var a = e.target.closest && e.target.closest("a[hreflang]"); if (a) try { localStorage.setItem(k, /^zh/i.test(a.hreflang) ? "zh" : "en"); } catch (x) {} }); ${go} })();</script>`);
  };
  const stored = JSON.parse(await fs.readFile(LASTMOD_FILE, "utf8").catch(() => "{}"));
  const today = new Date().toISOString().slice(0, 10);
  const dates = {};
  lastBuildDates = dates;
  const publish = (file, html) => {
    const url = "/" + path.relative(output, path.dirname(file)).split(path.sep).filter(Boolean).map((x) => x + "/").join("");
    const hash = pageHash(html);
    dates[url] = stored[url]?.hash === hash ? stored[url] : { hash, date: today };
    html = langRoute(html.replace(/@@UPDATED@@/g, dates[url].date));
    const footerAd = adSlotMarkup(ADSENSE_CLIENT, AD_SLOTS.footer, html.includes('<html lang="en"'));
    // 定制页是销售页，不放广告（viki 2026-12-12）：中英两个 /custom/ 页不注入 AdSense 加载脚本。
    const head = url === CUSTOM || url === EN_PATHS.custom ? "</head>" : adsense;
    return fs.writeFile(file, versionPage(html, assets).replace("</head>", head).replace('<footer class="colophon">', `${footerAd}<footer class="colophon">`));
  };
  const template = await fs.readFile(path.join(root, "site/index.html"), "utf8");
  let home = template;
  home = replaceOnce(home, /<!-- ad:plates -->/, adSlotMarkup(ADSENSE_CLIENT, AD_SLOTS.plates));
  home = replaceOnce(home, /<link rel="canonical" href="https:\/\/tasteux\.com\/zh\/">/, `<link rel="canonical" href="${ORIGIN}${HOME}">\n  ${hreflang}`);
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
  const READING_ART = ["de-stijl", "ink", ...FEATURED_IDS, "constructivism"];
  const thumb = (id) => `<span class="reading-thumb" aria-hidden="true">${art.has(id) ? `<picture><source type="image/webp" srcset="/art/${id}.800.webp"><img src="/art/${id}.jpg" alt="" width="1200" height="900" loading="lazy" decoding="async"></picture>` : imageMarkup(id, { imageBase: assets.imageBase, sizes: "220px" })}</span>`;
  const withThumbs = (html) => { let i = 0; return html.replace(/<a class="reading-item" href="([^"]+)">(.*?)<\/a>/g, (_, href, inner) => `<a class="reading-item" href="${href}">${thumb(READING_ART[i++])}<span class="reading-text">${inner}</span></a>`); };
  home = replaceOnce(home, /<div class="reading-list" id="reading-list"><\/div>/, `<div class="reading-list" id="reading-list">${withThumbs(reading)}</div>`);
  // 中文首页在 /zh/：模板里的相对路径（art/、style.css）要改成从站点根取；schools/、guides/ 等相对链接正好落到 /zh/ 下。
  home = home.replace(/(src|srcset)="art\//g, '$1="/art/').replace(/, art\//g, ", /art/");
  await fs.mkdir(path.join(output, "zh"), { recursive: true });
  await publish(path.join(output, "zh/index.html"), home);
  for (const s of data.schools) {
    const dir = path.join(output, "zh/schools", s.id);
    await fs.mkdir(dir, { recursive: true });
    await publish(path.join(dir, "index.html"), schoolPage(template, s, byId, assets.imageBase, art));
  }
  const description = "用流派混合选择网页布局和配色，生成代码提示词、生图提示词与 DESIGN.md，再交给 Claude Code、Cursor 或 Codex。包含包豪斯 × 野兽派示例和检查清单。";
  const guide = page(template, { title: `${GUIDE_TITLE}｜tasteux Style Mix`, description, updated: true, url: GUIDE, alt: { zh: GUIDE, en: EN_PATHS.guide }, article: true, reading: true, graph: [
    { "@type": "Article", headline: GUIDE_TITLE, description, inLanguage: "zh-CN", mainEntityOfPage: ORIGIN + GUIDE, datePublished: "2026-11-27", dateModified: "@@UPDATED@@", image: `${ORIGIN}/img/fauvism.jpg`, author: { "@type": "Organization", "@id": `${ORIGIN}/#org`, name: "tasteux", url: ORIGIN + "/" } },
    breadcrumbs(GUIDE, "使用教程"),
  ] }, "使用教程", guideBody(byId));
  const guideDir = path.join(output, "zh/guides/art-movement-web-design");
  await fs.mkdir(guideDir, { recursive: true });
  await publish(path.join(guideDir, "index.html"), guide);
  const privacyDescription = "流派混合不需要注册，预览、提示词和导出文件都在浏览器本地生成、不上传，部分操作只发匿名计数。本页说明托管、字体、Google AdSense 广告与同意设置，以及安装 Skill 时数据会经过谁。";
  const privacy = page(template, { title: "隐私政策｜tasteux Style Mix", description: privacyDescription, url: PRIVACY, alt: { zh: PRIVACY, en: EN_PATHS.privacy }, reading: true, graph: [
    { "@type": "WebPage", name: "隐私政策", description: privacyDescription, inLanguage: "zh-CN", url: ORIGIN + PRIVACY },
    breadcrumbs(PRIVACY, "隐私政策"),
  ] }, "隐私政策", privacyBody());
  await fs.mkdir(path.join(output, "zh/privacy"), { recursive: true });
  await publish(path.join(output, "zh/privacy/index.html"), privacy);
  // 英文首页：同一个首页模板，换英文文案，工作台跑英文界面（app.js 按 <html lang> 选语言）。
  const enSchools = data.schools.map((x) => localize(x, "en"));
  const enGroups = { ...data.groups, ...data.i18n?.en?.groups };
  const enTitle = "Frontend design skill: 24 art movements to DESIGN.md | tasteux";
  const enDescription = "Install a free frontend design skill for Claude Code, Cursor and Codex: pick two of 24 art movements and export DESIGN.md, a coding prompt and image prompts.";
  let enHome = replaceOnce(template, /<title>[\s\S]*?<\/script>/, seo({ title: enTitle, description: enDescription, url: EN, en: true, alt: { zh: HOME, en: EN }, image: "ukiyo-e", imageAlt: "AI-generated style study inspired by Ukiyo-e", graph: [
    { "@type": "WebPage", "@id": `${ORIGIN}${EN}#page`, url: ORIGIN + EN, name: enTitle, description: enDescription, inLanguage: "en", mainEntity: { "@id": `${ORIGIN}${EN}#app` } },
    { "@type": "Organization", "@id": `${ORIGIN}/#org`, name: "tasteux", url: ORIGIN + "/", founder: { "@type": "Person", name: "Mia" }, sameAs: [REPO, "https://github.com/tokensflow", "https://www.skills.sh/tokensflow/tasteux/style-mix"] },
    { "@type": "SoftwareSourceCode", "@id": `${ORIGIN}${EN}#skill`, name: "Style Mix — frontend design skill for Claude Code, Cursor and Codex", description: "Agent skill that mixes two art movements into a web design system: DESIGN.md, coding prompt and image prompt.", codeRepository: REPO, programmingLanguage: "JavaScript", license: "https://opensource.org/licenses/MIT", author: { "@id": `${ORIGIN}/#org` } },
    { "@type": "WebApplication", "@id": `${ORIGIN}${EN}#app`, name: "Style Mix", url: ORIGIN + EN, publisher: { "@type": "Organization", "@id": `${ORIGIN}/#org`, name: "tasteux", url: ORIGIN + "/" }, applicationCategory: "DesignApplication", isBasedOn: { "@id": `${ORIGIN}${EN}#skill` }, operatingSystem: "Web", inLanguage: "en", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Style Mix", item: ORIGIN + EN }] },
  ] }));
  enHome = replaceOnce(enHome, /<html lang="zh-CN"/, '<html lang="en"');
  for (const [zh, en] of [...HOME_EN, ...SAMPLE_EN.map(([a, b]) => [`>${a}<`, `>${b}<`])]) {
    if (!enHome.includes(zh)) throw new Error(`首页模板里找不到要翻译的文字：${zh}`);
    enHome = enHome.split(zh).join(en);
  }
  enHome = replaceOnce(enHome, /<section id="install" class="chapter">/, `${HOME_SKILL_EN}\n\n    <section id="faq" class="chapter" aria-labelledby="faq-title"><header class="chapter-head"><h2 id="faq-title">Questions</h2></header><div class="faq-list">${HOME_FAQ_EN.map(([q, a]) => `<section class="faq-item"><h3>${esc(q)}</h3><p>${a}</p></section>`).join("")}</div></section>\n\n    <section id="install" class="chapter">`);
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
  const enReading = `<a class="reading-item" href="${EN_PATHS.guide}"><h3>Guide: turning art movements into web rules</h3><p>Pick a structure, pair a surface, check the diff in the preview, and hand the spec to your coding or image tool.</p></a>` + `<a class="reading-item" href="${EN_PATHS.redesign}"><h3>Case study: redesigning tasteux.com with Style Mix</h3><p>Why we threw out our safe first draft, studied twenty museum originals, and rebuilt the site round by round.</p></a>` + FEATURED_IDS.map((id) => `<a class="reading-item" href="${EN_PATHS.school(id)}"><h3>${esc(byId[id].en)} web design</h3><p>${esc(enSchoolNotes[id].lede)}</p></a>`).join("") + `<a class="reading-item" href="${EN_PATHS.compared}"><h3>Which Claude design skill to install</h3><p>What Style Mix, Impeccable, Taste Skill, Hallmark and frontend-design each do, where Style Mix is weaker, and which ones work together.</p></a>`;
  enHome = replaceOnce(enHome, /<div class="reading-list" id="reading-list"><\/div>/, `<div class="reading-list" id="reading-list">${withThumbs(enReading)}</div>`);
  enHome = enHome.replace(/(src|srcset)="art\//g, '$1="/art/').replace(/, art\//g, ", /art/");
  const leftover = enHome.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<(a|span)[^>]*lang="zh(-CN)?"[^>]*>[^<]*<\/\1>/g, "").match(/[\u4e00-\u9fff][^<"]*/g);
  if (leftover) throw new Error(`英文首页还有中文：${leftover.slice(0, 5).join(" | ")}`);
  await publish(path.join(output, "index.html"), enHome);
  const aboutDescription = "流派混合（Style Mix）是 tasteux 出品的工具，由 tokensflow 制作，源码公开在 GitHub。本页说明规则和原作从哪里来、是否收费，以及怎样通过 GitHub Issues 联系我们。";
  const about = page(template, { title: "关于｜tasteux Style Mix", description: aboutDescription, url: ABOUT, alt: { zh: ABOUT, en: EN_PATHS.about }, reading: true, graph: [
    { "@type": "AboutPage", name: "关于 tasteux 和流派混合", description: aboutDescription, inLanguage: "zh-CN", url: ORIGIN + ABOUT, mainEntity: { "@id": `${ORIGIN}/#org` } },
    { "@type": "Organization", "@id": `${ORIGIN}/#org`, name: "tasteux", url: ORIGIN + "/", founder: { "@type": "Person", name: "Mia" }, sameAs: [REPO, "https://github.com/tokensflow"], contactPoint: { "@type": "ContactPoint", contactType: "customer support", url: ISSUES, email: EMAIL } },
    breadcrumbs(ABOUT, "关于"),
  ] }, "关于", aboutBody(data));
  await fs.mkdir(path.join(output, "zh/about"), { recursive: true });
  await publish(path.join(output, "zh/about/index.html"), about);
  // 英文内容页：教程、流派、关于、隐私，各自和中文页互为 hreflang。
  const enPage = async (url, html) => {
    await fs.mkdir(path.join(output, url), { recursive: true });
    await publish(path.join(output, url, "index.html"), html);
  };
  for (const s of data.schools) await enPage(EN_PATHS.school(s.id), enSchoolPage(template, s, byId, assets.imageBase, art));
  const enGuideTitle = "How to turn art movements into web design systems and AI prompts";
  const enGuideDescription = "Pick a structure for layout and a surface for color, verify layer ownership in a comparison preview, then hand DESIGN.md and prompts to Claude Code, Cursor, or v0. Includes a Bauhaus × Fauvism walkthrough and pre-ship checklist.";
  await enPage(EN_PATHS.guide, page(template, { title: `${enGuideTitle} | tasteux`, description: enGuideDescription, updated: true, url: EN_PATHS.guide, en: true, alt: { zh: GUIDE, en: EN_PATHS.guide }, article: true, reading: true, imageAlt: "AI-generated style study inspired by Fauvism", graph: [
    { "@type": "Article", headline: enGuideTitle, description: enGuideDescription, inLanguage: "en", mainEntityOfPage: ORIGIN + EN_PATHS.guide, datePublished: "2026-11-28", dateModified: "@@UPDATED@@", image: `${ORIGIN}/img/fauvism.jpg`, author: { "@type": "Organization", "@id": `${ORIGIN}/#org`, name: "tasteux", url: ORIGIN + "/" } },
    breadcrumbs(EN_PATHS.guide, "Guide", true),
  ] }, "Guide", enGuideBody(byId)));
  const enAboutDescription = "Style Mix is a tasteux tool created by tokensflow, with full source code on GitHub. Learn how the rules and public-domain originals work, why it's free, and how to reach us on GitHub Issues.";
  await enPage(EN_PATHS.about, page(template, { title: "About tasteux and Style Mix | tasteux", description: enAboutDescription, url: EN_PATHS.about, en: true, alt: { zh: ABOUT, en: EN_PATHS.about }, reading: true, graph: [
    { "@type": "AboutPage", name: "About tasteux and Style Mix", description: enAboutDescription, inLanguage: "en", url: ORIGIN + EN_PATHS.about, mainEntity: { "@id": `${ORIGIN}/#org` } },
    breadcrumbs(EN_PATHS.about, "About", true),
  ] }, "About", enAboutBody(data)));
  const enPrivacyDescription = "Style Mix requires no account. Previews, prompts and exports are generated in your browser and never uploaded; a few actions send anonymous counts. Details on Cloudflare hosting, Google Fonts, Google AdSense consent, and skill installation.";
  await enPage(EN_PATHS.privacy, page(template, { title: "Privacy policy | tasteux", description: enPrivacyDescription, url: EN_PATHS.privacy, en: true, alt: { zh: PRIVACY, en: EN_PATHS.privacy }, reading: true, graph: [
    { "@type": "WebPage", name: "Privacy policy", description: enPrivacyDescription, inLanguage: "en", url: ORIGIN + EN_PATHS.privacy },
    breadcrumbs(EN_PATHS.privacy, "Privacy policy", true),
  ] }, "Privacy policy", enPrivacyBody()));
  // 定制服务页（阅读页）：中英两页互为 hreflang，询价走 GitHub Issue 模板 commission.yml。
  const offers = (currency, [a, b], zh = false) => [{ "@type": "Offer", name: zh ? "风格方案" : "Style brief", price: a, priceCurrency: currency }, { "@type": "Offer", name: zh ? "首页落地" : "Homepage build", price: b, priceCurrency: currency }];
  const service = (url, name, description, lang, offerList) => ({ "@type": "Service", name, description, inLanguage: lang, url: ORIGIN + url, serviceType: "Web design", provider: { "@type": "Organization", "@id": `${ORIGIN}/#org`, name: "tasteux", url: ORIGIN + "/" }, offers: offerList });
  const customDescription = "我们按两个艺术流派给你的网站定风格，交付 DESIGN.md、提示词和可上线的首页。每月接两单。";
  await fs.mkdir(path.join(output, "zh/custom"), { recursive: true });
  await publish(path.join(output, "zh/custom/index.html"), page(template, { title: "定制：给你的品牌混一套流派风格｜Style Mix", description: customDescription, url: CUSTOM, alt: { zh: CUSTOM, en: EN_PATHS.custom }, reading: true, graph: [
    service(CUSTOM, "定制：给你的品牌混一套流派风格", customDescription, "zh-CN", offers("USD", ["300", "1200"], true)),
    breadcrumbs(CUSTOM, "定制"),
  ] }, "定制", customBody()));
  const enCustomDescription = "We set your site's style from two art movements and deliver a DESIGN.md, prompts and a homepage ready to ship. Two projects a month.";
  await enPage(EN_PATHS.custom, page(template, { title: "Commissions: a two-movement style for your brand | tasteux", description: enCustomDescription, url: EN_PATHS.custom, en: true, alt: { zh: CUSTOM, en: EN_PATHS.custom }, reading: true, graph: [
    service(EN_PATHS.custom, "Commissions: a two-movement style for your brand", enCustomDescription, "en", offers("USD", ["300", "1200"])),
    breadcrumbs(EN_PATHS.custom, "Commissions", true),
  ] }, "Commissions", enCustomBody(INQUIRY)));
  // 改版实录（阅读页，也是定制服务的第一个案例）：中英两页互为 hreflang。
  const redesignTitle = "tasteux.com 改版实录：用 Style Mix 改自己的官网";
  const redesignDescription = "tasteux.com 从被否掉的极简 × 水墨换成构成主义 × 浮世绘：先看公有领域原作，三个方向里选一个做减法，骨架和表皮分工，每轮用 check.mjs 在 1440 和 390 验收，两轮用户视角评审挑出的问题怎么改。";
  await fs.mkdir(path.join(output, REDESIGN), { recursive: true });
  await publish(path.join(output, REDESIGN, "index.html"), page(template, { title: `${redesignTitle}｜tasteux Style Mix`, description: redesignDescription, updated: true, url: REDESIGN, alt: { zh: REDESIGN, en: EN_PATHS.redesign }, article: true, reading: true, image: "ukiyo-e", imageAlt: "浮世绘风格的 AI 生成示意图", graph: [
    { "@type": "Article", headline: redesignTitle, description: redesignDescription, inLanguage: "zh-CN", mainEntityOfPage: ORIGIN + REDESIGN, datePublished: "2026-11-29", dateModified: "@@UPDATED@@", image: `${ORIGIN}/redesign/after-zh-1440.webp`, author: { "@type": "Organization", "@id": `${ORIGIN}/#org`, name: "tasteux", url: ORIGIN + "/" } },
    breadcrumbs(REDESIGN, "改版实录"),
  ] }, "改版实录", redesignBody()));
  const enRedesignTitle = "Redesigning tasteux.com with Style Mix";
  const enRedesignDescription = "How tasteux.com went from a rejected Minimalism × Ink Wash to Constructivism × Ukiyo-e: public-domain originals first, three directions cut down to one, structure and surface split, check.mjs at 1440 and 390 every round, and two visitor reviews.";
  await enPage(EN_PATHS.redesign, page(template, { title: `${enRedesignTitle} | tasteux`, description: enRedesignDescription, updated: true, url: EN_PATHS.redesign, en: true, alt: { zh: REDESIGN, en: EN_PATHS.redesign }, article: true, reading: true, image: "ukiyo-e", imageAlt: "AI-generated illustration in the Ukiyo-e style", graph: [
    { "@type": "Article", headline: enRedesignTitle, description: enRedesignDescription, inLanguage: "en", mainEntityOfPage: ORIGIN + EN_PATHS.redesign, datePublished: "2026-11-29", dateModified: "@@UPDATED@@", image: `${ORIGIN}/redesign/after-en-1440.webp`, author: { "@type": "Organization", "@id": `${ORIGIN}/#org`, name: "tasteux", url: ORIGIN + "/" } },
    breadcrumbs(EN_PATHS.redesign, "Case study", true),
  ] }, "Case study", enRedesignBody()));
  // SaaS 落地页示范（阅读页；示范项目，不是客户作品）：中英两页互为 hreflang，和改版实录、定制页互相内链。示范文件在 site/cases/tallyrow/（noindex，不进 sitemap）。
  const saasTitle = "示范：用 Style Mix 改一个开源 SaaS 落地页";
  const saasDescription = "示范项目，不是客户作品：拿 MIT 许可的开源 SaaS 落地页模板，按 $300 风格方案的步骤走一遍 Style Mix。为什么配包豪斯 × 点彩派、DESIGN.md 和提示词、改前改后的桌面与手机截图，以及每一步交付的文件。";
  await fs.mkdir(path.join(output, SAAS), { recursive: true });
  await publish(path.join(output, SAAS, "index.html"), page(template, { title: `${saasTitle}｜tasteux Style Mix`, description: saasDescription, updated: true, url: SAAS, alt: { zh: SAAS, en: EN_PATHS.saas }, article: true, reading: true, image: "pointillism", imageAlt: "点彩派风格的 AI 生成示意图", graph: [
    { "@type": "Article", headline: saasTitle, description: saasDescription, inLanguage: "zh-CN", mainEntityOfPage: ORIGIN + SAAS, datePublished: "2026-12-13", dateModified: "@@UPDATED@@", image: `${ORIGIN}/redesign/saas-after-1440.webp`, author: { "@type": "Organization", "@id": `${ORIGIN}/#org`, name: "tasteux", url: ORIGIN + "/" } },
    breadcrumbs(SAAS, "SaaS 落地页示范"),
  ] }, "SaaS 落地页示范", saasBody()));
  const enSaasTitle = "Restyling an open-source SaaS landing page with Style Mix";
  const enSaasDescription = "A demo project, not client work: an MIT-licensed SaaS landing page template taken through the Style Mix steps of a $300 style brief. Why Bauhaus × Pointillism, the DESIGN.md and prompts, before and after on desktop and phone, and every file delivered.";
  await enPage(EN_PATHS.saas, page(template, { title: `${enSaasTitle} | tasteux`, description: enSaasDescription, updated: true, url: EN_PATHS.saas, en: true, alt: { zh: SAAS, en: EN_PATHS.saas }, article: true, reading: true, image: "pointillism", imageAlt: "AI-generated style study inspired by Pointillism", graph: [
    { "@type": "Article", headline: enSaasTitle, description: enSaasDescription, inLanguage: "en", mainEntityOfPage: ORIGIN + EN_PATHS.saas, datePublished: "2026-12-13", dateModified: "@@UPDATED@@", image: `${ORIGIN}/redesign/saas-after-1440.webp`, author: { "@type": "Organization", "@id": `${ORIGIN}/#org`, name: "tasteux", url: ORIGIN + "/" } },
    breadcrumbs(EN_PATHS.saas, "SaaS page demo", true),
  ] }, "SaaS page demo", enSaasBody()));
  // 英文对比页（只有英文版：hreflang 只写 en 和 x-default，不进中文导航；viki 同意按草稿上线）。
  const comparedTitle = "Claude design skill comparison: Style Mix vs Impeccable vs Hallmark | tasteux";
  const comparedDescription = "Which design skill to install for Claude Code, Codex or Cursor: Style Mix vs Impeccable, Taste Skill, Hallmark and frontend-design \u2014 what each gives the agent, checks, cost and fit.";
  await enPage(EN_PATHS.compared, page(template, { title: comparedTitle, description: comparedDescription, url: EN_PATHS.compared, en: true, alt: { zh: null, en: EN_PATHS.compared }, article: true, reading: true, imageAlt: "AI-generated style study inspired by Fauvism", graph: [
    { "@type": "Article", headline: "Which Claude design skill should you install?", description: comparedDescription, inLanguage: "en", mainEntityOfPage: ORIGIN + EN_PATHS.compared, datePublished: COMPARED_PUBLISHED, dateModified: "@@UPDATED@@", image: `${ORIGIN}/img/fauvism.jpg`, author: { "@type": "Person", name: "Mia" }, publisher: { "@type": "Organization", "@id": `${ORIGIN}/#org`, name: "tasteux", url: ORIGIN + "/" } },
    breadcrumbs(EN_PATHS.compared, "Design skills compared", true),
  ] }, "Design skills compared", enComparedBody()));
  // 英文 skill 指南页（哥飞体检 2026-12-13，viki 同意）：只有英文版，hreflang 规则同对比页。
  for (const [url, title, headline, description, crumb, body] of [
    [EN_PATHS.impeccable, "Impeccable skill: what it does and how to install it | tasteux", "Impeccable skill: what it does and how to install it", "The Impeccable design skill for Claude Code, Codex and Copilot: its 24 commands, critique and audit, the no-LLM slop detector, how to install it, and how to pair it with Style Mix.", "Impeccable skill", enImpeccableBody()],
    [EN_PATHS.taste, "Taste Skill for Claude: what it does and how to install it | tasteux", "Taste Skill: what it does and how to install it in Claude Code", "Taste Skill (design-taste-frontend) for Claude Code and Codex: how it builds company websites, how to install it, what it needs, and when to use Style Mix instead.", "Taste Skill", enTasteBody()],
  ]) {
    await enPage(url, page(template, { title, description, url, en: true, alt: { zh: null, en: url }, article: true, reading: true, imageAlt: "AI-generated style study inspired by Fauvism", graph: [
      { "@type": "Article", headline, description, inLanguage: "en", mainEntityOfPage: ORIGIN + url, datePublished: SKILL_GUIDES_PUBLISHED, dateModified: "@@UPDATED@@", image: `${ORIGIN}/img/fauvism.jpg`, author: { "@type": "Person", name: "Mia" }, publisher: { "@type": "Organization", "@id": `${ORIGIN}/#org`, name: "tasteux", url: ORIGIN + "/" } },
      breadcrumbs(url, crumb, true),
    ] }, crumb, body));
  }
  // 信任页（AdSense 预检 2026-12-12）：联系、条款中英两版互为 hreflang；图片来源只有英文版（同对比页，hreflang 只写 en 和 x-default）。
  const contactDescription = "怎样联系 tasteux：私下的事发邮件到 hello@tasteux.com，公开的建议、bug 和流派数据纠错在 GitHub Issues 提单，定制询价看定制页。两个工作日内回复。";
  await fs.mkdir(path.join(output, "zh/contact"), { recursive: true });
  await publish(path.join(output, "zh/contact/index.html"), page(template, { title: "联系我们｜tasteux Style Mix", description: contactDescription, url: CONTACT, alt: { zh: CONTACT, en: EN_PATHS.contact }, reading: true, graph: [
    { "@type": "ContactPage", name: "联系 tasteux", description: contactDescription, inLanguage: "zh-CN", url: ORIGIN + CONTACT, mainEntity: { "@id": `${ORIGIN}/#org` } },
    breadcrumbs(CONTACT, "联系"),
  ] }, "联系", contactBody()));
  const enContactDescription = "How to reach tasteux: email hello@tasteux.com for anything private, open a GitHub issue for suggestions, bugs and data corrections, and see Commissions for paid work. We reply within two working days.";
  await enPage(EN_PATHS.contact, page(template, { title: "Contact tasteux | tasteux", description: enContactDescription, url: EN_PATHS.contact, en: true, alt: { zh: CONTACT, en: EN_PATHS.contact }, reading: true, graph: [
    { "@type": "ContactPage", name: "Contact tasteux", description: enContactDescription, inLanguage: "en", url: ORIGIN + EN_PATHS.contact, mainEntity: { "@id": `${ORIGIN}/#org` } },
    breadcrumbs(EN_PATHS.contact, "Contact", true),
  ] }, "Contact", enContactBody(INQUIRY)));
  const termsDescription = "tasteux.com 和流派混合的使用条款：免费工具与 MIT 源码、导出文件归你使用、原作与字体的授权、广告，以及定制服务的交付、付款、修改和退款规则。";
  await fs.mkdir(path.join(output, "zh/terms"), { recursive: true });
  await publish(path.join(output, "zh/terms/index.html"), page(template, { title: "使用条款｜tasteux Style Mix", description: termsDescription, updated: true, url: TERMS, alt: { zh: TERMS, en: EN_PATHS.terms }, reading: true, graph: [
    { "@type": "WebPage", name: "使用条款", description: termsDescription, inLanguage: "zh-CN", url: ORIGIN + TERMS, dateModified: UPDATED },
    breadcrumbs(TERMS, "使用条款"),
  ] }, "使用条款", termsBody()));
  const enTermsDescription = "Terms of use for tasteux.com and Style Mix: free tools and MIT source, what you can do with exports, artwork and font licenses, ads, and delivery, payment, revision and refund rules for commissions.";
  await enPage(EN_PATHS.terms, page(template, { title: "Terms of use | tasteux", description: enTermsDescription, updated: true, url: EN_PATHS.terms, en: true, alt: { zh: TERMS, en: EN_PATHS.terms }, reading: true, graph: [
    { "@type": "WebPage", name: "Terms of use", description: enTermsDescription, inLanguage: "en", url: ORIGIN + EN_PATHS.terms, dateModified: UPDATED },
    breadcrumbs(EN_PATHS.terms, "Terms of use", true),
  ] }, "Terms of use", enTermsBody()));
  const fontFamilies = [...new Set([...template.matchAll(/fonts\.googleapis\.com\/css2\?([^"]+)"/g)].flatMap((m) => [...m[1].matchAll(/family=([^:&]+)/g)].map((f) => decodeURIComponent(f[1]).replace(/\+/g, " "))).concat(data.schools.filter(isStructure).flatMap((x) => [x.structure.type.display.family, x.structure.type.body.family])))].sort();
  const creditsDescription = "Every artwork, illustration and font on tasteux.com in one list: artist, year, museum source and license for the public-domain originals, plus how the AI-generated style studies and Google Fonts are used.";
  await enPage(EN_PATHS.credits, page(template, { title: "Image credits and licenses | tasteux", description: creditsDescription, updated: true, url: EN_PATHS.credits, en: true, alt: { zh: null, en: EN_PATHS.credits }, reading: true, graph: [
    { "@type": "WebPage", name: "Image credits and licenses", description: creditsDescription, inLanguage: "en", url: ORIGIN + EN_PATHS.credits, dateModified: UPDATED },
    breadcrumbs(EN_PATHS.credits, "Image credits", true),
  ] }, "Image credits", enCreditsBody(enSchools, art, fontFamilies)));
  const ids = data.schools.map((s) => s.id);
  const pages = [EN, HOME, ...ids.map(schoolPath), GUIDE, REDESIGN, SAAS, ABOUT, PRIVACY, CUSTOM, CONTACT, TERMS, ...ids.map(EN_PATHS.school), EN_PATHS.guide, EN_PATHS.redesign, EN_PATHS.saas, EN_PATHS.compared, EN_PATHS.impeccable, EN_PATHS.taste, EN_PATHS.about, EN_PATHS.privacy, EN_PATHS.custom, EN_PATHS.contact, EN_PATHS.terms, EN_PATHS.credits];
  await fs.writeFile(path.join(output, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((url) => `  <url><loc>${ORIGIN}${url}</loc><lastmod>${dates[url].date}</lastmod></url>`).join("\n")}\n</urlset>\n`);
  await fs.writeFile(path.join(output, "llms.txt"), `# Style Mix by tasteux（流派混合）

> Pair two art movements into one web design system: one movement builds the structure (layout, type, motion), the other dresses the surface (color, texture, motifs). Neither side gets watered down, and the same pair yields the exact same design system every time, complete with DESIGN.md, a coding prompt, and an image prompt for illustrations. Also available as an agent skill: \`npx skills add tokensflow/tasteux\`.
>
> 把两个艺术流派混成一套网页设计系统：一副骨架管版式、字体与动效，一层表皮给色彩、肌理与母题。两边各管各的，不折中、不拼凑，同一组搭配每次结果都一样。中文版在 /zh/。

${data.schools.length} movements in the library, ${data.schools.filter(isStructure).length} with their own layout structure. English site: ${ORIGIN}${EN} · 中文：${ORIGIN}${HOME}

## English
- [Style Mix in English](${ORIGIN}${EN}): interactive mixer for pairing movement structure and surface, 24-movement catalog, and agent skill setup
- [Guide: How to turn art movements into web design systems and AI prompts](${ORIGIN}${EN_PATHS.guide})
- [Case study: Redesigning tasteux.com with Style Mix](${ORIGIN}${EN_PATHS.redesign}): how we scrapped our first draft, studied 20 museum originals, built Constructivism × Ukiyo-e and later Art Deco × Surrealism, and audited every round with check.mjs
- [Demo: Restyling an open-source SaaS landing page with Style Mix](${ORIGIN}${EN_PATHS.saas}): a demo project, not client work. An MIT-licensed landing page template restyled as Bauhaus × Pointillism, with the DESIGN.md, prompts, before and after screenshots and check reports from each step
- [Which Claude design skill should you install?](${ORIGIN}${EN_PATHS.compared}): Style Mix vs Impeccable, Taste Skill, Hallmark and frontend-design \u2014 what each gives the agent, whether it checks the output, cost and fit
- [Impeccable skill: what it does and how to install it](${ORIGIN}${EN_PATHS.impeccable}): commands, critique and audit, the slop detector, install options, and pairing with Style Mix
- [Taste Skill: what it does and how to install it in Claude Code](${ORIGIN}${EN_PATHS.taste}): how it builds company websites, install commands, requirements, and when to use Style Mix instead
${data.schools.map((x) => `- [${x.en} web design](${ORIGIN}${EN_PATHS.school(x.id)}): ${enSchoolNotes[x.id]?.lede ?? localize(x, "en").essence} Hex palette, Google Fonts and an image prompt.`).join("\n")}
- [About tasteux and Style Mix](${ORIGIN}${EN_PATHS.about}): who makes it, where the rules and public-domain originals come from, and how to reach us
- [Privacy policy](${ORIGIN}${EN_PATHS.privacy}): previews and exports generated in the browser, anonymous action counts, Cloudflare hosting, Google Fonts, and AdSense consent
- [Commissions](${ORIGIN}${EN_PATHS.custom}): a custom style brief ($300) or a finished homepage ($1,200) built from two art movements; inquiries via GitHub Issues
- [Contact](${ORIGIN}${EN_PATHS.contact}): email ${EMAIL} for anything private, GitHub Issues for public feedback
- [Terms of use](${ORIGIN}${EN_PATHS.terms}): free tools under MIT, exports, artwork and font licenses, ads, and commission rules
- [Image credits and licenses](${ORIGIN}${EN_PATHS.credits}): artist, year, source and license for every public-domain original, plus AI-generated studies and fonts

## Skill
- [SKILL.md](${ORIGIN}/skill/SKILL.md): skill entry point and workflow
- [mixing.md](${ORIGIN}/skill/references/mixing.md): how structure and surface divide the work (in Chinese)
- [format.md](${ORIGIN}/skill/references/format.md): DESIGN.md specification
- [schools.json](${ORIGIN}/skill/schools.json): palettes, typography, layout rules, and public-domain originals for all 24 movements (bilingual)

## 中文 · 教程与实录
- [流派混合中文版](${ORIGIN}${HOME}): 中文工作台、24 个流派图鉴和 Agent 技能安装
- [${GUIDE_TITLE}](${ORIGIN}${GUIDE})
- [tasteux.com 改版实录](${ORIGIN}${REDESIGN}): 推翻最初的“极简 × 水墨”，先看二十件馆藏原作，落地“构成主义 × 浮世绘”与“装饰艺术 × 超现实主义”的全过程
- [示范：用 Style Mix 改一个开源 SaaS 落地页](${ORIGIN}${SAAS}): 示范项目、不是客户作品；MIT 许可的落地页模板改成“包豪斯 × 点彩派”，附每一步的 DESIGN.md、提示词、改前改后截图和检查报告

## 关于与服务
- [关于 tasteux 和流派混合](${ORIGIN}${ABOUT}): 维护者 tokensflow、流派规则与公有领域原作来历、GitHub Issues 联系方式
- [隐私政策](${ORIGIN}${PRIVACY}): 预览和导出文件本地生成不上传、部分操作发匿名计数、Cloudflare 托管、Google Fonts 字体与 AdSense 广告说明
- [定制服务](${ORIGIN}${CUSTOM}): 挑两个艺术流派替你的产品定风格，风格方案 $300、首页落地 $1,200，每月两单
- [联系我们](${ORIGIN}${CONTACT}): 私下的事发邮件到 ${EMAIL}，公开反馈在 GitHub Issues 提单
- [使用条款](${ORIGIN}${TERMS}): 免费工具与 MIT 源码、导出文件、原作与字体授权、广告与定制服务规则

## 流派用法笔记
${data.schools.map((x) => `- [${x.name}网页设计](${ORIGIN}${schoolPath(x.id)}): ${schoolNotes[x.id]?.lede ?? x.essence}`).join("\n")}
`);
  await fs.writeFile(path.join(output, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);
  if (ADSENSE_CLIENT) await fs.writeFile(path.join(output, "ads.txt"), `google.com, ${ADSENSE_CLIENT.replace(/^ca-/, "")}, DIRECT, f08c47fec0942fa0\n`);
  // 旧的 /site/ 路径一跳直达最终网址（不经过 /index.html 再 307），Search Console 不会看到重定向链。
  // 英文从 /en/ 搬到根目录（2026-12-09）：旧英文地址一跳到新地址。旧中文地址现在就是对应的英文页，没法再跳；中文页的 hreflang 指向 /zh/。
  await fs.writeFile(path.join(output, "_redirects"), "/site / 301\n/site/ / 301\n/site/index.html / 301\n/site/* /:splat 301\n/en / 301\n/en/ / 301\n/en/index.html / 301\n/en/* /:splat 301\n");
  return pages;
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  const output = path.resolve(process.argv[2] ?? path.join(root, ".cache/seo-preview"));
  const pages = await buildSite(output);
  await fs.writeFile(LASTMOD_FILE, JSON.stringify(Object.fromEntries(pages.map((url) => [url, lastBuildDates[url]])), null, 1) + "\n");
  console.log(`已生成 ${pages.length} 个内容页、robots.txt、sitemap.xml 和 llms.txt：${output}`);
}
