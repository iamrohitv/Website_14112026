import { spawn } from "node:child_process";
import { mkdir, writeFile, rm } from "node:fs/promises";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9333;
const OUT_DIR = path.resolve("shots");

const targetUrl = process.argv[2] ?? "http://localhost:3000";
const outName = process.argv[3] ?? "full.png";
const width = Number(process.argv[4] ?? 1440);
const height = Number(process.argv[5] ?? 900);
const crop = process.argv[6] ? process.argv[6].split(",").map(Number) : null;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

class CDP {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    this.events = new Map();
    ws.addEventListener("message", (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(JSON.stringify(msg.error)));
        else resolve(msg.result);
        return;
      }
      if (msg.method && this.events.has(msg.method)) {
        for (const fn of this.events.get(msg.method)) fn(msg.params);
      }
    });
  }

  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  on(method, fn) {
    if (!this.events.has(method)) this.events.set(method, new Set());
    this.events.get(method).add(fn);
  }

  once(method, timeout = 20000) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`Timeout ${method}`)), timeout);
      const fn = (params) => {
        clearTimeout(timer);
        this.events.get(method).delete(fn);
        resolve(params);
      };
      this.on(method, fn);
    });
  }
}

async function waitForPort() {
  for (let i = 0; i < 80; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      if (res.ok) return res.json();
    } catch {
      /* not up yet */
    }
    await sleep(150);
  }
  throw new Error("Chrome debugging port did not open");
}

const userDataDir = path.join(process.env.TEMP ?? ".", `chrome-shot-${Date.now()}`);
const chrome = spawn(
  CHROME,
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-extensions",
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${userDataDir}`,
    `--window-size=${width},${height}`,
    "about:blank",
  ],
  { stdio: "ignore" },
);

try {
  await waitForPort();
  const res = await fetch(
    `http://127.0.0.1:${PORT}/json/new?${encodeURIComponent(targetUrl)}`,
    { method: "PUT" },
  );
  const target = await res.json();
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve, { once: true });
    ws.addEventListener("error", reject, { once: true });
  });
  const cdp = new CDP(ws);

  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: width < 600,
  });
  await cdp.send("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-motion", value: "reduce" }],
  });
  await cdp.send("Page.reload");
  try {
    await cdp.once("Page.loadEventFired", 15000);
  } catch {
    /* may already be loaded */
  }
  await sleep(1200);

  const evaluate = async (expression) => {
    const result = await cdp.send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    return result.result.value;
  };

  // Scroll through the page so lazy images and IntersectionObserver reveals fire.
  const total = await evaluate(`(() => {
    document.documentElement.style.scrollBehavior = "auto";
    return Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
  })()`);

  for (let y = 0; y < total; y += Math.round(height * 0.7)) {
    await evaluate(`window.scrollTo(0, ${y})`);
    await sleep(120);
  }
  await evaluate(`window.scrollTo(0, ${total})`);
  await sleep(400);
  await evaluate(`window.scrollTo(0, 0)`);
  await sleep(700);

  const rects = await evaluate(`(() =>
    [...document.querySelectorAll("main > section, footer")].map((el) => {
      const r = el.getBoundingClientRect();
      return {
        id: el.id || el.className.slice(0, 24),
        y: Math.round(r.top + window.scrollY),
        h: Math.round(r.height),
        w: Math.round(r.width),
      };
    })
  )()`);
  console.log(rects.map((r) => `${r.id} y=${r.y} h=${r.h} w=${r.w}`).join("\n"));

  const metrics = await cdp.send("Page.getLayoutMetrics");
  const content = metrics.cssContentSize;
  const clip = crop
    ? {
        x: 0,
        y: crop[0],
        width,
        height: crop[1],
        scale: 1,
      }
    : {
        x: 0,
        y: 0,
        width: content.width,
        height: content.height,
        scale: 1,
      };

  const shot = await cdp.send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: true,
    clip,
  });

  await mkdir(OUT_DIR, { recursive: true });
  const file = path.join(OUT_DIR, outName);
  await writeFile(file, Buffer.from(shot.data, "base64"));
  console.log(
    `${outName}: ${clip.width}x${clip.height} page=${content.width}x${content.height} -> ${file}`,
  );
  ws.close();
} finally {
  await fetch(`http://127.0.0.1:${PORT}/json/close/${targetUrl}`).catch(() => {});
  chrome.kill();
  await sleep(300);
  await rm(userDataDir, { recursive: true, force: true }).catch(() => {});
}
