// Negative tests for the MomentBack checks in validate-build.mjs: each mutation of the built EN/TR page must fail.
import { readFile, writeFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const cases = [
  ["momentback/index.html", "SAVE button word", (h) => h.replace(/(id="bsave"[^>]*>)SAVE/, "$1Save")],
  ["momentback/tr/index.html", "TR STOP word", (h) => h.replace(/(id="bstop"[\s\S]*?)DURDUR/, "$1STOP")],
  ["momentback/index.html", "h1 text", (h) => h.replace("Some moments only happen", "Some moments happen")],
  ["momentback/index.html", "camera sentence removed", (h) => h.replace(/<p class="sub-short">[\s\S]*?<\/p>/, "")],
  ["momentback/index.html", "no-JS frame", (h) => h.replace(/(<img\b[^>]*data-f="1"[^>]*)\bsrc="/, '$1data-x="')],
  ["momentback/index.html", "video controls", (h) => h.replace(/(id="recvid") controls/, "$1")],
  ["momentback/tr/index.html", "TR privacy link", (h) => h.replaceAll('href="/momentback/tr/privacy/"', 'href="/momentback/privacy/"')],
  ["momentback/index.html", "fake mark", (h) => h.replace("M6.6 5.566A8.4 8.4 0 1 0 17.4 5.566", "M6 5A8 8 0 1 0 17 5")],
  ["momentback/index.html", "demo message", (h) => h.replace(/&quot;finishHas&quot;/, "&quot;finishHasX&quot;")],
  ["momentback/index.html", "aria-live", (h) => h.replace('id="status" aria-live="polite"', 'id="status"')],
  ["momentback/index.html", "guide link", (h) => h.replace("</main>", '<a href="/momentback/guides/">Guides</a></main>')],
  ["momentback/tr/index.html", "TR page bytes (hash pin)", (h) => h.replace("</body>", "<!-- x --></body>")],
  ["momentback/replay.js", "replay.js network call", (h) => h + "\nfetch('/x');"],
  ["momentback/replay.js", "replay.js other storage key", (h) => h + '\nlocalStorage.setItem("visits", 1);'],
  ["momentback/de/index.html", "suggestion visible without JS", (h) => h.replace('id="lsug" hidden', 'id="lsug"')],
  ["momentback/de/index.html", "suggestion not nosnippet", (h) => h.replace("hidden data-nosnippet", "hidden")],
  ["momentback/ja/index.html", "suggestion points elsewhere", (h) => h.replace("&quot;href&quot;:&quot;/momentback/tr/&quot;", "&quot;href&quot;:&quot;/momentback/&quot;")],
  ["momentback/ko/index.html", "meta refresh redirect", (h) => h.replace("<head>", '<head><meta http-equiv="refresh" content="0;url=/momentback/">')],
];
let failures = 0;
for (const [file, label, mutate] of cases) {
  const full = path.join(root, "dist", file);
  const original = await readFile(full, "utf8");
  const mutated = mutate(original);
  if (mutated === original) { console.log(`SKIP  ${label}: mutation did not apply`); failures++; continue; }
  await writeFile(full, mutated);
  let caught = false, msg = "";
  try { execFileSync("node", ["scripts/validate-build.mjs"], { cwd: root, stdio: "pipe" }); }
  catch (e) { caught = true; msg = (String(e.stderr).match(/Error: (.*)/) || [])[1] || "failed"; }
  await writeFile(full, original);
  console.log(`${caught ? "CAUGHT" : "MISSED"}  ${label}${caught ? " -> " + msg : ""}`);
  if (!caught) failures++;
}
console.log(failures ? `${failures} mutation(s) not caught.` : `All ${cases.length} mutations were caught.`);
process.exit(failures ? 1 : 0);
