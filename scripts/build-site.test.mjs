import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { after, before, test } from "node:test";
import { buildSite, adSlotMarkup, lastBuildDates } from "./build-site.mjs";
import { oklchToHex } from "../site/palette.mjs";
import { FEATURED_IDS, plateMarkup } from "../site/catalog.mjs";
import { IMAGE_WIDTHS } from "../site/images.mjs";
import { buildAssets } from "./assets.mjs";
import { execFile, execFileSync } from "node:child_process";
import { promisify } from "node:util";

const origin = "https://tasteux.com";
let output;
let pages;
let data;

before(async () => {
  output = await fs.mkdtemp(path.join(os.tmpdir(), "style-mix-seo-test-"));
  pages = await buildSite(output);
  data = JSON.parse(await fs.readFile(new URL("../skill/schools.json", import.meta.url), "utf8"));
});
after(async () => {
  if (output) await fs.rm(output, { recursive: true, force: true });
});

const pageFile = (url) => path.join(output, new URL(url, origin).pathname, "index.html");
const schemas = (html) => [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap((m) => {
  const value = JSON.parse(m[1]);
  return value["@graph"] ?? [value];
});

test("homepage contains all school content without JavaScript", async () => {
  const html = await fs.readFile(pageFile("/zh/"), "utf8");
  assert.equal((html.match(/class="plate reveal"/g) ?? []).length, 24);
  for (const school of data.schools) {
    assert.ok(html.includes(`id="plate-${school.id}"`));
    assert.ok(html.includes(school.intro));
  }
  for (const id of FEATURED_IDS) assert.ok(html.includes(`href="schools/${id}/"`));
  assert.ok(html.includes('href="guides/art-movement-web-design/"'));
  assert.ok(html.includes("网页设计风格与 AI 提示词生成器"));
});

test("built homepage has a static hero and fingerprinted carousel module", async () => {
  const html = await fs.readFile(pageFile("/"), "utf8");
  assert.equal((html.match(/class="hero-slide"/g) ?? []).length, 4);
  assert.equal((html.match(/id="hero-title"/g) ?? []).length, 1);
  assert.ok(html.indexOf('id="showcase"') < html.indexOf('id="workbench"'));
  const { dir } = await currentAssets();
  await fs.access(path.join(dir, "hero.mjs"));
});

test("carousel sample pages are built, kept out of search, and use the shared art", async () => {
  const sitemap = await fs.readFile(path.join(output, "sitemap.xml"), "utf8");
  for (const v of ["v1", "v2", "v3", "v4"]) {
    for (const [dir, lang] of [[["zh", "showcase", v], "zh-CN"], [["showcase", v], "en"]]) {
      const html = await fs.readFile(path.join(output, ...dir, "index.html"), "utf8");
      assert.ok(html.includes(`<html lang="${lang}">`));
      assert.ok(html.includes('<meta name="robots" content="noindex">'));
      assert.ok(html.includes("data-replay"));
      for (const [, src] of html.matchAll(/src="(\/art\/[^"]+)"/g)) await fs.access(path.join(output, src));
    }
    assert.ok(!sitemap.includes(`/showcase/${v}/`));
  }
});

test("built homepage exposes all platform downloads and invocation instructions without JavaScript", async () => {
  const html = await fs.readFile(pageFile("/"), "utf8");
  assert.equal((html.match(/class="skill-version"/g) ?? []).length, 4);
  for (const id of ["pi", "claude", "codex"]) {
    const download = `/skill/downloads/style-mix-${id}.zip`;
    assert.ok(html.includes(`href="${download}"`));
    assert.ok((await fs.stat(path.join(output, download))).size > 0);
  }
  for (const invocation of ["/skill:style-mix", "/style-mix", "$style-mix"]) assert.ok(html.includes(invocation));
  const { dir } = await currentAssets();
  await fs.access(path.join(dir, "install.mjs"));
});

test("every landing page has unique metadata and truthful structured data", async () => {
  assert.equal(pages.length, 22 + data.schools.length * 2);
  const titles = new Set();
  const descriptions = new Set();
  for (const url of pages) {
    const html = await fs.readFile(pageFile(url), "utf8");
    const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert.ok(title && description);
    assert.ok(!titles.has(title));
    assert.ok(!descriptions.has(description));
    titles.add(title);
    descriptions.add(description);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
    assert.equal((html.match(/rel="canonical"/g) ?? []).length, 1);
    assert.ok(html.includes(`rel="canonical" href="${origin}${url}"`));
    assert.ok(html.includes(`property="og:url" content="${origin}${url}"`));
    assert.ok(html.includes('name="twitter:card" content="summary_large_image"'));
    const graph = schemas(html);
    assert.ok(graph.length);
    assert.ok(!html.includes('"aggregateRating"'));
    assert.ok(!html.includes('"LocalBusiness"'));
    if (url !== "/zh/") assert.ok(graph.some((node) => node["@type"] === "BreadcrumbList"));
  }
});

test("every Chinese page and its English page declare each other with hreflang and the right language", async () => {
  const zhPages = pages.filter((url) => url.startsWith("/zh/"));
  // 对比页和图片来源页只有英文版（viki 同意）：只写 en 和 x-default，没有 zh-CN。
  const enOnly = ["/guides/design-skills-compared/", "/credits/", "/guides/impeccable-skill/", "/guides/taste-skill/"];
  assert.equal(zhPages.length * 2 + enOnly.length, pages.length);
  for (const url of enOnly) {
    const html = await fs.readFile(pageFile(url), "utf8");
    assert.deepEqual([...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)].map((m) => [m[1], m[2]]), [["en", origin + url], ["x-default", origin + url]]);
    if (url === enOnly[0]) assert.ok(schemas(html).some((n) => n["@type"] === "Article" && n.author?.["@type"] === "Person" && n.author.name === "Mia"));
  }
  for (const zh of zhPages) {
    const en = zh.slice(3);
    assert.ok(pages.includes(en), `${zh} 没有英文页 ${en}`);
    const expected = [`hreflang="zh-CN" href="${origin}${zh}"`, `hreflang="en" href="${origin}${en}"`, `hreflang="x-default" href="${origin}${en}"`];
    for (const [url, lang, locale] of [[zh, "zh-CN", "zh_CN"], [en, "en", "en_US"]]) {
      const html = await fs.readFile(pageFile(url), "utf8");
      for (const link of expected) assert.ok(html.includes(`<link rel="alternate" ${link}>`), `${url} 缺少 ${link}`);
      assert.equal((html.match(/rel="alternate" hreflang=/g) ?? []).length, 3, url);
      assert.ok(html.includes(`<html lang="${lang}"`));
      assert.ok(html.includes(`property="og:locale" content="${locale}"`));
    }
  }
});

test("llms.txt links only to files the build publishes, including every sitemap page", async () => {
  const llms = await fs.readFile(path.join(output, "llms.txt"), "utf8");
  const links = [...llms.matchAll(/\]\((https:\/\/tasteux\.com\/[^)]*)\)/g)].map((m) => m[1]);
  for (const link of links) {
    const rel = new URL(link).pathname.slice(1);
    await fs.access(path.join(output, rel.endsWith("/") ? rel + "index.html" : rel));
  }
  const sitemap = await fs.readFile(path.join(output, "sitemap.xml"), "utf8");
  for (const [, loc] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) if (loc !== `${origin}/`) assert.ok(links.includes(loc), `llms.txt 缺少 ${loc}`);
});

test("sitemap lists only canonical content pages and robots advertises it", async () => {
  const sitemap = await fs.readFile(path.join(output, "sitemap.xml"), "utf8");
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  assert.deepEqual(urls, pages.map((url) => origin + url));
  assert.ok(!sitemap.includes("#mix="));
  // lastmod 按页：取自 scripts/lastmod.json，而且那份文件和这次构建出的页面内容对得上（改了页面就要重跑 build-site.mjs 再提交）。
  const stored = JSON.parse(await fs.readFile(new URL("./lastmod.json", import.meta.url), "utf8"));
  const lastmods = [...sitemap.matchAll(/<lastmod>(.*?)<\/lastmod>/g)].map((m) => m[1]);
  assert.deepEqual(lastmods, pages.map((url) => stored[url]?.date));
  for (const url of pages) assert.equal(stored[url].hash, lastBuildDates[url].hash, `${url} 的内容变了，scripts/lastmod.json 没更新`);
  assert.ok(new Set(lastmods).size > 1, "所有页面的 lastmod 是同一天");
  const robots = await fs.readFile(path.join(output, "robots.txt"), "utf8");
  assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
  assert.ok(!robots.includes("Disallow:"));
  assert.equal(await fs.readFile(path.join(output, "_redirects"), "utf8"), "/site / 301\n/site/ / 301\n/site/index.html / 301\n/site/* /:splat 301\n/en / 301\n/en/ / 301\n/en/index.html / 301\n/en/* /:splat 301\n");
  assert.ok(!sitemap.includes("/en/"));
});

test("internal links and assets resolve in the deployable output", async () => {
  for (const url of pages) {
    const html = await fs.readFile(pageFile(url), "utf8");
    for (const [, value] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (value.startsWith("#")) continue;
      const target = new URL(value.replace(/&amp;/g, "&"), origin + url);
      if (target.origin !== origin) continue;
      const file = path.join(output, target.pathname);
      const stat = await fs.stat(file);
      if (stat.isDirectory()) await fs.access(path.join(file, "index.html"));
    }
  }
  assert.ok((await fs.readFile(path.join(output, "style.css"), "utf8")).includes(".js .reveal { opacity: 1;"));
});

test("surface-only schools use a valid skeleton and generated images are labelled", async () => {
  for (const { id } of data.schools) {
    const html = await fs.readFile(pageFile(`/zh/schools/${id}/`), "utf8");
    const school = data.schools.find((s) => s.id === id);
    assert.ok(html.includes(school.intro));
    assert.ok(html.includes("AI 生成的风格示意"));
    assert.ok(html.includes(school.roles.includes("structure") ? `#mix=${id}+${id}` : `#mix=minimalism+${id}`));
    assert.ok(html.includes("使用教程"));
  }
});

test("catalog escapes content and links every school to its page", () => {
  const school = structuredClone(data.schools[0]);
  school.name = '<img src=x onerror="alert(1)">';
  school.intro = "<script>alert(1)</script>";
  const html = plateMarkup(school, 0);
  assert.ok(html.includes("&lt;script&gt;"));
  assert.ok(!html.includes("<script>"));
  assert.ok(html.includes(`href="schools/${school.id}/"`));
});

test("every English movement page answers palette, font and artwork questions for search and AI", async () => {
  assert.equal(oklchToHex("oklch(0.628 0.2577 29.23)"), "#ff0000");
  assert.equal(oklchToHex("oklch(1 0 0)"), "#ffffff");
  for (const school of data.schools) {
    const url = `/schools/${school.id}/`;
    const html = await fs.readFile(pageFile(url), "utf8");
    const hex = oklchToHex(school.palette.accent);
    assert.ok(html.includes(`data-copy="${hex}"`), url);
    assert.ok(html.match(/class="article-lede">([^<]*)/)[1].includes(hex), `${url} 首段没有主色 hex`);
    assert.ok(html.includes(`<h1>${school.en} web design</h1>`), url);
    assert.ok(html.includes("fonts.google.com/specimen/"), url);
    assert.ok(/<title>[^<]*color palette, fonts and AI prompt \| tasteux<\/title>/.test(html), url);
    assert.ok(!/[\u4e00-\u9fff]/.test(html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<(a|span)[^>]*lang="zh(-CN)?"[^>]*>[^<]*<\/\1>/g, "").replace(/<head>[\s\S]*?<\/head>/, "")), `${url} 还有中文`);
    const page = schemas(html).find((n) => n["@type"] === "WebPage");
    assert.match(page.about.sameAs[0], /^https:\/\/www\.wikidata\.org\/wiki\/Q\d+$/);
    assert.match(page.dateModified, /^\d{4}-\d{2}-\d{2}$/);
    const work = school.works?.[0];
    if (work && (await fs.access(path.join(output, "art", `${school.id}.jpg`)).then(() => true, () => false))) {
      assert.equal(page.image.acquireLicensePage, work.page);
      assert.ok(page.image.license.startsWith("https://creativecommons.org/"));
    } else assert.equal(page.image, undefined);
  }
});

test("surface color studies have palette and texture without JavaScript", () => {
  for (const school of data.schools.filter((s) => !s.roles.includes("structure"))) {
    const html = plateMarkup(school, 0);
    assert.ok(html.includes(`--surface:${school.palette.surface}`));
    assert.ok(html.includes(`--tex-level:${school.texture.level}`));
    assert.ok(html.includes(`data-texture="${school.texture.kind}"`));
  }
});

test("generator refuses filesystem roots, repository ancestors, and source directories", async () => {
  const root = path.resolve(new URL("../", import.meta.url).pathname);
  for (const dir of [path.parse(root).root, path.dirname(root), root, path.join(root, "site"), path.join(root, "site/nested"), path.join(root, "skill")]) {
    await assert.rejects(buildSite(dir), /不能覆盖源码/);
  }
});

test("rebuilding does not duplicate static cards or metadata, and skill ZIPs are byte-identical", async () => {
  const first = await fs.readFile(pageFile("/"), "utf8");
  const zipDir = path.join(output, "skill/downloads");
  const zips = async () => Object.fromEntries(await Promise.all((await fs.readdir(zipDir)).map(async (f) => [f, (await fs.readFile(path.join(zipDir, f))).toString("base64")])));
  const before = await zips();
  assert.equal(Object.keys(before).length, 4);
  // ZIP 的时间戳精度是 2 秒：隔开 2 秒再构建，没固定时间戳时字节一定不同
  await new Promise((r) => setTimeout(r, 2100));
  assert.deepEqual(await buildSite(output), pages);
  assert.equal(await fs.readFile(pageFile("/"), "utf8"), first);
  assert.deepEqual(await zips(), before);
});

test("every page's logo links to the home page in its own language", async () => {
  for (const url of pages.filter((u) => u !== "/" && u !== "/zh/")) {
    const brand = (await fs.readFile(pageFile(url), "utf8")).match(/<a class="brand" href="([^"]*)"/)?.[1];
    assert.equal(brand, url.startsWith("/zh/") ? "/zh/" : "/", url);
  }
});

test("English pages send a Chinese-language visitor to the matching Chinese page exactly when they should", async () => {
  const vm = await import("node:vm");
  const html = await fs.readFile(pageFile("/schools/bauhaus/"), "utf8");
  const script = html.match(/<script>(\(function \(\) \{ var k = "tasteux-lang"[\s\S]*?)<\/script>/)[1];
  const rand = ((seed) => () => (seed = (seed * 1103515245 + 12345) % 2 ** 31) / 2 ** 31)(7);
  const pick = (xs) => xs[Math.floor(rand() * xs.length)];
  const TAGS = ["en-US", "en", "zh-CN", "zh-TW", "zh-Hant-HK", "ZH", "ja", "fr-FR", "", "de"];
  const BROWSERS = ["Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1", "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"];
  const CRAWLERS = ["Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)", "Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 (compatible; Google-InspectionTool/1.0;)", "Mediapartners-Google", "Mozilla/5.0 (compatible; GoogleOther)", "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)", "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/141.0.0.0 Safari/537.36"];
  const failures = [];
  for (let i = 0; i < 2000; i++) {
    const crawler = rand() < 0.4;
    const ua = crawler ? pick(CRAWLERS) : pick(BROWSERS);
    const languages = Array.from({ length: Math.floor(rand() * 4) }, () => pick(TAGS));
    const pref = pick([null, null, "zh", "en"]);
    let target = null;
    vm.runInNewContext(script, {
      navigator: { userAgent: ua, languages, language: languages[0] ?? "" },
      localStorage: { getItem: () => pref, setItem() {} },
      document: { addEventListener() {} },
      location: { search: "?q=1", hash: "#mix=a+b", replace: (u) => (target = u) },
    });
    const expected = pref === "zh" || (pref === null && !crawler && languages.some((l) => /^zh/i.test(l)));
    if ((target !== null) !== expected || (target && target !== "/zh/schools/bauhaus/?q=1#mix=a+b")) failures.push({ ua, languages, pref, target });
  }
  assert.deepEqual(failures.slice(0, 5), []);
});

async function currentAssets() {
  const html = await fs.readFile(pageFile("/"), "utf8");
  const base = html.match(/src="(\/assets\/[a-f0-9]{16}\/)app\.js"/)?.[1];
  assert.ok(base);
  return { base, dir: path.join(output, base) };
}

test("only fingerprinted assets have immutable caching and data stays release-aligned", async () => {
  const { base, dir } = await currentAssets();
  const headers = await fs.readFile(path.join(output, "_headers"), "utf8");
  const rules = headers.trim().split(/\n(?=\/)/).map((rule) => rule.split("\n"));
  assert.deepEqual(rules.filter((rule) => rule.some((line) => line.includes("immutable"))).map((rule) => rule[0]), ["/assets/*", "/site/assets/*"]);
  assert.ok(rules.every((rule) => rule.includes("  Access-Control-Allow-Origin: *")));
  assert.ok(!headers.includes("Access-Control-Allow-Credentials"));
  const app = await fs.readFile(path.join(dir, "app.js"), "utf8");
  assert.ok(app.includes('new URL("schools.json", import.meta.url)'));
  assert.deepEqual(JSON.parse(await fs.readFile(path.join(dir, "schools.json"), "utf8")), data);
  assert.ok((await fs.readFile(path.join(dir, "images.mjs"), "utf8")).includes(`"${base}images/"`));
  for (const url of pages) {
    const html = await fs.readFile(pageFile(url), "utf8");
    assert.ok(html.includes(`href="${base}style.css"`));
    assert.ok(html.includes(`href="${base}favicon.svg"`));
  }
});

test("every responsive candidate exists, has the right dimensions, and preserves the original JPEG", async () => {
  const { dir } = await currentAssets();
  const files = [];
  for (const school of data.schools) {
    const original = await fs.readFile(new URL(`../site/img/${school.id}.jpg`, import.meta.url));
    assert.deepEqual(await fs.readFile(path.join(dir, "images", `${school.id}.jpg`)), original);
    for (const width of IMAGE_WIDTHS) {
      for (const ext of width === 1200 ? ["webp"] : ["webp", "jpg"]) {
        const file = path.join(dir, "images", `${school.id}.${width}.${ext}`);
        assert.ok((await fs.stat(file)).size > 0);
        files.push(file);
      }
    }
  }
  const { stdout } = await promisify(execFile)("magick", ["identify", "-format", "%f %w %h\n", ...files]);
  const lines = stdout.trim().split("\n");
  assert.equal(lines.length, 168);
  for (const line of lines) {
    const [name, width, height] = line.split(" ");
    assert.equal(Number(width), Number(name.match(/\.(\d+)\./)[1]));
    assert.ok(Math.abs(Number(height) - Number(width) * 2 / 3) <= 1);
  }
  for (const url of pages) {
    const html = await fs.readFile(pageFile(url), "utf8");
    for (const [, candidates] of html.matchAll(/srcset="([^"]+)"/g)) {
      for (const candidate of candidates.split(", ")) await fs.access(path.join(output, candidate.split(" ")[0]));
    }
  }
});

test("data changes produce a different cache key without overwriting the previous release", async () => {
  const { base, dir } = await currentAssets();
  const changed = structuredClone(data);
  changed.schools[0].intro += " 更新内容。";
  const next = await buildAssets(output, changed);
  assert.notEqual(next.base, base);
  await fs.access(path.join(dir, "app.js"));
  await fs.access(path.join(output, next.base, "app.js"));
});

test("migration retains old fingerprint bytes at the new asset paths", async () => {
  const legacy = path.join(output, "site/assets/1111111111111111");
  await fs.mkdir(legacy, { recursive: true });
  await fs.writeFile(path.join(legacy, "app.js"), "previous immutable release");
  await buildSite(output);
  assert.equal(await fs.readFile(path.join(output, "assets/1111111111111111/app.js"), "utf8"), "previous immutable release");
  assert.equal(await fs.readFile(path.join(legacy, "app.js"), "utf8"), "previous immutable release");
  const home = await fs.readFile(pageFile("/"), "utf8");
  assert.ok(!/href="\/site\/|src="\/site\/|https:\/\/style-mix\.tasteux\.com/.test(home));
});

test("initial picker geometry is static and external UI fonts are non-blocking", async () => {
  const home = await fs.readFile(pageFile("/"), "utf8");
  assert.equal((home.match(/class="skel"/g) ?? []).length, data.schools.filter((s) => s.roles.includes("structure")).length);
  assert.equal((home.match(/class="skin"/g) ?? []).length, 24);
  assert.equal((home.match(/class="grp"/g) ?? []).length, 3);
  for (const url of pages) {
    const html = await fs.readFile(pageFile(url), "utf8");
    assert.ok(html.includes('display=swap" media="print" onload="this.media=\'all\'"'));
  }
  assert.ok((await fs.readFile(path.join(output, "style.css"), "utf8")).includes(".room #code-out { min-height: 320px; }"));
});

test("ad slots are fixed, labelled, off until a slot ID exists, and never enable Auto ads", async () => {
  assert.equal(adSlotMarkup("ca-pub-1", ""), "");
  const zh = adSlotMarkup("ca-pub-1", "42");
  assert.ok(zh.includes('<p class="ad-label">广告</p>') && zh.includes('data-ad-slot="42"') && zh.includes('class="adsbygoogle"'));
  assert.ok(adSlotMarkup("ca-pub-1", "42", true).includes(">Advertisement<"));
  for (const url of ["/", "/zh/", "/zh/privacy/"]) {
    const html = await fs.readFile(pageFile(url), "utf8");
    assert.ok(!html.includes("enable_page_level_ads") && !html.includes("<!-- ad:"));
  }
});
