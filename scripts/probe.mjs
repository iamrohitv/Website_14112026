import { spawn } from "node:child_process";
import { rm } from "node:fs/promises";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9334;
const url = process.argv[2] ?? "http://localhost:3000";
const width = Number(process.argv[3] ?? 1440);
const height = Number(process.argv[4] ?? 900);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

class CDP {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    this.events = new Map();
    ws.addEventListener("message", (e) => {
      const m = JSON.parse(e.data);
      if (m.id && this.pending.has(m.id)) {
        const p = this.pending.get(m.id);
        this.pending.delete(m.id);
        m.error ? p.reject(new Error(JSON.stringify(m.error))) : p.resolve(m.result);
      } else if (m.method && this.events.has(m.method)) {
        for (const fn of this.events.get(m.method)) fn(m.params);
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
  once(method, timeout = 20000) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`Timeout ${method}`)), timeout);
      const fn = (params) => {
        clearTimeout(timer);
        this.events.get(method).delete(fn);
        resolve(params);
      };
      if (!this.events.has(method)) this.events.set(method, new Set());
      this.events.get(method).add(fn);
    });
  }
}

const dir = path.join(process.env.TEMP ?? ".", `chrome-probe-${Date.now()}`);
const chrome = spawn(
  CHROME,
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--no-first-run",
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${dir}`,
    `--window-size=${width},${height}`,
    "about:blank",
  ],
  { stdio: "ignore" },
);

try {
  for (let i = 0; i < 80; i++) {
    try {
      if ((await fetch(`http://127.0.0.1:${PORT}/json/version`)).ok) break;
    } catch {}
    await sleep(150);
  }
  const target = await (
    await fetch(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent(url)}`, { method: "PUT" })
  ).json();
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => {
    ws.addEventListener("open", res, { once: true });
    ws.addEventListener("error", rej, { once: true });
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
  try {
    await cdp.once("Page.loadEventFired", 15000);
  } catch {}
  await sleep(1500);

  const { result } = await cdp.send("Runtime.evaluate", {
    expression: `(() => {
      const px = (v) => Math.round(parseFloat(v) * 10) / 10;
      const pick = (el) => {
        if (!el) return null;
        const r = el.getBoundingClientRect();
        const s = getComputedStyle(el);
        return {
          tag: el.tagName.toLowerCase(),
          x: Math.round(r.left),
          y: Math.round(r.top + window.scrollY),
          w: Math.round(r.width),
          h: Math.round(r.height),
          fs: px(s.fontSize),
          lh: px(s.lineHeight),
          ls: s.letterSpacing,
          color: s.color,
          bg: s.backgroundColor,
        };
      };
      const q = (sel) => pick(document.querySelector(sel));
      const qa = (sel) => [...document.querySelectorAll(sel)].map(pick);
      const out = {
        viewport: { w: innerWidth, h: innerHeight, bodyW: document.body.clientWidth, pageH: document.documentElement.scrollHeight },
        nav: q("header"),
        navLink: q("header nav a"),
        navLogo: q("header a[aria-label='Hobbes home']"),
        h1: q("#hero-title"),
        heroSub: q("#hero-title ~ p"),
        heroBadge: q("#hero-title")?.parentElement?.querySelector("span"),
        heroLogoRow: q('[aria-label="Trusted by fast-growing teams"]'),
        statementLines: qa('section[aria-label="Why Hobbes"] p'),
        howTitle: q("#how-title"),
        howCopy: q("#how-title")?.parentElement?.parentElement?.querySelector("p"),
        steps: qa("#how-it-works [role=tab]"),
        stepDetail: q("#step-detail"),
        howCard: q("#how-it-works [role=tablist]")?.parentElement?.parentElement?.querySelector("div:last-child > div"),
        testiTitle: q("#testimonials-title"),
        testiCards: qa("[aria-label='Customer testimonials'] article"),
        outcomesTitle: q("#outcomes-title"),
        outcomeCards: qa("#outcomes article"),
        gettingTitle: q("#getting-started-title"),
        gettingTabs: qa("#getting-started [role=tab]"),
        gettingStage: q("#getting-panel"),
        gettingPanel: q("#getting-panel > div:last-child"),
        useTitle: q("#use-cases-title"),
        useCards: qa("#use-cases article"),
        compTitle: q("#comparison-title"),
        compHeadCopy: q("#comparison-title")?.parentElement?.parentElement?.querySelector("p"),
        table: q("#comparison table"),
        tableHead: q("#comparison thead th"),
        tableRow: q("#comparison tbody tr"),
        faqTitle: q("#faq-title"),
        faqQuestion: q("#faq [aria-live]")?.parentElement?.parentElement?.firstElementChild,
        faqAnswer: q("#faq [aria-live]"),
        faqPills: qa("#faq [aria-label='More questions'] button"),
        ctaTitle: q("#cta-title"),
        ctaBadge: q("#cta-title")?.parentElement?.querySelector(".badge"),
        ctaCopy: q("#contact p"),
        ctaActions: q("#contact a"),
        footer: q("footer"),
        footerLogo: q("footer a[aria-label]") ?? q("footer svg")?.parentElement,
        footerTagline: q("footer p"),
        footerSocials: q("footer div[class*='socials']"),
        footerColumnTitle: q("footer h3"),
        footerLink: q("footer ul li a"),
        footerWordmark: q("footer div[aria-hidden] span"),
        footerWordmarkWrap: q("footer div[aria-hidden]"),
        footerCopyright: q("footer > div:last-child p"),
      };
      return out;
    })()`,
    returnByValue: true,
  });
  console.log(JSON.stringify(result.value, null, 1));
  ws.close();
} finally {
  chrome.kill();
  await sleep(300);
  await rm(dir, { recursive: true, force: true }).catch(() => {});
}
