import { plateMarkup, structurePickerMarkup, surfacePickerMarkup, groupPickerMarkup } from "./catalog.mjs";
import { imageUrls, setImageSource, clearImageSource, fallbackImage } from "./images.mjs";
import { createFontLoader, fontsHref } from "./fonts.mjs";
import { heroMarkup, enhanceHero } from "./hero.mjs";
import { contrast, paletteVars, texAngle } from "./palette.mjs";
import { createStyle } from "./style.mjs";
import { UI, clause as clauseIn, joinList } from "./i18n.mjs";
import { INSTALL_TARGETS as TARGETS, installCommand, targetButtonsMarkup, skillVersionsMarkup, localTarget } from "./install.mjs";

const DATA_URL = "../skill/schools.json";
const DEFAULT_MIX = ["constructivism", "ukiyo-e"];
const DEFAULT_SUBJECT = "a poster for an independent bookstore called Paper Pages";
const PV_WIDTH = 900;

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
// 动效开关（DESIGN.md 动效）：<head> 里的脚本管 html.motion，减少动态效果时访客按了"播放动效"才加上；页面上要不要动都看这个类
const still = () => !document.documentElement.classList.contains("motion");
const behavior = () => (still() ? "auto" : "smooth");

// 页面语言：英文首页（/）的 <html lang="en"> 让工作台界面和导出都用英文
const LANG = document.documentElement.lang === "en" ? "en" : "zh";
const L = UI[LANG];
// 原图兜底路径：中文首页在 /zh/ 下，所以一律从站点根取 /img/
const IMG_ROOT = "/img/";
let style = null;
let schools = [];
let structures = [];
let byId = {};
let groups = {};
let stagePv = null;
let prevPv = null;
let fromLink = false;
let last = null;
let compareOn = false;
const state = { s: DEFAULT_MIX[0], f: DEFAULT_MIX[1], target: TARGETS[0].id };

// ---------- 混合规则（与 skill/references/mixing.md 一致） ----------
const clause = (text) => clauseIn(text, LANG);
// 英文界面里流派名本身就是英文，不再在旁边重复一遍
const enName = (text) => (LANG === "en" ? "" : ` <span class="en" lang="en">${esc(text)}</span>`);


const isStructure = (s) => s.roles.includes("structure");
// 混合与导出全部交给 skill 的 style.mjs，工作台和 mix.mjs 的输出逐字一致
const mix = (S, F) => style.mix(S, F, LANG);
const subjectText = () => $("subject").value.trim() || DEFAULT_SUBJECT;
const codePrompt = (m) => style.codePrompt(m);
const imagePrompt = (m) => style.imagePrompt(m, subjectText());
const designDoc = (m) => style.designDoc(m, subjectText());


const fontStack = (family, zh) => `"${family}", ${zh}`;

// ---------- 把一个画派组合画到 .pv 元素上 ----------
function paint(el, S, F) {
  const m = mix(S, F);
  const t = S.structure.type;
  for (const [k, v] of Object.entries(paletteVars(F.palette, S.structure.accentSlots))) el.style.setProperty(k, v);
  el.style.setProperty("--font-display", fontStack(t.display.family, t.zh));
  el.style.setProperty("--font-body", fontStack(t.body.family, t.zh));
  el.style.setProperty("--display-weight", t.display.weight);
  el.style.setProperty("--display-transform", t.display.transform);
  el.style.setProperty("--display-tracking", t.display.tracking);
  el.style.setProperty("--tex-level", m.level);
  const angle = texAngle(S, m.kind);
  if (angle) el.style.setProperty("--tex-angle", angle); else el.style.removeProperty("--tex-angle");
  el.dataset.structure = S.id;
  el.dataset.texture = m.kind;
  const img = el.querySelector(".pv-img img");
  if (F.img === false) {
    if (img) clearImageSource(img);
    delete el.dataset.img;
    return m;
  }
  if (img) {
    const changed = img.dataset.school !== F.id;
    if (changed) delete el.dataset.img;
    const sizes = updateImageSizes(img);
    if (changed) setImageSource(img, F.id, sizes);
  }
  return m;
}

function makePv() {
  const pv = $("pv-tpl").content.firstElementChild.cloneNode(true);
  const img = pv.querySelector(".pv-img img");
  img.addEventListener("error", () => {
    if (!fallbackImage(img, `${IMG_ROOT}${img.dataset.school}.jpg`)) pv.dataset.img = "none";
  });
  return pv;
}

function updateImageSizes(img) {
  const sizes = `${Math.ceil(img.getBoundingClientRect().width) || 100}px`;
  img.sizes = sizes;
  const source = img.parentElement.querySelector("source");
  if (source) source.sizes = sizes;
  return sizes;
}

const sizer = new ResizeObserver((entries) => {
  for (const e of entries) {
    e.target.style.setProperty("--s", e.contentRect.width / PV_WIDTH);
    const img = e.target.querySelector(".pv-img img");
    if (img?.dataset.school) updateImageSizes(img);
  }
});

function scaled(box, S, F) {
  const pv = makePv();
  pv.setAttribute("aria-hidden", "true");
  paint(pv, S, F);
  if (box.clientWidth) box.style.setProperty("--s", box.clientWidth / PV_WIDTH);
  box.append(pv);
  const img = pv.querySelector(".pv-img img");
  if (img.dataset.school) updateImageSizes(img);
  sizer.observe(box);
  return pv;
}

function thumb(S, F) {
  const box = document.createElement("div");
  box.className = "thumb";
  scaled(box, S, F);
  return box;
}

// ---------- 提示词 ----------



// ---------- 每个强调色上能放什么（与 skill/scripts/mix.mjs 一致） ----------



// ---------- 图鉴 ----------

function renderPlates() {
  const sBox = $("plates-structure");
  const fBox = $("plates-surface");
  const previews = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const s = byId[entry.target.dataset.school];
      loadFonts(s);
      entry.target.querySelector(".slot")?.replaceWith(thumb(s, s));
      observer.unobserve(entry.target);
    }
  }, { rootMargin: "240px 0px" });
  schools.forEach((s, i) => {
    let el = $(`plate-${s.id}`);
    if (!el) {
      const box = isStructure(s) ? sBox : fBox;
      box.insertAdjacentHTML("beforeend", plateMarkup(s, i, undefined, LANG));
      el = $(`plate-${s.id}`);
    }
    if (isStructure(s)) {
      previews.observe(el);
    } else {
      const study = el.querySelector(".pv-study");
      for (const [k, v] of Object.entries(paletteVars(s.palette, 3))) study.style.setProperty(k, v);
      study.style.setProperty("--tex-level", s.texture.level);
      study.dataset.texture = s.texture.kind;
      const img = study.querySelector(".study-img img");
      if (!img) return;
      const mark = () => (study.dataset.img = img.naturalWidth ? "ok" : "none");
      img.addEventListener("load", mark);
      img.addEventListener("error", () => {
        if (!fallbackImage(img, `${IMG_ROOT}${s.id}.jpg`)) mark();
      });
      if (img.complete) mark();
    }
  });
  const nS = structures.length;
  $("plates-title").textContent = L.platesTitle(schools.length);
  $("structure-title").textContent = L.structureTitle(nS);
  $("surface-title").textContent = L.surfaceTitle(schools.length - nS);
}

// ---------- 工作台：选骨架、选表皮 ----------
function renderPickers() {
  const sBox = $("pick-structure");
  if (!sBox.children.length) sBox.innerHTML = structurePickerMarkup(schools);
  for (const s of structures) {
    const b = sBox.querySelector(`[data-id="${s.id}"]`);
    b.addEventListener("pointerenter", () => loadFonts(s));
    b.addEventListener("focus", () => loadFonts(s));
  }
  $("structure-count").textContent = L.structureCount(structures.length);
  $("surface-count").textContent = L.surfaceCount(schools.length);

  if (!$("skin-groups").children.length) $("skin-groups").innerHTML = groupPickerMarkup(schools, groups);
  if (!$("pick-surface").children.length) $("pick-surface").innerHTML = surfacePickerMarkup(schools, groups);
  $("pick-surface").querySelectorAll(".skin img").forEach((img) => img.addEventListener("error", () => {
    if (!fallbackImage(img, `${IMG_ROOT}${img.closest(".skin").dataset.id}.jpg`)) img.closest(".skin").dataset.img = "none";
  }));
  $("pick-surface").addEventListener("scroll", markGroup, { passive: true });

  stagePv = scaled($("stage"), byId[state.s], byId[state.f]);
  const stageImage = stagePv.querySelector(".pv-img img");
  stageImage.loading = "eager";
  stageImage.fetchPriority = "high";
  stagePv.removeAttribute("aria-hidden");
  stagePv.setAttribute("role", "img");
}

const stripLeft = (strip, el) => el.getBoundingClientRect().left - strip.getBoundingClientRect().left + strip.scrollLeft;

function scrollGroup(g) {
  const strip = $("pick-surface");
  const first = strip.querySelector(`.skin-group[data-group="${g}"] .skin`);
  if (first) strip.scrollTo({ left: stripLeft(strip, first) - parseFloat(getComputedStyle(strip).paddingLeft), behavior: behavior() });
}

function markGroup() {
  const strip = $("pick-surface");
  let current = null;
  for (const box of strip.querySelectorAll(".skin-group")) {
    if (stripLeft(strip, box) - strip.scrollLeft <= 40) current = box.dataset.group;
  }
  document.querySelectorAll(".grp").forEach((b) => {
    const on = b.dataset.group === current;
    b.classList.toggle("is-on", on);
    if (on) b.setAttribute("aria-current", "true");
    else b.removeAttribute("aria-current");
  });
}

function reveal1(strip, el, how) {
  if (strip.scrollWidth <= strip.clientWidth) return;
  const x = stripLeft(strip, el);
  const pad = 24;
  if (x - pad < strip.scrollLeft) strip.scrollTo({ left: x - pad, behavior: how });
  else if (x + el.offsetWidth + pad > strip.scrollLeft + strip.clientWidth) strip.scrollTo({ left: x + el.offsetWidth + pad - strip.clientWidth, behavior: how });
}

function renderTargets() {
  $("targets").innerHTML = targetButtonsMarkup(state.target, LANG);
  const t = localTarget(TARGETS.find((x) => x.id === state.target), LANG);
  $("target-path").textContent = t.dir;
  $("install-out").textContent = installCommand(t, location.href, LANG);
  $("skill-invocation").textContent = t.invocation;
  $("skill-activation").textContent = t.activation;
  $("selected-skill-download").href = t.archive;
  $("selected-skill-download").download = t.archive.split("/").pop();
  if (!$("skill-versions").children.length) $("skill-versions").innerHTML = skillVersionsMarkup(LANG);
}

function renderLabel(m) {
  const { S, F } = m;
  const p = F.palette;
  const body = contrast(p.ink, p.bg);
  const button = contrast(p.onAccent, p.accent);
  const ok = body >= 4.5 && button >= 4.5;
  const t = S.structure.type;
  const texture = m.kind === "none" ? L.flat : `${F.texture.desc} · ${m.level.toFixed(2)}${m.capped ? L.capNote(S.name, S.structure.textureCap) : ""}`;
  const open = $("label").querySelector("details")?.open ?? false;
  $("label").innerHTML = `<details${open ? " open" : ""}>
    <summary>
      <h4>${m.pure ? esc(S.name) : `${esc(S.name)} × ${esc(F.name)}`}${enName(m.pure ? S.en : `${S.en} × ${F.en}`)}</h4>
      <span class="more">${L.details}</span>
    </summary>
    <div class="label-body">
    <dl>
      <dt>${L.fonts}</dt><dd>${esc(t.display.family)} / ${esc(t.body.family)}</dd>
      <dt>${L.texture}</dt><dd>${esc(texture)}</dd>
      <dt>${L.contrastLabel}</dt><dd class="${ok ? "" : "warn"}">${L.contrastLine(body.toFixed(1), button.toFixed(1), ok)}</dd>
    </dl>
    </div>
  </details>`;
}

// ---------- 两栏展签 ----------
function textureDuty({ S, F, kind, capped }) {
  if (kind !== "none") return [L.texDuty(F.texture.desc), capped ? L.texSoftened(S.name) : ""];
  return [F.texture.kind !== "none" ? L.texFlattened(S.name) : L.texNone];
}

function colorDuty({ S, F, pure, accents }) {
  if (pure || accents.length >= 3) return [L.colorDuty(clause(F.colorUsage))];
  const used = accents.length === 1 ? L.onlyMain : L.mainAndOne;
  return [L.paletteOf(F.name, used), L.rulesOf(S.name)];
}

const visualDuty = (F) => [L.visualDuty(joinList(F.motifs.slice(0, 2), LANG))];

function duoCol(s, role, title, items) {
  const item = ([text, note]) => `<li>${esc(text)}${note ? `<span class="duo-cap">${esc(note)}</span>` : ""}</li>`;
  return `<div class="duo-col">
    <p class="duo-meta">${role ? `<b>${role}</b> · ` : ""}${esc(s.era)}</p>
    <h4>${title}</h4>
    <p class="duo-intro">${esc(s.intro)}</p>
    <div class="duo-does"><span>${L.duties}</span><ul>${items.map(item).join("")}</ul></div>
  </div>`;
}

function duties(m) {
  const { S, F } = m;
  const st = S.structure;
  const tex = textureDuty(m);
  if (m.pure)
    return [
      {
        s: S,
        role: "",
        items: [...L.pureDuty(clause(st.grid), st.type.display.family, clause(F.colorUsage), tex[0].replace(L.texPrefix, "")).map((x) => [x]), visualDuty(F)],
      },
    ];
  return [
    { s: S, role: L.skeleton, items: [[L.layoutDuty(clause(st.grid))], [L.fontDuty(st.type.display.family)]] },
    { s: F, role: L.skin, items: [colorDuty(m), tex, visualDuty(F)] },
  ];
}

function renderDuo(m) {
  const named = (s) => `${esc(s.name)}${enName(s.en)}`;
  const heading = m.pure ? L.meetOne : L.meetTwo;
  $("duo-title").textContent = heading;
  document.querySelector(".to-duo").textContent = `${heading} ↓`;
  $("duo-cols").classList.toggle("is-pure", m.pure);
  $("duo-cols").innerHTML = duties(m)
    .map(({ s, role, items }) => duoCol(s, role, m.pure ? L.pureTitle(named(s)) : named(s), items))
    .join("");
  $("duo").hidden = false;
}

// ---------- 这次变了什么 ----------
const nameOf = (id) => byId[id].name;
const combo = ({ s, f }) => (s === f ? L.pureName(nameOf(s)) : `${nameOf(s)} × ${nameOf(f)}`);

const fontsOf = (s) => `${s.structure.type.display.family}/${s.structure.type.body.family}`;

function textureDelta(a, b) {
  if (a.kind === b.kind && a.level === b.level) return null;
  if (b.kind === "none") return a.kind === "none" ? null : L.texFlatBy(nameOf(b.S.id));
  if (a.kind === "none") return L.texAppears(b.F.texture.desc);
  if (a.kind === b.kind) return L.texLevel(a.level.toFixed(2), b.level.toFixed(2));
  return L.texChanged;
}

function noteText() {
  if (!last) return L.intro(fromLink, combo(state));
  const { from, to, kind } = last;
  const a = mix(byId[from.s], byId[from.f]);
  const b = mix(byId[to.s], byId[to.f]);
  const tex = textureDelta(a, b);
  if (from.s !== to.s && from.f === to.f) {
    const changed = [L.layout, ...(fontsOf(a.S) !== fontsOf(b.S) ? [L.type] : [])].join(L.and);
    const na = a.accents.length;
    const nb = b.accents.length;
    const palette = na === nb ? L.paletteSame : L.paletteAccents(nameOf(to.f), na, nb);
    const kept = tex ? `${palette}${L.comma}${tex}` : na === nb ? L.colorTexSame : L.texSame(palette);
    return L.skelChanged(nameOf(from.s), nameOf(to.s), changed, kept);
  }
  if (from.f !== to.f && from.s === to.s) {
    const changed = L.skinParts(tex);
    return L.skinChanged(nameOf(from.f), nameOf(to.f), changed, tex);
  }
  const how = kind === "swap" ? L.swapped : kind === "shuffle" ? L.shuffled : L.bothChanged;
  return L.bothNote(how, combo(from), combo(to));
}

function layerCap(label, { s, f }, other) {
  const part = (role, id, otherId) => {
    const changed = id !== otherId;
    return `${role} <b class="${changed ? "chg" : ""}">${esc(nameOf(id))}</b>${changed ? "" : L.unchanged}`;
  };
  return `<span class="cap-k">${label}</span>${part(L.skeleton, s, other.s)} · ${part(L.skin, f, other.f)}`;
}

function renderCompare() {
  const on = compareOn && last;
  $("stage-view").classList.toggle("is-compare", Boolean(on));
  $("prev-fig").hidden = !on;
  $("now-cap").hidden = !on;
  $("compare-toggle").setAttribute("aria-pressed", String(Boolean(on)));
  $("compare-toggle").textContent = on ? L.closeCompare : L.openCompare;
  if (!on) return;
  if (!prevPv) prevPv = scaled($("stage-prev"), byId[last.from.s], byId[last.from.f]);
  else paint(prevPv, byId[last.from.s], byId[last.from.f]);
  $("prev-cap").innerHTML = layerCap(L.before, last.from, last.to);
  $("now-cap").innerHTML = layerCap(L.now, last.to, last.from);
}

function apply() {
  const S = byId[state.s];
  const F = byId[state.f];
  loadFonts(S);
  const m = paint(stagePv, S, F);
  // 每换一次搭配，预览重播一次进场（减弱动态效果时 CSS 里不播）
  stagePv.classList.remove("pv-in");
  void stagePv.offsetWidth;
  stagePv.classList.add("pv-in");
  stagePv.setAttribute("aria-label", L.stageLabel(m, S.name, F.name));
  renderLabel(m);
  renderDuo(m);
  $("code-title").textContent = m.pure ? S.name : `${S.name} × ${F.name}`;
  $("mix-readout").innerHTML = m.pure ? `<span>${esc(S.name)}</span>` : `<span>${esc(S.name)}</span><span class="x">×</span><span>${esc(F.name)}</span>`;
  $("code-out").textContent = codePrompt(m);
  $("image-out").textContent = imagePrompt(m);

  document.querySelectorAll("[data-role][aria-pressed]").forEach((el) => {
    const on = el.dataset.id === (el.dataset.role === "s" ? state.s : state.f);
    el.setAttribute("aria-pressed", String(on));
    if (on) reveal1(el.closest(".skels, .skins"), el, last ? behavior() : "auto");
  });

  $("note").textContent = noteText();
  $("compare-toggle").hidden = !last;
  renderCompare();

  const canSwap = isStructure(F) && !m.pure;
  $("swap").disabled = !canSwap;
  $("swap-hint").textContent = m.pure ? L.pureHint(S.name) : isStructure(F) ? "" : L.skinOnlyHint(F.name);

  // 只在访客换过组合、或本来就带着 #mix= 打开时写网址；直接打开首页时网址保持干净。
  if (last || location.hash.startsWith("#mix=")) history.replaceState(null, "", `#mix=${S.id}+${F.id}`);
}

function commit(next, kind) {
  const from = { s: state.s, f: state.f };
  if (next.s === from.s && next.f === from.f) return;
  state.s = next.s;
  state.f = next.f;
  last = { from, to: { s: next.s, f: next.f }, kind };
  apply();
  trackPair();
}

function readHash() {
  const match = location.hash.match(/^#mix=([\w-]+)\+([\w-]+)$/);
  if (!match) return null;
  const [, s, f] = match;
  return { s: byId[s] && isStructure(byId[s]) ? s : state.s, f: byId[f] ? f : state.f };
}

function pick(role, id) {
  if (role === "s" && byId[id] && isStructure(byId[id])) commit({ s: id, f: state.f });
  if (role === "f" && byId[id]) commit({ s: state.s, f: id });
}

// ---------- 提示词标签页 ----------
function selectTab(tab, focus) {
  document.querySelectorAll('[role="tab"]').forEach((t) => {
    const on = t === tab;
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
    $(t.getAttribute("aria-controls")).hidden = !on;
  });
  $("copy-prompt").dataset.copy = tab.id === "tab-image" ? "image-out" : "code-out";
  if (focus) tab.focus();
}

const requestFonts = createFontLoader(document);

function loadFonts(school = byId[state.s]) {
  requestFonts(school.structure.type.google);
}

async function copy(button) {
  const text = $(button.dataset.copy).textContent;
  const what = { "code-out": "copy-code", "image-out": "copy-image", "quick-install-cmd": "copy-install", "install-out": "copy-install" }[button.dataset.copy];
  if (what) track(what, what === "copy-install" ? "" : state.s, what === "copy-install" ? "" : state.f);
  let ok = true;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = Object.assign(document.createElement("textarea"), { value: text });
    document.body.append(area);
    area.select();
    ok = document.execCommand("copy");
    area.remove();
  }
  button.dataset.label ??= button.textContent;
  button.textContent = ok ? L.copied : L.copyFailed;
  const sheet = button.closest(".sheet");
  if (ok && sheet) {
    sheet.classList.remove("is-copied");
    void sheet.offsetWidth;
    sheet.classList.add("is-copied");
  }
  clearTimeout(button._timer);
  button._timer = setTimeout(() => (button.textContent = button.dataset.label), 1600);
}

// ---------- 带走成品：DESIGN.md ----------

// ---------- 带走成品：书店示例页 ----------
function splitSelectors(text) {
  const out = [];
  let depth = 0;
  let quote = "";
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quote) {
      if (c === "\\") i++;
      else if (c === quote) quote = "";
    } else if (c === '"' || c === "'") quote = c;
    else if (c === "(" || c === "[") depth++;
    else if (c === ")" || c === "]") depth--;
    else if (c === "," && depth === 0) {
      out.push(text.slice(start, i).trim());
      start = i + 1;
    }
  }
  out.push(text.slice(start).trim());
  return out;
}

const onlyFor = (sel, attr, value) => [...sel.matchAll(new RegExp(`data-${attr}="([^"]*)"`, "g"))].every(([, v]) => v === value);

function pickRules(rules, sid, kind) {
  const out = [];
  for (const r of rules) {
    if (r instanceof CSSStyleRule) {
      const all = splitSelectors(r.selectorText);
      const kept = all.filter((sel) => onlyFor(sel, "structure", sid) && onlyFor(sel, "texture", kind));
      if (kept.length === all.length) out.push(r.cssText);
      else if (kept.length) out.push(`${kept.join(", ")} { ${r.style.cssText} }`);
    } else if (r instanceof CSSConditionRule) {
      const inner = pickRules(r.cssRules, sid, kind);
      if (inner.length) out.push(`${r.cssText.slice(0, r.cssText.indexOf("{")).trim()} {\n${inner.map((x) => `  ${x}`).join("\n")}\n}`);
    } else out.push(r.cssText);
  }
  return out;
}

function dataUri(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

async function sampleHtml(m) {
  const { S, F } = m;
  const sheet = [...document.styleSheets].find((x) => x.href?.endsWith("preview.css"));
  if (!sheet) throw new Error(L.noPreviewCss);
  const pv = $("pv-tpl").content.firstElementChild.cloneNode(true);
  paint(pv, S, F);
  pv.removeAttribute("aria-hidden");
  pv.classList.add("pv-in", "pv-scroll");
  const swap = (el, tag, attrs = {}) => {
    const next = Object.assign(document.createElement(tag), attrs);
    for (const a of el.attributes) next.setAttribute(a.name, a.value);
    next.append(...el.childNodes);
    el.replaceWith(next);
    return next;
  };
  swap(pv.querySelector(".pv-page"), "main");
  swap(pv.querySelector(".pv-title"), "h1");
  pv.querySelectorAll(".pv-h").forEach((el) => swap(el, "h2"));
  swap(pv.querySelector(".pv-cta"), "a", { href: "#" });
  pv.querySelectorAll(".pv-links > span").forEach((el) => swap(el, "a", { href: "#" }));
  const img = pv.querySelector(".pv-img img");
  img.removeAttribute("loading");
  img.alt = L.heroAlt(F.name);
  pv.querySelector(".pv-img").removeAttribute("aria-hidden");
  const res = await fetch(imageUrls(F.id).original).catch(() => null);
  if (!res?.ok) throw new Error(L.heroMissing(F.id));
  img.parentElement.querySelector("source")?.remove();
  img.removeAttribute("srcset");
  img.removeAttribute("sizes");
  delete img.dataset.school;
  img.src = await dataUri(await res.blob());
  const css = [
    ...pickRules(sheet.cssRules, S.id, m.kind),
    "*, *::before, *::after { box-sizing: border-box; }",
    ":where(.pv) a { color: inherit; text-decoration: none; }",
    ":where(.pv) h1 { margin: 0; }",
    `html { background: ${F.palette.bg}; }`,
    "html, body { margin: 0; }",
    "body { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }",
    ".pv, .pv > .pv-page { min-height: 100vh; }",
    ".pv-page { max-width: 1440px; margin-inline: auto; }",
  ];
  const name = m.pure ? (LANG === "en" ? L.pureName(S.name) : `${S.name} 原样`) : `${S.name} × ${F.name}`;
  return `<!doctype html>
<!-- ${L.exportComment(S.name, F.name, `https://tasteux.com/${LANG === "en" ? "" : "zh/"}#mix=${S.id}+${F.id}`)} -->
<html lang="${LANG === "en" ? "en" : "zh-CN"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Paper Pages · ${esc(name)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${esc(fontsHref(S.structure.type.google))}">
<style>
${css.join("\n")}
</style>
</head>
<body>
${pv.outerHTML}
</body>
</html>
`;
}

function download(name, text, type) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = Object.assign(document.createElement("a"), { href: url, download: name });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ---------- 匿名统计：只发“动作 + 骨架 × 表皮”，不带 Cookie、不带任何访客标识（见隐私页） ----------
// 同一组搭配停 2 秒才算一次“选定”，来回快速切换只算最后停下的那组。
let pairTimer, opened = false;
function track(e, s = "", f = "") {
  try {
    navigator.sendBeacon?.("/api/e", new Blob([JSON.stringify({ e, s, f })], { type: "text/plain" }));
  } catch {}
}
function trackPair() {
  if (!opened) { opened = true; track("open"); }
  clearTimeout(pairTimer);
  pairTimer = setTimeout(() => track("pair", state.s, state.f), 2000);
}

async function exportFile(button, kind) {
  if (button.getAttribute("aria-busy") === "true") return;
  const m = mix(byId[state.s], byId[state.f]);
  const label = button.textContent;
  $("export-msg").textContent = "";
  try {
    track(kind === "md" ? "download-md" : "download-html", state.s, state.f);
    if (kind === "md") return download(`DESIGN-${state.s}-${state.f}.md`, designDoc(m), "text/markdown;charset=utf-8");
    button.setAttribute("aria-busy", "true");
    button.textContent = L.packing;
    download(`paper-pages-${state.s}-${state.f}.html`, await sampleHtml(m), "text/html;charset=utf-8");
  } catch (err) {
    $("export-msg").textContent = L.exportFailed(err?.message || err);
  } finally {
    button.removeAttribute("aria-busy");
    button.textContent = label;
  }
}

function reveal() {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      }
    },
    { threshold: 0.12 },
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  // 安装区“装好以后这样说”：滚到眼前时四句话轮流打出来，一次就停。文字一直在 DOM 里，只用 clip-path 盖住。
  const say = document.querySelector("#install .say ul");
  if (!say || still()) return;
  say.querySelectorAll("li").forEach((li, i) => {
    li.style.setProperty("--n", li.textContent.trim().length + 2);
    li.style.setProperty("--i", i);
  });
  say.classList.add("will-type");
  const sayIo = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    say.classList.add("is-typing");
    sayIo.disconnect();
  }, { threshold: 0.5 });
  sayIo.observe(say);
}

function bind() {
  document.addEventListener("click", (e) => {
    // 技能包 .zip 是普通下载链接（无 JS 也能点），这里额外发一次匿名下载计数，不拦截下载。
    if (e.target.closest?.('a[download][href*="/skill/downloads/"]')) track("download-zip");
    const el = e.target.closest("button");
    if (!el) return;
    if (el.dataset.copy) return copy(el);
    if (el.dataset.group) return scrollGroup(el.dataset.group);
    if (el.dataset.target) {
      state.target = el.dataset.target;
      return renderTargets();
    }
    if (el.dataset.role) {
      pick(el.dataset.role, el.dataset.id);
      if (!el.closest(".plate")) return;
      $("workbench").scrollIntoView({ behavior: behavior(), block: "start" });
      document.querySelector(`.bench [data-role="${el.dataset.role}"][data-id="${el.dataset.id}"]`)?.focus({ preventScroll: true });
    }
  });
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  tabs.forEach((t) => t.addEventListener("click", () => selectTab(t)));
  document.querySelector('[role="tablist"]').addEventListener("keydown", (e) => {
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    selectTab(tabs[(next + tabs.length) % tabs.length], true);
  });
  // 桌面：左栏（选骨架、选表皮、提示词）可以收起，预览占满整行
  const fold = $("bench-fold"), bench = document.querySelector(".bench");
  const setFold = (folded) => { bench.classList.toggle("is-folded", folded); fold.setAttribute("aria-expanded", String(!folded)); fold.textContent = folded ? L.unfoldPanel : L.foldPanel; };
  fold.hidden = false; setFold(false);
  fold.addEventListener("click", () => setFold(!bench.classList.contains("is-folded")));
  $("compare-toggle").addEventListener("click", () => {
    compareOn = !compareOn;
    renderCompare();
  });
  $("swap").addEventListener("click", () => {
    if (!isStructure(byId[state.f])) return;
    commit({ s: state.f, f: state.s }, "swap");
  });
  $("shuffle").addEventListener("click", () => {
    const s = structures[Math.floor(Math.random() * structures.length)];
    const others = schools.filter((x) => x.id !== s.id && !(x.id === state.f && s.id === state.s));
    commit({ s: s.id, f: others[Math.floor(Math.random() * others.length)].id }, "shuffle");
  });
  $("export-html").addEventListener("click", (e) => exportFile(e.currentTarget, "html"));
  $("export-md").addEventListener("click", (e) => exportFile(e.currentTarget, "md"));
  $("subject").addEventListener("input", () => ($("image-out").textContent = imagePrompt(mix(byId[state.s], byId[state.f]))));
  window.addEventListener("hashchange", () => {
    const next = readHash();
    if (next) commit(next);
  });
}

// 长模块默认收起：图鉴两组只露第一排，代码提示词只露开头的白话总结。按钮由脚本加上，没有脚本时全部展开。
// 收起只是不渲染（display:none / 固定高度 + overflow: clip），不产生内部滚动；复制按钮读的是 textContent，收起时也复制全文。
function foldBlocks() {
  const toggle = (target, label, after = target) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn fold-toggle";
    btn.setAttribute("aria-controls", target.id);
    const set = (folded) => {
      target.classList.toggle("is-folded", folded);
      btn.setAttribute("aria-expanded", String(!folded));
      btn.textContent = label(folded);
    };
    btn.addEventListener("click", () => {
      const folding = !target.classList.contains("is-folded");
      set(folding);
      if (folding) btn.scrollIntoView({ block: "nearest" });
    });
    after.after(btn);
    set(true);
    return set;
  };
  // 图鉴收起时只摆四张精选（装饰艺术、新艺术运动、包豪斯、浮世绘），展开后按骨架和表皮两组列出全部
  const plates = $("plates");
  const unfold = toggle(plates, (folded) => (folded ? L.showAll(schools.length) : L.showLess), plates.lastElementChild);
  toggle($("code-out"), (folded) => (folded ? L.codeOpen : L.codeClose));
  // 指向某张图版的链接（#plate-xxx）先展开它所在的组
  const reveal = () => {
    const el = location.hash.startsWith("#plate-") && document.getElementById(location.hash.slice(1));
    if (!el) return;
    if (plates.contains(el)) unfold(false);
    el.scrollIntoView();
  };
  window.addEventListener("hashchange", reveal);
  reveal();
}

async function main() {
  try {
    const data = await (await fetch(DATA_URL)).json();
    style = createStyle(data);
    schools = data.schools.map((s) => style.localize(s, LANG));
    groups = LANG === "en" ? { ...data.groups, ...data.i18n?.en?.groups } : data.groups;
  } catch {
    $("label").innerHTML = L.noData;
    return;
  }
  structures = schools.filter(isStructure);
  byId = Object.fromEntries(schools.map((s) => [s.id, s]));
  $("colophon-count").textContent = L.colophonCount(schools.length);
  const initial = readHash();
  if (initial) {
    fromLink = initial.s !== state.s || initial.f !== state.f;
    Object.assign(state, initial);
  }
  loadFonts();
  renderPlates();
  foldBlocks();
  renderPickers();
  renderTargets();
  bind();
  apply();
  const hero = $("showcase");
  if (!hero.querySelector(".hero-slide")) $("hero-carousel").innerHTML = heroMarkup(schools, undefined, LANG);
  // 轮播和预告片也跟着 html.motion 走：按了"播放动效"，预告片和自动轮播就能放
  const media = Object.assign(new EventTarget(), { get matches() { return still(); } });
  let was = still();
  new MutationObserver(() => { if (still() !== was) { was = still(); media.dispatchEvent(new Event("change")); } }).observe(document.documentElement, { attributeFilter: ["class"] });
  enhanceHero(hero, {
    lang: LANG,
    media,
    onShow: (slide) => {
      // 当前这张和下一张的原作一起加载，轮到下一张时画已经在了
      [slide, slide.nextElementSibling].forEach((s) => s?.querySelectorAll("[data-src], [data-srcset]").forEach((el) => {
        for (const attr of ["srcset", "src"]) {
          if (!el.dataset[attr]) continue;
          el.setAttribute(attr, el.dataset[attr]);
          delete el.dataset[attr];
        }
      }));
      loadFonts(byId[slide.dataset.s]);
    },
    onSelect: (s, f) => {
      if (s === state.s && f === state.f) apply();
      else commit({ s, f }, "hero");
      $("workbench").scrollIntoView({ behavior: behavior(), block: "start" });
      $("bench-title").focus({ preventScroll: true });
    },
  });
  const narrow = matchMedia("(max-width: 900px)");
  const placeLabel = () => (narrow.matches ? $("label-slot") : $("bench-stage")).append($("duo"), $("label"));
  narrow.addEventListener("change", placeLabel);
  placeLabel();
  new ResizeObserver(([e]) => $("workbench").style.setProperty("--stage-h", `${Math.ceil(e.borderBoxSize[0].blockSize)}px`)).observe($("bench-stage"));
  markGroup();
  reveal();
}

main();

// 滚动镜头兜底：浏览器不支持 CSS scroll-driven animations 时，按滚动位置写 0–1 的进度变量。
(() => {
  if (CSS.supports("animation-timeline: scroll()") || still()) return;
  const root = document.documentElement;
  const bench = document.getElementById("workbench");
  const plates = document.getElementById("plates");
  if (!bench || !plates) return;
  root.classList.add("cam-js");
  const clamp = (v) => Math.min(1, Math.max(0, v));
  // 元素顶边从视口底进入到走完 frac 个视口高时，进度从 0 到 1
  const entry = (el, from, to) => { const vh = innerHeight; const p = (vh - el.getBoundingClientRect().top) / vh; return clamp((p - from) / (to - from)); };
  let queued = false;
  const update = () => {
    queued = false;
    const vh = innerHeight, y = scrollY;
    root.style.setProperty("--cam-hero", clamp(y / (1.1 * vh)).toFixed(4));
    root.style.setProperty("--cam-words", clamp((y - 0.1 * vh) / (0.7 * vh)).toFixed(4));
    root.style.setProperty("--cam-bench", entry(bench, 0, 0.6).toFixed(4));
    root.style.setProperty("--cam-plates", entry(plates, 0, 0.7).toFixed(4));
  };
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener("resize", update);
  update();
})();
