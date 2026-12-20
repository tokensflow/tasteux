import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import fs from "node:fs/promises";
import fsSync from "node:fs";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { test } from "node:test";

const exec = promisify(execFile);
const script = new URL("../skill/scripts/mix.mjs", import.meta.url).pathname;
const run = async (...args) => (await exec(process.execPath, [script, ...args])).stdout;
const json = async (...args) => JSON.parse(await run(...args, "--json"));
// 默认输出英文；中文 DESIGN.md 要显式 --lang zh
const zh = (...args) => run(...args, "--lang", "zh");
const zhJson = (...args) => json(...args, "--lang", "zh");

test("Bauhaus × Fauvism matches the worked example in mixing.md", async () => {
  const m = await zhJson("包豪斯", "野兽派");
  assert.equal(m.structure, "bauhaus");
  assert.equal(m.surface, "fauvism");
  assert.equal(m.textureLevel, 0.4);
  assert.deepEqual(m.accents, ["accent", "accent2", "accent3"]);
  assert.ok(m.dont.includes("大圆角卡片") && m.dont.includes("灰调"));
  assert.ok(!m.dont.includes("渐变"), "Bauhaus colour taboos stay behind when Fauvism owns colour");
});

test("structure order follows roles, not the order the user typed", async () => {
  const m = await zhJson("印象派", "包豪斯");
  assert.equal(m.structure, "bauhaus");
  assert.equal(m.surface, "impressionism");
});

test("two surface-only schools fall back to Minimalism and the second only adds motifs", async () => {
  const m = await zhJson("浮世绘", "水墨");
  assert.equal(m.structure, "minimalism");
  assert.equal(m.surface, "ukiyo-e");
  assert.deepEqual(m.accents, ["accent"]);
  assert.equal(m.textureLevel, 0.15);
  assert.match(m.notes[0], /极简主义/);
  const doc = await zh("浮世绘", "水墨");
  assert.match(doc, /^---\nversion: alpha\n[\s\S]*^x-style-mix: "minimalism\+ukiyo-e"/m);
});

test("negatives drop only whole-word conflicts with the surface imagery", async () => {
  assert.ok(!(await zhJson("风格派", "新艺术运动")).negative.includes("curves"));
  assert.ok((await zhJson("风格派", "浮世绘")).negative.includes("curves"));
});

test("image prompts drop motifs that models render as garbled text", async () => {
  const prompt = (await zh("minimalism", "ink")).split("### 生图用")[1];
  assert.doesNotMatch(prompt, /calligraphy inscription|seal stamp/);
  assert.match(prompt, /Negative: .*\btext, letters, calligraphy, watermark, signature/);
  // 达达的媒介本身就是剪报和混排字体，不能再禁止文字
  assert.match((await zh("dada")).split("### 生图用")[1], /Negative: (?![^\n]*\bletters\b)[^\n]*watermark, signature/);
});

test("rules learned from the originals hold in the data", async () => {
  const sup = (await zh("suprematism")).split("## 布局")[1];
  assert.match(sup, /主对角线倾斜（和竖直方向成约 20–35°）/);
  assert.doesNotMatch(sup, /各自倾斜 4–20°/);
  assert.match((await zh("de-stijl")).split("## 布局")[1], /约占一成，不超过两成/);
  const dh = await zhJson("敦煌", "野兽派");
  assert.equal(dh.structure, "dunhuang", "敦煌的横向分栏可以当骨架");
});

test("surface schools with public-domain originals list them with source and license", async () => {
  const doc = await zh("constructivism", "ukiyo-e");
  const section = doc.split("## 原作")[1].split("\n## ")[0];
  assert.match(section, /神奈川冲浪里.*芝加哥艺术博物馆，CC0.*https:\/\/www\.artic\.edu\/artworks\/24645/);
  assert.match(section, /不加滤镜/);
  assert.match(doc, /original composition, do not reproduce any famous artwork/);
  assert.doesNotMatch(await zh("minimalism"), /## 原作/, "没有原作的流派不出这一节");
});

test("inverse blocks, Chinese display headings and textures follow fixed rules", async () => {
  const doc = await zh("constructivism", "ukiyo-e");
  assert.match(doc, /反相区块.*--ink 做底，--bg 做字（\d+\.\d+:1）/);
  assert.match(doc, /中文大标题不套用全大写和窄体/);
  assert.doesNotMatch(await zh("bauhaus"), /中文大标题不套用/, "包豪斯的标题不是全大写窄体");
  assert.match(doc, /data-texture="paper"/);
  const css = await fs.readFile(new URL("../skill/references/textures.css", import.meta.url), "utf8");
  const kinds = JSON.parse(await fs.readFile(new URL("../skill/schools.json", import.meta.url), "utf8")).textureKinds;
  for (const k of Object.keys(kinds)) assert.ok(css.includes(`[data-texture="${k}"]`), k);
  // 噪点图块能无缝平铺：滤镜区域等于图块，且频率 × 图块宽度是整数，否则每个图块边上一道竖缝
  for (const [, u] of css.matchAll(/url\("data:image\/svg\+xml,([^"]+)"\)/g)) {
    const svg = decodeURIComponent(u);
    if (!svg.includes("feTurbulence")) continue;
    assert.match(svg, /<filter[^>]* x='0' y='0' width='100%' height='100%'/, svg);
    const size = Number(svg.match(/width='(\d+)'/)[1]);
    for (const f of svg.match(/baseFrequency='([^']+)'/)[1].split(" ").map(Number)) assert.ok(Math.abs(f * size - Math.round(f * size)) < 1e-9, `${f} × ${size}`);
  }
});

test("trimmed accents are named, every skeleton says how it narrows, and dapple lies flat under no-diagonal skeletons", () => {
  const doc = (S, F, lang = "en") => style.designDoc(style.resolve([S, F], lang), undefined, lang);
  // 构成主义只给 2 个强调色：波普用法里的"蓝"要点名裁掉，不能只说"以这一条为准"
  assert.match(doc("constructivism", "pop", "zh"), /只使用 2 个强调色（构成主义的规矩）：--accent（红）、--accent2（黄）。波普的蓝（--accent3）这次不用/);
  assert.match(doc("minimalism", "pop"), /--accent \(red\)\. Pop Art's yellow \(--accent2\) and cyan-blue \(--accent3\) are not used/);
  assert.match(doc("bauhaus", "pop"), /^Limit the palette to 3 accent colors\.$/m);
  for (const s of JSON.parse(fsSync.readFileSync(new URL("../skill/schools.json", import.meta.url), "utf8")).schools.filter((x) => x.structure)) {
    assert.match(doc(s.id, "ukiyo-e", "zh").split("## 布局")[1].split("\n## ")[0], /^- 窄屏（390px 左右的手机）：.+。旋转和叠压不能让内容超出屏幕。$/m, s.id);
    assert.match(style.codePrompt(style.resolve([s.id, "ukiyo-e"], "en")), /^Narrow screens \(phones, around 390px\): [a-z]/m, s.id);
  }
  // 色斑层默认斜 -24°；风格派禁止斜线时放平，其他骨架不写
  assert.match(doc("de-stijl", "fauvism"), /set `--tex-level: 0\.2; --tex-angle: 0deg;` on :root\. De Stijl forbids diagonals/);
  assert.doesNotMatch(doc("bauhaus", "fauvism"), /--tex-angle/);
  assert.match(fsSync.readFileSync(new URL("../skill/references/textures.css", import.meta.url), "utf8"), /data-texture="dapple"\][^}]*transform: rotate\(var\(--tex-angle, -24deg\)\)/);
  // 风格派的灰格写成角色词；中文倾斜标题有上限
  assert.match(doc("de-stijl", "fauvism", "zh"), /其余是白格和 --surface 格/);
  assert.match(doc("constructivism", "pop", "zh"), /中文标题最多转 6°/);
  // 悬停按骨架写；播放按钮只给长进场和循环；缩放只作用在图片和装饰上；深底表皮用深色截图
  assert.match(doc("memphis", "rococo", "zh"), /卡片、链接和图片的悬停：卡片往上抬 4px，硬投影从 6px 加到 10px/);
  assert.match(doc("de-stijl", "fauvism"), /Only an entrance longer than about 1s or a looping animation also needs a small "Play motion" button/);
  assert.match(doc("bauhaus", "fauvism"), /images and ornament in each section scale 1\.06 → 1; the section itself only translates/);
  assert.match(doc("bauhaus", "fauvism"), /^- Scale only images and ornament, never a block holding body text/m);
  assert.match(doc("bauhaus", "baroque", "zh"), /巴洛克是深底，项目有深色模式就用深色模式的截图/);
  assert.doesNotMatch(doc("bauhaus", "fauvism"), /dark-mode screenshots/);
  assert.match(doc("cubism", "gongbi", "zh"), /残影是加了 aria-hidden 的副本，用描边空心字/);
  // 动效挂在 html.motion 下，按钮才打得开；脚本跟着 matchMedia 变化走；不再要求包进 no-preference 媒体查询
  const zhDoc = doc("bauhaus", "fauvism", "zh");
  assert.match(zhDoc, /## 动效[\s\S]*```html\n<script>\n\/\/ 动效开关[\s\S]*mq\.addEventListener\("change", sync\)[\s\S]*textContent: "播放动效"[\s\S]*<\/script>\n```/);
  assert.match(style.codePrompt(style.resolve(["bauhaus", "fauvism"], "en")), /^\/\/ Motion switch/m);
  assert.doesNotMatch(zhDoc, /整套写在 @media/);
  // 项目数变了也要补满最后一行
  assert.match(doc("de-stijl", "fauvism", "zh"), /最后一行补满，空位做成白格（--bg）或一个彩色格，不能露出栅格底色/);
  assert.match(doc("de-stijl", "fauvism", "zh"), /窄屏要重写每格的跨度，最后一行照样补满/);
});

test("each skeleton says how buttons and quiet reading pages look", async () => {
  const doc = await zh("constructivism", "ukiyo-e");
  assert.match(doc, /- 按钮：主按钮是 --accent 实心色块.*无双层框/);
  assert.match(doc, /## 页面类型[\s\S]*阅读页.*不放贯穿斜带，标题横排不倾斜/);
  assert.match(doc, /导航和页脚全站一套/);
  assert.match(doc, /整站只用一种 font-display/);
});

test("works keep license and source apart, with a representative first work", async () => {
  const data = JSON.parse(await fs.readFile(new URL("../skill/schools.json", import.meta.url), "utf8"));
  for (const s of data.schools) for (const w of s.works) {
    assert.match(w.license, /^(CC0|公有领域)$/, `${s.id} ${w.title}`);
    assert.ok(w.source && w.page.startsWith("https://"), `${s.id} ${w.title}`);
  }
  assert.doesNotMatch(data.schools.find((s) => s.id === "blue-green").works[0].title, /卷首/);
});

test("accessibility never promises 4.5:1 text on an accent that cannot reach it", async () => {
  const m = await zhJson("包豪斯", "巴洛克");
  const line = m.accessibility.find((x) => x.startsWith("- --accent2 "));
  assert.match(line, /只做色块和插图，不放文字/);
  const ok = (await zhJson("包豪斯", "野兽派")).accessibility.find((x) => x.startsWith("- --accent3 上"));
  assert.match(ok, /上的文字用 --ink/);
});

test("an unknown school fails and lists the available ones", async () => {
  await assert.rejects(zh("赛博朋克"), (error) => error.code === 1 && /现有流派：.*包豪斯/.test(error.stderr));
});

// ---------- 英文输出（--lang en）：工作台英文版和英文 DESIGN.md 用 ----------
const data = JSON.parse(await fs.readFile(new URL("../skill/schools.json", import.meta.url), "utf8"));
const { createStyle } = await import("../skill/scripts/style.mjs");
const style = createStyle(data);
const han = /[\u4e00-\u9fff]/;

test("every English combination is free of Chinese and keeps the same skeleton as the Chinese one", () => {
  for (const S of data.schools) for (const F of data.schools) {
    const en = style.designDoc(style.resolve([S.id, F.id], "en"), "a bookstore poster", "en");
    const zh = style.designDoc(style.resolve([S.id, F.id], "zh"), "a bookstore poster");
    const where = `${S.id}+${F.id}`;
    // 失败消息里的上下文用回溯正则取，很慢，只在真有中文时才算
    if (han.test(en)) assert.fail(`${where}: ${en.match(new RegExp(`.{0,40}${han.source}.{0,10}`))?.[0]}`);
    // 前言（Stitch 读的部分）除名字、描述、注释和语言行外完全一样；check.mjs 认的组合也一样
    const front = (doc) => doc.split("\n---\n")[0].split("\n").filter((l) => !/^(name|description|x-style-mix-lang):/.test(l)).map((l) => l.replace(/ #.*$/, ""));
    assert.deepEqual(front(en), front(zh), where);
    assert.match(en, /^x-style-mix-lang: en$/m);
    assert.doesNotMatch(zh, /x-style-mix-lang/);
    // 生图提示词本来就是英文，两种语言一样
    const image = (doc) => doc.split(/### (?:生图用|Image prompt)\n/)[1].split("\n```\n")[0];
    assert.equal(image(en), image(zh), where);
  }
});

test("English DESIGN.md has the Chinese sections in the same order, without Chinese font fallbacks", () => {
  const en = style.designDoc(style.resolve(["constructivism", "ukiyo-e"], "en"), undefined, "en");
  const heads = (doc) => doc.match(/^#{2,3} .+$/gm);
  const zh = style.designDoc(style.resolve(["constructivism", "ukiyo-e"], "zh"));
  assert.equal(heads(en).length, heads(zh).length);
  assert.deepEqual(heads(en), ["## Label", "## Thesis", "## Scope", "## Color", "## Typography", "## Layout", "## Tension", "## Page types", "## Texture", "## Motifs", "## Originals", "## Motion", "## Icons", "## Don't", "## Accessibility", "## Prompts", "### Code prompt", "### Image prompt", "## Iteration log"]);
  assert.match(en, /font-family: "Oswald", sans-serif;/);
  assert.doesNotMatch(en, /PingFang|Noto Sans SC/);
  // check.mjs 读这三样
  assert.match(en, /Exclude from checks: `\.gallery`/);
  assert.match(en, /^- Tap targets: [^\n]*≥ 32×32px/m);
  assert.match(en, /^\| Date \| This round \| Rules departed from \|$/m);
  // 数据里的英文真的进了输出：规则、按钮、原作的英文作者和收藏方
  assert.match(en, /Run a single diagonal band of color across the page/);
  assert.match(en, /- Buttons: Primary: a solid --accent block/);
  assert.match(en, /\*Under the Wave off Kanagawa\*, Katsushika Hokusai, 1830–33\. Art Institute of Chicago, CC0\./);
  assert.match(style.codePrompt(style.resolve(["bauhaus", "baroque"], "en")), /^Build the page with this design system: Bauhaus structure × Baroque color and texture\./);
});

test("English notes, accessibility grades and errors follow the Chinese logic", async () => {
  const m = style.resolve(["ukiyo-e", "ink"], "en");
  assert.equal(m.S.id, "minimalism");
  assert.deepEqual(m.notes, ["Ukiyo-e and Chinese Ink Wash are surface-only movements, so Minimalism provides the structure; Chinese Ink Wash contributes motifs only."]);
  const a = style.a11y(style.resolve(["bauhaus", "baroque"], "en"));
  assert.match(a.find((x) => x.startsWith("- --accent2 ") || x.startsWith("- Reserve --accent2 ")), /color blocks and illustrations only—never text/);
  // 3–4.5:1 这一档：accent2 上只放大字或图标，它本身仍可单独当色块（不能写成只能当大字的底）
  const mid = style.a11y(style.resolve(["constructivism", "ukiyo-e"], "en")).find((x) => x.includes("on --accent2") || x.includes("On --accent2"));
  assert.equal(mid, "- On --accent2, use only large text (24px+, or 18.7px+ bold) or icons, in --ink (4.04:1); never body or small text.");
  await assert.rejects(run("--lang", "en"), (error) => error.code === 1 && /mix\.mjs <movement> \[movement\]/.test(error.stderr));
  const j = await json("bauhaus", "fauvism", "--lang", "en");
  assert.equal(j.lang, "en");
  assert.ok(j.dont.includes("Gray tones") && !j.dont.some((d) => han.test(d)));
  await assert.rejects(run("cyberpunk", "--lang", "en"), (error) => error.code === 1 && /Available movements: .*Bauhaus \(bauhaus\)/.test(error.stderr));
});

test("output is English unless --lang zh is passed, and each language says how to regenerate itself", async () => {
  const en = await run("constructivism", "ukiyo-e");
  assert.equal(en, await run("constructivism", "ukiyo-e", "--lang", "en"));
  assert.match(en, /^x-style-mix-lang: en$/m);
  assert.match(en, /# regenerate: node scripts\/mix.mjs constructivism ukiyo-e --lang en;/);
  const cn = await zh("constructivism", "ukiyo-e");
  assert.match(cn, /# 重新生成：node scripts\/mix.mjs constructivism ukiyo-e --lang zh；/);
  assert.match(cn, /^## 无障碍$/m);
  assert.deepEqual(await json("bauhaus", "fauvism"), await json("bauhaus", "fauvism", "--lang", "en"));
  // 不带 --lang 时，用法和找不到流派的报错也是英文
  await assert.rejects(run(), (error) => error.code === 1 && /^Usage: node scripts\/mix\.mjs <movement>.*\[--lang en\|zh\]/.test(error.stderr));
  await assert.rejects(run("cyberpunk"), (error) => error.code === 1 && /^Unknown movement: cyberpunk/.test(error.stderr));
  await assert.rejects(run("bauhaus", "--lang", "fr"), (error) => error.code === 1 && /--lang accepts en \(default\) or zh/.test(error.stderr));
  // 网站工作台用 style.mjs：解析时给了 zh，后面的 designDoc / codePrompt 不传 lang 也保持中文
  const m = style.resolve(["constructivism", "ukiyo-e"], "zh");
  assert.equal(style.designDoc(m, "a bookstore poster"), await zh("constructivism", "ukiyo-e", "--subject", "a bookstore poster"));
  assert.match(style.codePrompt(m), /【无障碍】/);
});

test("Art Deco buttons switch to an accent that reads on --ink, and surfaces without originals never borrow the structure's", () => {
  const button = (S, F, lang) => style.designDoc(style.resolve([S, F], lang), undefined, lang).match(/^- (?:Buttons|按钮)[:：].*$/m)[0];
  // 超现实主义的 --accent 在 --ink 上只有 2.33:1，--accent2 有 6.80:1
  assert.match(button("art-deco", "surrealism", "en"), /--accent reaches only 2\.33:1 on --ink, so set the button text and hairline in --accent2 \(6\.80:1 on --ink\)$/);
  assert.match(button("art-deco", "surrealism", "zh"), /改用 --accent2（6\.80:1，在 --ink 上）$/);
  // 装饰艺术本身两个强调色都不够，退到 --bg；孟菲斯的 --accent 够用，原样不加
  assert.match(button("art-deco", "art-deco", "en"), /in --bg \(15\.56:1 on --ink\)$/);
  assert.match(button("art-deco", "memphis", "en"), /never buttons$/);
  // 别的骨架不受影响
  assert.doesNotMatch(button("bauhaus", "surrealism", "en"), /reaches only/);
  // 波普没有原作：不出\"原作\"一节，也不能拿达达的原作当主视觉
  const pop = style.designDoc(style.resolve(["dada", "pop"], "en"), undefined, "en");
  assert.doesNotMatch(pop, /## Originals/);
  assert.match(pop, /generate the hero with the image prompt, since Pop Art has no public-domain originals\. Do not use Dada originals instead/);
  assert.match(style.codePrompt(style.resolve(["dada", "pop"], "zh")), /不要拿达达的原作代替/);
  // 作品集、产品站先用用户自己的作品，每种组合都写
  assert.match(style.codePrompt(style.resolve(["minimalism", "pop"], "en")), /\[Hero visual\] Portfolios and product sites first use the user's own work or screenshots.*Otherwise generate the hero with the image prompt\.$/m);
  assert.match(style.designDoc(style.resolve(["bauhaus", "pointillism"], "zh"), undefined, "zh"), /主视觉：作品集、产品站先用用户自己的作品或截图.*其他网站优先用点彩派的公有领域原作/);
});

test("the dapple texture is scaled down like the other saturated textures", async () => {
  // 色斑用饱和强调色，同强度下比噪点抢眼：系数压到 0.3 以下（0.35 实测仍像彩纸屑墙纸），技能和工作台两份 CSS 一致
  for (const file of ["../skill/references/textures.css", "../site/preview.css"]) {
    const css = await fs.readFile(new URL(file, import.meta.url), "utf8");
    const k = Number(css.match(/data-texture="dapple"\][^{]*\{[^}]*opacity: calc\(var\(--tex-level\) \* ([\d.]+)\)/)[1]);
    assert.ok(k <= 0.3, `${file}: ${k}`);
  }
});

test("each structure decides its scroll camera, and every output says icons are inline SVG", () => {
  const doc = (S, F, lang = "en") => style.designDoc(style.resolve([S, F], lang), undefined, lang);
  const cam = (S, lang) => doc(S, "ukiyo-e", lang).match(/^- (?:Scroll camera|滚动镜头)[^\n]*/m)[0];
  // 来自 tasteux.com 五张预览：装饰艺术沿中轴推进，达达一顿一顿地拍上去，立体主义碎面裂开，包豪斯只拉远
  assert.match(cam("art-deco"), /\(showcase pages only, glide\): pushes in along the central axis.*2\.4/);
  assert.match(cam("dada"), /jolt\): clippings are slapped on in steps\(5–7\).*rotation within ±6°/);
  assert.match(cam("cubism"), /split\): facets split apart on exit/);
  assert.match(cam("bauhaus"), /pullback\): .*scale 1\.06 → 1/);
  // 和速度上限衔接：jolt 每步 ≤ 40px、不受 1px/px 限制；glide 主视觉守住边缘速度
  assert.match(cam("dada"), /each step moving at most 40px.*exempt from the 1px-per-px speed cap/);
  assert.match(cam("art-deco"), /linear or ease-in timing.*\(scale − 1\) × half its width ≤ the scroll length/);
  assert.match(cam("memphis", "zh"), /每一步移动不超过 40px/);
  assert.doesNotMatch(cam("bauhaus"), /2\.4/, "grids never get the big push");
  assert.match(cam("suprematism", "zh"), /^- 滚动镜头（只在展示页，glide）：沿陡斜的主对角线（约 28°）整体滑入/);
  const motion = doc("art-deco", "ukiyo-e").split("## Motion")[1].split("\n## ")[0];
  assert.match(motion, /shorter than about 40vh use a fixed range such as animation-range: cover 0% cover 45% \(never entry 0% entry 90%.*60vh/);
  // 速度上限（v2 未来主义\"在抖\"）：每滚 1px 最多 1px，进场横移 ≤ 14vw，过冲不换倾斜方向、≤ 3°
  assert.match(motion, /no more than 1px per px of scroll|nothing moves more than 1px per px of scroll/);
  assert.match(motion, /at most 14vw sideways.*same lean.*at most 3°/);
  assert.match(doc("futurism", "ukiyo-e", "zh"), /每滚动 1px 最多移动 1px.*进场横移不超过 14vw.*最多 3°/);
  assert.match(motion, /Originals \(figure\[data-original\]\) may only scale and translate.*never fade them/);
  assert.match(motion, /Hang it all under html\.motion.*overflow-x: clip/);
  // 图标：DESIGN.md 和代码提示词都写内联 SVG，输出里没有任何能显示成 emoji 的字符（规则用码位写）
  const emoji = /(?![0-9#*])\p{Emoji}/u;
  for (const lang of ["en", "zh"]) for (const S of data.schools) for (const F of data.schools) {
    const m = style.resolve([S.id, F.id], lang);
    for (const text of [style.designDoc(m, "a bookstore poster", lang), style.codePrompt(m, lang)]) {
      assert.match(text, /inline SVG|内联 SVG/);
      // 网站工作台会把提示词原样显示出来，所以连这条规则本身也不能写出 emoji 字符
      if (emoji.test(text)) assert.fail(`${S.id}+${F.id} ${lang}: ${text.match(new RegExp(`.{0,30}${emoji.source}`, "u"))?.[0]}`);
      assert.match(text, /U\+2194–U\+2199/);
      assert.match(text, /one scroll per page|一页只有一个滚动/i);
    }
  }
});

test("every structure says where its tension comes from, and Art Deco frames only the lead", () => {
  const doc = (S, F, lang = "en") => style.designDoc(style.resolve([S, F], lang), undefined, lang);
  const section = (text, head) => text.split(`${head}\n`)[1].split("\n## ")[0];
  for (const lang of ["en", "zh"]) for (const S of data.schools.filter((x) => x.structure)) {
    const t = section(doc(S.id, "ukiyo-e", lang), lang === "en" ? "## Tension" : "## 张力");
    assert.match(t, lang === "en" ? /^- Dominant move \(/ : /^- 主导动作（/, `${S.id} ${lang}`);
    assert.match(t, new RegExp(`${S.structure.tension.displayToBody} ?(×|倍)`), `${S.id} ${lang}`);
    if (S.id !== "ukiyo-e") assert.match(t, lang === "en" ? /Tension from the surface \(Ukiyo-e\): a wave crest about to fall/ : /表皮带来的张力（浮世绘）：将落未落的浪头/);
  }
  // 冲突时表皮张力是唯一例外；纯粹形态只写颜色张力
  const v5 = section(doc("art-deco", "surrealism"), "## Tension");
  assert.match(v5, /long shadow with no visible object.*becomes the one exception on the screen.*point toward the next step/);
  assert.match(section(doc("bauhaus", "bauhaus"), "## Tension"), /^- Color tension: primaries at very unequal sizes/m);
  // 原作核对后改掉的草稿：构成主义不写\"左下冲到右上\"，装饰艺术不写\"严格对称\"
  assert.doesNotMatch(section(doc("constructivism", "ukiyo-e", "zh"), "## 张力"), /左下冲到右上/);
  // 装饰艺术：双线框只给主角，动效不是淡入
  const ad = doc("art-deco", "art-deco");
  assert.match(ad, /give the double-rule frame only to each screen's lead element/);
  assert.doesNotMatch(ad, /Center every section inside a double-rule frame|fade in/);
  assert.match(ad, /gold rules draw outward from the central axis/);
  assert.match(doc("art-deco", "art-deco", "zh"), /双线框只给每屏的主角/);
  assert.match(style.codePrompt(style.resolve(["art-deco", "surrealism"], "zh")), /【张力】\n- 主导动作（装饰艺术）/);
});

test("structure and surface conflicts are settled, faint heavy bars move to --ink, and image prompts follow the subject", () => {
  const layout = (doc, head) => doc.split(`${head}\n`)[1].split("\n## ")[0];
  // 包豪斯 × 点彩派：--line 在 --bg 上只有 1.9:1，粗条改用 --ink；色块和粗线两处冲突都写出裁决，禁止里的表皮禁忌带着说明
  const en = style.designDoc(style.resolve(["bauhaus", "pointillism"], "en"), "a reader in a cafe", "en");
  const zh = style.designDoc(style.resolve(["bauhaus", "pointillism"], "zh"), "a reader in a cafe");
  assert.match(layout(en, "## Layout"), /--line reaches only 1\.90:1 on --bg[^\n]*in --ink \(11\.89:1\)/);
  assert.match(layout(en, "## Layout"), /clash with the surface's "Large flat color blocks"[^\n]*never fill it flat/);
  assert.match(layout(en, "## Layout"), /clash with the surface's "Heavy black outlines"[^\n]*, in --ink;/);
  assert.match(en, /^- Large flat color blocks \(the structure's blocks stay/m);
  assert.match(en, /  divider:\n    backgroundColor: "\{colors\.on-background\}"/);
  assert.match(layout(zh, "## 布局"), /--line 在 --bg 上只有 1\.90:1[^\n]*改用 --ink/);
  assert.match(layout(zh, "## 布局"), /表皮禁忌「平涂大色块」冲突：版式听骨架，画法听表皮/);
  // 对照：野兽派的 --line 够深、没有禁忌冲突，什么都不加
  const calm = style.designDoc(style.resolve(["bauhaus", "fauvism"], "en"), "a reader in a cafe", "en");
  assert.doesNotMatch(calm, /--line reaches only|clash with the surface/);
  assert.match(calm, /  divider:\n    backgroundColor: "\{colors\.outline\}"/);
  // 生图：有主题时不拼表皮的场景母题和骨架的版面构图，两个主题的提示词各画各的；占位符时才用它们起头
  const m = style.resolve(["bauhaus", "pointillism"], "en");
  for (const subject of ["a reader in a cafe", "a city skyline at dusk"]) {
    const prompt = style.imagePrompt(m, subject);
    assert.ok(prompt.startsWith(`${subject}, Pointillist painting`), prompt);
    assert.doesNotMatch(prompt, /parasol|park|riverbank|modular grid|featuring/);
  }
  assert.match(style.imagePrompt(m), /strict modular grid composition.*featuring juxtaposed dots of pure color, riverbank with parasols/);
});

test("tokensflow.ai findings: role colors in Suprematism, level text, CSP notes, IIIF size, logo targets, English subjects", async () => {
  // 至上主义配深底的巴洛克：规则里不能再写死暖白底和黑方块；标题和正文不跟着色面倾斜
  for (const lang of ["en", "zh"]) {
    const doc = style.designDoc(style.resolve(["suprematism", "baroque"], lang), "a portfolio home page", lang);
    assert.doesNotMatch(doc, /暖白|大黑方块|warm-white|warm white|black square/, lang);
    assert.match(doc, lang === "en" ? /headings and body text stay horizontal/ : /标题和正文保持水平/);
    assert.match(doc, lang === "en" ? /self-host them with @font-face/ : /下载 woff2 自托管/);
    assert.match(doc, /full\/843,\/0\/default\.jpg/);
    assert.match(doc, lang === "en" ? /the brand logo link in the header/ : /页头的品牌 logo 链接/);
  }
  // CSP：用 data: URI 遮罩的质感（名单要和 textures.css 一致）在 DESIGN.md 里提醒 img-src 加 data:，其他质感不提
  const css = await fs.readFile(new URL("../skills/style-mix/references/textures.css", import.meta.url), "utf8");
  const dataKinds = [...new Set([...css.matchAll(/data-texture="([a-z]+)"\][^{]*\{[^}]*url\("data:/g)].map((x) => x[1]))].sort();
  assert.deepEqual(dataKinds, ["fresco", "grain", "paper"]);
  for (const S of data.schools.filter((x) => x.structure).slice(0, 3)) for (const F of data.schools) {
    const m = style.resolve([S.id, F.id], "en");
    assert.equal(/add data: to it/.test(style.designDoc(m, "x", "en")), dataKinds.includes(m.kind), `${S.id}+${F.id} ${m.kind}`);
  }
  // 中文主题会被原样写进英文生图提示词：mix.mjs 提醒，但照常输出
  const r = await exec(process.execPath, [script, "bauhaus", "fauvism", "--subject", "独立开发者的作品集首页", "--lang", "zh"]);
  assert.match(r.stderr, /请用英文写主题/);
  assert.match(r.stdout, /^---/);
  assert.equal((await exec(process.execPath, [script, "bauhaus", "fauvism", "--subject", "a portfolio home page"])).stderr, "");
});

test("style.mjs is a pure module the site can import, and pick falls back to Chinese", async () => {
  const src = await fs.readFile(new URL("../skill/scripts/style.mjs", import.meta.url), "utf8");
  assert.doesNotMatch(src, /^import\b|\bnode:|\brequire\(|\bprocess\./m);
  const s = data.schools.find((x) => x.id === "ukiyo-e");
  assert.equal(style.pick(s, "colorUsage", "en"), s.i18n.en.colorUsage);
  assert.equal(style.pick(s, "colorUsage", "zh"), s.colorUsage);
  assert.equal(style.pick(s, "colorUsage"), s.i18n.en.colorUsage, "英文优先：不传 lang 就是英文");
  assert.equal(style.pick(s, "name", "en"), "Ukiyo-e");
  assert.equal(style.pick({ ...s, i18n: { en: {} } }, "intro", "en"), s.intro);
});

test("Stitch's linter accepts Chinese and English DESIGN.md", { timeout: 180000 }, async (t) => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "style-mix-lint-"));
  try {
    const files = [];
    for (const [args, name] of [[["constructivism", "ukiyo-e", "--lang", "zh"], "zh"], [["constructivism", "ukiyo-e"], "en"], [["memphis", "pop", "--lang", "en"], "en-pill"], [["blue-green", "--lang", "en"], "en-pure"]]) {
      const file = path.join(dir, `${name}.md`);
      await fs.writeFile(file, await run(...args));
      files.push(file);
    }
    for (const file of files) {
      let out;
      try {
        out = (await exec("npx", ["-y", "@google/design.md@0.4.0", "lint", "--format", "json", file], { timeout: 120000 })).stdout;
      } catch (error) {
        if (!error.stdout) return t.skip(`拿不到 @google/design.md：${error.message.split("\n")[0]}`);
        out = error.stdout;
      }
      const bad = JSON.parse(out).findings.filter((f) => f.severity !== "info");
      assert.deepEqual(bad, [], path.basename(file));
    }
  } finally {
    await fs.rm(dir, { recursive: true, force: true });
  }
});
