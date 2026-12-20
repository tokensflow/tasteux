// 混合规则的纯实现：不读文件、不碰 Node API，mix.mjs 和 tasteux.com 工作台（site/app.js）都 import 它，中文和英文输出来自同一份代码。
// 用法：const style = createStyle(schoolsJson); const m = style.resolve(["bauhaus", "fauvism"], "en"); style.designDoc(m, subject, "en")
// lang 只有 "en"（默认）和 "zh"。英文取 schools.json 里每个流派的 i18n.en，缺的键回退到中文字段；中文直接用中文字段。

// ---------- 颜色：OKLCH → 相对亮度 → WCAG 对比度 ----------
export function linearRgb(color) {
  const [L, C, H] = color.match(/oklch\(([^)]+)\)/)[1].trim().split(/\s+/).map(Number);
  const h = (H * Math.PI) / 180;
  const a = C * Math.cos(h);
  const b = C * Math.sin(h);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const r = clamp(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s);
  const g = clamp(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s);
  const bl = clamp(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s);
  return [r, g, bl];
}
const luminance = (color) => {
  const [r, g, b] = linearRgb(color);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export function contrast(x, y) {
  const [hi, lo] = [luminance(x), luminance(y)].sort((p, q) => q - p);
  return (hi + 0.05) / (lo + 0.05);
}

// ---------- 取字段：英文优先读 i18n.en，缺的回退到中文 ----------
const at = (obj, path) => path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), obj);
export function pick(school, path, lang = "en") {
  if (lang === "en") {
    if (path === "name") return school.en;
    const v = at(school.i18n?.en, path);
    if (v !== undefined) return v;
  }
  return at(school, path);
}
// 整个流派换成某种语言：name、文字字段、structure 的文字字段、texture.desc、works 的作者年代出处许可都换掉，其余（色值、字体、id）不变
export function localize(school, lang = "en") {
  if (lang !== "en" || !school.i18n?.en) return school;
  const e = school.i18n.en;
  const { structure: est, texture: etx, works: ew, ...top } = e;
  return {
    ...school, ...top, name: school.en,
    texture: { ...school.texture, ...etx },
    works: school.works.map((w, i) => ({ ...w, ...(ew?.[i] ?? {}) })),
    ...(school.structure ? { structure: { ...school.structure, ...est, motion: { ...school.structure.motion, ...est?.motion }, tension: { ...school.structure.tension, ...est?.tension } } } : {}),
  };
}

const uniq = (list) => [...new Set(list)];
const clauseZh = (text) => text.split(/[，。；：]/)[0];
const clauseEn = (text) => text.split(/[;:]|\.\s|\.$/)[0].trim();
// 英文句中接一段数据里大写开头的短语时改成小写；专有名词开头的不动
const lc = (s) => (/^(Prussian|Ben-Day|Thousand-Buddha|CC0|[A-Z]{2})/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));
const norm = (s) => s.toLowerCase().replace(/[\s_\-·]/g, "");

export function createStyle(data) {
  const isStructure = (s) => s.roles.includes("structure");
  const raw = (name, lang) => {
    const hit = data.schools.find((s) => [s.id, s.name, s.en, ...s.aliases].some((a) => norm(a) === norm(name)));
    if (hit) return hit;
    if (lang === "en") throw new Error(`Unknown movement: ${name}. Available movements: ${data.schools.map((s) => `${s.en} (${s.id})`).join(", ")}`);
    throw new Error(`没有这个流派：${name}。现有流派：${data.schools.map((s) => `${s.name}（${s.id}）`).join("、")}`);
  };
  const MINIMALISM = data.schools.find((s) => s.id === "minimalism");

  // ---------- 识别流派与定主副（mixing.md 第 2 条） ----------
  function cast(names, lang = "en") {
    const en = lang === "en";
    const picked = uniq(names.map((n) => raw(n, lang))).map((s) => localize(s, lang));
    const minimal = localize(MINIMALISM, lang);
    const notes = [];
    const [a, b = a, ...rest] = picked;
    let S, F;
    let motifsFrom = rest.slice(0, 1);
    if (picked.length === 1) [S, F] = isStructure(a) ? [a, a] : [minimal, a];
    else if (isStructure(a)) [S, F] = [a, b];
    else if (isStructure(b)) [S, F] = [b, a];
    else {
      [S, F] = [minimal, a];
      motifsFrom = [b];
      notes.push(en ? `${a.name} and ${b.name} are surface-only movements, so Minimalism provides the structure; ${b.name} contributes motifs only.` : `${a.name}和${b.name}都只能当表皮，结构改用极简主义；${b.name}只贡献母题。`);
    }
    if (picked.length === 1 && !isStructure(a)) notes.push(en ? `${a.name} is a surface-only movement, so Minimalism provides the structure.` : `${a.name}只能当表皮，结构用极简主义。`);
    if (rest.length) notes.push(en ? `Only two movements can be mixed at once; ${rest[0].name} contributes motifs only.` : `一次最多混合两个流派，${rest[0].name}只贡献母题。`);
    return { S, F, extraMotifs: motifsFrom.flatMap((x) => x.motifs), extraMotifsEn: motifsFrom.flatMap((x) => x.motifsEn), notes, lang };
  }

  // ---------- 混合（mixing.md 第 1、3、4 条） ----------
  const stem = (w) => w.replace(/(ists|ism|ist|ic|al|s|y)$/, "");
  const words = (text) => text.toLowerCase().split(/[^a-z]+/).filter(Boolean).map(stem);
  const conflicts = (term, imagery) => words(term).every((x) => imagery.has(x)) || imagery.has(stem(term.toLowerCase().replace(/[^a-z]/g, "")));
  function imageryWords(F) {
    const text = `${F.medium} ${F.motifsEn.join(" ")}`;
    const list = text.toLowerCase().split(/[^a-z]+/).filter(Boolean);
    return new Set([...words(text), ...list.slice(1).map((x, i) => stem(list[i] + x))]);
  }
  // ---------- 骨架和表皮打架（mixing.md 第 12 条）：版式听骨架，画法听表皮 ----------
  // 判断读中文数据字段；英文输出只换说法。surface 匹配表皮禁忌，structure 匹配骨架的规则、边框和栅格
  const zhOf = (s) => data.schools.find((x) => x.id === s.id);
  const HEAVY = /粗黑|\d+px 黑(线|描边)/;
  const structureText = (S) => { const zs = zhOf(S).structure; return [...zs.rules, zs.border, zs.grid].join(" "); };
  // 骨架要粗黑线，而表皮的 --line 在 --bg 上不到 3:1（非文字图形的 WCAG 下限）时，粗线改用 --ink
  const heavyInk = (S, F) => S.id !== F.id && HEAVY.test(structureText(S)) && contrast(F.palette.line, F.palette.bg) < 3;
  const CLASHES = [
    { surface: /平涂|大面积满色/, structure: /色块|色面|彩色格/,
      zh: (d) => `骨架的色块和表皮禁忌「${d}」冲突：版式听骨架，画法听表皮。色块的位置、大小和直边照骨架做，照样承载内容，但不平涂，用表皮的质感（references/textures.css）或细碎笔触铺满；块里的文字仍要达到对比度。`,
      en: (d) => `The structure's color blocks clash with the surface's "${d}". Layout follows the structure, painting follows the surface: keep each block's position, size and straight edges, and let it still carry content, but never fill it flat; cover it with the surface texture (references/textures.css) or fine broken marks, and keep text inside it at full contrast.`,
      tagZh: "骨架的色块保留，但用表皮的质感铺满，见布局", tagEn: "the structure's blocks stay but are filled with the surface texture; see Layout" },
    { surface: /粗黑轮廓|粗重黑线|硬边线/, structure: HEAVY,
      zh: (d, ink) => `骨架的粗线和表皮禁忌「${d}」冲突：粗线只留在界面框架上（区块分隔、卡片边框），粗细照骨架${ink ? "，颜色用 --ink" : ""}；插图和主视觉按表皮画，不勾粗黑轮廓。`,
      en: (d, ink) => `The structure's heavy lines clash with the surface's "${d}". Keep heavy lines only in the interface frame (section dividers, card borders) at the structure's weight${ink ? ", in --ink" : ""}; illustrations and the hero visual follow the surface, with no heavy dark outlines.`,
      tagZh: "界面框架上的粗线照骨架，插图里不勾，见布局", tagEn: "heavy lines stay in the interface frame only, never in illustrations; see Layout" },
  ];
  function clashes(S, F, en) {
    if (S.id === F.id) return [];
    const text = structureText(S), zf = zhOf(F), ink = heavyInk(S, F);
    return CLASHES.flatMap((c) => {
      const i = zf.dont.findIndex((d) => c.surface.test(d));
      if (i < 0 || !c.structure.test(text)) return [];
      const d = F.dont[i];
      return [{ index: i, rule: en ? c.en(d, ink) : c.zh(d, ink), dont: `${d}${en ? ` (${c.tagEn})` : `（${c.tagZh}）`}` }];
    });
  }
  function combine({ S, F, extraMotifs, extraMotifsEn, notes, lang }) {
    const en = lang === "en";
    const st = S.structure;
    const level = Math.min(F.texture.level, st.textureCap);
    const imagery = imageryWords(F);
    const clash = clashes(S, F, en);
    const fDont = F.dont.map((d, i) => clash.find((c) => c.index === i)?.dont ?? d);
    return {
      S, F, notes, lang,
      pure: S.id === F.id,
      level,
      capped: F.texture.level > st.textureCap,
      kind: level > 0 ? F.texture.kind : "none",
      accents: ["accent", "accent2", "accent3"].slice(0, st.accentSlots),
      motifs: uniq([...F.motifs, ...extraMotifs]),
      motifsEn: uniq([...F.motifsEn, ...extraMotifsEn]),
      dont: uniq([...st.dont, ...fDont]),
      clashes: clash.map((c) => c.rule),
      heavyInk: heavyInk(S, F),
      negative: uniq([...st.negative, ...F.negative]).filter((n) => !conflicts(n, imagery)),
      thesis: en
        ? (S.id === F.id ? `${S.name} in its pure form: ${lc(S.essence)}` : `${S.name} sets the structure: ${lc(clauseEn(st.grid))}. ${F.name} brings the color: ${lc(clauseEn(F.colorUsage))}.`)
        : (S.id === F.id ? `${S.name}的纯粹形态：${S.essence}` : `${S.name}搭骨架：${clauseZh(st.grid)}；${F.name}上颜色：${clauseZh(F.colorUsage)}。`),
    };
  }
  const resolve = (names, lang = "en") => combine(cast(names, lang));
  // 工作台已经有两个流派对象（或 id）时直接混：S 管结构，F 管表皮
  const mix = (S, F, lang = "en") => resolve([S.id ?? S, F.id ?? F], lang);

  // ---------- 每个强调色上能放什么（数据里没有校验 accent2 / accent3） ----------
  const LARGE = { zh: "24px 以上或 18.7px 以上粗体的大字", en: "large text (24px+, or 18.7px+ bold)" };
  function onAccent(p, k, en) {
    const [name, c] = [["--ink", contrast(p.ink, p[k])], ["--on-accent", contrast(p.onAccent, p[k])]].sort((x, y) => y[1] - x[1])[0];
    const r = c.toFixed(2);
    if (en) {
      if (c >= 4.5) return `Text on --${k} uses ${name} (${r}:1)`;
      if (c >= 3) return `On --${k}, use only ${LARGE.en} or icons, in ${name} (${r}:1); never body or small text`;
      return `Reserve --${k} for color blocks and illustrations only—never text (${r}:1 max)`;
    }
    if (c >= 4.5) return `--${k} 上的文字用 ${name}（${r}:1）`;
    if (c >= 3) return `--${k} 上只放 ${LARGE.zh}或图标，用 ${name}（${r}:1）；正文和小字不放在 --${k} 上`;
    return `--${k} 只做色块和插图，不放文字（最高 ${r}:1）`;
  }
  function accentAsText(p, k, en) {
    const c = contrast(p[k], p.bg);
    const r = c.toFixed(2);
    if (en) {
      if (c >= 4.5) return `--${k} passes as body text on --bg (${r}:1)`;
      if (c >= 3) return `On --bg, restrict --${k} to ${LARGE.en}, icons, and borders (${r}:1)`;
      return `Never use --${k} for text on --bg (${r}:1); style links and emphasis with --ink plus an underline or heavier weight`;
    }
    if (c >= 4.5) return `--${k} 可以直接做 --bg 上的文字色（${r}:1）`;
    if (c >= 3) return `--${k} 在 --bg 上只做 ${LARGE.zh}、图标和边框（${r}:1）`;
    return `--${k} 不做 --bg 上的文字色（${r}:1），链接和强调文字用 --ink 加下划线或粗细区分`;
  }
  // 反相区块：--ink 做底、--bg 做字，颜色仍在调色板里，不另造深色
  function inverse(p, en) {
    const muted = contrast(p.muted, p.ink);
    const ink = contrast(p.bg, p.ink).toFixed(2);
    if (en) return `- Inverse sections (dark full-width bands such as galleries or footers): use --ink as the background and --bg for text (${ink}:1); ${muted >= 4.5 ? `--muted passes for secondary text (${muted.toFixed(2)}:1)` : `use --bg for secondary text too (--muted falls short at ${muted.toFixed(2)}:1)`}; keep buttons --accent with --on-accent. Never invent dark colors outside the palette.`;
    return `- 反相区块（深色通栏，比如展厅、页脚）：--ink 做底，--bg 做字（${ink}:1），${muted >= 4.5 ? `--muted 可做次要文字（${muted.toFixed(2)}:1）` : `次要文字也用 --bg，不用 --muted（只有 ${muted.toFixed(2)}:1）`}，按钮仍是 --accent 配 --on-accent；不要另造调色板以外的深色。`;
  }
  function a11y(m, lang = m.lang ?? "en") {
    const en = lang === "en";
    const p = m.F.palette;
    const end = en ? "." : "。";
    return [
      en
        ? `- Body text contrast ≥ 4.5:1 (--ink on --bg ${contrast(p.ink, p.bg).toFixed(2)}:1, --muted on --bg ${contrast(p.muted, p.bg).toFixed(2)}:1).`
        : `- 正文与背景对比度 ≥ 4.5:1（--ink / --bg ${contrast(p.ink, p.bg).toFixed(2)}:1，--muted / --bg ${contrast(p.muted, p.bg).toFixed(2)}:1）。`,
      en ? `- Text on --accent uses --on-accent (${contrast(p.onAccent, p.accent).toFixed(2)}:1).` : `- --accent 上的文字用 --on-accent（${contrast(p.onAccent, p.accent).toFixed(2)}:1）。`,
      ...m.accents.slice(1).map((k) => `- ${onAccent(p, k, en)}${end}`),
      ...m.accents.map((k) => `- ${accentAsText(p, k, en)}${end}`),
      inverse(p, en),
      en
        ? "- 2px focus ring in whichever of --ink or --accent reaches ≥ 3:1 against its background—required even when the structure forbids outlines."
        : "- 焦点环 2px，颜色在 --ink 和 --accent 里选与所在背景对比度 ≥ 3:1 的那个。即使主流派禁止描边，焦点环也必须保留。",
    ];
  }

  // 按钮：骨架要求 --ink 实心底配强调色字（装饰艺术）时，强调色在多数表皮上压不住 --ink，按调色板挑一个 ≥ 4.5:1 的，都不够就用 --bg
  function button(m, en) {
    const st = m.S.structure;
    if (!st.buttonOnInk) return st.button;
    const p = m.F.palette;
    const r = (k) => contrast(p[k], p.ink);
    if (r("accent") >= 4.5) return st.button;
    const k = m.accents.slice(1).find((x) => r(x) >= 4.5) ?? "bg";
    const fix = `${k === "bg" ? "--bg" : `--${k}`} (${r(k).toFixed(2)}:1 on --ink)`;
    return en
      ? `${st.button}. In this palette --accent reaches only ${r("accent").toFixed(2)}:1 on --ink, so set the button text and hairline in ${fix}`
      : `${st.button}。这套调色板里 --accent 在 --ink 上只有 ${r("accent").toFixed(2)}:1，按钮的字和细线改用 ${fix.replace(" (", "（").replace(" on --ink)", "，在 --ink 上）")}`;
  }

  // ---------- 输出用的固定句子 ----------
  const T = {
    zh: {
      roleWords: "规则里的颜色词只表示角色：黑线 = --line，黑字 = --ink，白格 = --bg，彩色格 = 强调色。",
      // 点按目标：手机上 24px（WCAG 2.5.8 的底线）点起来仍然容易误触，统一要求 32px；check.mjs 从这一行读门槛
      target: "- 点按目标：手机上可点元素 ≥ 32×32px（按钮、导航、页头的品牌 logo 链接、标签、图片出处链接、轮播圆点都算）；只有两三个字的短链接（比如图注里的「出处」）用 padding 或 min-width 撑够 32px；正文句子里的行内链接除外。",
      // 字体加载：同一个字体族在不同地方用不同的 font-display 各加载一次，页面滚到一半标题会换字体
      fontLoad: "整站只用一种 font-display（推荐 swap），每个字体族只请求一次：在每个页面的 <head> 里用同一条 Google Fonts 链接加载，并 preconnect fonts.gstatic.com；不要在某个区块或懒加载的模块里再请求一次。站点的 CSP 不放行外链字体（比如 default-src 'self'）时，下载 woff2 自托管，用 @font-face 写在同一份样式表里，规矩照旧：一种 font-display，每个字体族、字重只请求一次",
      subject: "{主题：按场景写一个具体画面}",
      icons: "图标一律用内联 SVG（stroke 或 fill 用 currentColor），不用 Unicode 里 Emoji=Yes 的字符（比如 U+00A9, U+00AE, U+203C, U+2049, U+2122, U+2139, U+2194–U+2199, U+21A9, U+21AA, U+25B6, U+25C0, U+2600, U+26A0, U+2714, U+2716, U+2764, U+27A1, U+2B05–U+2B07 里的箭头、播放键、对勾、版权和商标符号）：它们在 iPhone 上会变成彩色 emoji 方块，加 U+FE0E 也不可靠。→ ← ↑ ↓ ✓ ★ 不是 Emoji=Yes，可以当文字用。",
    },
    en: {
      roleWords: "Color names in these layout rules denote semantic roles only: \"black\" lines = --line, \"black\" text = --ink, \"white\" cells = --bg, and \"color\" cells = the accent tokens.",
      target: "- Tap targets: interactive controls on mobile ≥ 32×32px (buttons, nav links, the brand logo link in the header, tabs, artwork source links, and carousel dots); pad short links such as a one-word \"Source\" in a caption with padding or min-width until they reach 32px; inline links within body paragraphs are exempt.",
      fontLoad: "Use a single font-display strategy site-wide (swap recommended) and request each font family only once: load the same Google Fonts stylesheet in the <head> of every page with a preconnect to fonts.gstatic.com, and never re-request a family inside a section or lazy-loaded module. If the site's CSP blocks external fonts (for example default-src 'self'), download the woff2 files and self-host them with @font-face in the same stylesheet; the rules stay the same: one font-display, each family and weight requested once",
      subject: "{subject: one concrete scene for this use}",
      icons: "Icons are always inline SVG (stroke or fill in currentColor), never characters that are Emoji=Yes in Unicode (for example the arrows, play buttons, check marks, copyright and trademark signs in U+00A9, U+00AE, U+203C, U+2049, U+2122, U+2139, U+2194–U+2199, U+21A9, U+21AA, U+25B6, U+25C0, U+2600, U+26A0, U+2714, U+2716, U+2764, U+27A1, U+2B05–U+2B07): iPhone renders them as color emoji squares, and U+FE0E does not reliably prevent it. → ← ↑ ↓ ✓ ★ are not Emoji=Yes and may stay as text.",
    },
  };
  // 全大写、窄体只对拉丁字母有意义；中文大标题的做法写死，免得各自发挥。英文输出不写中文排版
  const zhDisplay = (t) => (t.display.transform === "uppercase" || /Condensed|Oswald|Bebas|Saira/.test(t.display.family)
    ? "中文大标题不套用全大写和窄体：中文用 900 字重、字距 0 到 0.05em；要窄体的分量感时，在中文大标题上方配一行全大写的拉丁小标题。不要用 font-stretch、transform: scaleX 压扁汉字，也不要用 skewX 或 oblique 做伪斜体；骨架要求倾斜时用 rotate 把整块标题转过去，中文标题最多转 6°（转得更多就不好读），更陡的斜度交给色带、粗线这类图形。"
    : "");
  // 英文字体栈不带中文回退，只留最后的通用族（serif / sans-serif）
  const fontStack = (family, zh, en) => `"${family}", ${en ? zh.split(",").pop().trim() : zh}`;
  // 骨架裁掉的强调色要点名：表皮的用法写着"红黄蓝"，只说"以这一条为准"挡不住"蓝"把人带偏
  const accentRule = (m, en) => {
    const n = m.accents.length;
    const all = ["accent", "accent2", "accent3"];
    const name = (k) => m.F.accentNames[all.indexOf(k)];
    const dropped = all.filter((k) => !m.accents.includes(k));
    if (en) {
      const head = `Limit the palette to ${n} accent color${n > 1 ? "s" : ""}`;
      if (n === 3 || m.pure) return `${head}.`;
      return `${head} (per ${m.S.name}): ${m.accents.map((k) => `--${k} (${name(k)})`).join(", ")}. ${m.F.name}'s ${dropped.map((k) => `${name(k)} (--${k})`).join(" and ")} ${dropped.length > 1 ? "are" : "is"} not used in this mix: wherever the color notes above mention ${dropped.length > 1 ? "them" : "it"}, use the remaining accent${n > 1 ? "s" : ""} instead. This limit takes precedence.`;
    }
    if (n === 3 || m.pure) return `只使用 ${n} 个强调色。`;
    return `只使用 ${n} 个强调色（${m.S.name}的规矩）：${m.accents.map((k) => `--${k}（${name(k)}）`).join("、")}。${m.F.name}的${dropped.map((k) => `${name(k)}（--${k}）`).join("、")}这次不用，上面的用法提到它的地方改用留下的强调色；以这一条为准。`;
  };
  // 布局规则后面的说明：颜色词的角色、粗线改用 --ink、骨架和表皮冲突时怎么办
  function layoutNotes(m, en) {
    if (m.pure) return [];
    const p = m.F.palette;
    const r = (a, b) => contrast(a, b).toFixed(2);
    const bars = !m.heavyInk ? [] : [en
      ? `In this palette --line reaches only ${r(p.line, p.bg)}:1 on --bg, too faint for the structure's heavy lines: draw bars, heavy rules and thick borders (4px and up) in --ink (${r(p.ink, p.bg)}:1); keep --line for 1px hairlines and form borders.`
      : `这套色板里 --line 在 --bg 上只有 ${r(p.line, p.bg)}:1，太淡，撑不起骨架的粗线：4px 以上的粗条、粗线和粗边框改用 --ink（${r(p.ink, p.bg)}:1）；--line 只留给 1px 细线和表单边框。`];
    return [T[en ? "en" : "zh"].roleWords, ...bars, ...m.clashes];
  }
  // 窄屏：骨架规则按宽屏写，手机上怎么收由 structure.narrow 定
  const narrow = (st, en) => en
    ? `Narrow screens (phones, around 390px): ${lc(st.narrow)}. Rotations and overlaps never push content past the screen edge.`
    : `窄屏（390px 左右的手机）：${st.narrow}。旋转和叠压不能让内容超出屏幕。`;
  function rootVars(m) {
    const p = m.F.palette;
    const vars = [["--bg", p.bg], ["--surface", p.surface], ["--ink", p.ink], ["--muted", p.muted], ["--line", p.line], ["--accent", p.accent], ["--on-accent", p.onAccent], ...m.accents.slice(1).map((k) => [`--${k}`, p[k]])];
    return [":root {", ...vars.map(([k, v]) => `  ${k}: ${v};`), "}"];
  }
  const motifRule = (m, en) => en
    ? `Use motifs primarily in hero visuals and illustrations. ${m.pure ? "They" : "Where they don't conflict with the structure rules, they"} may also appear as isolated graphic accents in the UI, but never as repeating background patterns. If a motif clashes with the structure, confine it to illustrations (mixing.md §4).`
    : `母题首先用在主视觉和插图里。${m.pure ? "" : "和骨架规则不冲突时，"}也可以做成界面上的单个图形，但不要铺成重复的底纹。有冲突时按 mixing.md 第 4 条只放进插图。`;
  const motion = (st, en) => en
    ? `${st.motion.desc} (${st.motion.duration} ${st.motion.easing}). Hover on cards, links and images: ${st.motion.hover}; 150–250ms, transform and color only, and the same feedback on :focus-visible; touch screens have no hover, so give :active the press feedback. Skip transitions for keyboard-shortcut state changes, and respect prefers-reduced-motion. Showcase pages play one entrance on the first screen (or the showcase area) as soon as it loads, without waiting for scroll, then rest; a visitor who never scrolls still sees the page come alive. Under reduced motion show the settled frame. Only an entrance longer than about 1s or a looping animation also needs a small \"Play motion\" button and one line saying motion is paused because the device asked for less motion (it plays only when pressed); a short entrance that rests within 1s just shows its last frame. Hang every animation, transition and scroll camera under the html.motion class, never inside @media (prefers-reduced-motion: no-preference): a media query cannot be switched on by a button. The motion switch script below adds the class when the device allows motion and follows changes to that setting; on pages that need the button, mark the first-screen lede with data-motion-note and the script inserts the note and the button after it.`
    : `${st.motion.desc}，${st.motion.duration} ${st.motion.easing}。卡片、链接和图片的悬停：${st.motion.hover}；150–250ms，只动 transform 和颜色，:focus-visible 给同样的反馈；触屏没有悬停，按下的反馈放在 :active 上。用键盘快捷键触发的状态切换不加过渡，遵守 prefers-reduced-motion。展示页的首屏（或展示区）一打开就自己放一段进场，不等滚动，放完停住；访客不滚动也能看到页面活起来。减少动态效果时显示定格画面。只有超过约 1s 的进场或会循环的动画，才另配一个小的\"播放动效\"按钮和一行说明（设备要求减少动态效果，所以暂停了），按了才播放；1s 以内放完就停的进场直接显示最后一帧。所有动画、过渡和滚动镜头都挂在 html.motion 这个类下面，不写进 @media (prefers-reduced-motion: no-preference)：媒体查询没法被按钮打开。下面的动效开关脚本在设备允许动效时加上这个类，并跟着这项设置的变化走；需要按钮的页面给首屏导语加 data-motion-note，脚本会在它后面插入说明和按钮。`;
  // 动效开关：动效挂在 html.motion 下，按钮才打得开；跟着 matchMedia 的变化走，check.mjs 切换减少动态效果时页面照样静下来
  const motionSwitch = (en) => [
    "<script>",
    en ? "// Motion switch: put it in <head>; every animation, transition and scroll camera hangs under html.motion" : "// 动效开关：放在 <head> 里；所有动画、过渡和滚动镜头都挂在 html.motion 下面",
    "(() => {",
    "  const root = document.documentElement;",
    "  const mq = matchMedia(\"(prefers-reduced-motion: reduce)\");",
    "  let asked = false;",
    "  const sync = () => root.classList.toggle(\"motion\", asked || !mq.matches);",
    "  mq.addEventListener(\"change\", sync);",
    "  sync();",
    "  addEventListener(\"DOMContentLoaded\", () => {",
    "    const spot = document.querySelector(\"[data-motion-note]\");",
    "    if (!spot || !mq.matches) return;",
    `    const note = Object.assign(document.createElement("p"), { className: "motion-note", textContent: "${en ? "Motion is paused because your device asks for less motion. " : "设备要求减少动态效果，所以动效暂停了。"}" });`,
    `    const play = Object.assign(document.createElement("button"), { type: "button", textContent: "${en ? "Play motion" : "播放动效"}" });`,
    "    play.addEventListener(\"click\", () => { asked = true; sync(); note.remove(); });",
    "    note.append(play);",
    "    spot.after(note);",
    "  });",
    "})();",
    "</script>",
  ];
  // 滚动镜头：展示页随滚动运动的镜头。每个骨架在 structure.motion.camera 里定方式（glide / pullback / split / jolt / none），cameraMove 写具体怎么动
  const CAMERA = {
    glide: {
      en: "hero scenery scales 1 → 2.4 over the first 110vh, with linear or ease-in timing and its edge kept within the speed cap ((scale − 1) × half its width ≤ the scroll length; a front-loaded ease-out breaks this at the start); section headings pull back from 1.9 → 1; images and ornament in a section enter at scale 0.82 → 1 while blocks with body text only translate, up to 12vh; door or curtain reveals at most one viewport tall",
      zh: "主视觉景物在前 110vh 里从 1 放大到 2.4，用 linear 或 ease-in 计时，边缘也要守住速度上限（(缩放 − 1) × 一半宽度 ≤ 滚动距离；ease-out 这类前快后慢的缓动会在一开头超速）；区块标题从 1.9 拉回 1；区块进场时图片和装饰 0.82 → 1 缩放，带正文的块只平移，位移不超过 12vh；开门、拉幕这类揭开最多一屏高",
    },
    pullback: { en: "images and ornament in each section scale 1.06 → 1; the section itself only translates, at most 4vh; the grid itself never moves", zh: "每个区块里的图片和装饰 1.06 → 1 缩放，区块本身只平移、不超过 4vh；网格本身不动" },
    split: { en: "facets part by at most 8vh, alternating direction from one section to the next, with no zoom", zh: "碎面错开不超过 8vh，相邻区块方向交替，不做缩放" },
    jolt: { en: "steps() timing, each step moving at most 40px, rotation within ±6°, no smooth zoom or glide; stepped moves are exempt from the 1px-per-px speed cap below, the step size caps them instead", zh: "用 steps() 计时，每一步移动不超过 40px，旋转不超过 ±6°，不做平滑的推拉和滑行；分步动画不受下面每滚 1px 最多 1px 的限制，改由每步 40px 管住" },
  };
  function camera(m, en) {
    const mo = m.S.structure.motion;
    const mode = mo.camera ?? "none";
    if (mode === "none") return [en ? "- Scroll camera: none; no page gets scroll-driven camera motion." : "- 滚动镜头：不用，任何页面都不做随滚动的镜头。"];
    if (en) return [
      `- Scroll camera (showcase pages only, ${mode}): ${mo.cameraMove}. Amplitude: ${CAMERA[mode].en}.`,
      "- It moves only between sections and settles before anything is read or used. Elements shorter than about 40vh use a fixed range such as animation-range: cover 0% cover 45% (never entry 0% entry 90%, which squeezes the move into a few dozen pixels of scroll on small cards); a section taller than the viewport settles within 60vh of scrolling (a length range such as cover 0vh cover 60vh; entry % breaks on tall sections). Nothing inside forms, tools or other controls moves. Reading pages stay still.",
      "- Speed, not just size: nothing moves more than 1px per px of scroll (divide the travel by the scroll length of its animation-range). Entrances travel at most 14vw sideways. An overshoot keeps the same lean (no skew or rotation sign flip such as −26° → +7°) and goes at most 3° past rest; otherwise fast wheel scrolling reads as shaking.",
      "- Scale only images and ornament, never a block holding body text: text blurs while it scales, so text blocks translate and fade only.",
      "- Animate only transform and opacity (or the scale and translate properties) with CSS animation-timeline: scroll() / view(), plus a requestAnimationFrame fallback that writes 0–1 progress variables.",
      "- Originals (figure[data-original]) may only scale and translate, via the scale and translate properties so they compose with other transforms; never fade them.",
      "- Hang it all under html.motion (the motion switch in Motion), so the page is static under reduced motion until the visitor presses Play motion. Give every section with moving or scaled children overflow-x: clip (not hidden, which breaks sticky children).",
    ];
    return [
      `- 滚动镜头（只在展示页，${mode}）：${mo.cameraMove}。幅度：${CAMERA[mode].zh}。`,
      "- 镜头只在区块之间运动，读文字、用控件之前必须停稳。矮于约 40vh 的元素用固定区间，比如 animation-range: cover 0% cover 45%（不要用 entry 0% entry 90%：小卡片上整个位移会挤进几十像素的滚动里）；比视口高的区块在滚动 60vh 以内落定（用长度区间，比如 cover 0vh cover 60vh；entry 百分比在长区块上会失效）。表单、工具等可操作区域里面什么都不动。阅读页完全静止。",
      "- 不只限幅度，还要限速度：任何元素每滚动 1px 最多移动 1px（位移除以它 animation-range 对应的滚动距离）。进场横移不超过 14vw。过冲保持同一个倾斜方向（不能像 −26° → +7° 那样斜切或旋转换号），超出落定位置最多 3°；否则滚轮一快就像在抖。",
      "- 缩放只作用在图片和装饰上，不作用在带正文的块上：缩放中的文字会糊，带正文的块只平移和淡入。",
      "- 只动 transform 和 opacity（或 scale、translate 属性），用 CSS animation-timeline: scroll() / view()，再加一个 requestAnimationFrame 兜底，写 0–1 的进度变量。",
      "- 原作（figure[data-original]）只能缩放和平移，用 scale、translate 属性以便和别的变换叠加；不能淡入淡出。",
      "- 整套挂在 html.motion 下面（见\"动效\"里的动效开关），减少动态效果时页面静止，访客按了\"播放动效\"才动。含运动或缩放子元素的区块加 overflow-x: clip（不用 hidden，否则 sticky 子元素失效）。",
    ];
  }
  // 这几种质感在 references/textures.css 里用 data: URI 的 SVG 遮罩；CSP 的 img-src 不放行 data: 时浏览器静默挡掉，页面上什么都看不到（mix.test 核对这份名单和 textures.css 一致）
  const DATA_MASK = ["paper", "fresco", "grain"];
  const textureCsp = (m, en) => (DATA_MASK.includes(m.kind)
    ? (en ? " This texture uses a data: URI SVG mask from references/textures.css; if the site sets a CSP img-src, add data: to it, or browsers drop the texture silently."
      : "。这种质感用 references/textures.css 里 data: URI 的 SVG 遮罩；站点 CSP 写了 img-src 时要加上 data:，否则浏览器会静默挡掉，页面上什么都看不到")
    : "");
  // 色斑层整片斜着铺（textures.css 里 --tex-angle 默认 -24deg）；骨架禁止斜线时放平
  const flatTexture = (m) => m.kind === "dapple" && zhOf(m.S).structure.dont.some((d) => /斜线/.test(d));
  const texVars = (m, en) => `\`--tex-level: ${m.level};${flatTexture(m) ? " --tex-angle: 0deg;" : ""}\``;
  const texAngleNote = (m, en) => (flatTexture(m) ? (en ? ` ${m.S.name} forbids diagonals, so lay the dabs flat with --tex-angle: 0deg.` : `${m.S.name}禁止斜线，色斑层用 --tex-angle: 0deg 放平。`) : "");
  const texture = (m, en) => en
    ? (m.kind === "none" ? "None, completely flat" : `${m.F.texture.desc}, strength ${m.level}${m.capped ? ` (${m.F.name}'s ${m.F.texture.level}, capped at ${m.S.structure.textureCap} by ${m.S.name})` : ""}`)
    : (m.kind === "none" ? "无，纯平面" : `${m.F.texture.desc}，强度 ${m.level}${m.capped ? `（${m.F.name} ${m.F.texture.level} 被${m.S.name}上限 ${m.S.structure.textureCap} 截断）` : ""}`);

  // 作品集、产品站的主视觉先用用户自己的东西，原作和生图排在后面
  // 表皮是深底（--bg 比 --ink 暗，比如巴洛克、装饰艺术）时，截图也要用深色的
  const dark = (m) => contrast(m.F.palette.bg, "oklch(0 0 0)") < contrast(m.F.palette.ink, "oklch(0 0 0)");
  const OWN = (m, en) => en
    ? `Portfolios and product sites first use the user's own work or screenshots, arranged by the structure's image rules.${dark(m) ? ` ${m.F.name} has a dark ground: use the project's dark-mode screenshots; if it has no dark mode, say so in the report.` : ""}`
    : `作品集、产品站先用用户自己的作品或截图，按骨架的图片规则排${dark(m) ? `；${m.F.name}是深底，项目有深色模式就用深色模式的截图，没有就在报告里标出来` : ""}；`;
  // 表皮流派的公有领域原作：主视觉优先用它们，没有合适的才生图
  function originals(m, en) {
    const works = m.F.works ?? [];
    if (!works.length) return [];
    if (en) return [
      "## Originals",
      `For the hero visual: ${OWN(m, true)} Otherwise prefer public-domain ${m.F.name} originals; fall back to the image prompt below only when none fits the subject. Rules for originals:`,
      "- Wrap each artwork in `<figure data-original>` with `<picture>` or `<img>`; include artist, title, date, collection, license, and a source link in `<figcaption>`.",
      "- Never crop out inscriptions or seals, and never apply filters, blend modes, opacity, texture, or overlaid text. Scaling the full work is fine; a handscroll may show a single section if noted as a detail in the caption.",
      "- Download files into the project rather than hotlinking museum servers. For Art Institute of Chicago images, request the IIIF URL at width 843 (`.../full/843,/0/default.jpg`); wider requests return a Cloudflare challenge page (HTML) instead of an image. After downloading, confirm with `file` that each one is really a JPEG.",
      "",
      ...works.map((w) => `- *${w.en ?? w.title}*, ${w.artist}, ${w.year}. ${w.source}, ${w.license}. Source: ${w.page}`),
      "",
    ];
    return [
      "## 原作",
      `主视觉：${OWN(m, false)}其他网站优先用${m.F.name}的公有领域原作，没有合适的才用下面的生图提示词。原作的规则：`,
      "- 放在 `<figure data-original>` 里，图片用 `<picture>` 或 `<img>`，`<figcaption>` 写作者、标题、年代、收藏方和许可，并链接到出处页。",
      "- 不裁掉题款和印章，不加滤镜、混合模式或半透明，不铺质感，不在画面上压文字。可以整幅缩放，横卷可以只取一段，但要在图注里写明是局部。",
      "- 下载后存进项目，不要直接热链博物馆的图片地址。芝加哥艺术博物馆的图用 IIIF 地址、宽 843 取（`.../full/843,/0/default.jpg`），更宽会返回 Cloudflare 验证页（HTML）而不是图片；下载后用 `file` 确认拿到的是 JPEG。",
      "",
      ...works.map((w) => `- 《${w.title}》${w.en ? ` ${w.en}` : ""}，${w.artist}，${w.year}。${w.source}，${w.license}。出处：${w.page}`),
      "",
    ];
  }

  // 张力：力从哪来。骨架管方向、尺度、疏密、例外和镜头的蓄与放（structure.tension），表皮管颜色和母题带来的张力（顶层 tension）
  function tension(m, en) {
    const { S, F } = m;
    const tn = S.structure.tension;
    const moving = (S.structure.motion.camera ?? "none") !== "none";
    const surface = m.pure ? [] : [en
      ? `- Tension from the surface (${F.name}): ${F.tension}. Where it fights the structure's force, it becomes the one exception on the screen: it must have a visible cause, agree with the light and direction, and point toward the next step (the CTA or the next section).`
      : `- 表皮带来的张力（${F.name}）：${F.tension}。它和骨架的力冲突时，就作为这一屏唯一的例外：要看得出来由什么造成，方向和光源一致，并指向下一步（CTA 或下一个区块）。`];
    if (en) return [
      `- Dominant move (${S.name}): ${tn.source}. The whole screen has this one line of force; everything else gives way to it.`,
      ...(m.pure ? [`- Color tension: ${F.tension}.`] : surface),
      `- Scale: the largest type on the first screen is at least ${tn.displayToBody}× the body size; at most 2 medium-sized blocks on the first screen, the rest very large or very small. Scattered accents cover at most ${Math.round(tn.accentMax * 100)}% of the first screen; the one lead shape in an accent color (a cropped sun, a red wedge) does not count.`,
      `- Breathing: ${tn.breathe}. Section spacing uses at least two sizes, tight and loose in turn.`,
      `- Exception: ${tn.exception}. At most one rule broken per screen.`,
      `- Irregularity: ${tn.imperfect}; only in ornament and illustrations. Buttons, forms and navigation stay exact.`,
      ...(moving ? ["- Camera with wind-up: hold still for the first 10–15vh, then push (ease-in), then rest; keep one large element still while anything moves."] : []),
      "- Idle motion: at most one slow infinite loop on the first screen.",
    ];
    return [
      `- 主导动作（${S.name}）：${tn.source}。整屏只有这一条力线，其余元素给它让路。`,
      ...(m.pure ? [`- 颜色张力：${F.tension}。`] : surface),
      `- 尺度：首屏最大的字至少是正文字号的 ${tn.displayToBody} 倍；首屏中等尺寸的块不超过 2 个，其余要么极大要么极小。零散的强调色最多占首屏面积的 ${Math.round(tn.accentMax * 100)}%；作为主角的那一个强调色大形（裁切的落日、红楔）不算在内。`,
      `- 疏密：${tn.breathe}。区块间距至少两档，紧、松交替。`,
      `- 例外：${tn.exception}。每屏最多一处打破规则。`,
      `- 不规整：${tn.imperfect}；只在装饰和插图里，按钮、表单、导航保持整齐。`,
      ...(moving ? ["- 镜头要蓄、推、停：首屏开头 10–15vh 先不动，再推进（ease-in），到位后停；有东西在动时，保留一个不动的大块做参照。"] : []),
      "- 怠速：首屏最多一处无限循环的慢动作。",
    ];
  }

  // 页面类型：展示页用骨架的全部规则；阅读页保留色彩、字体、边框、按钮、导航和页脚，去掉骨架的招牌动作
  function pageTypes(st, en) {
    if (en) return [
      "- Showcase pages (home, landing pages, portfolios, and movement showcases): apply every layout rule above.",
      "- One scroll per page: nothing inside main scrolls on its own (no overflow-y: auto or scroll with a max-height, no overscroll-behavior: contain panels that trap the wheel). Let tall content grow with the page; only horizontal scrolling of code lines and modal dialogs are exempt.",
      `- Reading pages (docs, guides, about, privacy, terms, and articles): keep the same color tokens, typography, corner radius, borders, and button styles as showcase pages; ${lc(st.reading)}. Use a single column of 60–75 characters per line (35–45 for Chinese), cut texture strength in half, and never layer hero art or ornament over body text.`,
      "- Consistent chrome site-wide: keep the same navigation and footer items, order, and wording across every page (translated only between locales).",
    ];
    return [
      "- 展示页（首页、落地页、作品或流派展示页）：用上面全部布局规则。",
      "- 一页只有一个滚动：main 里的元素不自己滚动（不用 overflow-y: auto / scroll 配 max-height，也不用 overscroll-behavior: contain 把滚轮困住），长内容随页面一起变长；只有代码行的横向滚动和模态对话框除外。",
      `- 阅读页（文档、教程、关于、隐私、条款、文章）：色彩、字体、圆角、边框、按钮和展示页完全一样；${st.reading}。正文单栏，每行 35–45 个汉字或 60–75 个字母，质感强度减半，主视觉和装饰不压正文。`,
      "- 导航和页脚全站一套：同样的条目、顺序和写法，只在各语言版本里翻译。",
    ];
  }

  function codePrompt(m, lang = m.lang ?? "en") {
    const { S, F } = m;
    const st = S.structure;
    const t = st.type;
    if (lang === "en") {
      const L = T.en;
      return [
        m.pure ? `Build the page with this design system: ${S.name}.` : `Build the page with this design system: ${S.name} structure × ${F.name} color and texture.`,
        m.thesis, "",
        "[CSS variables]", ...rootVars(m), `Color: ${F.colorUsage}`, accentRule(m, true), "",
        "[Type]",
        `Display: ${t.display.family} ${t.display.weight}${t.display.transform === "uppercase" ? ", all caps" : ""}, letter-spacing ${t.display.tracking}`,
        `Body: ${t.body.family} ${t.body.weight}`,
        `Google Fonts: ${t.google.join(" / ")}`, `Loading: ${L.fontLoad}`, "",
        "[Layout]", `Grid: ${st.grid}`, ...st.rules.map((r) => `- ${r}`), ...layoutNotes(m, true), narrow(st, true),
        `Corners ${st.radius}; borders ${lc(st.border)}; shadows ${lc(st.shadow)}; density ${lc(st.density)}`,
        `Buttons: ${button(m, true)}`, "",
        "[Tension]", ...tension(m, true), "",
        "[Page types]", ...pageTypes(st, true), "",
        `[Texture] ${texture(m, true)}${m.kind === "none" ? "" : "; background only, never over text"}${textureCsp(m, true)}`,
        `[Motifs] ${m.motifs.join(", ")}. ${motifRule(m, true)}`,
        ...(F.frames?.length ? [`[UI frames] ${F.frames.join("; ")}`] : []),
        ...(F.works?.length ? [`[Hero visual] ${OWN(m, true)} Otherwise prefer public-domain ${F.name} originals (see "Originals" in DESIGN.md), credited with source and license; no filters, texture, or cropped inscriptions.`] : [`[Hero visual] ${OWN(m, true)} Otherwise ${S.works?.length && !m.pure ? `generate the hero with the image prompt, since ${F.name} has no public-domain originals. Do not use ${S.name} originals instead: the surface movement owns the visuals.` : "generate the hero with the image prompt."}`]),
        `[Motion] ${motion(st, true)}`, ...motionSwitch(true), ...camera(m, true),
        `[Icons] ${T.en.icons}`,
        `[Don't] ${m.dont.join(", ")}. Avoid gradient text, default glassmorphic cards, or generic rounded card grids with soft drop shadows.`,
        "[Accessibility]", ...a11y(m, "en"), L.target,
      ].join("\n");
    }
    const L = T.zh;
    return [
      m.pure ? `请按下面的设计系统实现页面：${S.name}（${S.en}）。` : `请按下面的设计系统实现页面：${S.name}（${S.en}）的结构 × ${F.name}（${F.en}）的色彩与质感。`,
      m.thesis, "",
      "【CSS 变量】", ...rootVars(m), `用色：${F.colorUsage}`, accentRule(m), "",
      "【字体】",
      `标题：${t.display.family} ${t.display.weight}${t.display.transform === "uppercase" ? "，全大写" : ""}，字距 ${t.display.tracking}`,
      `正文：${t.body.family} ${t.body.weight}`,
      `中文回退：${t.zh}；中文标题 700–900 字重，字距不用负值${zhDisplay(t) ? `。${zhDisplay(t)}` : ""}`,
      `Google Fonts：${t.google.join(" / ")}`, `加载：${L.fontLoad}`, "",
      "【布局】", `栅格：${st.grid}`, ...st.rules.map((r) => `- ${r}`), ...layoutNotes(m, false), narrow(st, false),
      `圆角 ${st.radius}；边框 ${st.border}；阴影 ${st.shadow}；密度 ${st.density}`,
      `按钮：${button(m, false)}`, "",
      "【张力】", ...tension(m, false), "",
      "【页面类型】", ...pageTypes(st), "",
      `【质感】${texture(m)}${m.kind === "none" ? "" : "，只铺在背景上，不盖住文字"}${textureCsp(m, false)}`,
      `【母题】${m.motifs.join("、")}。${motifRule(m)}`,
      ...(F.frames?.length ? [`【界面框式】${F.frames.join("；")}`] : []),
      ...(F.works?.length ? [`【主视觉】${OWN(m, false)}其他网站优先用${F.name}的公有领域原作（见 DESIGN.md「原作」），写明出处和许可，不加滤镜、不铺质感、不裁题款。`] : [`【主视觉】${OWN(m, false)}${S.works?.length && !m.pure ? `其他网站用生图提示词生成：${F.name}没有公有领域原作，不要拿${S.name}的原作代替，画面归表皮流派管。` : "其他网站用生图提示词生成。"}`]),
      `【动效】${motion(st)}`, ...motionSwitch(false), ...camera(m, false),
      `【图标】${T.zh.icons}`,
      `【禁止】${m.dont.join("、")}。不要使用渐变文字、默认玻璃卡片、通用圆角阴影卡片网格。`,
      "【无障碍】", ...a11y(m, "zh"), L.target,
    ].join("\n");
  }

  // 生图模型会把这些母题画成乱码文字（题跋、题签、剪报、印章），生图时去掉，并在负向词里禁止文字
  // 媒介或构图本身就是字（达达的剪报和混排字体）时，只禁水印和签名。生图提示词本来就是英文，中英文输出相同
  const TEXTY = /inscription|calligraph|cartouche|lettering|typography|typeface|newspaper|stamp/i;
  const noText = (medium) => (TEXTY.test(medium) ? ["watermark", "signature"] : ["text", "letters", "calligraphy", "watermark", "signature"]);
  // 有具体主题时，画面内容只听主题：表皮的场景母题（河岸、阳伞……）和骨架的版面构图（模块网格……）都不拼进去，
  // 否则不管画什么都会冒出同一片公园；风格只靠表皮的画法和色板带进来。没给主题时（占位符）才用母题和构图起个头
  function imagePrompt(m, subject) {
    const { S, F } = m;
    const placeholder = !subject || subject === T.en.subject || subject === T.zh.subject;
    subject = subject || T[m.lang ?? "en"].subject;
    const composition = m.pure ? S.structure.composition : S.structure.composition.replace(/\bblack\b/g, "dark");
    const motifs = placeholder ? m.motifsEn.filter((x) => !TEXTY.test(x)) : [];
    const body = [subject, F.medium, ...(placeholder ? [composition] : []), `palette of ${F.colorWords.join(", ")}`, ...(motifs.length ? [`featuring ${motifs.join(", ")}`] : [])].join(", ");
    return `${body}, original composition, do not reproduce any famous artwork\nNegative: ${uniq([...m.negative, ...noText(`${F.medium} ${composition}`)]).join(", ")}`;
  }

  function label(m, en) {
    const { S, F } = m;
    const st = S.structure;
    if (en) {
      const intro = (s, role, items) => [`**${s.name}**${role ? ` · ${role}` : ""} · ${s.era}`, "", s.intro, "", "Role in this mix:", ...items.map((x) => `- ${x}`), ""];
      if (m.pure) return intro(S, "", [`Layout and type: ${lc(clauseEn(st.grid))}, headlines in ${st.type.display.family}`, `Color and texture: ${lc(clauseEn(F.colorUsage))}`, `Hero visual: ${F.motifs.slice(0, 2).map(lc).join(", ")}`]);
      return [
        ...intro(S, "structure", [`Layout: ${lc(clauseEn(st.grid))}`, `Display type: ${st.type.display.family}`]),
        ...intro(F, "surface", [`Color: ${lc(clauseEn(F.colorUsage))}`, `Texture: ${lc(texture(m, true))}`, `Hero visual: ${F.motifs.slice(0, 2).map(lc).join(", ")}`]),
      ];
    }
    const intro = (s, role, items) => [`**${s.name} ${s.en}**${role ? ` · ${role}` : ""} · ${s.era}`, "", s.intro, "", "这次负责：", ...items.map((x) => `- ${x}`), ""];
    if (m.pure) return intro(S, "", [`排版和字体：${clauseZh(st.grid)}，标题用 ${st.type.display.family}`, `配色和质感：${clauseZh(F.colorUsage)}`, `主视觉：${F.motifs.slice(0, 2).join("、")}`]);
    return [
      ...intro(S, "骨架", [`排版：${clauseZh(st.grid)}`, `标题字体：${st.type.display.family}`]),
      ...intro(F, "表皮", [`配色：${clauseZh(F.colorUsage)}`, `质感：${texture(m)}`, `主视觉：${F.motifs.slice(0, 2).join("、")}`]),
    ];
  }

  // ---------- Stitch DESIGN.md 前言（google-labs-code/design.md，version alpha） ----------
  const q = (s) => JSON.stringify(String(s));
  const dim = (v) => (/^-?\d*\.?\d+$/.test(String(v)) ? `${v}${Number(v) === 0 ? "px" : "em"}` : v);
  function frontmatter(m, en) {
    const { S, F } = m;
    const st = S.structure;
    const p = F.palette;
    const t = st.type;
    const colors = [
      ["primary", p.accent, "--accent"],
      ["on-primary", p.onAccent, "--on-accent"],
      ...(m.accents.includes("accent2") ? [["secondary", p.accent2, "--accent2"]] : []),
      ...(m.accents.includes("accent3") ? [["tertiary", p.accent3, "--accent3"]] : []),
      ["background", p.bg, "--bg"],
      ["on-background", p.ink, "--ink"],
      ["surface", p.surface, "--surface"],
      ["on-surface", p.ink, "--ink"],
      ["on-surface-variant", p.muted, "--muted"],
      ["outline", p.line, "--line"],
    ];
    // 强调色色块上的文字只在 ≥ 4.5:1 时写进组件，和"无障碍"的分级一致
    const block = (role, k) => {
      const text = [["on-background", p.ink], ["on-primary", p.onAccent]].sort((x, y) => contrast(y[1], p[k]) - contrast(x[1], p[k]))[0];
      return [`  ${role}-block:`, `    backgroundColor: "{colors.${role}}"`, ...(contrast(text[1], p[k]) >= 4.5 ? [`    textColor: "{colors.${text[0]}}"`] : [])];
    };
    const pill = /999px/.test(st.radius);
    return [
      "---",
      "version: alpha",
      `name: ${q(m.pure ? (en ? `${S.name} (pure)` : `${S.name} 原样`) : `${S.name} × ${F.name}`)}`,
      `description: ${q(m.thesis)}`,
      en
        ? `x-style-mix: ${q(`${S.id}+${F.id}`)} # regenerate: node scripts/mix.mjs ${S.id} ${F.id} --lang en; data schools.json v${data.version}`
        : `x-style-mix: ${q(`${S.id}+${F.id}`)} # 重新生成：node scripts/mix.mjs ${S.id} ${F.id} --lang zh；数据 schools.json v${data.version}`,
      ...(en ? ["x-style-mix-lang: en"] : []),
      "colors:",
      ...colors.map(([k, v, css]) => `  ${k}: ${q(v)} # ${css}`),
      "typography:",
      "  display:",
      `    fontFamily: ${q(t.display.family)}`,
      `    fontWeight: ${t.display.weight}`,
      `    letterSpacing: ${dim(t.display.tracking)}`,
      "  body:",
      `    fontFamily: ${q(t.body.family)}`,
      `    fontWeight: ${t.body.weight}`,
      "rounded:",
      "  none: 0px",
      ...(pill ? ["  full: 999px"] : []),
      "omitted:",
      "  - spacing",
      "components:",
      "  page:",
      '    backgroundColor: "{colors.background}"',
      '    textColor: "{colors.on-background}"',
      "  card:",
      '    backgroundColor: "{colors.surface}"',
      '    textColor: "{colors.on-surface}"',
      '    rounded: "{rounded.none}"',
      "  caption:",
      '    backgroundColor: "{colors.background}"',
      '    textColor: "{colors.on-surface-variant}"',
      "  button-primary:",
      '    backgroundColor: "{colors.primary}"',
      '    textColor: "{colors.on-primary}"',
      '    rounded: "{rounded.none}"',
      ...(m.accents.includes("accent2") ? block("secondary", "accent2") : []),
      ...(m.accents.includes("accent3") ? block("tertiary", "accent3") : []),
      "  divider:",
      `    backgroundColor: "${m.heavyInk ? "{colors.on-background}" : "{colors.outline}"}"`,
      "---",
    ];
  }

  function designDocEn(m, subject) {
    const { S, F } = m;
    const st = S.structure;
    const t = st.type;
    const L = T.en;
    return [
      ...frontmatter(m, true),
      m.pure ? `# ${S.name} (pure)` : `# ${S.name} × ${F.name}`, "",
      "## Label",
      m.pure ? `${S.name}, pure form` : `Structure · ${S.name}; surface · ${F.name}`,
      ...m.notes, "", ...label(m, true),
      "## Thesis", m.thesis, "",
      "## Scope",
      "The whole page.",
      "<!-- Multi-page sites: list every page template (home, article, index, privacy, each locale, etc.) with a sample URL, whether it is in scope, and whether it is a showcase or reading page (see \"Page types\"), e.g., \"- Privacy `/privacy/`: in scope, reading page\". Pages sharing the home page's shell stylesheet are in scope by default; state a reason for any exclusion. On sites where the shell and exhibits differ (pages displaying work, screenshots, or previews in other styles), specify what this spec governs and list excluded areas on one line: Exclude from checks: `.gallery`, `#preview`. Name only the exhibits themselves; carousel arrows, page numbers and tabs are shell and stay checked. check.mjs reads that line. -->",
      "",
      "## Color", "```css", ...rootVars(m), "```", `Usage: ${F.colorUsage}`, accentRule(m, true), "",
      "## Typography",
      `- Display: font-family: ${fontStack(t.display.family, t.zh, true)}; weight ${t.display.weight}; ${t.display.transform === "uppercase" ? "all caps; " : ""}letter-spacing ${t.display.tracking}`,
      `- Body: font-family: ${fontStack(t.body.family, t.zh, true)}; weight ${t.body.weight}`,
      `- Google Fonts: ${t.google.join(" / ")}`,
      `- Loading: ${L.fontLoad}`, "",
      "## Layout", `- Grid: ${st.grid}`, "- Rules:", ...st.rules.map((r) => `  - ${r}`), ...layoutNotes(m, true).map((x) => `  - ${x}`), `- ${narrow(st, true)}`,
      `- Corners: ${st.radius}; borders: ${lc(st.border)}; shadows: ${lc(st.shadow)}; density: ${lc(st.density)}`,
      `- Buttons: ${button(m, true)}`, "",
      "## Tension", ...tension(m, true), "",
      "## Page types", ...pageTypes(st, true), "",
      "## Texture", `${texture(m, true)}${textureCsp(m, true)}`,
      "Texture strength runs from 0 to 1, judged visually: 0.15 is barely perceptible, 0.3 noticeable, 0.5 prominent, 0.6 heavy. Keep the texture layer on the page background behind body copy—never inside cards, over text, or over original artworks.",
      ...(m.kind === "none" ? [] : [`Implementation: copy references/textures.css from this skill, put \`<div class="texture" data-texture="${m.kind}" aria-hidden="true"></div>\` in the page, and set ${texVars(m, true)} on :root.${texAngleNote(m, true)}`]), "",
      "## Motifs", m.motifs.join(", "), motifRule(m, true), "",
      ...(F.frames?.length ? ["UI frames (apply directly to header bars, card borders, or image frames; omit from image prompts):", ...F.frames.map((x) => `- ${x}`), ""] : []),
      ...originals(m, true),
      "## Motion", motion(st, true), "```html", ...motionSwitch(true), "```", ...camera(m, true), "",
      "## Icons", T.en.icons, "",
      "## Don't", ...m.dont.map((d) => `- ${d}`), "- Gradient text, default glassmorphic cards, or generic rounded card grids with soft drop shadows", "",
      "## Accessibility", ...a11y(m, "en"), L.target, "",
      "## Prompts", "", "### Code prompt", "```text", codePrompt(m, "en"), "```", "",
      "### Image prompt", "```text", imagePrompt(m, subject), "```", "",
      "## Iteration log",
      "",
      "| Date | This round | Rules departed from |",
      "|---|---|---|",
      `| ${new Date().toISOString().slice(0, 10)} | Generated: ${m.pure ? `${S.name}, pure form` : `${S.name} × ${F.name}`} | None |`,
      "",
    ].join("\n");
  }

  function designDoc(m, subject, lang = m.lang ?? "en") {
    subject ??= T[lang].subject;
    if (lang === "en") return designDocEn(m, subject);
    const { S, F } = m;
    const st = S.structure;
    const t = st.type;
    const L = T.zh;
    return [
      ...frontmatter(m),
      m.pure ? `# ${S.name} 原样` : `# ${S.name} × ${F.name}`, "",
      "## 展签",
      m.pure ? `${S.name} ${S.en} 原样` : `主 · ${S.name} ${S.en}，副 · ${F.name} ${F.en}`,
      ...m.notes, "", ...label(m),
      "## 主张", m.thesis, "",
      "## 适用范围",
      "整个页面。",
      "<!-- 多页面网站：逐个列出页面模板（首页、文章页、列表页、隐私页、各语言版本……），每个写一个示例网址、管或不管、展示页还是阅读页（见「页面类型」），比如「- 隐私页 `/privacy/`：管，阅读页」。和首页共用一套外壳样式的页面默认算管；不管的写明原因。外壳和展品分开的网站（比如页面里展示别的风格的作品、截图、预览），写明这份规范只管哪部分，并把不归它管的区域写成一行：检查时排除：`.gallery`、`#preview`。只写展品本身，轮播的翻页、页码、标签这类控件属于外壳，照常检查。check.mjs 会读这一行。 -->",
      "",
      "## 色彩", "```css", ...rootVars(m), "```", `用法：${F.colorUsage}`, accentRule(m), "",
      "## 字体",
      `- 标题：font-family: ${fontStack(t.display.family, t.zh)}；字重 ${t.display.weight}；${t.display.transform === "uppercase" ? "全大写；" : ""}字距 ${t.display.tracking}`,
      `- 正文：font-family: ${fontStack(t.body.family, t.zh)}；字重 ${t.body.weight}`,
      "- 中文标题：拉丁标题字体没有中文字形，中文会落到回退字体，所以中文标题单独指定 700–900 字重，和拉丁标题的分量一致；字距不要用负值",
      ...(zhDisplay(t) ? [`- ${zhDisplay(t)}`] : []),
      `- Google Fonts：${t.google.join(" / ")}`,
      `- 加载：${L.fontLoad}`, "",
      "## 布局", `- 栅格：${st.grid}`, "- 规则：", ...st.rules.map((r) => `  - ${r}`), ...layoutNotes(m, false).map((x) => `  - ${x}`), `- ${narrow(st, false)}`,
      `- 圆角：${st.radius}；边框：${st.border}；阴影：${st.shadow}；密度：${st.density}`,
      `- 按钮：${button(m, false)}`, "",
      "## 张力", ...tension(m, false), "",
      "## 页面类型", ...pageTypes(st), "",
      "## 质感", `${texture(m)}${textureCsp(m, false)}`,
      "强度是质感的浓淡（0–1），按观感理解：0.15 几乎看不见，0.3 能看出，0.5 明显，0.6 很重。质感层铺在页面底色上、正文下层，不进卡片，不压文字，也不盖在原作上。",
      ...(m.kind === "none" ? [] : [`实现：复制本技能 references/textures.css，页面里放 \`<div class="texture" data-texture="${m.kind}" aria-hidden="true"></div>\`，在 :root 设 ${texVars(m, false)}。${texAngleNote(m, false)}`]), "",
      "## 母题", m.motifs.join("、"), motifRule(m), "",
      ...(F.frames?.length ? ["界面框式（可以直接做成顶栏、卡片边框、图片框，不进生图提示词）：", ...F.frames.map((x) => `- ${x}`), ""] : []),
      ...originals(m),
      "## 动效", motion(st), "```html", ...motionSwitch(false), "```", ...camera(m, false), "",
      "## 图标", T.zh.icons, "",
      "## 禁止", ...m.dont.map((d) => `- ${d}`), "- 渐变文字、默认玻璃卡片、通用圆角阴影卡片网格", "",
      "## 无障碍", ...a11y(m, "zh"), L.target, "",
      "## 提示词", "", "### 写代码用", "```text", codePrompt(m, "zh"), "```", "",
      "### 生图用", "```text", imagePrompt(m, subject), "```", "",
      "## 迭代记录",
      "",
      "| 日期 | 这一轮 | 偏离的规则 |",
      "|---|---|---|",
      `| ${new Date().toISOString().slice(0, 10)} | 生成：${m.pure ? `${S.name}原样` : `${S.name} × ${F.name}`} | 无 |`,
      "",
    ].join("\n");
  }

  // --json 的摘要
  const summary = (m) => ({ structure: m.S.id, surface: m.F.id, ...(m.lang === "en" ? { lang: "en" } : {}), pure: m.pure, notes: m.notes, textureLevel: m.level, textureKind: m.kind, accents: m.accents, dont: m.dont, negative: m.negative, accessibility: a11y(m) });

  return { resolve, mix, cast, designDoc, codePrompt, imagePrompt, a11y, summary, pick, localize };
}
