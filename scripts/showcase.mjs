// 首屏轮播的四版样板页（/showcase/v1/ … /showcase/v4/）：每版是一对流派混出来的完整英文首页，带它自己的滚动动效。
// 首页轮播用 iframe 嵌入它们并自动慢慢下滚，让各自的动效播出来。页面 noindex，不进 sitemap。
// 来源：v1–v4 大胆预览（viki 确认放进轮播）。
import fs from "node:fs/promises";
import path from "node:path";

let schools = [];
let by = {};

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const ascii = (s) => String(s || "").replace(/[^\x20-\x7e\u00b7\u00c0-\u017f\u2013\u2014\u2018\u2019]/g, "").replace(/\s+/g, " ").trim();

function work(id) {
  const s = by[id];
  const w = s.works[0];
  const page = w.page;
  const coll = page.includes("artic.edu") ? "Art Institute of Chicago" : "Wikimedia Commons";
  const lic = w.license === "CC0" ? "CC0" : "public domain";
  const year = ascii(w.year).replace(/(\d{4})(\d{2})$/, "$1–$2").replace(/(\d{3})(\d{3})$/, "$1–$2");
  return { id, name: s.en, era: ascii(s.i18n.en.era).replace(/(\d{4})(\d{4}|\d{2}s)/, "$1–$2"), artist: ascii(w.artist).replace(/^[·\s]+/, "") || "Unknown artist", title: ascii(w.en), year, coll, lic, page };
}

// <figure data-original> with a caption that links the source; cls styles the frame only.
function figure(id, { cls = "", eager = false, sizes = "(max-width: 700px) 90vw, 40vw", short = false } = {}) {
  const w = work(id);
  const cap = short
    ? `${esc(w.artist)}, <i>${esc(w.title)}</i>, ${esc(w.year)} · <a href="${esc(w.page)}">${esc(w.coll)}, ${esc(w.lic)}</a>`
    : `${esc(w.artist)}, <i>${esc(w.title)}</i>, ${esc(w.year)}. <a href="${esc(w.page)}">${esc(w.coll)}</a>, ${esc(w.lic)}.`;
  return `<figure data-original class="${cls}"><picture><source type="image/webp" srcset="/art/${id}.800.webp"><img src="/art/${id}.jpg" alt="${esc(w.title)} by ${esc(w.artist)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture><figcaption>${cap}</figcaption></figure>`;
}

const structures = () => schools.filter((s) => s.roles.includes("structure")).map((s) => s.id);
const surfaces = () => schools.filter((s) => s.roles.includes("surface")).map((s) => s.id);
const nameOf = (id) => by[id].en;
const essence = (id) => ascii(by[id].i18n.en.essence);
const eraOf = (id) => ascii(by[id].i18n.en.era).replace(/(\d{4})(\d{4}|\d{2}s)/, "$1–$2").replace(/(\d{2}th)(\d{2}th)/, "$1–$2");

const chips = (ids, role, pressed) => ids.map((id) => `<button type="button" class="chip" data-role="${role}" data-id="${id}" aria-pressed="${id === pressed}">${esc(nameOf(id))}</button>`).join("");

const INSTALL = "npx skills add tokensflow/tasteux";

const fonts = (q) => `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?${q}&display=swap">`;

// Shared behaviour: chip picking, the pair readout, copy button, and scroll reveals.
const SCRIPT = `<script>
(() => {
  const pick = { s: null, f: null };
  const out = document.querySelector("[data-pair]");
  document.querySelectorAll(".chip").forEach((b) => {
    if (b.getAttribute("aria-pressed") === "true") pick[b.dataset.role] = b.textContent;
    b.addEventListener("click", () => {
      document.querySelectorAll('.chip[data-role="' + b.dataset.role + '"]').forEach((o) => o.setAttribute("aria-pressed", o === b));
      pick[b.dataset.role] = b.textContent;
      if (out) out.textContent = (pick.s || "Structure") + " × " + (pick.f || "Surface");
    });
  });
  if (out) out.textContent = (pick.s || "Structure") + " × " + (pick.f || "Surface");
  document.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); } catch {}
    const t = b.textContent; b.textContent = "Copied"; setTimeout(() => (b.textContent = t), 1400);
  }));
  // Scroll camera fallback: without CSS scroll-driven animations, pause each animation and seek it with --cp (0..1).
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && !CSS.supports("animation-timeline: view()")) {
    document.documentElement.classList.add("cam-js");
    const hs = [...document.querySelectorAll(".cam-h")], vs = [...document.querySelectorAll("[data-reveal]")];
    let tops = [], hts = [];
    const measure = () => { tops = vs.map((e) => { let y = 0; for (let n = e; n; n = n.offsetParent) y += n.offsetTop; return y; }); hts = vs.map((e) => e.classList.contains("cam-tall") ? 0.6 * innerHeight : 0.45 * (innerHeight + e.offsetHeight)); };
    const c = (v) => Math.min(1, Math.max(0, v)).toFixed(4);
    let q = false;
    const tick = () => { q = false; const vh = innerHeight, y = scrollY;
      hs.forEach((e) => e.style.setProperty("--cp", c(y / (1.1 * vh))));
      vs.forEach((e, i) => e.style.setProperty("--cp", c((y + vh - tops[i]) / hts[i]))); };
    measure(); tick();
    addEventListener("scroll", () => { if (!q) { q = true; requestAnimationFrame(tick); } }, { passive: true });
    addEventListener("resize", () => { measure(); tick(); });
  }
  addEventListener("scroll", () => document.documentElement.style.setProperty("--sy", Math.min(scrollY, 1600)), { passive: true });
})();
</script>`;

const page = ({ title, fontsQ, css, body, texture, level }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${esc(title)} · tasteux Style Mix preview</title>
${fonts(fontsQ)}
<link rel="stylesheet" href="/skill/references/textures.css">
<style>
${css}
/* Scroll camera timelines: .cam-h runs over the first 110vh of page scroll; [data-reveal] runs on its own view
   from entering the viewport until 90% of it is in view (.cam-tall: 60vh of scroll), then holds still. Each version only sets animation-name. */
@media (prefers-reduced-motion: no-preference) {
  .cam-h, [data-reveal] { animation-duration: auto; animation-timing-function: linear; animation-fill-mode: both; }
  @supports (animation-timeline: view()) {
    .cam-h { animation-timeline: scroll(root); animation-range: 0 110vh; }
    [data-reveal] { animation-timeline: view(); animation-range: cover 0% cover 45%; }
    .cam-tall { animation-range: cover 0vh cover 60vh; }
  }
  .cam-js .cam-h, .cam-js [data-reveal] { animation-duration: 1s; animation-delay: calc(var(--cp, 0) * -1s); animation-play-state: paused; }
}
</style>
</head>
<body>
<div class="texture" data-texture="${texture}" aria-hidden="true"></div>
${body}
${SCRIPT}
</body>
</html>
`;

const MIXER = "/en/#mixer";
const H1 = ["Two art movements,", "one web design system."];
const LEDE = "One movement sets the structure—layout, type, and motion. The other sets the surface—color, texture, and motifs. Fixed rules, no averaging: the same pairing produces the same system every time.";
const nav = (cls = "") => `<header class="top ${cls}"><a class="logo" href="#top">tasteux <span>Style Mix</span></a><nav aria-label="Main"><a href="#mix">Mix</a><a href="#catalog">Catalog</a><a href="#install">Install</a></nav></header>`;
const install = (btn = "Copy") => `<div class="install" id="install"><code>${esc(INSTALL)}</code><button type="button" class="copy" data-copy="${esc(INSTALL)}">${btn}</button></div>`;
const card = (id, extra = "") => `<article class="card" data-reveal ${extra}>${figure(id, { cls: "thumb", short: true, sizes: "(max-width: 700px) 80vw, 22vw" })}<h3>${esc(nameOf(id))}</h3><p class="era">${esc(eraOf(id))}</p><p class="ess">${esc(essence(id))}</p></article>`;

const BASE = `
*,*::before,*::after{box-sizing:border-box}
html{scroll-behavior:smooth}
html{overflow-x:clip}
body{margin:0;background:var(--bg);color:var(--ink);overflow-x:clip;-webkit-font-smoothing:antialiased}
main,header.top,footer{position:relative;z-index:1}
a{color:inherit}
img{display:block;width:100%;height:auto}
figure{margin:0}
figcaption a{display:inline-flex;align-items:center;min-height:32px}
button{font:inherit;color:inherit;cursor:pointer}
:focus-visible{outline:2px solid var(--ink);outline-offset:3px}
.chip{min-height:36px}
.top nav a,.logo{display:inline-flex;align-items:center;justify-content:center;min-height:36px;min-width:32px}
@media (prefers-reduced-motion: reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}[data-reveal]{transform:none!important}}
`;

// ───────────────────────── V1 Suprematism × Baroque
const v1 = {
  slug: "v1", title: "Suprematism × Baroque", texture: "vignette",
  fontsQ: "family=Unbounded:wght@700&family=PT+Sans:wght@400;700",
  css: `
:root{--bg:oklch(0.16 0.015 50);--surface:oklch(0.22 0.025 45);--ink:oklch(0.92 0.03 80);--muted:oklch(0.74 0.04 75);--line:oklch(0.62 0.1 75);--accent:oklch(0.45 0.15 25);--on-accent:oklch(0.95 0.02 80);--accent2:oklch(0.72 0.12 78);--accent3:oklch(0.68 0.07 50);--tex-level:.3;--ease:cubic-bezier(0.16,1,0.3,1)}
${BASE}
body{font:400 17px/1.6 "PT Sans",sans-serif}
h1,h2,h3,.logo,.readout,.num{font-family:"Unbounded",sans-serif;font-weight:700;text-transform:uppercase;letter-spacing:-.01em}
.top{display:flex;justify-content:space-between;align-items:center;padding:28px 6vw}
.logo{text-decoration:none;font-size:15px;letter-spacing:.02em}.logo span{color:var(--muted);font-family:"PT Sans";text-transform:none;font-weight:400;margin-left:6px}
.top nav{display:flex;gap:32px;font-size:14px;letter-spacing:.12em;text-transform:uppercase}
.top nav a{text-decoration:none;position:relative}.top nav a::after{content:"";position:absolute;left:0;right:0;bottom:4px;height:2px;background:var(--accent2);transform:scaleX(0);transform-origin:left;transition:transform 400ms var(--ease)}.top nav a:hover::after{transform:none}
.stage{position:relative;min-height:calc(100vh - 92px);padding:6vh 6vw 14vh;overflow:clip}
.slab,.bar,.sq{position:absolute;pointer-events:none;transition:transform 400ms var(--ease)}
.slab{width:19vw;height:150vh;left:51vw;top:-30vh;background:var(--accent);transform:translateY(calc(var(--sy,0) * -0.12px)) rotate(28deg)}
.bar.b1{width:5px;height:120vh;left:72vw;top:-12vh;background:var(--accent2);transform:translateY(calc(var(--sy,0) * -0.2px)) rotate(28deg)}
.bar.b2{width:2px;height:60vh;left:44vw;top:-6vh;background:var(--line);transform:rotate(28deg)}
.bar.b3{width:30vw;height:3px;left:44vw;top:96vh;background:var(--accent2);transform:rotate(28deg)}
.sq{width:56px;height:56px;left:84vw;top:12vh;background:var(--accent3)}
.copy-col{position:relative;z-index:2;max-width:760px}
.kicker{font-size:13px;letter-spacing:.24em;text-transform:uppercase;color:var(--accent2);margin:0 0 28px}
h1{font-size:clamp(38px,6.6vw,104px);line-height:.96;margin:0 0 36px}
h1 span{display:block}h1 span+span{padding-left:1.1em}
.lede{max-width:26em;color:var(--muted);font-size:19px;margin:0 0 40px}
.cta{display:inline-flex;align-items:center;gap:18px;min-height:56px;padding:0 30px;background:var(--accent);color:var(--on-accent);text-decoration:none;font:700 15px "Unbounded";text-transform:uppercase;letter-spacing:.06em;transition:transform 400ms var(--ease)}
.cta:hover{transform:translate(6px,-10px) rotate(-2deg)}.cta:active{transform:translate(2px,-2px) scale(.98)}
.install{display:flex;align-items:center;gap:16px;margin-top:28px;font-size:15px}
.install code{font:400 15px "PT Sans";color:var(--ink);border-bottom:2px solid var(--accent2);padding-bottom:4px}
.copy{background:none;border:0;padding:0 2px;min-height:36px;font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:var(--accent2)}
.hero-art{position:absolute;z-index:2;right:7vw;top:8vh;width:min(30vw,440px);transform:translateY(calc(var(--sy,0) * 0.08px))}
.hero-art figcaption{font-size:13px;color:var(--muted);padding-top:12px;max-width:30em;background:var(--bg)}
.bench{position:relative;padding:14vh 6vw 10vh}
.bench h2{font-size:clamp(28px,4vw,56px);margin:0 0 8px}
.bench .sub{color:var(--muted);margin:0 0 9vh;max-width:36em}
.step{position:relative;display:grid;grid-template-columns:120px 1fr;gap:32px;align-items:start;margin-bottom:8vh}
.step:nth-of-type(2){margin-left:9vw}.step:nth-of-type(3){margin-left:18vw}
.num{font-size:84px;line-height:.8;color:var(--accent2)}
.step h3{font-size:18px;margin:6px 0 4px}.step p{margin:0 0 18px;color:var(--muted)}
.chips{display:flex;flex-wrap:wrap;gap:6px 22px}
.chip{background:none;border:0;padding:4px 0;font-size:17px;position:relative;transition:transform 400ms var(--ease)}
.chip::after{content:"";position:absolute;left:0;right:0;bottom:2px;height:2px;background:var(--line);transition:height 400ms var(--ease)}
.chip:hover{transform:translateY(-3px) rotate(-1.5deg)}
.chip[aria-pressed="true"]{background:var(--accent);color:var(--on-accent);padding:4px 12px}.chip[aria-pressed="true"]::after{height:0}
.readout{font-size:clamp(24px,3.4vw,48px);margin:0 0 24px;line-height:1.05}
.link2{text-decoration:none;font-weight:700;border-bottom:2px solid var(--accent2);padding-bottom:4px;display:inline-flex;min-height:36px;align-items:center}
.cat{position:relative;padding:12vh 6vw 18vh}
.cat h2{font-size:clamp(28px,4vw,56px);margin:0 0 10vh}
.cat h2 small{display:block;font:400 15px "PT Sans";letter-spacing:.24em;color:var(--accent2);margin-bottom:16px}
.cards{display:flex;flex-direction:column;gap:7vh}
.card{display:grid;grid-template-columns:minmax(160px,260px) 1fr;gap:36px;align-items:end;max-width:760px;background:var(--surface);padding:24px;transition:transform 400ms var(--ease)}
.card:nth-child(2){margin-left:12vw}.card:nth-child(3){margin-left:24vw}.card:nth-child(4){margin-left:36vw}
.card:hover{transform:translate(8px,-12px) rotate(-1deg)}
.card figcaption{font-size:12px;color:var(--muted);margin-top:8px}
.card h3{font-size:22px;margin:0 0 4px}.era{color:var(--accent2);font-size:13px;letter-spacing:.14em;text-transform:uppercase;margin:0 0 12px}.ess{margin:0;color:var(--muted)}
@media (prefers-reduced-motion: no-preference){
 .copy-col.cam-h{animation-name:v1-copy}.slab.cam-h{animation-name:v1-slab}.hero-art.cam-h{animation-name:v1-art}
 .step[data-reveal]{animation-name:v1-in}.card[data-reveal]{animation-name:v1-card}
}
@keyframes v1-copy{to{translate:calc(.47*40vh) calc(-.88*40vh);opacity:0}}
@keyframes v1-slab{to{translate:calc(.47*70vh) calc(-.88*70vh)}}
@keyframes v1-art{to{translate:calc(-.47*24vh) calc(.88*24vh)}}
@keyframes v1-in{from{translate:calc(-.47*45vh) calc(.88*45vh);opacity:0}to{translate:0 0;opacity:1}}
@keyframes v1-card{from{translate:calc(-.47*60vh) calc(.88*60vh)}to{translate:0 0}}
footer{padding:6vh 6vw;color:var(--muted);font-size:14px}
@media (max-width:760px){
 .top{padding:20px 22px}.top nav{gap:16px}.logo span{display:none}
 .stage{padding:4vh 22px 8vh;min-height:auto}
 .slab{width:28vw;left:70vw;top:-16vh;height:50vh}.bar.b1{left:94vw;height:44vh}.bar.b2,.sq{display:none}.bar.b3{display:none}.sq{left:78vw;top:4vh;width:36px;height:36px}
 h1{font-size:clamp(30px,9.6vw,44px)}h1 span+span{padding-left:0}
 .lede{font-size:17px}
 .hero-art{position:relative;right:auto;top:auto;width:78%;margin:56px 0 0 auto;transform:none}
 .step{grid-template-columns:1fr;gap:4px}.step:nth-of-type(n){margin-left:0}.num{font-size:52px}
 .card{grid-template-columns:1fr;gap:16px}.card:nth-child(n){margin-left:0}.card:nth-child(even){margin-left:10vw}
}`,
  body: () => `${nav()}
<main id="top">
<section class="stage" aria-labelledby="h">
 <div class="slab cam-h" aria-hidden="true"></div><div class="bar b1" aria-hidden="true"></div><div class="bar b2" aria-hidden="true"></div><div class="bar b3" aria-hidden="true"></div><div class="sq" aria-hidden="true"></div>
 <div class="copy-col cam-h">
  <p class="kicker">Web design style &amp; AI prompt generator</p>
  <h1 id="h"><span>${H1[0]}</span><span>${H1[1]}</span></h1>
  <p class="lede">${LEDE}</p>
  <a class="cta" href="#mix">Mix your own style <svg class="icon" viewBox="0 0 16 16" width="18" height="18" aria-hidden="true" focusable="false"><path d="M4.5 4.5l7 7M11.5 6v5.5H6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></svg></a>
  ${install()}
 </div>
 ${figure("baroque", { cls: "hero-art cam-h", eager: true })}
</section>
<section class="bench" id="mix" aria-labelledby="mh">
 <h2 id="mh">The workbench</h2><p class="sub">Structure governs layout, type, and motion; surface governs color, texture, and imagery.</p>
 <div class="step" data-reveal><span class="num" aria-hidden="true">1</span><div><h3>Pick a structure</h3><p>layout · type · motion</p><div class="chips">${chips(structures(), "s", "suprematism")}</div></div></div>
 <div class="step" data-reveal><span class="num" aria-hidden="true">2</span><div><h3>Pick a surface</h3><p>color · texture · imagery</p><div class="chips">${chips(surfaces(), "f", "baroque")}</div></div></div>
 <div class="step" data-reveal><span class="num" aria-hidden="true">3</span><div><p class="readout" data-pair></p><a class="link2" href="${MIXER}">Open the full mixer →</a></div></div>
</section>
<section class="cat" id="catalog" aria-labelledby="ch">
 <h2 id="ch"><small>Catalog</small>24 art movements</h2>
 <div class="cards">${["suprematism", "baroque", "constructivism", "expressionism"].map((id) => card(id)).join("")}</div>
</section>
</main>
<footer>tasteux Style Mix — preview v1 · Suprematism × Baroque</footer>`,
};

// ───────────────────────── V2 Futurism × Expressionism
const v2 = {
  slug: "v2", title: "Futurism × Expressionism", texture: "gouge",
  fontsQ: "family=Saira+Extra+Condensed:wght@800&family=Saira:wght@400;600",
  css: `
:root{--bg:oklch(0.92 0.04 95);--surface:oklch(0.85 0.08 120);--ink:oklch(0.17 0.02 300);--muted:oklch(0.38 0.05 300);--line:oklch(0.17 0.02 300);--accent:oklch(0.5 0.2 25);--on-accent:oklch(0.98 0.01 95);--accent2:oklch(0.45 0.15 290);--accent3:oklch(0.7 0.16 60);--tex-level:.5;--ease:cubic-bezier(0.2,0.9,0.1,1)}
${BASE}
body{font:400 17px/1.55 "Saira",sans-serif}
h1,h2,h3,.logo,.num,.readout{font-family:"Saira Extra Condensed",sans-serif;font-weight:800;text-transform:uppercase;letter-spacing:0}
.top{display:flex;justify-content:space-between;align-items:center;padding:18px 4vw}
.logo{text-decoration:none;font-size:30px;line-height:1}.logo span{font:600 13px "Saira";letter-spacing:.2em;margin-left:10px;color:var(--muted)}
.top nav{display:flex;gap:6px}
.top nav a{text-decoration:none;font-weight:600;font-size:14px;letter-spacing:.14em;text-transform:uppercase;padding:0 16px;transform:skewX(-12deg);transition:background 180ms var(--ease),color 180ms var(--ease)}
.top nav a:hover{background:var(--ink);color:var(--bg)}
.hero{position:relative;padding:3vh 4vw 16vh;overflow:clip}
.rays{position:absolute;left:0;top:0;width:100%;height:1000px;pointer-events:none;transform-origin:100% 44%}
.rays line{stroke:var(--line);stroke-width:1}
h1{position:relative;font-size:clamp(68px,12.4vw,200px);line-height:.82;margin:0;z-index:2}
h1 .row{display:block;position:relative;white-space:nowrap}
h1 .row:nth-child(2){padding-left:.9em;color:var(--accent)}
h1 .ghost{position:absolute;inset:0;color:transparent;-webkit-text-stroke:1.5px var(--line);pointer-events:none}
h1 .g1{transform:translateX(-.08em);opacity:.55}h1 .g2{transform:translateX(-.17em);opacity:.28}h1 .g3{transform:translateX(-.28em);opacity:.12}
h1 .row:nth-child(2) .ghost{-webkit-text-stroke-color:var(--accent)}
.below{position:relative;z-index:2;display:grid;grid-template-columns:1fr minmax(260px,420px);gap:6vw;align-items:start;margin-top:6vh}
.lede{font-size:20px;max-width:30em;margin:0 0 36px;font-weight:400}
.lede b{font-weight:600}
.btns{display:flex;flex-wrap:wrap;gap:20px;align-items:center}
.cta,.cta2{position:relative;display:inline-flex;align-items:center;min-height:58px;padding:0 34px;text-decoration:none;font:800 24px "Saira Extra Condensed";text-transform:uppercase;letter-spacing:.04em;transform:skewX(-12deg);transition:transform 180ms var(--ease)}
.cta>span,.cta2>span{display:inline-block;transform:skewX(12deg)}
.cta{background:var(--accent);color:var(--on-accent)}
.cta2{background:var(--ink);color:var(--bg)}
.cta::before,.cta::after{content:"";position:absolute;inset:0;background:var(--accent);z-index:-1;transition:transform 180ms var(--ease),opacity 180ms var(--ease);opacity:0}
.cta:hover::before{transform:translateX(14px);opacity:.45}.cta:hover::after{transform:translateX(28px);opacity:.2}
.cta:hover{transform:skewX(-12deg) translateX(-4px)}.cta:active{transform:skewX(-12deg) translateX(2px) scale(.98)}
.install{display:flex;align-items:center;gap:0;margin-top:26px;max-width:max-content}
.install code{font:600 15px "Saira";background:var(--ink);color:var(--bg);padding:12px 18px}
.copy{border:0;background:var(--accent3);color:var(--ink);font-weight:600;min-height:46px;padding:0 18px;letter-spacing:.12em;text-transform:uppercase;font-size:13px}
.copy:hover{background:var(--ink);color:var(--accent3)}
.hero-art{position:relative}
.hero-art::before{content:"";position:absolute;left:-28px;top:22px;right:28px;bottom:58px;background:var(--accent2);transform:skewX(-12deg);z-index:-1}
.hero-art figcaption{font-size:13px;color:var(--muted);margin-top:10px}
.slant{position:relative;background:var(--surface);clip-path:polygon(0 7vw,100% 0,100% calc(100% - 7vw),0 100%);padding:14vw 4vw 14vw;margin-top:-6vw}
.slant h2{font-size:clamp(56px,8vw,128px);line-height:.85;margin:0}
.slant .sub{max-width:34em;margin:16px 0 7vh;font-weight:600}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:3vw;align-items:end}
.step:nth-child(1){margin-top:10vh}.step:nth-child(2){margin-top:4vh}
.num{font-size:120px;line-height:.75;color:transparent;-webkit-text-stroke:2px var(--ink);display:block;margin-bottom:12px}
.step h3{font-size:34px;margin:0 0 12px;line-height:1}
.chips{display:flex;flex-wrap:wrap;gap:6px}
.chip{border:0;background:var(--bg);font-weight:600;font-size:14px;padding:0 12px;transform:skewX(-12deg);transition:transform 180ms var(--ease),background 180ms var(--ease)}
.chip:hover{transform:skewX(-12deg) translateX(4px)}
.chip[aria-pressed="true"]{background:var(--ink);color:var(--bg)}
.readout{font-size:clamp(40px,4.6vw,76px);line-height:.9;margin:0 0 20px}
.cat{position:relative;padding:12vh 4vw 20vh}
.cat h2{font-size:clamp(56px,8vw,128px);line-height:.85;margin:0 0 6vh}
.cat h2 small{display:block;font:600 14px "Saira";letter-spacing:.24em;color:var(--muted);margin-bottom:12px}
.cards{display:grid;grid-template-columns:1.4fr 1.1fr .9fr .7fr;gap:2vw;align-items:end}
.card{transition:transform 180ms var(--ease)}
.card:nth-child(1){margin-top:12vh}.card:nth-child(2){margin-top:7vh}.card:nth-child(3){margin-top:3vh}
.card:hover{translate:10px -10px}
.card h3{font-size:44px;line-height:.9;margin:14px 0 2px}.card:nth-child(3) h3{font-size:32px}.card:nth-child(4) h3{font-size:24px}
.card figcaption{font-size:12px;color:var(--muted);margin-top:6px}
.era{font-weight:600;font-size:13px;letter-spacing:.14em;text-transform:uppercase;margin:0 0 8px;color:var(--accent2)}.ess{margin:0;font-size:15px}
.card:nth-child(4) .ess{display:none}
@media (prefers-reduced-motion: no-preference){
 h1 .row.cam-h{animation-name:v2-row}h1 .g1.cam-h{animation-name:v2-g1}h1 .g2.cam-h{animation-name:v2-g2}h1 .g3.cam-h{animation-name:v2-g3}
 .below.cam-h{animation-name:v2-below}.rays.cam-h{animation-name:v2-rays}
 [data-reveal]{animation-name:v2-dash}
}
@keyframes v2-row{to{translate:55vw 0}}
@keyframes v2-g1{to{translate:-6vw 0}}@keyframes v2-g2{to{translate:-13vw 0}}@keyframes v2-g3{to{translate:-21vw 0}}
@keyframes v2-below{to{translate:-28vw 0}}@keyframes v2-rays{to{scale:1.6}}
@keyframes v2-dash{0%{transform:translateX(-14vw) skewX(-14deg)}70%{transform:translateX(.8vw) skewX(3deg)}100%{transform:none}}
@supports (animation-timeline: view()){@media (prefers-reduced-motion: no-preference){.step[data-reveal],.card[data-reveal]{animation-range:cover 0% cover 45%}}}
footer{padding:4vh 4vw;font-weight:600;font-size:14px}
@media (max-width:760px){
 .top{padding:14px 16px}.logo span{display:none}.top nav a{padding:0 10px;font-size:12px}
 .hero{padding:2vh 16px 12vh}
 h1{font-size:clamp(46px,14vw,62px)}h1 .row{white-space:normal}h1 .row:nth-child(2){padding-left:0}
 .below{grid-template-columns:1fr;gap:56px}.lede{font-size:18px}
 .install code{font-size:13px;padding:12px}
 .hero-art{width:82%;margin-left:auto}
 .slant{clip-path:polygon(0 40px,100% 0,100% calc(100% - 40px),0 100%);padding:80px 16px}
 .steps{grid-template-columns:1fr;gap:48px}.step:nth-child(n){margin-top:0}.num{font-size:80px}
 .cards{grid-template-columns:1fr 1fr;gap:28px 14px}.card:nth-child(n){margin-top:0}.card:nth-child(even){margin-top:40px}
 .card h3,.card:nth-child(n) h3{font-size:30px}.ess{display:none}
}`,
  body: () => {
    const rays = Array.from({ length: 22 }, (_, i) => { const y = i * 15; return `<line x1="1440" y1="440" x2="0" y2="${y}"/>`; }).join("");
    const row = (t) => `<span class="row cam-h">${t}<span class="ghost g1 cam-h" aria-hidden="true">${t}</span><span class="ghost g2 cam-h" aria-hidden="true">${t}</span><span class="ghost g3 cam-h" aria-hidden="true">${t}</span></span>`;
    return `${nav()}
<main id="top">
<section class="hero" aria-labelledby="h">
 <svg class="rays cam-h" viewBox="0 0 1440 1000" preserveAspectRatio="none" aria-hidden="true">${rays}</svg>
 <h1 id="h">${row("Two art movements,")}${row("one design system.")}</h1>
 <div class="below cam-h">
  <div><p class="lede">One movement sets the <b>structure</b>—layout, type, and motion. The other sets the <b>surface</b>—color, texture, and motifs. Fixed rules, no averaging: the same pairing produces the same system every time.</p>
  <div class="btns"><a class="cta" href="#mix"><span>Mix your own style →</span></a><a class="cta2" href="#catalog"><span>See 24 movements</span></a></div>
  ${install()}</div>
  ${figure("expressionism", { cls: "hero-art", eager: true })}
 </div>
</section>
<section class="slant" id="mix" aria-labelledby="mh">
 <h2 id="mh">The workbench</h2><p class="sub">Structure governs layout, type, and motion. Surface governs color, texture, and imagery.</p>
 <div class="steps">
  <div class="step" data-reveal><span class="num" aria-hidden="true">01</span><h3>Pick a structure</h3><div class="chips">${chips(structures(), "s", "futurism")}</div></div>
  <div class="step" data-reveal><span class="num" aria-hidden="true">02</span><h3>Pick a surface</h3><div class="chips">${chips(surfaces(), "f", "expressionism")}</div></div>
  <div class="step" data-reveal><span class="num" aria-hidden="true">03</span><p class="readout" data-pair></p><a class="cta2" href="${MIXER}"><span>Open the mixer →</span></a></div>
 </div>
</section>
<section class="cat" id="catalog" aria-labelledby="ch">
 <h2 id="ch"><small>Catalog</small>24 art movements</h2>
 <div class="cards">${["futurism", "expressionism", "cubism", "constructivism"].map((id) => card(id)).join("")}</div>
</section>
</main>
<footer>tasteux Style Mix — preview v2 · Futurism × Expressionism</footer>`;
  },
};

// ───────────────────────── V3 Dada × Pop
const v3 = {
  slug: "v3", title: "Dada × Pop Art", texture: "halftone",
  fontsQ: "family=Alfa+Slab+One&family=Courier+Prime:ital,wght@0,400;0,700;1,400",
  css: `
:root{--bg:oklch(0.98 0.01 95);--surface:oklch(0.92 0.12 100);--ink:oklch(0.15 0 0);--muted:oklch(0.35 0 0);--line:oklch(0.15 0 0);--accent:oklch(0.56 0.23 27);--on-accent:oklch(0.99 0 0);--accent2:oklch(0.9 0.18 100);--accent3:oklch(0.55 0.16 240);--tex-level:.6;--jolt:120ms steps(2)}
${BASE}
body{font:400 17px/1.5 "Courier Prime",monospace}
.slab,h2,h3,.logo{font-family:"Alfa Slab One",serif;font-weight:400;text-transform:uppercase}
.top{display:flex;justify-content:space-between;align-items:center;padding:14px 4vw;border-bottom:1px solid var(--line);background:var(--bg)}
.logo{text-decoration:none;font-size:24px}.logo span{font:700 13px "Courier Prime";text-transform:none;background:var(--ink);color:var(--bg);padding:2px 6px;margin-left:8px;display:inline-block;transform:rotate(-3deg)}
.top nav{display:flex;gap:10px}
.top nav a{text-decoration:none;font-weight:700;padding:0 10px;border:1px solid var(--line);background:var(--bg);transition:transform var(--jolt)}
.top nav a:nth-child(2){font-family:"Alfa Slab One";font-weight:400}
.top nav a:hover{transform:rotate(-4deg);background:var(--accent2)}
.hero{position:relative;padding:7vh 4vw 12vh;overflow:clip;min-height:88vh}
h1{margin:0;max-width:64vw;line-height:1.05;font-weight:400;font-family:"Alfa Slab One",serif}
h1 .w{display:inline-block;border:1px solid var(--line);box-shadow:2px 2px 0 var(--ink);padding:.02em .18em;margin:.06em .04em;vertical-align:middle}
.w1{font:400 clamp(52px,8.4vw,128px)/1 "Alfa Slab One";background:var(--accent2);transform:rotate(-3deg)}
.w2{font:700 clamp(28px,3.6vw,54px)/1 "Courier Prime";background:var(--bg);transform:rotate(2deg)}
.w3{font:400 clamp(48px,7.6vw,116px)/1 "Alfa Slab One";background:var(--accent);color:var(--on-accent);transform:rotate(-1deg)}
.w4{font:italic 400 clamp(30px,4vw,60px)/1 "Courier Prime";background:var(--bg);transform:rotate(-4deg)}
.w5{font:400 clamp(56px,9vw,140px)/1 "Alfa Slab One";background:var(--accent3);color:var(--on-accent);transform:rotate(3deg)}
.w6{font:700 clamp(26px,3.2vw,48px)/1 "Courier Prime";text-decoration:underline 3px;background:var(--accent2);transform:rotate(-2deg)}
.w7{font:400 clamp(44px,6.8vw,104px)/1 "Alfa Slab One";background:var(--bg);transform:rotate(1.5deg)}
.scrap{position:relative;background:var(--bg);border:1px solid var(--line);box-shadow:2px 2px 0 var(--ink);padding:18px 22px}
.lede{max-width:520px;margin:44px 0 0 6vw;transform:rotate(1.2deg);font-size:18px}
.lede::before{content:"CLIPPING № 01";display:block;font-weight:700;font-size:12px;letter-spacing:.2em;margin-bottom:8px;color:var(--accent)}
.btns{display:flex;flex-wrap:wrap;gap:18px;align-items:center;margin:40px 0 0 3vw}
.cta,.cta2,.copy{display:inline-flex;align-items:center;min-height:52px;padding:0 22px;border:1px solid var(--line);box-shadow:2px 2px 0 var(--ink);text-decoration:none;transition:transform var(--jolt)}
.cta{background:var(--surface);font:400 22px "Alfa Slab One";text-transform:uppercase;transform:rotate(-2deg)}
.cta2{background:var(--accent);color:var(--on-accent);font:700 18px "Courier Prime";transform:rotate(2deg)}
.cta:hover{transform:rotate(3deg) translate(2px,-3px)}.cta2:hover{transform:rotate(-3deg) translate(2px,-3px)}
.cta:active,.cta2:active{box-shadow:0 0 0 var(--ink);translate:2px 2px}
.install{display:flex;align-items:stretch;margin:34px 0 0 9vw;transform:rotate(-1deg);max-width:max-content}
.install code{font:700 16px "Courier Prime";background:var(--ink);color:var(--accent2);padding:14px 16px;border:1px solid var(--line)}
.copy{background:var(--bg);font:400 15px "Alfa Slab One";text-transform:uppercase;box-shadow:none}
.copy:hover{background:var(--accent2);transform:rotate(-5deg)}
.hero-art{position:absolute;right:5vw;top:10vh;width:min(27vw,380px);transform:rotate(4deg);background:var(--bg);border:1px solid var(--line);box-shadow:2px 2px 0 var(--ink);padding:12px 12px 4px}
.hero-art figcaption{font-size:12px;margin-top:6px}
.tape{position:absolute;width:110px;height:28px;background:var(--accent2);border:1px solid var(--line);right:calc(5vw + 120px);top:calc(10vh - 36px);transform:rotate(-8deg);z-index:2}
.stamp{position:absolute;left:50vw;top:72vh;width:150px;height:150px;transform:rotate(-14deg)}
.stamp text{font:700 15px "Courier Prime";letter-spacing:3px;fill:var(--accent)}.stamp circle{fill:none;stroke:var(--accent);stroke-width:3}
.stamp .big{font:400 34px "Alfa Slab One";letter-spacing:0}
.vert{position:absolute;left:1.2vw;top:30vh;writing-mode:vertical-rl;transform:rotate(180deg);font-weight:700;letter-spacing:.3em;font-size:13px}
.serial{position:absolute;right:4vw;bottom:5vh;font:700 13px "Courier Prime";letter-spacing:.2em;transform:rotate(-90deg);transform-origin:right bottom}
.bench{position:relative;padding:10vh 4vw;background:var(--accent2);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.bench h2{display:inline-block;font-size:clamp(40px,6vw,92px);line-height:1;margin:0;background:var(--bg);border:1px solid var(--line);box-shadow:2px 2px 0 var(--ink);padding:4px 16px;transform:rotate(-2deg)}
.bench .sub{display:inline-block;max-width:28em;margin:20px 0 6vh 4vw;transform:rotate(1deg)}
.form{display:grid;grid-template-columns:1fr 1fr .8fr;gap:3vw;align-items:start}
.form .scrap:nth-child(1){transform:rotate(-1.5deg)}.form .scrap:nth-child(2){transform:rotate(1deg);margin-top:30px}.form .scrap:nth-child(3){transform:rotate(-3deg);margin-top:60px;background:var(--ink);color:var(--bg)}
.scrap h3{font-size:22px;margin:0 0 12px}.scrap h3 b{font:700 13px "Courier Prime";display:block;color:var(--accent);letter-spacing:.2em}
.form .scrap:nth-child(3) h3 b{color:var(--accent2)}
@media (prefers-reduced-motion: no-preference){
 h1 .w.cam-h:nth-child(odd){animation-name:v3-off-l}h1 .w.cam-h:nth-child(even){animation-name:v3-off-r}
 .hero-art.cam-h{animation-name:v3-art}.stamp.cam-h{animation-name:v3-stamp}
 body .scrap[data-reveal]{animation-name:v3-slap;animation-timing-function:steps(7,jump-end)}
 body .card[data-reveal]{animation-name:v3-slap-art;animation-timing-function:steps(7,jump-end)}
}
@keyframes v3-off-l{to{translate:-34vw -22vh;rotate:-28deg}}@keyframes v3-off-r{to{translate:30vw -30vh;rotate:24deg}}
@keyframes v3-art{to{translate:4vw -22vh;rotate:-12deg}}@keyframes v3-stamp{to{rotate:220deg;scale:1.6}}
@keyframes v3-slap{0%{scale:1.8;rotate:-18deg;translate:0 -12vh;opacity:0}55%{scale:.93;rotate:5deg;translate:0 0;opacity:1}100%{scale:1;rotate:0deg}}
@keyframes v3-slap-art{0%{scale:1.8;rotate:-18deg;translate:0 -12vh}55%{scale:.93;rotate:5deg;translate:0 0}100%{scale:1;rotate:0deg}}
.form .scrap .cta{color:var(--ink)}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chip{border:1px solid var(--line);background:var(--bg);padding:0 10px;font-size:15px;transition:transform var(--jolt)}
.chip:nth-child(3n){font-family:"Alfa Slab One";text-transform:uppercase;font-size:13px}.chip:nth-child(4n+1){transform:rotate(-2deg)}.chip:nth-child(5n+2){transform:rotate(2deg)}
.chip:hover{transform:rotate(6deg);background:var(--accent2)}
.chip[aria-pressed="true"]{background:var(--accent);color:var(--on-accent)}
.readout{font:400 clamp(30px,3vw,46px)/1.05 "Alfa Slab One";text-transform:uppercase;margin:0 0 22px}
.cat{position:relative;padding:12vh 4vw 18vh}
.cat h2{font-size:clamp(40px,6vw,92px);margin:0 0 8vh;line-height:1}
.cat h2 small{display:inline-block;font:700 14px "Courier Prime";background:var(--ink);color:var(--bg);padding:4px 8px;letter-spacing:.2em;transform:rotate(-3deg);vertical-align:top;margin-right:14px}
.cards{display:grid;grid-template-columns:repeat(4,1fr);gap:2vw}
.card{background:var(--bg);border:1px solid var(--line);box-shadow:2px 2px 0 var(--ink);padding:12px;transition:transform var(--jolt)}
.card:nth-child(1){transform:rotate(-3deg)}.card:nth-child(2){transform:rotate(2deg) translateY(40px)}.card:nth-child(3){transform:rotate(-1deg) translateY(-10px);background:var(--surface)}.card:nth-child(4){transform:rotate(4deg) translateY(30px)}
.card:hover{transform:rotate(-6deg) translateY(-8px)}
.card figcaption{font-size:12px;margin-top:6px}
.card h3{font-size:24px;margin:12px 0 2px}.era{font-weight:700;font-size:13px;margin:0 0 8px;color:var(--accent)}.ess{margin:0;font-size:15px}
.card:nth-child(3) .era{color:var(--ink)}
footer{padding:4vh 4vw;border-top:1px solid var(--line);font-weight:700}
@media (max-width:760px){
 .top{padding:12px 14px}.logo span{display:none}.top nav{gap:6px}.top nav a{padding:0 8px;font-size:14px}
 .hero{padding:5vh 16px 10vh;min-height:auto}
 .w1{font-size:52px}.w3{font-size:44px}.w5{font-size:54px}.w7{font-size:42px}.w2,.w4,.w6{font-size:26px}
 .lede{margin:34px 0 0;font-size:16px}.btns{margin-left:0}.install{margin-left:0}.install code{font-size:13px;padding:12px 10px}
 .hero-art{position:relative;right:auto;top:auto;width:76%;margin:56px 0 0 auto}.tape{right:40%;top:auto;margin-top:-14px}
 h1{max-width:none}.stamp{display:none}.vert,.serial{display:none}
 .form{grid-template-columns:1fr;gap:28px}.form .scrap:nth-child(n){margin-top:0}
 .cards{grid-template-columns:1fr 1fr;gap:26px 14px}.ess{display:none}
}`,
  body: () => `${nav()}
<main id="top">
<section class="hero" aria-labelledby="h">
 <h1 id="h"><span class="cam-h w w1">Two</span> <span class="cam-h w w2">art</span> <span class="cam-h w w3">movements,</span> <span class="cam-h w w4">one</span> <span class="cam-h w w5">web</span> <span class="cam-h w w6">design</span> <span class="cam-h w w7">system.</span></h1>
 <p class="scrap lede">${LEDE}</p>
 <div class="btns"><a class="cta" href="#mix">Mix your own style</a><a class="cta2" href="#catalog">24 movements →</a></div>
 ${install("Copy!")}
 <span class="tape" aria-hidden="true"></span>
 ${figure("dada", { cls: "hero-art cam-h", eager: true, short: true })}
 <svg class="stamp cam-h" viewBox="0 0 150 150" aria-hidden="true"><defs><path id="ring" d="M75 75 m-56 0 a56 56 0 1 1 112 0 a56 56 0 1 1 -112 0"/></defs><circle cx="75" cy="75" r="70"/><circle cx="75" cy="75" r="40"/><text><textPath href="#ring">STYLE MIX · NO AVERAGING · </textPath></text><text class="big" x="75" y="88" text-anchor="middle">×</text></svg>
 <p class="vert" aria-hidden="true">CUT · PASTE · SHIP</p>
 <p class="serial" aria-hidden="true">№ 11 × 24 — 264</p>
</section>
<section class="bench" id="mix" aria-labelledby="mh">
 <h2 id="mh">The workbench</h2><p class="sub scrap">Structure governs layout, type, and motion; surface governs color, texture, and imagery.</p>
 <div class="form">
  <div class="scrap" data-reveal><h3><b>STEP 1</b>Pick a structure</h3><div class="chips">${chips(structures(), "s", "dada")}</div></div>
  <div class="scrap" data-reveal><h3><b>STEP 2</b>Pick a surface</h3><div class="chips">${chips(surfaces(), "f", "pop")}</div></div>
  <div class="scrap" data-reveal><h3><b>STEP 3</b>Your mix</h3><p class="readout" data-pair></p><a class="cta" href="${MIXER}">Open the mixer</a></div>
 </div>
</section>
<section class="cat" id="catalog" aria-labelledby="ch">
 <h2 id="ch"><small>Catalog</small>24 art movements</h2>
 <div class="cards">${["dada", "cubism", "de-stijl", "fauvism"].map((id) => card(id)).join("")}</div>
</section>
</main>
<footer>tasteux Style Mix — preview v3 · Dada × Pop Art</footer>`,
};

// ───────────────────────── V4 Cubism × Fauvism
const v4 = {
  slug: "v4", title: "Cubism × Fauvism", texture: "dapple",
  fontsQ: "family=Abril+Fatface&family=Libre+Franklin:wght@400;600",
  css: `
:root{--bg:oklch(0.94 0.05 85);--surface:oklch(0.85 0.1 165);--ink:oklch(0.22 0.06 285);--muted:oklch(0.4 0.08 285);--line:oklch(0.45 0.16 260);--accent:oklch(0.55 0.22 33);--on-accent:oklch(0.98 0.02 85);--accent2:oklch(0.55 0.15 155);--accent3:oklch(0.65 0.22 350);--tex-level:.5;--ease:cubic-bezier(0.16,1,0.3,1)}
${BASE}
body{font:400 17px/1.6 "Libre Franklin",sans-serif}
h1,h2,h3,.logo,.readout{font-family:"Abril Fatface",serif;font-weight:400}
.top{display:flex;justify-content:space-between;align-items:center;padding:22px 5vw;border-bottom:1px solid var(--line)}
.logo{text-decoration:none;font-size:28px}.logo span{font:600 13px "Libre Franklin";letter-spacing:.16em;text-transform:uppercase;margin-left:10px;color:var(--muted)}
.top nav{display:flex;gap:28px;font-weight:600;font-size:14px;letter-spacing:.1em;text-transform:uppercase}
.top nav a{text-decoration:none;transition:transform 220ms var(--ease)}.top nav a:hover{transform:translate(3px,-2px);color:var(--accent)}
.guides{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}
.guides line{stroke:var(--line);stroke-width:1}
.hero{position:relative;padding:8vh 5vw 18vh;min-height:90vh}
.facet{position:absolute;pointer-events:none;mix-blend-mode:multiply;transition:transform 220ms var(--ease)}
.f1{left:46vw;top:4vh;width:34vw;height:62vh;background:var(--surface);clip-path:polygon(12% 0,100% 8%,84% 100%,0 78%)}
.f2{left:60vw;top:30vh;width:30vw;height:56vh;background:var(--accent3);clip-path:polygon(0 14%,92% 0,100% 72%,20% 100%)}
.f3{left:45vw;top:68vh;width:17vw;height:28vh;background:var(--accent2);clip-path:polygon(0 0,100% 22%,78% 100%,6% 86%)}
.hero-copy{position:relative;z-index:2;max-width:43vw}
h1{position:relative;font-size:clamp(52px,7.4vw,120px);line-height:.94;margin:0 0 36px}
h1 .echo{position:absolute;left:.06em;top:.08em;color:var(--accent3);opacity:.35;z-index:-1;pointer-events:none}
.lede{max-width:32em;font-size:19px;margin:0 0 40px}
.btns{display:flex;flex-wrap:wrap;gap:22px;align-items:center}
.cta{position:relative;display:inline-flex;align-items:center;min-height:58px;padding:0 34px 0 30px;background:var(--accent);color:var(--on-accent);text-decoration:none;font-weight:600;font-size:17px;clip-path:polygon(0 0,calc(100% - 18px) 0,100% 18px,100% 100%,0 100%);isolation:isolate}
.cta-wrap{position:relative;display:inline-block}
.cta-wrap::before{content:"";position:absolute;inset:0;background:var(--accent2);opacity:.6;clip-path:polygon(6% 0,100% 12%,94% 100%,0 88%);transition:transform 220ms var(--ease);z-index:-1}
.cta-wrap:hover::before{transform:translate(14px,10px) rotate(4deg)}.cta:active{transform:scale(.98)}
.cta2{display:inline-flex;align-items:center;min-height:52px;padding:0 22px;border:1px solid var(--ink);text-decoration:none;font-weight:600;transition:transform 220ms var(--ease)}
.cta2:hover{transform:translate(4px,-3px)}
.install{display:flex;align-items:center;gap:12px;margin-top:30px;font-size:15px}
.install code{font:600 15px "Libre Franklin";border:1px solid var(--line);padding:11px 14px}
.copy{border:0;background:none;font-weight:600;min-height:44px;text-decoration:underline 1px;text-underline-offset:5px}
.hero-art{position:absolute;z-index:2;right:9vw;top:12vh;width:min(25vw,360px)}
.hero-art figcaption{font-size:13px;color:var(--ink);margin-top:10px;background:var(--bg);padding:2px 0}
.bench{position:relative;margin-top:-10vh;padding:18vh 5vw 16vh;background:var(--surface);clip-path:polygon(0 8vh,62% 0,100% 12vh,100% calc(100% - 4vh),40% 100%,0 calc(100% - 10vh));z-index:1}
.bench h2{font-size:clamp(44px,5.6vw,88px);margin:0;line-height:1}
.bench .sub{max-width:34em;margin:12px 0 7vh}
.steps{display:grid;grid-template-columns:1.1fr 1.3fr .9fr;gap:0;align-items:stretch}
.step{position:relative;padding:28px 28px 34px;border-left:1px solid var(--line)}
.step:nth-child(2){background:var(--bg);clip-path:polygon(0 4%,100% 0,96% 100%,3% 96%);margin:-10px 0}
.step:nth-child(2) .chip[aria-pressed="false"]{background:var(--bg)}
.step h3{font-size:30px;margin:0 0 4px}.step .n{font-weight:600;font-size:13px;letter-spacing:.2em;text-transform:uppercase;color:var(--muted);margin:0 0 16px}
.chips{display:flex;flex-wrap:wrap;gap:6px}
.chip{border:1px solid var(--ink);background:transparent;padding:0 11px;font-size:14px;transition:transform 220ms var(--ease)}
.chip:hover{transform:translate(3px,-3px)}
.chip[aria-pressed="true"]{background:var(--accent);color:var(--on-accent);border-color:var(--accent);clip-path:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,0 100%)}
.readout{font-size:clamp(30px,3vw,46px);line-height:1.02;margin:0 0 22px}
.cat{position:relative;padding:12vh 5vw 20vh}
.cat h2{font-size:clamp(44px,5.6vw,88px);margin:0 0 8vh;line-height:1}
.cat h2 small{display:block;font:600 14px "Libre Franklin";letter-spacing:.2em;text-transform:uppercase;color:var(--muted);margin-bottom:10px}
.cards{display:grid;grid-template-columns:repeat(4,1fr);gap:0}
.card{position:relative;padding:22px 22px 30px;transition:transform 220ms var(--ease);isolation:isolate}
.card::before{content:"";position:absolute;inset:0 -14px;z-index:-1;background:var(--surface);mix-blend-mode:multiply;clip-path:polygon(4% 6%,100% 0,92% 100%,0 90%)}
.card:nth-child(2)::before{background:var(--accent3);opacity:.45;clip-path:polygon(0 0,96% 8%,100% 94%,8% 100%)}.card:nth-child(3)::before{background:var(--accent2);opacity:.4;clip-path:polygon(6% 4%,100% 0,94% 92%,0 100%)}.card:nth-child(4)::before{background:var(--accent);opacity:.3;clip-path:polygon(0 8%,100% 0,94% 100%,4% 94%)}
.card:nth-child(even){margin-top:8vh}
.card:hover{transform:translate(6px,-6px)}
.card figcaption{font-size:12px;margin-top:6px}
.card h3{font-size:30px;margin:14px 0 2px}.era{font-weight:600;font-size:13px;letter-spacing:.12em;text-transform:uppercase;margin:0 0 10px;color:var(--muted)}.ess{margin:0;font-size:15px}
@media (prefers-reduced-motion: no-preference){
 .f1.cam-h{animation-name:v4-f1}.f2.cam-h{animation-name:v4-f2}.f3.cam-h{animation-name:v4-f3}h1 .echo.cam-h{animation-name:v4-echo}.hero-art.cam-h{animation-name:v4-art}
 [data-reveal]:nth-child(odd){animation-name:v4-in-a}[data-reveal]:nth-child(even){animation-name:v4-in-b}
}
@keyframes v4-f1{to{translate:-20vw -16vh;rotate:-9deg}}@keyframes v4-f2{to{translate:18vw 12vh;rotate:11deg}}@keyframes v4-f3{to{translate:-8vw 26vh;rotate:-15deg}}
@keyframes v4-echo{to{translate:.9em .5em}}@keyframes v4-art{to{translate:7vw -8vh;rotate:3deg}}
@keyframes v4-in-a{from{translate:-12vw 9vh;rotate:-6deg}to{translate:0 0;rotate:0deg}}
@keyframes v4-in-b{from{translate:12vw -7vh;rotate:6deg}to{translate:0 0;rotate:0deg}}
footer{padding:4vh 5vw;border-top:1px solid var(--line);font-size:14px}
@media (max-width:760px){
 .top{padding:16px 16px}.logo span{display:none}.top nav{gap:14px;font-size:12px}
 .hero{padding:5vh 16px 12vh;min-height:auto}
 .hero-copy{max-width:none}h1{font-size:clamp(44px,12.4vw,56px)}.lede{font-size:17px}
 .f1{left:30vw;top:56vh;width:70vw;height:50vh}.f2{left:50vw;top:80vh;width:50vw;height:40vh}.f3{left:4vw;top:96vh;width:44vw;height:26vh}
 .hero-art{position:relative;right:auto;top:auto;width:72%;margin:56px 0 0 auto}
 .install code{font-size:13px}
 .bench{padding:12vh 16px 10vh;clip-path:polygon(0 40px,62% 0,100% 50px,100% calc(100% - 20px),40% 100%,0 calc(100% - 40px))}
 .steps{grid-template-columns:minmax(0,1fr)}.step{border-left:0;border-top:1px solid var(--line);padding:22px 0}.step:nth-child(2){padding:26px 14px;margin:0}
 .cards{grid-template-columns:1fr 1fr;gap:24px 12px}.card:nth-child(even){margin-top:40px}.ess{display:none}.card h3{font-size:24px}
}`,
  body: () => `${nav()}
<main id="top">
<svg class="guides" viewBox="0 0 1440 3600" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="420" x2="1440" y2="300"/><line x1="660" y1="0" x2="760" y2="3600"/><line x1="0" y1="1500" x2="1440" y2="1640"/><line x1="1180" y1="0" x2="1080" y2="3600"/></svg>
<section class="hero" aria-labelledby="h">
 <div class="cam-h facet f1" aria-hidden="true"></div><div class="cam-h facet f2" aria-hidden="true"></div><div class="cam-h facet f3" aria-hidden="true"></div>
 <div class="hero-copy">
  <h1 id="h">Two art movements, one web design system.<span class="echo cam-h" aria-hidden="true">Two art movements, one web design system.</span></h1>
  <p class="lede">${LEDE}</p>
  <div class="btns"><span class="cta-wrap"><a class="cta" href="#mix">Mix your own style →</a></span><a class="cta2" href="#catalog">Browse 24 movements</a></div>
  ${install()}
 </div>
 ${figure("fauvism", { cls: "hero-art cam-h", eager: true })}
</section>
<section class="bench" id="mix" aria-labelledby="mh">
 <h2 id="mh">The workbench</h2><p class="sub">Structure governs layout, type, and motion; surface governs color, texture, and imagery.</p>
 <div class="steps">
  <div class="step" data-reveal><p class="n">Step 1 · layout, type, motion</p><h3>Pick a structure</h3><div class="chips">${chips(structures(), "s", "cubism")}</div></div>
  <div class="step" data-reveal><p class="n">Step 2 · color, texture, imagery</p><h3>Pick a surface</h3><div class="chips">${chips(surfaces(), "f", "fauvism")}</div></div>
  <div class="step" data-reveal><p class="n">Step 3 · your system</p><p class="readout" data-pair></p><a class="cta2" href="${MIXER}">Open the mixer →</a></div>
 </div>
</section>
<section class="cat" id="catalog" aria-labelledby="ch">
 <h2 id="ch"><small>Catalog</small>24 art movements</h2>
 <div class="cards">${["cubism", "fauvism", "expressionism", "futurism"].map((id) => card(id)).join("")}</div>
</section>
</main>
<footer>tasteux Style Mix — preview v4 · Cubism × Fauvism</footer>`,
};


export const SHOWCASE = [v1, v2, v3, v4].map((v) => ({ slug: v.slug, title: v.title }));

export async function writeShowcase(output, allSchools) {
  schools = allSchools;
  by = Object.fromEntries(schools.map((s) => [s.id, s]));
  for (const v of [v1, v2, v3, v4]) {
    const dir = path.join(output, "showcase", v.slug);
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, "index.html"), page({ title: v.title, fontsQ: v.fontsQ, css: v.css, body: v.body(), texture: v.texture }));
  }
}
