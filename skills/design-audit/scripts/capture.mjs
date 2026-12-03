// Capture pages for a visual design audit. No npm packages. Needs Node 22+ and Google Chrome.
//
// Use:
//   node capture.mjs <outdir> <url> [<url> ...] [options]
// Options:
//   --viewports desktop=1440x900,mobile=390x844   (default shown)
//   --squint                  also save a blurred copy of the first screen and the full page
//   --shots-at 0,900,1800     also save viewport shots at these scroll offsets (px), to see fixed-element overlaps
//   --name <label>            file name prefix (default: host and path of the URL)
//   --chrome <path>           Chrome binary (default: CHROME_PATH env, then common Windows and Mac paths)
//
// Output per URL and viewport (in <outdir>):
//   <name>-<vp>-full.png, <name>-<vp>-first.png, [<name>-<vp>-squint-first.png, <name>-<vp>-squint-full.png],
//   [<name>-<vp>-at<Y>.png], and one metrics.json for the run.
//
// Why scroll first: images with loading="lazy" stay empty in a full-page capture unless the page is scrolled.

import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";

const args = process.argv.slice(2);
const opt = (name, hasValue = true) => {
  const i = args.indexOf(name);
  if (i < 0) return null;
  if (!hasValue) { args.splice(i, 1); return true; }
  return args.splice(i, 2)[1];
};

const vpArg = opt("--viewports") || "desktop=1440x900,mobile=390x844";
const squint = opt("--squint", false);
const shotsAt = (opt("--shots-at") || "").split(",").filter(Boolean).map(Number);
const nameOpt = opt("--name");
const chromeArg = opt("--chrome");

const [outArg, ...urls] = args;
if (!outArg || urls.length === 0) {
  console.error("Use: node capture.mjs <outdir> <url> [<url> ...] [--viewports desktop=1440x900,mobile=390x844] [--squint] [--shots-at 0,900] [--name label]");
  process.exit(1);
}

const outDir = resolve(outArg);
mkdirSync(outDir, { recursive: true });

const viewports = Object.fromEntries(vpArg.split(",").map((s) => {
  const [n, wh] = s.split("=");
  const [w, h] = wh.split("x").map(Number);
  return [n, { w, h, mobile: n.startsWith("mobile") || w < 600 }];
}));

const candidates = [
  chromeArg, process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome", "/usr/bin/chromium",
].filter(Boolean);
const CHROME = candidates.find((p) => existsSync(p));
if (!CHROME) { console.error("Chrome not found. Pass --chrome <path> or set CHROME_PATH."); process.exit(1); }

const PORT = 9400 + Math.floor(Math.random() * 400);
const profile = join(tmpdir(), `design-audit-profile-${PORT}`);
rmSync(profile, { recursive: true, force: true });
const chrome = spawn(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars",
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, "about:blank"], { stdio: "ignore" });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 60 && !target; i++) {
  try { target = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find((t) => t.type === "page"); }
  catch { await sleep(200); }
}
if (!target) { chrome.kill(); throw new Error("Chrome did not start"); }

const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let id = 0; const waiting = new Map(); const events = [];
ws.addEventListener("message", (e) => {
  const m = JSON.parse(e.data);
  if (m.id && waiting.has(m.id)) { waiting.get(m.id)(m); waiting.delete(m.id); }
  else if (m.method) events.push(m.method);
});
const send = (method, params = {}) => new Promise((res, rej) => {
  const i = ++id; waiting.set(i, (m) => (m.error ? rej(new Error(`${method}: ${m.error.message}`)) : res(m.result)));
  ws.send(JSON.stringify({ id: i, method, params }));
});
const evaluate = async (expression) => {
  const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  return r.result?.value;
};
await send("Page.enable");

const slug = (u) => {
  try {
    const x = new URL(u);
    const host = /^(localhost|127\.|\[::1\])/.test(x.hostname) ? "" : x.host;   // local servers: name by path only
    const path = x.pathname.replace(/\.html?$/i, "").replace(/\/index$/i, "/");
    const s = (host + path).replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase();
    return s || "home";
  }
  catch { return "page"; }
};
const save = (file, data) => writeFileSync(join(outDir, file), Buffer.from(data, "base64"));

// Runs in the page: collects numbers the audit needs.
const METRICS_JS = `(() => {
  const px = (v) => Math.round(parseFloat(v) * 10) / 10;
  const visible = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none"; };
  const textEls = [...document.querySelectorAll("h1,h2,h3,h4,p,li,a,button,label,span,figcaption,blockquote,dd,dt")].filter((e) => visible(e) && e.childNodes.length && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()));
  const sizes = {}; const fams = {};
  for (const e of textEls) { const s = getComputedStyle(e); const k = px(s.fontSize); sizes[k] = (sizes[k] || 0) + 1; const f = s.fontFamily.split(",")[0].replace(/["']/g, "").trim(); fams[f] = (fams[f] || 0) + 1; }
  const imgs = [...document.images];
  const failed = imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.currentSrc || i.src);
  const fixed = [...document.querySelectorAll("*")].filter((e) => { const s = getComputedStyle(e); return (s.position === "fixed" || s.position === "sticky") && visible(e); })
    .map((e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return { tag: e.tagName.toLowerCase(), cls: e.className && e.className.toString().slice(0, 60), position: s.position, x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), text: (e.innerText || "").trim().slice(0, 40) }; });
  const small = [...document.querySelectorAll("a,button,input,select,textarea,[role=button]")].filter(visible)
    .map((e) => { const r = e.getBoundingClientRect(); return { tag: e.tagName.toLowerCase(), text: (e.innerText || e.getAttribute("aria-label") || "").trim().slice(0, 30), w: Math.round(r.width), h: Math.round(r.height) }; })
    .filter((t) => t.w < 38 || t.h < 38);
  return { title: document.title, pageHeight: document.documentElement.scrollHeight, fontSizesPx: sizes, fontFamilies: fams, imageCount: imgs.length, imagesNotLoaded: failed, fixedOrSticky: fixed, targetsSmallerThan38px: small.slice(0, 40) };
})()`;

const metrics = {};
let count = 0;

for (const url of urls) {
  const base = nameOpt && urls.length === 1 ? nameOpt : (nameOpt ? `${nameOpt}-${slug(url)}` : slug(url));
  for (const [vp, v] of Object.entries(viewports)) {
    await send("Emulation.setDeviceMetricsOverride", { width: v.w, height: v.h, deviceScaleFactor: 1, mobile: v.mobile });
    events.length = 0;
    await send("Page.navigate", { url });
    for (let i = 0; i < 100 && !events.includes("Page.loadEventFired"); i++) await sleep(100);
    await evaluate("document.fonts.ready.then(() => true)");

    // Scroll through the page so lazy images load, then wait for decode.
    await evaluate(`(async () => {
      const step = Math.max(200, Math.floor(window.innerHeight * 0.7));
      for (let y = 0; y <= document.documentElement.scrollHeight + step; y += step) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 160)); }
      await Promise.all([...document.images].map((i) => (i.decode ? i.decode().catch(() => {}) : Promise.resolve())));
      window.scrollTo(0, 0); await new Promise((r) => setTimeout(r, 250)); return true; })()`);

    const key = `${base}-${vp}`;
    metrics[key] = { url, viewport: `${v.w}x${v.h}`, ...(await evaluate(METRICS_JS)) };
    const height = Math.ceil(metrics[key].pageHeight);

    const full = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: 0, y: 0, width: v.w, height, scale: 1 } });
    save(`${key}-full.png`, full.data);
    const first = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: v.w, height: v.h, scale: 1 } });
    save(`${key}-first.png`, first.data);

    for (const y of shotsAt) {
      await evaluate(`window.scrollTo(0, ${y}); new Promise((r) => setTimeout(() => r(true), 300))`);
      const s = await send("Page.captureScreenshot", { format: "png" });
      save(`${key}-at${y}.png`, s.data);
    }
    await evaluate("window.scrollTo(0, 0)");

    if (squint) {
      await evaluate(`document.documentElement.style.filter = "blur(${v.mobile ? 5 : 9}px)"; true`);
      await sleep(200);
      const sf = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: v.w, height: v.h, scale: 1 } });
      save(`${key}-squint-first.png`, sf.data);
      const sfull = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: 0, y: 0, width: v.w, height, scale: 1 } });
      save(`${key}-squint-full.png`, sfull.data);
      await evaluate(`document.documentElement.style.filter = ""; true`);
    }
    count++;
    console.log(`ok ${key} (${height}px tall, ${metrics[key].imagesNotLoaded.length} images not loaded)`);
  }
}

ws.close(); chrome.kill();
writeFileSync(join(outDir, "metrics.json"), JSON.stringify(metrics, null, 2));
console.log(`${count} page views -> ${outDir}`);
