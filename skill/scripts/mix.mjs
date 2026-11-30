#!/usr/bin/env node
// 按 references/mixing.md 把一到三个流派混成 DESIGN.md。规则都在 style.mjs（纯模块，tasteux.com 工作台也直接用它）；这里只读 schools.json 和解析参数。
// 用法：node scripts/mix.mjs <流派> [流派] [流派] [--subject "生图主题"] [--lang en] [--json]
// 也可以被 check.mjs 导入：resolve(["bauhaus", "fauvism"]) 返回混合结果。
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createStyle } from "./style.mjs";

export { linearRgb, contrast, pick, localize } from "./style.mjs";
const data = JSON.parse(readFileSync(new URL("../schools.json", import.meta.url), "utf8"));
export const { resolve, mix, designDoc, codePrompt, imagePrompt, a11y, summary } = createStyle(data);

function fail(msg) {
  process.stderr.write(`${msg}\n`);
  process.exit(1);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const json = args.includes("--json");
  const value = (flag) => { const i = args.indexOf(flag); return i >= 0 ? args[i + 1] : undefined; };
  const lang = value("--lang") ?? "zh";
  if (!["zh", "en"].includes(lang)) fail("--lang 只接受 zh 或 en");
  const subject = value("--subject");
  const names = args.filter((a, i) => !a.startsWith("--") && !["--subject", "--lang"].includes(args[i - 1]));
  if (!names.length) fail(lang === "en" ? "Usage: node scripts/mix.mjs <movement> [movement] [movement] [--subject \"image subject\"] [--lang en] [--json]" : "用法：node scripts/mix.mjs <流派> [流派] [流派] [--subject \"生图主题\"] [--lang en] [--json]");
  let m;
  try {
    m = resolve(names, lang);
  } catch (error) {
    fail(error.message);
  }
  process.stdout.write(json ? `${JSON.stringify(summary(m), null, 2)}\n` : designDoc(m, subject, lang));
}
