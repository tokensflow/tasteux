// tasteux.com 的 Worker：只接 /api/e（工作台匿名计数）和 /stats/（搭配排行，URL 带密钥才能看）。
// 其余请求由静态资源直接返回，不经过这里（cloudflare.config.ts 的 runWorkerFirst）。
// 计数只存“日期 + 动作 + 骨架 + 表皮 + 次数”，不存 IP、UA、Cookie 或任何访客标识。
import data from "../../skill/schools.json" with { type: "json" };

// /stats/?key=… 的密钥只存 SHA-256，仓库里没有明文。
const STATS_KEY_SHA256 = "b80f873872cbbc36a1ffd74cb251409382956ad1b3bd665cdef3f0257b02dab8";
const EVENTS = new Set(["open", "pair", "copy-code", "copy-image", "copy-install", "download-md", "download-html", "download-zip"]);
// 这些动作和具体搭配无关（打开工作台、复制安装命令、下载技能包 .zip），只记次数，不记骨架/表皮。
const PAIRLESS = new Set(["open", "copy-install", "download-zip"]);
// Map 而不是普通对象：constructor、__proto__ 这类原型链上的名字不能被当成流派
const byId = new Map(data.schools.map((s) => [s.id, s]));
const isStructure = (s) => Boolean(s?.structure);

let ready;
const schema = (db) =>
  (ready ??= db.exec("CREATE TABLE IF NOT EXISTS hits (day TEXT NOT NULL, e TEXT NOT NULL, s TEXT NOT NULL, f TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (day, e, s, f))").catch((err) => { ready = undefined; throw err; }));

export function parseEvent(body) {
  let v;
  try { v = JSON.parse(body); } catch { return null; }
  if (!v || typeof v !== "object" || !EVENTS.has(v.e)) return null;
  if (PAIRLESS.has(v.e)) return { e: v.e, s: "", f: "" };
  if (typeof v.s !== "string" || typeof v.f !== "string" || !isStructure(byId.get(v.s)) || !byId.has(v.f)) return null;
  return { e: v.e, s: v.s, f: v.f };
}

async function record(request, env) {
  if (request.method !== "POST") return new Response(null, { status: 405 });
  const origin = request.headers.get("Origin");
  // 浏览器在沙箱 iframe 等情形会发 Origin: null；解析不了或不同源都拒收（403），不让它走到 503
  if (origin && URL.parse(origin)?.host !== new URL(request.url).host) return new Response(null, { status: 403 });
  const body = await request.text();
  if (body.length > 200) return new Response(null, { status: 413 });
  const ev = parseEvent(body);
  if (!ev) return new Response(null, { status: 400 });
  await schema(env.DB);
  const day = new Date().toISOString().slice(0, 10);
  await env.DB.prepare("INSERT INTO hits (day, e, s, f, n) VALUES (?1, ?2, ?3, ?4, 1) ON CONFLICT (day, e, s, f) DO UPDATE SET n = n + 1").bind(day, ev.e, ev.s, ev.f).run();
  return new Response(null, { status: 204 });
}

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const name = (id) => (byId.has(id) ? `${byId.get(id).name} <small>${esc(byId.get(id).en ?? id)}</small>` : esc(id));
const LABELS = { open: "打开工作台", pair: "选定一组搭配（停留 2 秒）", "copy-code": "复制代码提示词", "copy-image": "复制生图提示词", "copy-install": "复制安装命令", "download-md": "下载 DESIGN.md", "download-html": "下载示例 HTML", "download-zip": "下载技能包 .zip" };

async function stats(request, env) {
  const key = new URL(request.url).searchParams.get("key") ?? "";
  if ((await sha256(key)) !== STATS_KEY_SHA256) return new Response("Not found", { status: 404 });
  await schema(env.DB);
  const since = (days) => new Date(Date.now() - (days - 1) * 864e5).toISOString().slice(0, 10);
  const q = (sql, ...args) => env.DB.prepare(sql).bind(...args).all().then((r) => r.results);
  const top = (from) => q("SELECT s, f, SUM(n) AS n FROM hits WHERE e = 'pair' AND day >= ?1 GROUP BY s, f ORDER BY n DESC LIMIT 20", from);
  const [d7, d30, all, events, daily] = await Promise.all([
    top(since(7)), top(since(30)), top("0000"),
    q("SELECT e, SUM(CASE WHEN day >= ?1 THEN n ELSE 0 END) AS w, SUM(CASE WHEN day >= ?2 THEN n ELSE 0 END) AS m, SUM(n) AS t FROM hits GROUP BY e", since(7), since(30)),
    q("SELECT day, SUM(CASE WHEN e = 'open' THEN n ELSE 0 END) AS o, SUM(CASE WHEN e = 'pair' THEN n ELSE 0 END) AS p, SUM(CASE WHEN e IN ('copy-code', 'copy-image', 'download-md', 'download-html', 'download-zip') THEN n ELSE 0 END) AS x FROM hits WHERE day >= ?1 GROUP BY day ORDER BY day DESC", since(14)),
  ]);
  const ranking = (title, rows) => `<section><h2>${title}</h2>${rows.length ? `<table><thead><tr><th>#</th><th>骨架</th><th>表皮</th><th>次数</th></tr></thead><tbody>${rows.map((r, i) => `<tr><td>${i + 1}</td><td>${name(r.s)}</td><td>${name(r.f)}</td><td>${r.n}</td></tr>`).join("")}</tbody></table>` : "<p>还没有数据。</p>"}</section>`;
  const ev = Object.fromEntries(events.map((r) => [r.e, r]));
  const html = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>工作台搭配排行 · tasteux</title>
<style>body{font:15px/1.6 system-ui,sans-serif;max-width:960px;margin:0 auto;padding:24px 16px;color:#13202f;background:#f4e3c9}h1{font-size:24px}h2{font-size:18px;margin-top:32px}table{width:100%;border-collapse:collapse;background:#fffaf0}th,td{text-align:left;padding:6px 10px;border-bottom:1px solid #d8a068}td:last-child,th:last-child{text-align:right}small{color:#6b6b6b}.grid{display:grid;gap:24px;grid-template-columns:repeat(auto-fit,minmax(280px,1fr))}p.note{color:#555}</style></head><body>
<h1>工作台搭配排行</h1><p class="note">数据来自 tasteux.com 首页混合工作台（中英文合计），按 UTC 日期汇总；同一组搭配停留 2 秒才算一次“选定”。不含任何访客标识。</p>
<section><h2>关键动作</h2><table><thead><tr><th>动作</th><th>近 7 天</th><th>近 30 天</th><th>全部</th></tr></thead><tbody>${Object.keys(LABELS).map((k) => `<tr><td>${LABELS[k]}</td><td>${ev[k]?.w ?? 0}</td><td>${ev[k]?.m ?? 0}</td><td>${ev[k]?.t ?? 0}</td></tr>`).join("")}</tbody></table></section>
<div class="grid">${ranking("最常用搭配 · 近 7 天", d7)}${ranking("最常用搭配 · 近 30 天", d30)}</div>${ranking("最常用搭配 · 全部", all)}
<section><h2>近 14 天每天</h2><table><thead><tr><th>日期</th><th>打开工作台</th><th>选定搭配</th><th>复制 / 下载</th></tr></thead><tbody>${daily.map((r) => `<tr><td>${r.day}</td><td>${r.o}</td><td>${r.p}</td><td>${r.x}</td></tr>`).join("")}</tbody></table></section>
</body></html>`;
  return new Response(html, { headers: { "content-type": "text/html;charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" } });
}

// 定制询单表单（/custom/）：表单内容邮件发到我们在 Email Routing 里验证过的收件地址，回信地址设为访客填的邮箱。
// 不存 IP/UA/Cookie；只用蜜罐字段 + 字段长度上限 + 同源校验 + 当天全站提交数上限做基本防刷。
const JSON_HEADERS = { "content-type": "application/json;charset=utf-8", "cache-control": "no-store" };
const jsonRes = (value, status = 200) => new Response(JSON.stringify(value), { status, headers: JSON_HEADERS });
let briefReady;
const briefSchema = (db) => (briefReady ??= db.exec("CREATE TABLE IF NOT EXISTS briefs (day TEXT PRIMARY KEY, n INTEGER NOT NULL DEFAULT 0)").catch((err) => { briefReady = undefined; throw err; }));

function b64(text) {
  const bytes = new TextEncoder().encode(text);
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/.{76}/g, "$&\r\n");
}

function briefMime({ from, to, replyTo, subject, text }) {
  return [
    `From: tasteux briefs <${from}>`,
    `To: <${to}>`,
    `Reply-To: <${replyTo}>`,
    `Subject: ${subject}`,
    `Message-ID: <${crypto.randomUUID()}@tasteux.com>`,
    `Date: ${new Date().toUTCString()}`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: base64",
    "",
    b64(text),
  ].join("\r\n");
}

async function brief(request, env) {
  if (request.method !== "POST") return jsonRes({ ok: false }, 405);
  const origin = request.headers.get("Origin");
  if (origin && URL.parse(origin)?.host !== new URL(request.url).host) return jsonRes({ ok: false }, 403);
  const raw = await request.text();
  if (raw.length > 4000) return jsonRes({ ok: false, error: "size" }, 413);
  let v;
  try { v = JSON.parse(raw); } catch { return jsonRes({ ok: false, error: "json" }, 400); }
  if (!v || typeof v !== "object") return jsonRes({ ok: false, error: "json" }, 400);
  // 蜜罐：真人看不到 company 字段，机器人填了就当成功丢弃，不回报真实原因
  if (typeof v.company === "string" && v.company.trim() !== "") return jsonRes({ ok: true });
  const str = (x, max) => { const s = typeof x === "string" ? x.trim() : ""; return s.length > max ? null : s; };
  const email = str(v.email, 200), product = str(v.product, 500), mood = str(v.mood, 1000), reference = str(v.reference, 500), budget = str(v.budget, 120);
  if (email === null || product === null || mood === null || reference === null || budget === null) return jsonRes({ ok: false, error: "length" }, 400);
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return jsonRes({ ok: false, error: "email" }, 400);
  if (!product) return jsonRes({ ok: false, error: "product" }, 400);
  await briefSchema(env.DB);
  const day = new Date().toISOString().slice(0, 10);
  const row = await env.DB.prepare("SELECT n FROM briefs WHERE day = ?1").bind(day).first();
  if (row && row.n >= 50) return jsonRes({ ok: false, error: "rate" }, 429);
  await env.DB.prepare("INSERT INTO briefs (day, n) VALUES (?1, 1) ON CONFLICT (day) DO UPDATE SET n = n + 1").bind(day).run();
  const text = `New brief from tasteux.com\n\nEmail: ${email}\nProduct / URL: ${product}\nMood: ${mood || "-"}\nReference sites: ${reference || "-"}\nBudget: ${budget || "-"}\n`;
  try {
    // cloudflare:email 只在 Worker 运行时存在，动态引入以免 Node 测试加载本文件时报错。
    const { EmailMessage } = await import("cloudflare:email");
    await env.SEB.send(new EmailMessage("briefs@tasteux.com", "miaiuy549@gmail.com", briefMime({ from: "briefs@tasteux.com", to: "miaiuy549@gmail.com", replyTo: email, subject: "New Style Mix brief", text })));
  } catch (err) {
    console.error(err);
    return jsonRes({ ok: false, error: "send" }, 502);
  }
  return jsonRes({ ok: true });
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    try {
      if (pathname === "/api/e") return await record(request, env);
      if (pathname === "/api/brief") return await brief(request, env);
      if (pathname === "/stats" || pathname === "/stats/") return await stats(request, env);
    } catch (err) {
      console.error(err);
      return new Response(null, { status: 503 });
    }
    return env.ASSETS.fetch(request);
  },
};
