import fs from "node:fs";
const data = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const lum = (s) => {
  const [L, C, H] = s.match(/oklch\(([^)]+)\)/)[1].trim().split(/\s+/).map(Number);
  const h = (H * Math.PI) / 180, a = C * Math.cos(h), b = C * Math.sin(h);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const q = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const c = (v) => Math.min(1, Math.max(0, v));
  const r = c(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * q);
  const g = c(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * q);
  const bl = c(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * q);
  return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
};
const cr = (x, y) => { const [a, b] = [lum(x), lum(y)].sort((p, q) => q - p); return (a + 0.05) / (b + 0.05); };
const req = ["id", "name", "en", "aliases", "era", "group", "roles", "essence", "intro", "palette", "colorWords", "colorUsage", "texture", "motifs", "motifsEn", "medium", "dont", "negative", "accentNames"];
const sreq = ["dont", "negative", "grid", "composition", "rules", "radius", "border", "shadow", "density", "accentSlots", "textureCap", "type", "motion", "button", "reading", "narrow"];
let fail = 0;
for (const s of data.schools) {
  for (const k of req) if (s[k] == null) { console.log(`${s.id}: missing ${k}`); fail++; }
  if (s.accentNames?.length !== 3) { console.log(`${s.id}: accentNames names --accent, --accent2 and --accent3`); fail++; }
  if (!data.textureKinds[s.texture.kind]) { console.log(`${s.id}: bad texture ${s.texture.kind}`); fail++; }
  if (s.roles.includes("structure")) for (const k of sreq) if (s.structure?.[k] == null) { console.log(`${s.id}: missing structure.${k}`); fail++; }
  // 滚动镜头：每个骨架都要定 glide / pullback / split / jolt / none；除 none 外都要写镜头怎么动（中英文）
  // 张力：骨架写力从哪来（structure.tension），每个流派写表皮带来的张力（tension）
  const tn = s.structure?.tension;
  if (s.structure && (!["diagonal", "axial", "horizontal", "balance", "offset", "clash", "multi-view"].includes(tn?.vector) || !(tn.displayToBody >= 2) || !(tn.accentMax > 0 && tn.accentMax < 1) || ["source", "breathe", "exception", "imperfect"].some((k) => !tn[k]))) { console.log(`${s.id}: structure.tension needs vector, displayToBody, accentMax, source, breathe, exception, imperfect`); fail++; }
  const cam = s.structure?.motion;
  if (cam && !["glide", "pullback", "split", "jolt", "none"].includes(cam.camera)) { console.log(`${s.id}: structure.motion.camera must be glide, pullback, split, jolt or none`); fail++; }
  if (cam && !cam.hover) { console.log(`${s.id}: structure.motion.hover says how cards, links and images react on hover`); fail++; }
  if (cam && (cam.camera !== "none") !== Boolean(cam.cameraMove)) { console.log(`${s.id}: structure.motion.cameraMove is required unless camera is "none"`); fail++; }
  // Google Fonts 只请求用得到的字重：只当标题字体的族只要标题字重；document.fonts.check 在多请求的字重没加载时会误报
  const t = s.structure?.type;
  for (const g of t?.google ?? []) {
    const [fam, w] = g.split(":wght@");
    const weights = w ? w.split(";").map(Number) : [400];
    if (fam === t.display.family && !weights.includes(t.display.weight)) { console.log(`${s.id}: ${g} lacks display weight ${t.display.weight}`); fail++; }
    if (fam === t.display.family && fam !== t.body.family && weights.some((x) => x !== t.display.weight)) { console.log(`${s.id}: ${g} requests weights the display face never uses`); fail++; }
  }
  // 英文数据（i18n.en）：每个要翻译的字段都在，数组和中文一一对应，不带中文字
  const en = s.i18n?.en;
  const han = /[\u4e00-\u9fff]/;
  const enReq = [["tension"], ["era"], ["essence"], ["intro"], ["colorUsage"], ["motifs"], ["dont"], ["frames"], ["texture", "desc"], ["works"], ["accentNames"]];
  const enStruct = [["grid"], ["rules"], ["radius"], ["border"], ["shadow"], ["density"], ["button"], ["reading"], ["dont"], ["narrow"], ["motion", "desc"], ["motion", "hover"]];
  const get = (o, path) => path.reduce((x, k) => x?.[k], o);
  const pairs = [...enReq.map((k) => [k, k]), ...(s.roles.includes("structure") ? [...enStruct, ...(cam?.cameraMove ? [["motion", "cameraMove"]] : []), ...(tn ? [["tension", "source"], ["tension", "breathe"], ["tension", "exception"], ["tension", "imperfect"]] : [])].map((k) => [["structure", ...k], ["structure", ...k]]) : [])];
  for (const [path] of pairs) {
    const zh = get(s, path), v = get(en, path);
    if (v == null) { console.log(`${s.id}: missing i18n.en.${path.join(".")}`); fail++; continue; }
    if (Array.isArray(zh) && (!Array.isArray(v) || v.length !== zh.length)) { console.log(`${s.id}: i18n.en.${path.join(".")} has ${v.length} items, Chinese has ${zh.length}`); fail++; }
    if (han.test(JSON.stringify(v))) { console.log(`${s.id}: i18n.en.${path.join(".")} contains Chinese`); fail++; }
  }
  for (const w of en?.works ?? []) for (const k of ["artist", "year", "source", "license"]) if (!w[k]) { console.log(`${s.id}: i18n.en.works missing ${k}`); fail++; }
  const p = s.palette;
  const checks = [["ink/bg", p.ink, p.bg, 7], ["ink/surface", p.ink, p.surface, 4.5], ["muted/bg", p.muted, p.bg, 4.5], ["onAccent/accent", p.onAccent, p.accent, 4.5]];
  const out = checks.map(([n, a, b, min]) => { const v = cr(a, b); if (v < min) fail++; return `${n} ${v.toFixed(2)}${v < min ? " FAIL" : ""}`; });
  console.log(s.id.padEnd(15), out.join("  "));
}
for (const key of ["groups", "textureKinds", "roles"]) for (const k of Object.keys(data[key])) if (!data.i18n?.en?.[key]?.[k]) { console.log(`missing i18n.en.${key}.${k}`); fail++; }
console.log(fail ? `${fail} problems` : "ok");
process.exit(fail ? 1 : 0);
