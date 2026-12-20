import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { test } from "node:test";

// 每次调用 check.mjs 最多 3 分钟；测试超时或取消时 signal 会杀掉子进程（check.mjs 再杀掉自己的 Chrome），node --test 能干净退出
let signal;
const exec = (file, args) => promisify(execFile)(file, args, { timeout: 180000, signal });
const script = new URL("../skill/scripts/check.mjs", import.meta.url).pathname;
const mix = new URL("../skill/scripts/mix.mjs", import.meta.url).pathname;

// 包豪斯 × 野兽派的真实色值，规则写在页面里，不依赖网络字体
const vars = `:root { --bg: oklch(0.94 0.05 85); --surface: oklch(0.85 0.1 165); --ink: oklch(0.22 0.06 285); --muted: oklch(0.4 0.08 285); --line: oklch(0.45 0.16 260); --accent: oklch(0.55 0.22 33); --on-accent: oklch(0.98 0.02 85); --accent2: oklch(0.55 0.15 155); --accent3: oklch(0.65 0.22 350); }`;
const base = `${vars}
  body { margin: 0; background: var(--bg); color: var(--ink); font: 16px/1.5 sans-serif; }
  main { display: grid; grid-template-columns: repeat(12, 1fr); gap: 16px; padding: 24px; }
  h1 { grid-column: 1 / -1; font-size: 64px; margin: 0; }
  .card { grid-column: span 6; background: var(--surface); padding: 16px; }
  .rule { grid-column: 1 / -1; height: 6px; background: var(--line); }
  a.cta { display: inline-block; padding: 12px 20px; background: var(--accent); color: var(--on-accent); }
  a:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
  .dot { width: 80px; height: 80px; border-radius: 50%; background: var(--accent3); }
  main > figure, main > img { grid-column: 1 / -1; margin: 0; max-width: 100%; }
  figcaption a { display: inline-block; min-width: 32px; min-height: 32px; line-height: 32px; text-align: center; }`;
const page = (css, body, lang = "zh-CN") => `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Fixture</title><meta name="description" content="原来的描述"><meta property="og:image" content="https://example.com/assets/0123456789ab/images/a.jpg"><style>${css}</style></head><body><main><h1>纸页书店</h1><div class="rule"></div><div class="card"><p>每周三晚上读书，<a href="/rules">读书会规则</a>写在店门口的黑板上。</p><a class="cta" href="/join">预约到店</a></div><div class="card"><div class="dot"></div></div>${body}</main></body></html>`;

const art = `<figure data-original><img src="data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==" width="200" height="120" alt="神奈川冲浪里"><figcaption>葛饰北斋《神奈川冲浪里》，芝加哥艺术博物馆，CC0。<a href="https://www.artic.edu/artworks/24645">出处</a></figcaption></figure>`;
// 远在首屏之外的懒加载图片：检查前必须真的加载出来，否则会被当成坏图
const lazy = `<img class="far" src="pixel.png" loading="lazy" width="40" height="40" alt="远处的图" style="margin-top: 6000px">`;
// 像广告代码一样：HTML 里写一个脚本，运行时再插入查询串每次都变的 iframe 和子脚本。基线只认 HTML 原文里的
const ads = `<script src="ads.js"></script><script>const r = Math.random(); document.body.append(Object.assign(document.createElement("iframe"), { hidden: true, src: "about:blank?correlator=" + r }), Object.assign(document.createElement("script"), { src: "impl.js?v=" + r }));</script>`;
// 质感：滤镜区域对齐图块的能无缝平铺；默认滤镜区域会在图块边上出接缝
const noise = (region) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'${region}><feTurbulence type='fractalNoise' baseFrequency='.85' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`)}")`;
const tex = (region) => `<div class="texture" aria-hidden="true" style="position: fixed; inset: 0; z-index: -1; opacity: 0.1; background: var(--ink); mask: ${noise(region).replaceAll('"', "&quot;")}"></div>`;
// 标签页的选中下划线（单边 inset 0 -2px 0）不是立体按钮
const tab = `<button class="tab" style="box-shadow: inset 0 -2px 0 var(--ink); background: none; color: var(--ink); border: 0; min-height: 44px; min-width: 44px; outline-offset: 2px" onfocus="this.style.outline='2px solid'">代码</button>`;
const good = page(base, art + lazy + ads + tab + tex(" x='0' y='0' width='100%' height='100%' filterUnits='userSpaceOnUse'"));
const bad = page(`${base}
  .card { border-radius: 12px; box-shadow: 0 8px 24px oklch(0 0 0 / 0.2); }
  .grad { background: linear-gradient(90deg, var(--accent), var(--accent3)); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .faint { color: oklch(0.8 0.03 85); }
  .wide { width: 700px; height: 10px; background: var(--ink); }
  a:focus-visible { outline: none; }
  .spin { width: 20px; height: 20px; background: var(--ink); animation: spin 1s linear infinite; }
  @keyframes spin { to { transform: rotate(1turn); } }
  a.cta { border: 4px outset var(--ink); }
  @font-face { font-family: "Jost"; font-display: optional; src: url("a.woff2"); }
  @font-face { font-family: "Jost"; font-display: swap; src: url("b.woff2"); }`, `${tex("")}<button style="width: 20px; height: 20px; padding: 0">×</button><img src="missing.png" width="40" height="40" alt="坏图"><figure data-original style="filter: sepia(0.5)"><img src="data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==" width="200" height="120" alt="x"></figure><p class="grad">渐变标题</p><p class="faint">看不清的说明文字</p><div class="wide"></div><div class="spin"></div>`, "").replace("原来的描述", "改过的描述");
// 只含字母 A 的 DejaVu Serif Bold 子集（Bitstream Vera 许可，可自由再分发）
const fontA = "data:font/woff2;base64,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";
// 只用到 700 的标题字体同时声明了 500 一档：500 从不加载，不能因此报"没有加载成功"；整个族都没加载才报
const fontPage = (src700) => page(`${base} @font-face { font-family: "Jost"; font-weight: 500; src: url("never-used.woff2"); } @font-face { font-family: "Jost"; font-weight: 700; src: url("${src700}"); } h1 { font-family: "Jost", sans-serif; font-weight: 700; }`, "");
// 绝对定位的大色面压在标题下面（不是标题自己的背景）：要按实际画在文字下面的色面算对比度。色面挪开就不报
const slab = (top) => page(`${base} main { position: relative; z-index: 1; } .slab { position: absolute; left: 0; top: ${top}; width: 100%; height: 160px; background: var(--line); z-index: 0; }`, "").replace("<body>", '<body><div class="slab"></div>');
// 原作上压了装饰：aria-hidden 的印章盖在画上、色条横穿图注，都要报
const stamped = page(`${base} .hang { grid-column: 1 / -1; position: relative; }`, `<div class="hang">${art}<svg aria-hidden="true" width="40" height="40" style="position: absolute; left: 10px; top: 10px"><circle r="20" cx="20" cy="20" fill="var(--accent)"/></svg><div style="position: absolute; left: 0; width: 100%; bottom: 12px; height: 6px; background: var(--accent)"></div></div>`);
// tasteux.com 上的误报：吸顶导航（--bg 底）、移到屏幕外的跳转链接、导航下面的反相区块、收起的 <details> 里的文字，都不能量成压在导航上
const chrome = page(`${base} .bar { position: fixed; top: 0; left: 0; right: 0; height: 54px; background: var(--bg); z-index: 5; } .skip { position: absolute; left: -999px; top: 8px; background: var(--ink); color: var(--bg); } .inv { grid-column: 1 / -1; background: var(--ink); color: var(--bg); padding: 0 16px; } body { padding-top: 0; }`, `<details><summary>More</summary><dl style="background: var(--ink)"><dt style="color: var(--bg)">Hidden term</dt></dl></details>`).replace("<body>", '<body><a class="skip" href="#main">Skip to content</a><div class="bar"></div><div class="inv" style="position: relative; z-index: 6; margin-top: 60px"></div><div class="inv" style="position: absolute; top: 10px; left: 0; right: 0; z-index: 1">Under the header</div>');
// 滚动镜头：滚到中段才放大撑出视口的元素（首屏量不到）；区块加 overflow-x: clip 就不报
const zoom = (clip) => page(`${base} .cam { grid-column: 1 / -1; margin-top: 2400px; height: 300px; ${clip ? "overflow-x: clip;" : ""} } .cam div { width: 100%; height: 100%; background: var(--surface); }`, `<section class="cam"><div class="lens"></div></section><script>addEventListener("scroll", () => { document.querySelector(".lens").style.transform = scrollY > 1200 ? "scale(1.4)" : "none"; });</script>`);
// emoji 字形：↗ 和 ::after 里的 ▶ 要报，→ 和 ✓（不是 Emoji=Yes）不报
const glyph = (text, after = "") => page(`${base} .go::after { content: "${after}"; }`, `<p class="go">${text}</p>`);
// 只在滚动驱动动画运行时才压在原作上的卡片：按规则写在 no-preference 里，静止状态下没有压盖，不能报
const drifting = page(`${base} .hang { grid-column: 1 / -1; margin-bottom: 3000px; } .drift { height: 60px; background: var(--surface); } @media (prefers-reduced-motion: no-preference) { .drift { animation: drift linear both; animation-timeline: scroll(root); } } @keyframes drift { from, to { transform: translateY(140px); } }`, `<div class="hang"><div class="drift">Card</div>${art}</div>`);
// 同一张漂移卡片，改用 DESIGN.md 的动效开关（html.motion）：切到减少动态效果后要等 change 事件把类去掉再量，否则卡片还压在原作上
const driftingSwitch = (script) => page(`${base} .hang { grid-column: 1 / -1; margin-bottom: 3000px; } .drift { height: 60px; background: var(--surface); } html.motion .drift { animation: drift linear both; animation-timeline: scroll(root); } @keyframes drift { from, to { transform: translateY(140px); } }`, `<div class="hang"><div class="drift">Card</div>${art}</div>`).replace("</title>", `</title>${script}`);
// 一页一个滚动：max-height 加 overflow-y: auto 的面板困住滚轮要报；只横向滚动的代码行和模态对话框不报
const tall = "<p>line</p>".repeat(30);
const nested = (panel) => page(`${base} .panel { grid-column: 1 / -1; max-height: 120px; overflow-y: auto; overscroll-behavior: contain; } pre { grid-column: 1 / -1; overflow-x: auto; white-space: pre; }`, `${panel ? `<div class="panel">${tall}</div>` : ""}<pre>${"x".repeat(400)}</pre><dialog open style="max-height: 120px; overflow-y: auto">${tall}</dialog>`);
// 镜头速度：小卡片 75vw 的冲入挤进 entry 0% entry 90%（几十像素的滚动）要 WARN；14vw 配 cover 0% cover 45% 不报
// 同样的冲入换成 steps(6)：按 jolt 规则一步一跳，不报 camera
const jolt = page(`${base} .lane { grid-column: 1 / -1; margin: 1600px 0 1600px; overflow-x: clip; } .dash { width: 200px; height: 60px; background: var(--surface); animation: dash steps(6) both; animation-timeline: view(); animation-range: entry 0% entry 90%; } @keyframes dash { from { translate: -75vw 0; } to { translate: 0 0; } }`, `<div class="lane"><div class="dash"></div></div>`);
const dash = (fast) => page(`${base} .lane { grid-column: 1 / -1; margin: 1600px 0 1600px; overflow-x: clip; } .dash { width: 200px; height: 60px; background: var(--surface); animation: dash linear both; animation-timeline: view(); animation-range: ${fast ? "entry 0% entry 90%" : "cover 0% cover 45%"}; } @keyframes dash { from { translate: ${fast ? "-75vw" : "-14vw"} 0; } to { translate: 0 0; } }`, `<div class="lane"><div class="dash"></div></div>`);
// 进场不是镜头：写在 no-preference 里的有限次进场，检查切回正常动效时会从头再放；camera 采样要等它放完、并跳过正在放的元素
const entering = page(`${base} .wrap { grid-column: 1 / -1; overflow: clip; } .fall { height: 80px; background: var(--surface); } @media (prefers-reduced-motion: no-preference) { .fall { animation: fall 4s linear both; } } @keyframes fall { from { translate: 0 -20000px; } }`, `<div class="wrap"><div class="fall"></div></div>`);
// 卡片的底是 ::before 画的斜切平行四边形：按实际画出来的像素量，不能按 --bg 算；底色不够时报告指出是伪元素
const skewed = (ok) => page(`${base} .sk { grid-column: 1 / -1; position: relative; isolation: isolate; padding: 24px 64px; color: var(--bg); } .sk::before { content: ""; position: absolute; inset: 0; background: ${ok ? "var(--ink)" : "var(--surface)"}; transform: skewX(-12deg); z-index: -1; }`, `<div class="sk"><p>Text on a slanted card</p></div>`);
// tasteux.com 首页的复制光带：::after 平时用 translateX(-100%) 停在框外、被 overflow: hidden 裁掉，不在文字下面，不能按像素量（按钮的描边会被当成最差底色）；光带停在框里时才算
const sweep = (parked) => page(`${base} .sheet { grid-column: 1 / -1; position: relative; overflow: hidden; background: var(--ink); color: var(--bg); padding: 16px; } .sheet::after { content: ""; position: absolute; inset: 0; background: var(--bg); ${parked ? "transform: translateX(-100%);" : ""} } .sheet button { background: none; color: var(--bg); border: 1px solid var(--bg); min-width: 44px; min-height: 44px; padding: 0 12px; }`, `<div class="sheet"><code>npx skills add tokensflow/tasteux</code> <button type="button">Copy</button></div>`);
// 未来主义那版（页面带 scroll-behavior: smooth，卡片在首屏以下）：卡片的底是 ::before 的平行四边形，链接用 border-bottom / box-shadow 画下划线、带一个 currentColor 的 SVG 箭头，颜色都是字色；按像素量时它们都不算底色
const underlined = page(`${base} html { scroll-behavior: smooth; } .pg { margin-top: 1800px; grid-column: 1 / -1; position: relative; isolation: isolate; padding: 24px 64px; } .pg::before { content: ""; position: absolute; inset: 0; background: var(--surface); transform: skewX(-12deg); z-index: -1; } .pg a { color: var(--ink); display: inline-block; min-height: 32px; line-height: 32px; }`, `<div class="pg"><a href="/a" style="border-bottom: 2px solid currentColor">GitHub</a> <a href="/b" style="box-shadow: inset 0 -2px currentColor">GitHub</a> <a href="/c">GitHub <svg class="ico" aria-hidden="true" width="14" height="14" viewBox="0 0 14 14"><path d="M2 12 12 2M5 2h7v7" fill="none" stroke="currentColor" stroke-width="2"/></svg></a></div>`);
// 超过 1s 或循环的动画：减少动态效果时首屏要有"播放动效"按钮，按了要真的动。
// 动效写在媒体查询里时按钮打不开它；挂在 html.motion 下、用 DESIGN.md 的动效开关脚本时不报
const looping = (kind, script = "") => kind === "switch"
  ? page(`${base} html.motion h1 { animation: bob 2s ease-in-out infinite; } @keyframes bob { 50% { translate: 0 6px; } } .motion-note button { min-width: 44px; min-height: 44px; }`, "").replace("</title>", `</title>${script}`).replace("<h1>", "<h1 data-motion-note>")
  : page(`${base} @media (prefers-reduced-motion: no-preference) { h1 { animation: bob 2s ease-in-out infinite; } } @keyframes bob { 50% { translate: 0 6px; } } .play { min-width: 44px; min-height: 44px; }`, kind === "media" ? '<button class="play" type="button">播放动效</button>' : "");
// 项目数变了：格线靠栅格底色（--line）显出来，4 个项目排进 3 栏，最后一行露出两格底色；补成 6 个就不报
// 吸顶的预览坐在高格子的顶上：访客往下滚时它一直跟着，格子不算空。下面远处还有文字，量的时候页面已经滚过这一段，预览停在格子底部
const stickyCells = page(`${base} .bench { grid-column: 1 / -1; display: grid; grid-template-columns: 1fr 1fr; gap: 6px; background: var(--line); } .bench > div { background: var(--bg); } .stage { position: sticky; top: 0; align-self: start; height: 120px; } .tall { height: 900px; } .far-note { grid-column: 1 / -1; margin-top: 3000px; }`, `<div class="bench"><div class="stage"></div><div class="tall"></div></div><p class="far-note">The end</p>`);
const cells = (n) => page(`${base} .grid { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; background: var(--line); border: 6px solid var(--line); } .grid div { background: var(--bg); min-height: 80px; }`, `<div class="grid">${"<div></div>".repeat(n)}</div>`);
// 张力（只报 WARN）：48px 标题只有正文 3 倍、12 条一模一样的放射线要提醒；包豪斯要 5 倍
const rays = (same) => Array.from({ length: 12 }, (_, i) => `<line x1="100" y1="100" x2="${100 + (same ? 90 : 50 + (i % 2) * 40) * Math.cos(i / 2)}" y2="${100 + (same ? 90 : 50 + (i % 2) * 40) * Math.sin(i / 2)}" stroke="currentColor" stroke-width="${same ? 1.5 : 1 + (i % 2)}"/>`).join("");
// 强调色：铺开的条纹（零散强调色，占首屏三成多）要提醒；一个大圆当主角不算，按钮里线框图标的 13 条一样的线也不算装饰
const wire = `<button class="pick" aria-pressed="false"><svg class="wire" aria-hidden="true" width="40" height="40">${Array.from({ length: 13 }, (_, i) => `<line x1="${3 * i}" y1="0" x2="${3 * i}" y2="40" stroke="currentColor"/>`).join("")}</svg>De Stijl</button>`;
const tense = (same) => page(`${base} h1 { font-size: ${same ? 48 : 96}px; } .stripes { position: absolute; z-index: -1; left: 0; right: 0; top: 300px; height: 600px; background: repeating-linear-gradient(90deg, var(--accent) 0 20px, transparent 20px 40px); } .disc { position: absolute; z-index: -1; right: 0; top: 0; }`,
  `<svg class="sun" aria-hidden="true" width="200" height="200">${rays(same)}</svg>${same ? '<div class="stripes"></div>' : `<svg class="disc" aria-hidden="true" width="700" height="700"><circle cx="350" cy="350" r="350" style="fill: var(--accent)"/></svg>${wire}`}`);
// 压在渐变上的文字：隐藏文字后按最差的底色像素算，半边渐变到 --bg 的要 FAIL，整条深色的不报
const overGrad = (good) => page(`${base} .band { grid-column: 1 / -1; padding: 40px; background: linear-gradient(90deg, var(--ink), ${good ? "var(--muted)" : "var(--bg)"}); } .band p { color: var(--bg); margin: 0; }`, `<div class="band"><p>Text over a gradient</p></div>`);
// 自己播放的进场：打开就放一次的 h1 不报 entrance；只有跟滚动走的动画（访客不滚就不动）要报
const entrance = (self) => page(`${base} h1 { animation: rise 400ms ease-out both${self ? "" : "; animation-timeline: scroll(root)"}; } @keyframes rise { from { translate: 0 20px; opacity: 0.2; } }`, "");
// 排除区域只该包住展品：翻页按钮在排除区域里要报 scope；展品里 aria-hidden 的假按钮不算
const stage = (inside) => page(base, `<div class="stage"><div class="exhibit" aria-hidden="true"><button tabindex="-1">Mock</button></div>${inside ? '<button class="next">Next</button>' : ""}</div>${inside ? "" : '<button class="next">Next</button>'}`);
const minimal = page(`${base} .glass { backdrop-filter: blur(8px); background: var(--accent2); }`, `<div class="glass">玻璃</div>`);

async function check(dir, name, html, ...args) {
  const file = path.join(dir, `${name}.html`);
  await fs.writeFile(file, html);
  try {
    const { stdout } = await exec(process.execPath, [script, file, "--out", path.join(dir, name), "--json", ...args]);
    return { code: 0, ...JSON.parse(stdout) };
  } catch (error) {
    if (error.code !== 1) throw error;
    return { code: 1, ...JSON.parse(error.stdout) };
  }
}
const failed = (r) => new Set(r.findings.filter((f) => f.level === "FAIL").map((f) => f.check));

test("browser check passes a page that follows DESIGN.md and fails each broken rule", { timeout: 300000 }, async (t) => {
  signal = t.signal;
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "style-mix-check-"));
  try {
    await fs.writeFile(path.join(dir, "pixel.png"), Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFBQIAX8jx0gAAAABJRU5ErkJggg==", "base64"));
    const design = path.join(dir, "DESIGN.md");
    await fs.writeFile(design, (await exec(process.execPath, [mix, "bauhaus", "fauvism"])).stdout);

    // 打不开的页面直接报错，不去审查浏览器的错误页；这一次也用来确认本机有 Chrome，没有就跳过
    const missing = await exec(process.execPath, [script, path.join(dir, "missing.html"), "--design", design, "--out", path.join(dir, "missing")]).then(() => null, (e) => e);
    if (/Chrome \/ Chromium \/ Edge not found|找不到 Chrome/.test(missing?.stderr)) return t.skip("没有 Chrome");
    assert.ok(missing?.code === 2 && /Cannot open/.test(missing.stderr), String(missing?.stderr));

    const extra = (r) => [...new Set(r.findings.filter((f) => f.check === "palette" && f.level === "FAIL").map((f) => f.msg.match(/--accent\d/)[0]))].sort();
    const designEn = path.join(dir, "DESIGN.en.md");
    await fs.writeFile(designEn, `${(await exec(process.execPath, [mix, "bauhaus", "fauvism"])).stdout}\nExclude from checks: \`.glass\`\n`);
    const designZh = path.join(dir, "DESIGN.zh.md");
    await fs.writeFile(designZh, `${(await exec(process.execPath, [mix, "bauhaus", "fauvism", "--lang", "zh"])).stdout}\n检查时排除：\`.glass\`\n`);

    // 互不依赖的夹具并发跑（每个 check.mjs 开自己的 Chrome），同一页面文件和同一份基线的按顺序放在一个任务里。
    // 跟滚动和计时有关的镜头、进场、原作漂移在下面单独串行跑，免得并发时 CPU 抢占让结果抖动
    const help = await exec(process.execPath, [script, "--help"]);
    assert.match(help.stdout, /^Usage: node scripts\/check\.mjs/);
    const tasks = [
      async () => { // baseline
        const ok = await check(dir, "good", good, "--design", design, "--save-baseline", path.join(dir, "baseline.json"));
        assert.equal(ok.code, 0, JSON.stringify(ok.findings, null, 2));
        assert.match(ok.verdict, /^CHECK: PASS · bauhaus\+fauvism/);
        for (const shot of ok.screenshots) assert.ok((await fs.stat(shot)).size > 0);
        // 基线按页面路径存，所以同一页面的改版都写进 good.html
        // 只有构建指纹目录变了，不算内容变化
        const rebuilt = await check(dir, "good", good.replace("0123456789ab", "fedcba987654"), "--design", design, "--baseline", path.join(dir, "baseline.json"));
        assert.equal(rebuilt.code, 0, JSON.stringify(rebuilt.findings, null, 2));
        const broken = await check(dir, "good", bad, "--design", design, "--baseline", path.join(dir, "baseline.json"));
        assert.equal(broken.code, 1);
        assert.deepEqual([...failed(broken)].sort(), ["baseline", "buttons", "contrast", "focus", "fonts", "gradient", "images", "motion", "originals", "overflow", "radius", "shadow", "structure", "targets", "texture"]);
        assert.ok(broken.findings.some((f) => f.check === "baseline" && f.samples.some((s) => s.includes("改过的描述"))));
        // 英文报告引用的规则原文也是英文（以前圆角和阴影夹着中文数据原文）
        const quoted = broken.findings.filter((f) => f.check === "radius" || f.check === "shadow");
        assert.ok(quoted.length === 2 * 2 && quoted.every((f) => !/[\u4e00-\u9fff]/.test(f.msg)), JSON.stringify(quoted.map((f) => f.msg)));
        assert.ok(broken.findings.some((f) => f.check === "baseline" && f.samples.some((s) => s.includes("- ads.js"))));
        // 点按目标门槛来自 DESIGN.md（32px）：20px 的按钮报，正文句子里的行内链接不报；--min-target 可以改门槛
        const tiny = broken.findings.find((f) => f.check === "targets");
        assert.match(tiny.msg, /smaller than 32×32px/);
        assert.ok(tiny.samples.some((x) => x.includes("button")) && !tiny.samples.some((x) => x.includes("p > a")), JSON.stringify(tiny.samples));
        // 多页面：一次查两页，基线按页面分开。旧页面照常比对；新页面只提醒没有基线；再存基线时追加新页面，不丢旧页面
        const privacy = path.join(dir, "privacy.html");
        await fs.writeFile(privacy, good.replace("<title>Fixture</title>", "<title>隐私</title>"));
        const both = await check(dir, "good", good, privacy, "--design", design, "--baseline", path.join(dir, "baseline.json"));
        assert.equal(both.code, 0, JSON.stringify(both.findings, null, 2));
        assert.match(both.verdict, /· 2 pages ·/);
        assert.deepEqual(both.findings.filter((f) => f.check === "baseline").map((f) => [f.level, f.page]), [["WARN", path.relative(process.cwd(), privacy)]]);
        await check(dir, "privacy", good.replace("<title>Fixture</title>", "<title>隐私</title>"), "--design", design, "--save-baseline", path.join(dir, "baseline.json"));
        const pages = Object.keys(JSON.parse(await fs.readFile(path.join(dir, "baseline.json"), "utf8")).pages);
        assert.equal(pages.length, 2);
        const changed = await check(dir, "good", good.replace("原来的描述", "改过的描述"), privacy, "--design", design, "--baseline", path.join(dir, "baseline.json"));
        assert.deepEqual(changed.findings.filter((f) => f.check === "baseline").map((f) => [f.level, path.basename(f.page)]), [["FAIL", "good.html"]]);
      },
      async () => { // loose
        const loose = await check(dir, "loose", page(base, `<button style="width: 20px; height: 20px; padding: 0">×</button>`), "--design", design, "--min-target", "16");
        assert.ok(!failed(loose).has("targets"));
      },
      async () => { // nav
        // 导航全站一套：同语言的两页导航不一样要报，只差语言不比
        const withNav = (items, lang) => page(base, `<nav>${items}</nav>`, lang);
        await fs.writeFile(path.join(dir, "en.html"), withNav(`<a href="/en/">Mix</a><a href="/en/guide/">Guide</a>`, "en"));
        await fs.writeFile(path.join(dir, "nav-b.html"), withNav(`<a href="/">混合</a><a href="/guide/">教程</a>`));
        // 语言切换按页面指向各自的译文，不算导航不一致
        const zhNav = (other = "/en/") => withNav(`<a href="/">混合</a><a href="/#install">安装</a><a href="${other}" hreflang="en">EN</a>`);
        const navs = await check(dir, "nav-a", zhNav(), path.join(dir, "en.html"), path.join(dir, "nav-b.html"), "--design", design);
        assert.deepEqual(navs.findings.filter((f) => f.check === "nav").map((f) => [f.level, path.basename(f.page)]), [["FAIL", "nav-b.html"]]);
        await fs.writeFile(path.join(dir, "nav-b.html"), zhNav("/en/guide/"));
        const same = await check(dir, "nav-a", zhNav(), path.join(dir, "en.html"), path.join(dir, "nav-b.html"), "--design", design);
        assert.ok(!failed(same).has("nav"));
      },
      async () => { // fonts
        const fontWarn = (r) => r.findings.some((f) => f.check === "fonts" && f.msg.startsWith("Jost did not load"));
        assert.ok(!fontWarn(await check(dir, "font-ok", fontPage(fontA), "--design", design)));
        assert.ok(fontWarn(await check(dir, "font-broken", fontPage("missing.woff2"), "--design", design)));
      },
      async () => { // fixture
        // 文字压在别的元素画出的色面上时按那个色面算对比度
        const onSlab = await check(dir, "slab", slab("0"), "--design", design);
        assert.ok(onSlab.findings.some((f) => f.check === "contrast" && f.level === "FAIL" && f.samples.some((x) => x.startsWith("main > h1"))), JSON.stringify(onSlab.findings, null, 2));
      },
      async () => { // fixture
        assert.ok(!failed(await check(dir, "slab-away", slab("3000px"), "--design", design)).has("contrast"));
      },
      async () => { // fixture
        const bar = await check(dir, "chrome", chrome, "--design", design);
        assert.ok(!failed(bar).has("contrast"), JSON.stringify(bar.findings.filter((f) => f.check === "contrast"), null, 2));
      },
      async () => { // fixture
        const scrolled = (await check(dir, "zoom", zoom(false), "--design", design)).findings.filter((f) => f.check === "overflow");
        assert.ok(scrolled.some((f) => f.level === "FAIL" && /While scrolling/.test(f.msg) && f.samples[0].includes("lens")), JSON.stringify(scrolled));
      },
      async () => { // fixture
        assert.ok(!failed(await check(dir, "zoom-clip", zoom(true), "--design", design)).has("overflow"));
      },
      async () => { // fixture
        const emoji = (await check(dir, "emoji", glyph("Try this pair ↗ or → next ✓", "▶"), "--design", design)).findings.find((f) => f.check === "emoji");
        assert.ok(emoji && emoji.level === "FAIL" && emoji.samples.length === 1 && /↗ U\+2197, ▶ U\+25B6$/.test(emoji.samples[0]), JSON.stringify(emoji));
      },
      async () => { // fixture
        assert.ok(!failed(await check(dir, "emoji-ok", glyph("Next → ← ↑ ↓ ✓ ★ 2026 #1"), "--design", design)).has("emoji"));
      },
      async () => { // fixture
        const trap = (await check(dir, "nested", nested(true), "--design", design)).findings.filter((f) => f.check === "scroll");
        assert.ok(trap.length && trap.every((f) => f.level === "FAIL" && f.samples.length === 1 && f.samples[0].includes("div.panel")), JSON.stringify(trap));
      },
      async () => { // fixture
        assert.ok(!failed(await check(dir, "nested-ok", nested(false), "--design", design)).has("scroll"));
      },
      async () => { // tension
        const flat = (await check(dir, "tense-flat", tense(true), "--design", design)).findings.filter((f) => f.check === "tension");
        assert.ok(flat.every((f) => f.level === "WARN"), JSON.stringify(flat));
        assert.ok(flat.some((f) => /largest type on the first screen is only 3\.0×/.test(f.msg)) && flat.some((f) => f.samples.some((x) => /12 × line/.test(x))) && flat.some((f) => /^Accent colors cover/.test(f.msg)), JSON.stringify(flat));
        const alive = (await check(dir, "tense-alive", tense(false), "--design", design)).findings.filter((f) => f.check === "tension");
        assert.deepEqual(alive, [], JSON.stringify(alive));
      },
      async () => { // gradient
        const grad = (await check(dir, "grad-bad", overGrad(false), "--design", design)).findings.filter((f) => f.check === "contrast");
        assert.ok(grad.some((f) => f.level === "FAIL" && f.samples.some((x) => /^p "Text over a grad" worst background pixel [0-3]\.\d\d:1 \(needs 4\.5\)$/.test(x))), JSON.stringify(grad));
        const gradOk = (await check(dir, "grad-ok", overGrad(true), "--design", design)).findings.filter((f) => f.check === "contrast");
        assert.deepEqual(gradOk, [], JSON.stringify(gradOk));
      },
      async () => { // scope
        const inScope = async (name, html) => (await check(dir, name, html, "--design", design, "--ignore", ".stage")).findings.filter((f) => f.check === "scope");
        const wide = await inScope("scope-wide", stage(true));
        assert.ok(wide.length && wide.every((f) => f.level === "WARN" && f.samples.length === 1 && f.samples[0].endsWith("button.next")), JSON.stringify(wide));
        assert.deepEqual(await inScope("scope-narrow", stage(false)), []);
      },
      async () => { // stamped
        // 原作和图注上压了东西要报；good 页面里铺在底下的质感层不算
        const stamp = (await check(dir, "stamped", stamped, "--design", design)).findings.find((f) => f.check === "originals" && f.level === "FAIL");
        assert.ok(stamp && stamp.samples.includes("main > div.hang > svg over img") && !stamp.samples.some((x) => x.includes("circle")) && stamp.samples.some((x) => x.endsWith("figcaption")), JSON.stringify(stamp));
      },
      async () => { // minimal
        // 极简主义只允许一个强调色：.dot 的 --accent3 和 .glass 的 --accent2 都要报出来，玻璃效果也要报
        const one = await check(dir, "minimal", minimal, "--mix", "minimalism+fauvism");
        assert.deepEqual(extra(one), ["--accent2", "--accent3"]);
        assert.ok(failed(one).has("glass"));
    
        // 排除区域里的问题不再算失败，区域外的照报
      },
      async () => { // scoped
        const scoped = await check(dir, "scoped", minimal, "--mix", "minimalism+fauvism", "--ignore", ".glass");
        assert.deepEqual(extra(scoped), ["--accent3"]);
        assert.ok(!failed(scoped).has("glass"));
        // DESIGN.md 里的排除行会被读到；报告语言跟着 DESIGN.md：默认的英文版出英文报告，中文版（--lang zh）出中文报告
        const scopedEn = await check(dir, "scoped-en", minimal, "--design", designEn, "--mix", "minimalism+fauvism");
        assert.deepEqual(extra(scopedEn), ["--accent3"]);
        assert.match(scopedEn.verdict, /\d+ failed, \d+ warnings; not checked: \.glass/);
        assert.match(scopedEn.findings.find((f) => f.check === "palette" && f.level === "FAIL").msg, /^Uses --accent3; the structure allows only 1 accent colors$/);
        const scopedZh = await check(dir, "scoped-zh", minimal, "--design", designZh, "--mix", "minimalism+fauvism");
        assert.deepEqual(extra(scopedZh), ["--accent3"]);
        assert.match(scopedZh.verdict, /项未通过，\d+ 项提醒；不检查 \.glass/);
        assert.match(scopedZh.findings.find((f) => f.check === "palette" && f.level === "FAIL").msg, /^用了 --accent3，骨架只允许 1 个强调色$/);
        // --lang 盖过 DESIGN.md 的语言
        assert.match((await check(dir, "scoped-zh-en", minimal, "--design", designZh, "--mix", "minimalism+fauvism", "--lang", "en")).verdict, /not checked: \.glass/);
      },
    ];
    const width = Math.max(2, Math.floor(os.availableParallelism() / 2));
    let next = 0;
    const results = (await Promise.all(Array.from({ length: width }, async () => {
      const done = [];
      while (next < tasks.length) done.push(await tasks[next++]().then(() => null, (e) => e));
      return done;
    }))).flat();
    const error = results.find(Boolean);
    if (error) throw error;

    const shake = (await check(dir, "dash-fast", dash(true), "--design", design)).findings.filter((f) => f.check === "camera");
    assert.ok(shake.length && shake.every((f) => f.level === "WARN") && shake[0].samples[0].includes("div.dash"), JSON.stringify(shake));
    const calm = await check(dir, "dash-calm", dash(false), "--design", design);
    assert.ok(!calm.findings.some((f) => f.check === "camera"), JSON.stringify(calm.findings.filter((f) => f.check === "camera")));
    assert.ok(!(await check(dir, "dash-steps", jolt, "--design", design)).findings.some((f) => f.check === "camera"));
    const moves = async (name, html) => (await check(dir, name, html, "--design", design)).findings.filter((f) => f.check === "entrance");
    assert.deepEqual(await moves("entrance-self", entrance(true)), []);
    const scrollOnly = await moves("entrance-scroll", entrance(false));
    assert.ok(scrollOnly.length === 1 && scrollOnly[0].level === "WARN" && scrollOnly[0].width === 1440, JSON.stringify(scrollOnly));
    const settled = await check(dir, "entering", entering, "--design", design);
    assert.ok(!settled.findings.some((f) => f.check === "camera"), JSON.stringify(settled.findings.filter((f) => f.check === "camera")));
    assert.ok(!failed(await check(dir, "skew-ok", skewed(true), "--design", design)).has("contrast"));
    const skewBad = (await check(dir, "skew-bad", skewed(false), "--design", design)).findings.filter((f) => f.check === "contrast");
    assert.ok(skewBad.length && /::before or ::after/.test(skewBad[0].samples[0]), JSON.stringify(skewBad));
    assert.ok(!failed(await check(dir, "sweep-parked", sweep(true), "--design", design)).has("contrast"));
    const swept = (await check(dir, "sweep-over", sweep(false), "--design", design)).findings.filter((f) => f.check === "contrast");
    assert.ok(swept.length && /::before or ::after/.test(swept[0].samples.join(" ")), JSON.stringify(swept));
    // 页面写了 scroll-behavior: smooth 时，量之前的滚动也要立刻到位，否则框在视口外，全记成"量不了"
    const under = (await check(dir, "underlined", underlined, "--design", design)).findings.filter((f) => f.check === "contrast");
    assert.deepEqual(under, [], JSON.stringify(under));
    const play = async (name, html) => (await check(dir, name, html, "--design", design)).findings.filter((f) => f.check === "motion");
    const noButton = await play("loop", looping("none"));
    assert.ok(noButton.length === 1 && noButton[0].level === "WARN" && noButton[0].samples[0] === "bob on h1" && /no "Play motion" button/.test(noButton[0].msg), JSON.stringify(noButton));
    const dead = await play("loop-media", looping("media"));
    assert.ok(dead.length === 1 && /starts no animation/.test(dead[0].msg), JSON.stringify(dead));
    const motionSwitch = (await fs.readFile(design, "utf8")).match(/<script>\n\/\/ Motion switch[\s\S]*?<\/script>/)[0];
    assert.deepEqual(await play("loop-switch", looping("switch", motionSwitch)), []);
    const holes = (await check(dir, "cells-4", cells(4), "--design", design)).findings.filter((f) => f.check === "grid");
    assert.ok(holes.length && holes.every((f) => f.level === "WARN") && /2 empty cells/.test(holes[0].samples[0]), JSON.stringify(holes));
    assert.ok(!(await check(dir, "cells-6", cells(6), "--design", design)).findings.some((f) => f.check === "grid"));
    const driftSw = await check(dir, "drift-switch", driftingSwitch(motionSwitch), "--design", design);
    assert.ok(!failed(driftSw).has("originals"), JSON.stringify(driftSw.findings.filter((f) => f.check === "originals")));
    assert.ok(!(await check(dir, "sticky-cells", stickyCells, "--design", design)).findings.some((f) => f.check === "grid"));
    const drift = await check(dir, "drift", drifting, "--design", design);
    assert.ok(!failed(drift).has("originals"), JSON.stringify(drift.findings.filter((f) => f.check === "originals")));
  } finally {
    await fs.rm(dir, { recursive: true, force: true });
  }
});
