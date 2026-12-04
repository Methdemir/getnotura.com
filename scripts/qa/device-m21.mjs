// Real-device check on the Galaxy M21 over Chrome DevTools (adb forward tcp:9223 localabstract:chrome_devtools_remote,
// adb reverse tcp:4400 tcp:4400). Drives only the tab whose URL starts with http://localhost:4400/momentback/.
import { writeFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const OUT = new URL(`../../docs/momentback-web2/qa/${process.env.DEVICE_DIR || "device"}/`, import.meta.url);
mkdirSync(OUT, { recursive: true });
const SERIAL = process.env.SERIAL || "R68R901VTYA";
const list = await (await fetch(`http://127.0.0.1:${process.env.DT_PORT || 9223}/json/list`)).json();
const tab = list.find((t) => t.type === "page" && t.url.startsWith("http://localhost:4400/momentback/"));
if (!tab) throw new Error("open http://localhost:4400/momentback/ in Chrome on the phone first");
const ws = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let id = 0; const pending = new Map(); const errors = [];
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  else if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  else if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") errors.push(m.params.args.map((a) => a.value ?? a.description).join(" ")); });
const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expression) => { const r = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true }); if (r.result.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description || "eval failed"); return r.result.result.value; };
const screencap = (name) => { const png = execFileSync("adb", ["-s", SERIAL, "exec-out", "screencap", "-p"], { maxBuffer: 64 * 1024 * 1024 }); writeFileSync(new URL(name + ".png", OUT), png); };
const tap = async (sel) => { const p = await ev(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()`);
  await send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: p[0], y: p[1] }] }); await sleep(60); await send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }); };
await send("Runtime.enable"); await send("Page.enable");
const results = [];
const check = (lang, name, ok, detail = "") => { results.push({ lang, name, ok, detail }); console.log(`${ok ? "PASS" : "FAIL"} ${lang} ${name}${detail ? " — " + detail : ""}`); };
const T = `(+document.getElementById("head").style.left.replace("%","")||0)*0.6`;
const state = `({ t: ${T}, frame: +(document.querySelector("#scene img.on")||{dataset:{f:0}}).dataset.f, again: !document.getElementById("again").hidden, stop: !document.getElementById("bstop").hidden, hud: document.getElementById("hudt").textContent, status: document.getElementById("status").textContent })`;
async function waitFor(pred, max = 30000) { const t0 = Date.now(); while (Date.now() - t0 < max) { const s = await ev(state); if (pred(s)) return s; await sleep(100); } throw new Error("timeout"); }
for (const [lang, path] of [["en", "/momentback/"], ["tr", "/momentback/tr/"], ["ja", "/momentback/ja/"], ["de", "/momentback/de/"], ["ko", "/momentback/ko/"]]) {
  await send("Page.navigate", { url: "http://localhost:4400" + path + "?m21=" + Date.now() }); await sleep(3500);
  await ev("document.fonts.ready.then(()=>1)");
  const m = await ev(`(()=>{const vw=document.documentElement.clientWidth,vh=innerHeight;const b=document.getElementById("bsave").getBoundingClientRect();const play=[...document.querySelectorAll('a[href*="play.google.com"]')].map(a=>a.getBoundingClientRect()).filter(r=>r.width);
    const sub=[...document.querySelectorAll(".hero .sub,.hero .sub-short")].find(e=>getComputedStyle(e).display!=="none");const sr=sub&&sub.getBoundingClientRect();
    return {vw,vh,dpr:devicePixelRatio,sw:document.documentElement.scrollWidth,saveBottom:Math.round(b.bottom),playBottom:Math.round(Math.min(...play.map(r=>r.bottom))),sub:sub&&sub.className,subVisible:!!sr&&sr.bottom<=vh,
      h1:getComputedStyle(document.querySelector("h1")).fontFamily.split(",")[0],fonts:[...document.fonts].filter(f=>f.status==="loaded").length,
      cjkFont: (()=>{const h=document.querySelector("h1");return getComputedStyle(h).fontFamily})()}})()`);
  check(lang, "viewport", true, `${m.vw}×${m.vh} @${m.dpr}x`);
  check(lang, "no horizontal overflow", m.sw <= m.vw, `scrollWidth ${m.sw}`);
  check(lang, "SAVE on first screen", m.saveBottom <= m.vh, `SAVE bottom ${m.saveBottom} / ${m.vh}`);
  check(lang, "Google Play on first screen", m.playBottom <= m.vh, `badge bottom ${m.playBottom}`);
  check(lang, "camera-open sentence visible", m.subVisible, m.sub);
  check(lang, "web fonts loaded", m.fonts >= 3, `${m.fonts} faces, h1 ${m.h1}`);
  await sleep(1200); screencap(`${lang}-first-screen`);
  if (lang === "en" || lang === "tr") {
    await waitFor((s) => s.t >= 38); await tap("#bsave"); await sleep(1500); screencap(`${lang}-recording`);
    let s = await ev(state); check(lang, "touch SAVE -> recording", s.stop, s.hud);
    await tap("#bstop"); s = await waitFor((x) => x.again, 20000); await sleep(500); screencap(`${lang}-saved`);
    check(lang, "touch STOP -> playback -> catch frame", s.frame === 4, `frame=${s.frame} hud="${s.hud}"`);
    await tap("#restart"); await sleep(1500); s = await ev(state);
    check(lang, "Start over", !s.again && s.t > 0 && s.t < 12, `t=${s.t.toFixed(1)}`);
    // gating: scroll so SAVE is cut off, the clock must stop
    await ev(`scrollTo(0, document.getElementById("bsave").getBoundingClientRect().top + scrollY + 20)`); await sleep(500);
    const a = await ev(state); await sleep(2000); const b = await ev(state);
    check(lang, "clock pauses when SAVE is off screen", Math.abs(b.t - a.t) < 0.3, `${a.t.toFixed(1)} -> ${b.t.toFixed(1)}`);
    await ev("scrollTo(0,0)");
    // real recording video plays on the device
    await ev(`document.getElementById("recvid").scrollIntoView({block:"center"})`); await sleep(2500);
    const v = await ev(`(()=>{const v=document.getElementById("recvid");return {paused:v.paused,t:v.currentTime,ready:v.readyState}})()`);
    check(lang, "real recording autoplays in view", !v.paused && v.t > 0, JSON.stringify(v)); screencap(`${lang}-recording-video`);
    // smoothness: frames during 3 s of demo playback
    await ev("scrollTo(0,0)"); await sleep(800);
    const fps = await ev(`new Promise(r=>{let n=0,t0=performance.now(),worst=0,last=t0;function f(now){n++;worst=Math.max(worst,now-last);last=now;if(now-t0<3000)requestAnimationFrame(f);else r({fps:Math.round(n/((now-t0)/1000)),worstFrameMs:Math.round(worst)})}requestAnimationFrame(f)})`);
    check(lang, "demo animation smooth", fps.fps >= 50, JSON.stringify(fps));
  }
}
const nav = await ev(`(()=>{const n=performance.getEntriesByType("navigation")[0];return {domContentLoaded:Math.round(n.domContentLoadedEventEnd),load:Math.round(n.loadEventEnd),transferKB:Math.round(performance.getEntriesByType("resource").reduce((a,r)=>a+(r.transferSize||0),n.transferSize||0)/1024)}})()`);
check("ko", "page timings (local network)", true, JSON.stringify(nav));
check("all", "no JavaScript errors", errors.length === 0, errors.join(" | ").slice(0, 200));
writeFileSync(new URL("results.json", OUT), JSON.stringify(results, null, 2));
const failed = results.filter((r) => !r.ok).length;
console.log(failed ? `${failed} of ${results.length} device checks failed.` : `All ${results.length} device checks passed.`);
ws.close();
