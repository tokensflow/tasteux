import { esc } from "./catalog.mjs";
import { UI } from "./i18n.mjs";

export const INSTALL_TARGETS = [
  { id: "claude", label: "Claude Code", dir: "~/.claude/skills/style-mix", invocation: "/style-mix 用包豪斯 × 野兽派设计一个网页", activation: "在 Claude Code 的新会话中用 /style-mix 调用。", en: { invocation: "/style-mix design a web page using Bauhaus × Fauvism", activation: "Start a new Claude Code session and invoke /style-mix." }, archive: "/skill/downloads/style-mix-claude.zip" },
  { id: "codex", label: "Codex / Cursor / Copilot / Devin", dir: "~/.agents/skills/style-mix", invocation: "$style-mix 用包豪斯 × 野兽派设计一个网页", activation: "Codex、Cursor（现名 Grok Build）、GitHub Copilot 和 Devin 都读这个目录。Codex 里输入 $style-mix 或从 /skills 选择；其他工具在新会话里直接说“用 style-mix 技能……”。没有出现时重启工具。", en: { invocation: "$style-mix design a web page using Bauhaus × Fauvism", activation: "Codex, Cursor (now Grok Build), GitHub Copilot and Devin all read this folder. In Codex, type $style-mix or pick it from /skills; in the others, start a new session and say \"Use the style-mix skill to…\". Restart the tool if it doesn't show up." }, archive: "/skill/downloads/style-mix-codex.zip" },
  { id: "antigravity", label: "Antigravity", dir: "~/.gemini/config/skills/style-mix", invocation: "用 style-mix 技能，按包豪斯 × 野兽派设计一个网页", activation: "Antigravity 的 App 和 CLI 都读这个目录；在新对话里直接说“用 style-mix 技能……”。", en: { invocation: "Use the style-mix skill to design a web page using Bauhaus × Fauvism", activation: "Both the Antigravity app and CLI read this folder; start a new chat and say \"Use the style-mix skill to…\"." }, archive: "/skill/downloads/style-mix.zip" },
  { id: "pi", label: "Pi", dir: "~/.pi/agent/skills/style-mix", invocation: "/skill:style-mix 用包豪斯 × 野兽派设计一个网页", activation: "安装后在 Pi 中运行 /reload，再用 /skill:style-mix 调用。", en: { invocation: "/skill:style-mix design a web page using Bauhaus × Fauvism", activation: "After installing, run /reload in Pi, then invoke /skill:style-mix." }, archive: "/skill/downloads/style-mix-pi.zip" },
];

export const SKILL_FILES = ["SKILL.md", "LICENSE", "schools.json", "references/mixing.md", "references/format.md", "references/textures.css", "scripts/mix.mjs", "scripts/style.mjs", "scripts/check.mjs"];
const quote = (s) => `'${String(s).replace(/'/g, "'\\''")}'`;

// 英文页用 target.en 里的说明；安装命令本身不分语言，只有“目录已存在”这句提示跟着语言
export const localTarget = (t, lang = "zh") => (lang === "en" ? { ...t, ...t.en } : t);

export function installCommand(target, pageUrl, lang = "zh") {
  const base = new URL("../skill/", pageUrl);
  if (!["https:", "http:"].includes(base.protocol)) throw new Error("技能下载需要 HTTP 或 HTTPS 地址");
  return [
    "(",
    "  set -eu",
    `  d="$HOME${target.dir.slice(1)}"`,
    '  if [ -e "$d" ] || [ -L "$d" ]; then',
    lang === "en" ? '    printf "%s\\n" "Install directory already exists: ${d}. Back it up before updating." >&2' : '    printf "%s\\n" "安装目录已存在：${d}；请先备份并确认更新。" >&2',
    "    exit 1",
    "  fi",
    '  mkdir -p "${d%/*}"',
    '  tmp=$(mktemp -d "${d%/*}/.style-mix.XXXXXXXX")',
    '  trap \'rm -rf "$tmp"\' EXIT',
    "  curl -fsSL --fail-early --create-dirs \\",
    ...SKILL_FILES.map((file, i) => `    -o "$tmp/${file}" ${quote(new URL(file, base).href)}${i < SKILL_FILES.length - 1 ? " \\" : ""}`),
    '  test ! -e "$d" && test ! -L "$d"',
    '  mv "$tmp" "$d"',
    "  trap - EXIT",
    ")",
  ].join("\n");
}

export function targetButtonsMarkup(selected, lang = "zh") {
  return INSTALL_TARGETS.map((t) => localTarget(t, lang)).map((t) => `<button class="btn btn-sm" type="button" data-target="${t.id}" aria-pressed="${t.id === selected}">${esc(t.label)}</button>`).join("");
}

export function skillVersionsMarkup(lang = "zh") {
  const L = UI[lang];
  return INSTALL_TARGETS.map((t) => localTarget(t, lang)).map((t) => `<article class="skill-version"><h3>${esc(L.version(t.label))}</h3><a class="btn btn-sm" href="${t.archive}" download="style-mix-${t.id}.zip">${L.downloadZip}</a><p>${L.unzipTo}</p><code class="skill-dir">${esc(t.dir)}</code><p class="skill-activation">${esc(t.activation)}</p><code class="skill-call">${esc(t.invocation)}</code></article>`).join("");
}
