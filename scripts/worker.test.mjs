import assert from "node:assert/strict";
import { test } from "node:test";
import data from "../skill/schools.json" with { type: "json" };
import worker, { parseEvent } from "../deploy/src/worker.js";

const ids = data.schools.map((s) => s.id);
const structures = new Set(data.schools.filter((s) => s.structure).map((s) => s.id));
const EVENTS = ["open", "pair", "copy-code", "copy-image", "copy-install", "download-md", "download-html", "download-zip"];
const NASTY = ["constructor", "__proto__", "toString", "hasOwnProperty", "valueOf", "", "BAUHAUS", "bauhaus ", null, 1, {}];
const rand = ((seed) => () => (seed = (seed * 1103515245 + 12345) % 2 ** 31) / 2 ** 31)(11);
const pick = (xs) => xs[Math.floor(rand() * xs.length)];

test("parseEvent only accepts known actions with a real skeleton and surface id", () => {
  const bad = [];
  for (let i = 0; i < 3000; i++) {
    const v = { e: pick([...EVENTS, "x", "__proto__", "constructor"]), s: pick([...ids, ...NASTY]), f: pick([...ids, ...NASTY]) };
    const pairless = v.e === "open" || v.e === "copy-install" || v.e === "download-zip";
    const ok = EVENTS.includes(v.e) && (pairless || (structures.has(v.s) && ids.includes(v.f)));
    if (Boolean(parseEvent(JSON.stringify(v))) !== ok) bad.push(v);
  }
  assert.deepEqual(bad.slice(0, 3), []);
});

test("/api/e rejects foreign or unparseable Origin with 403 and never touches the database", async () => {
  const env = { DB: new Proxy({}, { get: () => { throw new Error("DB used"); } }) };
  for (const origin of ["null", "https://evil.example", "not a url"]) {
    const res = await worker.fetch(new Request("https://tasteux.com/api/e", { method: "POST", headers: { Origin: origin }, body: '{"e":"open"}' }), env);
    assert.equal(res.status, 403, origin);
  }
});
