// Checks every MomentBack Web 2.0 translation against en.json:
// same keys and array lengths, same placeholders per string, the app's own UI words
// (SAVE/STOP/READY from the app glossary), and length limits for title/description.
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dir = path.join(root, "src/content/momentback-web2");
const glossary = JSON.parse(await readFile(path.join(root, "docs/momentback-web2/app-glossary.json"), "utf8"));
const en = JSON.parse(await readFile(path.join(dir, "en.json"), "utf8"));
const locales = { tr: "tr", es: "es", fr: "fr", "pt-BR": "pt_BR", id: "id", de: "de", ja: "ja", ko: "ko", it: "it", pl: "pl" };
const holders = (s) => (String(s).match(/\{\w+\}/g) ?? []).sort().join(",");
let problems = 0;
const report = (loc, msg) => { problems++; console.log(`  ${loc}: ${msg}`); };

function compare(loc, a, b, where) {
  if (Array.isArray(a)) {
    if (!Array.isArray(b)) return report(loc, `${where} should be an array`);
    if (a.length !== b.length) report(loc, `${where} has ${b.length} items, expected ${a.length}`);
    a.forEach((v, i) => compare(loc, v, b[i], `${where}[${i}]`));
  } else if (a && typeof a === "object") {
    if (!b || typeof b !== "object") return report(loc, `${where} should be an object`);
    for (const k of Object.keys(a)) if (!(k in b)) report(loc, `missing ${where}.${k}`);
    for (const k of Object.keys(b)) if (!(k in a)) report(loc, `extra ${where}.${k}`);
    for (const k of Object.keys(a)) if (k in b) compare(loc, a[k], b[k], `${where}.${k}`);
  } else {
    if (typeof b !== "string" || !b.trim()) return report(loc, `${where} is empty`);
    if (holders(a) !== holders(b)) report(loc, `${where} placeholders ${holders(b) || "none"} != ${holders(a) || "none"}`);
  }
}

for (const [loc, gkey] of Object.entries(locales)) {
  let data;
  try { data = JSON.parse(await readFile(path.join(dir, `${loc}.json`), "utf8")); }
  catch (e) { report(loc, `cannot read: ${e.message}`); continue; }
  compare(loc, en, data, "root");
  const g = glossary[gkey];
  if (data.hero?.save !== g.actionSave) report(loc, `hero.save "${data.hero?.save}" != app "${g.actionSave}"`);
  if (data.hero?.stop !== g.actionStop) report(loc, `hero.stop "${data.hero?.stop}" != app "${g.actionStop}"`);
  if (!String(data.demo?.ready).includes(g.stateReady)) report(loc, `demo.ready lacks app READY "${g.stateReady}"`);
  if (!String(data.demo?.clip).includes(g.stateClip)) report(loc, `demo.clip lacks app CLIP "${g.stateClip}"`);
  if ((data.meta?.title ?? "").length > 65) report(loc, `meta.title is ${data.meta.title.length} chars`);
  if ((data.meta?.description ?? "").length > 165) report(loc, `meta.description is ${data.meta.description.length} chars`);
  if (data.spec?.[7]?.value !== en.spec[7].value) report(loc, "spec Languages value must stay as in English");
}
if (en.meta.title.length > 65) report("en", `meta.title is ${en.meta.title.length} chars`);
if (en.meta.description.length > 165) report("en", `meta.description is ${en.meta.description.length} chars`);
console.log(problems ? `${problems} problem(s).` : "All translations match en.json structure, placeholders and app terms.");
process.exit(problems ? 1 : 0);
