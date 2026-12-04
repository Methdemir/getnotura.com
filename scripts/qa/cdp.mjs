// Minimal Chrome DevTools Protocol helper for the MomentBack QA scripts (no dependencies).
import { spawn } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export async function launch({ port = 9340, js = true } = {}) {
  const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
  const proc = spawn(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--autoplay-policy=no-user-gesture-required", `--remote-debugging-port=${port}`,
    `--user-data-dir=${mkdtempSync(join(tmpdir(), "cdp-"))}`, "about:blank"], { stdio: "ignore" });
  let ver;
  for (let i = 0; i < 80; i++) { try { ver = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json(); break; } catch { await sleep(200); } }
  const ws = new WebSocket(ver.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener("open", r, { once: true }));
  let id = 0; const pending = new Map(); const listeners = [];
  ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } else if (m.method) listeners.forEach((l) => l(m)); });
  const send = (method, params = {}, sessionId) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params, sessionId })); });
  async function page({ width, height, dpr = 1, mobile = false, reduce = false, js = true, acceptLanguage = null }) {
    const { result: { targetId } } = await send("Target.createTarget", { url: "about:blank" });
    const { result: { sessionId } } = await send("Target.attachToTarget", { targetId, flatten: true });
    await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: dpr, mobile }, sessionId);
    if (mobile) await send("Emulation.setTouchEmulationEnabled", { enabled: true }, sessionId);
    await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: reduce ? "reduce" : "no-preference" }] }, sessionId);
    if (!js) await send("Emulation.setScriptExecutionDisabled", { value: true }, sessionId);
    if (acceptLanguage) { const v = await send("Browser.getVersion"); await send("Emulation.setUserAgentOverride", { userAgent: v.result.userAgent.replace("HeadlessChrome", "Chrome"), acceptLanguage }, sessionId); }
    await send("Page.enable", {}, sessionId); await send("Runtime.enable", {}, sessionId);
    const errors = [];
    listeners.push((m) => { if (m.sessionId !== sessionId) return;
      if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
      if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") errors.push(m.params.args.map((a) => a.value ?? a.description).join(" ")); });
    const ev = async (expression) => { const r = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true }, sessionId); if (r.result.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description || "eval failed"); return r.result.result.value; };
    return {
      sessionId, errors, ev,
      goto: async (url, wait = 2500) => { await send("Page.navigate", { url }, sessionId); await sleep(wait); },
      shot: async (opts = {}) => Buffer.from((await send("Page.captureScreenshot", { format: "png", ...opts }, sessionId)).result.data, "base64"),
      click: async (sel) => { const p = await ev(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});if(!e||e.hidden)return null;const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()`);
        if (!p) throw new Error("not clickable " + sel);
        for (const type of ["mousePressed", "mouseReleased"]) await send("Input.dispatchMouseEvent", { type, x: p[0], y: p[1], button: "left", clickCount: 1 }, sessionId); },
      key: async (key, code = key, vk = 0) => { const text = key === "Enter" ? String.fromCharCode(13) : key.length === 1 ? key : undefined; for (const type of ["keyDown", "keyUp"]) await send("Input.dispatchKeyEvent", { type, key, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk, ...(type === "keyDown" && text ? { text } : {}) }, sessionId); },
      close: () => send("Target.closeTarget", { targetId }),
    };
  }
  return { send, page, close: () => { ws.close(); proc.kill(); } };
}
