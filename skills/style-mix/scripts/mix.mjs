#!/usr/bin/env node
// Mixes one to three movements into a DESIGN.md per references/mixing.md. The rules live in style.mjs (a pure module the tasteux.com workbench also imports); this file only reads schools.json and parses arguments.
// Usage: node scripts/mix.mjs <movement> [movement] [movement] [--subject "image subject"] [--lang en|zh] [--json]
// Output is English by default; --lang zh writes the Chinese DESIGN.md. check.mjs imports resolve(["bauhaus", "fauvism"], lang).
import { readFileSync, realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createStyle } from "./style.mjs";

export { linearRgb, contrast, pick, localize } from "./style.mjs";
const data = JSON.parse(readFileSync(new URL("../schools.json", import.meta.url), "utf8"));
export const { resolve, mix, designDoc, codePrompt, imagePrompt, a11y, summary } = createStyle(data);

function fail(msg) {
  process.stderr.write(`${msg}\n`);
  process.exit(1);
}

// 直接运行时才输出；经软链接运行（skill → skills/style-mix，或 skills.sh 的软链接安装）时 argv[1] 是链接路径，先解析成真实路径再比
if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const json = args.includes("--json");
  const value = (flag) => { const i = args.indexOf(flag); return i >= 0 ? args[i + 1] : undefined; };
  const lang = value("--lang") ?? "en";
  if (!["en", "zh"].includes(lang)) fail("--lang accepts en (default) or zh");
  const subject = value("--subject");
  const names = args.filter((a, i) => !a.startsWith("--") && !["--subject", "--lang"].includes(args[i - 1]));
  if (!names.length) fail(lang === "en" ? "Usage: node scripts/mix.mjs <movement> [movement] [movement] [--subject \"image subject\"] [--lang en|zh] [--json]" : "用法：node scripts/mix.mjs <流派> [流派] [流派] [--subject \"生图主题\"] [--lang zh] [--json]");
  let m;
  try {
    m = resolve(names, lang);
  } catch (error) {
    fail(error.message);
  }
  process.stdout.write(json ? `${JSON.stringify(summary(m), null, 2)}\n` : designDoc(m, subject, lang));
}
