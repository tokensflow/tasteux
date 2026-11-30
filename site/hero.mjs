import { esc } from "./catalog.mjs";
import { imageMarkup } from "./images.mjs";
import { UI } from "./i18n.mjs";
// 图标一律用内联 SVG：U+2197 这类箭头字符在 iOS 上会被渲染成 emoji（蓝色方块）
const icon = (d) => `<svg class="icon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false"><path d="${d}"/></svg>`;
const ARROW_NE = icon("M4.5 11.5 11.5 4.5M6 4.5h5.5V10"), ARROW_L = icon("M14 8H2.5M6.5 4 2.5 8l4 4"), ARROW_R = icon("M2 8h11.5M9.5 4l4 4-4 4");

export const HERO_SLIDES = [
  { s: "bauhaus", f: "fauvism", title: ["包豪斯定网格，", "野兽派给颜色。"], description: "版面按包豪斯的几何模块分栏，颜色换成野兽派的朱红、翠绿和钴蓝。排版规整，色块更大胆。", mood: "模块与纯色", en: { title: ["Bauhaus sets the grid,", "Fauvism brings the color."], description: "Bauhaus modular grids meet Fauvist vermilion, emerald, and cobalt—disciplined structure with bold blocks of color.", mood: "Modules & pure color" } },
  { s: "minimalism", f: "ukiyo-e", title: ["大面积留白，", "只放一张木版画。"], description: "极简骨架只留单栏和一个强调色，主视觉用浮世绘的平涂套色、细黑轮廓与浪纹。", mood: "留白与木版画", en: { title: ["Generous whitespace,", "one woodblock print."], description: "A Minimalist structure keeps one column and a single accent; Ukiyo-e brings flat color, fine black keylines, and wave motifs.", mood: "Space & woodblock" } },
  { s: "art-deco", f: "dunhuang", title: ["中轴对称的双线框，", "填上土红与石青。"], description: "装饰艺术的细线框沿中轴展开，颜色取敦煌壁画的土红、石青和赭黄，壁面斑驳被骨架调淡。", mood: "中轴与矿物色", en: { title: ["Double-ruled symmetry,", "in earth red and azurite."], description: "Art Deco's hairline double frames anchor the central axis; Dunhuang murals supply earth red and azurite, with plaster texture dialed back by the structure.", mood: "Axis & mineral color" } },
  { s: "memphis", f: "fauvism", title: ["错位的几何块，", "加一层硬投影。"], description: "孟菲斯负责错位排列和硬投影，野兽派提供撞色底和粗笔触插图，适合市集、演出等活动主视觉。", mood: "错位与硬投影", en: { title: ["Offset geometric blocks,", "cast in hard shadow."], description: "Memphis drives the tilted blocks and hard drop shadows; Fauvism brings clashing hues and raw brushwork—built for markets, shows, and events.", mood: "Offsets & hard shadows" } },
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
    const sizes = S.id === "minimalism" ? "(max-width: 720px) calc(100vw - 90px), (max-width: 1100px) 46vw, 700px" : S.id === "art-deco" ? "(max-width: 720px) 54vw, (max-width: 1100px) 30vw, 440px" : "(max-width: 720px) calc((100vw - 90px) / 2), (max-width: 1100px) 22vw, 300px";
    const level = Math.min(F.texture.level, st.textureCap);
    const palette = { ...F.palette, accent2: st.accentSlots < 2 ? F.palette.surface : F.palette.accent2, accent3: st.accentSlots < 2 ? F.palette.muted : st.accentSlots < 3 ? F.palette.accent2 : F.palette.accent3 };
    const vars = Object.entries(palette).map(([key, value]) => `--${key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}:${value}`);
    vars.push(`--font-display:"${st.type.display.family}",${st.type.zh}`, `--font-body:"${st.type.body.family}",${st.type.zh}`, `--display-weight:${st.type.display.weight}`, `--display-tracking:${st.type.display.tracking}`, `--display-transform:${st.type.display.transform}`, `--tex-level:${level}`);
    let visual = imageMarkup(F.id, { imageBase, sizes, loading: i ? "lazy" : "eager", priority: i ? "low" : "high" });
    if (i) visual = visual.replace(/\b(src|srcset)=/g, "data-$1=");
    return `<article class="hero-slide" id="hero-slide-${i + 1}"${i ? " hidden" : ""} role="group" aria-roledescription="${L.slide}" aria-label="${i + 1} / ${HERO_SLIDES.length}${lang === "en" ? ": " : "："}${esc(name)}" data-s="${S.id}" data-f="${F.id}" style="${esc(vars.join(";"))}">
      <div class="hero-copy"><p class="hero-mix"><span>${String(i + 1).padStart(2, "0")}</span> ${esc(name)}</p><h2>${copy(slide).title.map((line) => `<span>${esc(line)}</span>`).join("")}</h2><p class="hero-description">${esc(copy(slide).description)}</p><a class="hero-cta" href="#mix=${S.id}+${F.id}" data-hero-mix>${L.tryPair} ${ARROW_NE}</a><p class="hero-roles">${L.skeleton} / ${esc(S.name)}<br>${L.skin} / ${esc(F.name)}</p></div>
      <div class="hero-poster pv" data-structure="${S.id}" data-texture="${level ? F.texture.kind : "none"}" aria-hidden="true"><div class="pv-tex"></div><div class="hero-poster-content"><span class="hero-poster-meta">${L.posterMeta(String(i + 1).padStart(2, "0"))}</span><span class="hero-wordmark" lang="en"><span>Style</span><span>Mix<span class="hero-period">.</span></span></span><figure class="hero-art">${visual}</figure><div class="hero-shapes"><i></i><i></i><i></i></div><div class="hero-poster-foot"><span>${esc(copy(slide).mood)}</span><span>${L.posterCount(schools.filter((s) => s.roles.includes("structure")).length, schools.length)}</span></div></div></div>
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
