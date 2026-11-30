import { esc } from "./catalog.mjs";
import { UI } from "./i18n.mjs";
// 图标一律用内联 SVG：U+2197 这类箭头字符在 iOS 上会被渲染成 emoji（蓝色方块）
const icon = (d) => `<svg class="icon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false"><path d="${d}"/></svg>`;
const ARROW_NE = icon("M4.5 11.5 11.5 4.5M6 4.5h5.5V10"), ARROW_L = icon("M14 8H2.5M6.5 4 2.5 8l4 4"), ARROW_R = icon("M2 8h11.5M9.5 4l4 4-4 4");

// 四版样板页（scripts/showcase.mjs 生成到 /showcase/vN/）：每版一对流派、一套自己的滚动动效
export const HERO_SLIDES = [
  { v: "v1", s: "suprematism", f: "baroque", mood: "斜切与金光", title: ["至上主义斜切版面，", "巴洛克铺上金与暗红。"], description: "一块斜放的大色板切开整屏，标题沿对角线错开；巴洛克给出深褐底、金色细线和暗角。往下滚，色板和原作以不同速度移动。",
    en: { mood: "Slabs and gold", title: ["Suprematist slabs,", "Baroque gold and shadow."], description: "A tilted slab cuts across the screen and the headline steps along the diagonal; Baroque brings the umber ground, gold rules and a vignette. Scroll, and the slab and the painting move at different speeds." } },
  { v: "v2", s: "futurism", f: "expressionism", mood: "速度与刻痕", title: ["未来主义的速度线，", "表现主义的刀刻与浓色。"], description: "整排内容横向滑动，远近速度不同，放射线随滚动张开；表皮是木刻的粗刀痕和浓烈的群青与镉红。",
    en: { mood: "Speed and gouge", title: ["Futurist speed lines,", "Expressionist gouge and heat."], description: "Whole rows slide sideways at different speeds and the rays open as you scroll; the surface is woodcut gouge marks in deep ultramarine and cadmium red." } },
  { v: "v3", s: "dada", f: "pop", mood: "拼贴与网点", title: ["达达把版面撕开重贴，", "波普印上网点与原色。"], description: "标题和原作像剪报一样歪着贴上，往下滚会被甩出画面，下一块再一下拍进来；表皮是网点、黑描边和亮原色。",
    en: { mood: "Collage and dots", title: ["Dada tears the layout up,", "Pop prints it in dots."], description: "Headline and painting are pasted on askew like clippings; scroll and they get flung off while the next block slaps into place. The surface is halftone dots, black outlines and bright primaries." } },
  { v: "v4", s: "cubism", f: "fauvism", mood: "碎面与撞色", title: ["立体主义切成碎面，", "野兽派泼上撞色。"], description: "几块碎面随滚动各自错开、旋转，标题拖出一层错位的影子，卡片从两侧斜着归位；表皮是野兽派的朱红、翠绿与斑驳色块。",
    en: { mood: "Facets and clash", title: ["Cubist facets,", "Fauvist clashing color."], description: "Facets drift and turn apart as you scroll, the headline drags an offset echo, and cards swing in from both sides; the surface is Fauvist vermilion, emerald and dappled patches." } },
];

// schools 已经是目标语言的视图；lang 决定固定文字和每组轮播的文案。
export function heroMarkup(schools, imageBase, lang = "zh") {
  const L = UI[lang];
  const copy = (slide) => (lang === "en" ? slide.en : slide);
  const byId = Object.fromEntries(schools.map((s) => [s.id, s]));
  const names = [];
  const slides = HERO_SLIDES.map((slide, i) => {
    const S = byId[slide.s];
    const F = byId[slide.f];
    if (!S?.roles.includes("structure") || !F) throw new Error(L.badSlide(slide.s, slide.f));
    const name = `${S.name} × ${F.name}`;
    names.push(name);
    const st = S.structure;
    const level = Math.min(F.texture.level, st.textureCap);
    const palette = { ...F.palette, accent2: st.accentSlots < 2 ? F.palette.surface : F.palette.accent2, accent3: st.accentSlots < 2 ? F.palette.muted : st.accentSlots < 3 ? F.palette.accent2 : F.palette.accent3 };
    const vars = Object.entries(palette).map(([key, value]) => `--${key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}:${value}`);
    vars.push(`--font-display:"${st.type.display.family}",${st.type.zh}`, `--font-body:"${st.type.body.family}",${st.type.zh}`, `--display-weight:${st.type.display.weight}`, `--display-tracking:${st.type.display.tracking}`, `--display-transform:${st.type.display.transform}`, `--tex-level:${level}`);
    const url = `/showcase/${slide.v}/`;
    return `<article class="hero-slide" id="hero-slide-${i + 1}"${i ? " hidden" : ""} role="group" aria-roledescription="${L.slide}" aria-label="${i + 1} / ${HERO_SLIDES.length}${lang === "en" ? ": " : "："}${esc(name)}" data-s="${S.id}" data-f="${F.id}" data-v="${slide.v}" style="${esc(vars.join(";"))}">
      <div class="hero-copy"><p class="hero-mix"><span>${String(i + 1).padStart(2, "0")}</span> ${esc(name)}</p><h2>${copy(slide).title.map((line) => `<span>${esc(line)}</span>`).join("")}</h2><p class="hero-description">${esc(copy(slide).description)}</p><a class="hero-cta" href="#mix=${S.id}+${F.id}" data-hero-mix>${L.tryPair} ${ARROW_NE}</a><a class="hero-full" href="${url}" target="_blank" rel="noopener">${L.openShowcase} ${ARROW_NE}</a><p class="hero-roles">${L.skeleton} / ${esc(S.name)}<br>${L.skin} / ${esc(F.name)}</p></div>
      <div class="hero-window" aria-hidden="true"><div class="hero-window-bar"><i></i><i></i><i></i><span>tasteux.com${url}</span></div><div class="hero-window-view"><iframe ${i ? "data-src" : "src"}="${url}" title="${esc(name)}" tabindex="-1" loading="lazy"></iframe></div></div>
    </article>`;
  }).join("");
  const mixes = HERO_SLIDES.map((slide, i) => `<a href="#mix=${slide.s}+${slide.f}">${esc(names[i])}</a>`).join("");
  return `<div class="hero-slides" id="hero-slides">${slides}</div><div class="hero-controls" hidden><button type="button" class="hero-rotation" data-hero-rotation aria-controls="hero-slides">${L.autoplay}</button><div class="hero-pickers" role="group" aria-label="${L.pickExample}">${names.map((name, i) => `<button type="button" data-hero-picker aria-controls="hero-slide-${i + 1}" aria-label="${esc(L.showSlide(i + 1, name))}" aria-pressed="${i === 0}"><span>${String(i + 1).padStart(2, "0")}</span><span>${esc(copy(HERO_SLIDES[i]).mood)}</span></button>`).join("")}</div><div class="hero-arrows"><button type="button" data-hero-prev aria-label="${L.prevExample}" aria-controls="hero-slides">${ARROW_L}</button><button type="button" data-hero-next aria-label="${L.nextExample}" aria-controls="hero-slides">${ARROW_R}</button></div></div><p class="hero-status" aria-live="polite" aria-atomic="true"></p><nav class="hero-combinations" aria-label="${L.featured}"><span>${L.featuredShort}</span>${mixes}</nav><p class="hero-disclaimer">${L.heroDisclaimer}</p>`;
}

export function enhanceHero(root, options = {}) {
  if (!root || root.dataset.enhanced) return;
  const slides = [...root.querySelectorAll(".hero-slide")];
  if (!slides.length) return;
  const pickers = [...root.querySelectorAll("[data-hero-picker]")];
  const rotation = root.querySelector("[data-hero-rotation]");
  const status = root.querySelector(".hero-status");
  const doc = root.ownerDocument;
  const L = UI[options.lang ?? "zh"];
  const media = options.media ?? matchMedia("(prefers-reduced-motion: reduce)");
  const clock = options.clock ?? globalThis;
  let index = 0;
  let wanted = false;
  let hovering = false;
  let visible = true;
  let timer;
  let started = false;
  const schedule = () => {
    clock.clearTimeout(timer);
    const running = wanted && !hovering && visible && !doc.hidden && !media.matches;
    root.dataset.rotation = running ? "playing" : "paused";
    status.setAttribute("aria-live", wanted ? "off" : "polite");
    rotation.disabled = media.matches;
    rotation.textContent = media.matches ? L.reducedMotion : wanted ? L.pause : L.autoplay;
    if (running) timer = clock.setTimeout(() => show(index + 1), 6500);
  };
  const show = (next) => {
    index = (next + slides.length) % slides.length;
    root.dataset.transition = String(started);
    started = true;
    slides.forEach((slide, i) => { slide.hidden = i !== index; });
    pickers.forEach((picker, i) => picker.setAttribute("aria-pressed", String(i === index)));
    options.onShow?.(slides[index]);
    schedule();
    status.textContent = slides[index].getAttribute?.("aria-label") ?? `${index + 1} / ${slides.length}`;
  };
  const manual = (next) => { wanted = false; show(next); };
  root.dataset.enhanced = "true";
  root.setAttribute("aria-roledescription", L.carousel);
  root.querySelector(".hero-controls").hidden = false;
  root.querySelector("[data-hero-prev]").addEventListener("click", () => manual(index - 1));
  root.querySelector("[data-hero-next]").addEventListener("click", () => manual(index + 1));
  pickers.forEach((picker, i) => picker.addEventListener("click", () => manual(i)));
  rotation.addEventListener("click", () => { wanted = !media.matches && !wanted; schedule(); });
  root.addEventListener("pointerenter", () => { hovering = true; schedule(); });
  root.addEventListener("pointerleave", () => { hovering = false; schedule(); });
  root.addEventListener("focusin", () => { wanted = false; schedule(); });
  root.addEventListener("keydown", (e) => {
    const i = pickers.indexOf(e.target);
    if (i < 0) return;
    const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: slides.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    manual(next);
    pickers[index].focus();
  });
  root.addEventListener("click", (e) => {
    if (!e.target.closest("[data-hero-mix]") || !options.onSelect || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    options.onSelect(slides[index].dataset.s, slides[index].dataset.f);
  });
  media.addEventListener("change", () => { if (media.matches) wanted = false; schedule(); });
  doc.addEventListener("visibilitychange", schedule);
  const Observer = doc.defaultView?.IntersectionObserver;
  if (Observer) new Observer(([entry]) => { visible = entry.isIntersecting; schedule(); }).observe(root);
  show(0);
}

// 让当前这张的样板页在窗口里自动慢慢往下滚，播出它自己的滚动动效；到底停一下再回到顶部。
// 样板页设了 scroll-behavior: smooth，每帧都要用 instant 滚，否则平滑动画不停被打断，画面几乎不动。
// 窗口按 1280 宽渲染再缩放（窄屏直接按窗口宽度渲染手机版）；iframe 不接收指针，页面自己的滚动不会被它截走。
export function playShowcase(root) {
  const win = root.ownerDocument.defaultView;
  const reduce = win.matchMedia("(prefers-reduced-motion: reduce)");
  const fit = () => root.querySelectorAll(".hero-window-view").forEach((view) => {
    const frame = view.querySelector("iframe");
    const w = view.clientWidth;
    if (!w) return;
    const vw = w >= 560 ? 1280 : w;
    const k = w / vw;
    Object.assign(frame.style, { width: `${vw}px`, height: `${view.clientHeight / k}px`, transform: `scale(${k})` });
  });
  new win.ResizeObserver(fit).observe(root);
  fit();
  let visible = false, wrap = false, last = 0, hold = 0, y = 0, current = null;
  new win.IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(root);
  const tick = (t) => {
    win.requestAnimationFrame(tick);
    const dt = Math.min(64, t - last); last = t;
    const frame = root.querySelector(".hero-slide:not([hidden]) iframe");
    if (frame !== current) { current = frame; y = 0; hold = 900; fit(); }
    let page;
    try { page = frame?.contentWindow; if (!page?.document.body) return; } catch { return; }
    if (reduce.matches || !visible || root.ownerDocument.hidden) return;
    if (hold > 0) { hold -= dt; return; }
    if (wrap) { wrap = false; y = 0; hold = 900; page.scrollTo({ top: 0, behavior: "instant" }); return; }
    const max = page.document.documentElement.scrollHeight - page.innerHeight;
    y = Math.min(max, y + dt * 0.11 * Math.max(1, page.innerHeight / 600));
    if (y >= max) { wrap = true; hold = 1600; }
    page.scrollTo({ top: y, behavior: "instant" });
  };
  win.requestAnimationFrame(tick);
}
