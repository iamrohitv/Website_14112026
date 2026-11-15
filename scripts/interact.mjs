import { spawn } from "node:child_process";
import { rm, writeFile } from "node:fs/promises";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9335;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

class CDP {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    ws.addEventListener("message", (e) => {
      const m = JSON.parse(e.data);
      if (m.id && this.pending.has(m.id)) {
        const p = this.pending.get(m.id);
        this.pending.delete(m.id);
        m.error ? p.reject(new Error(JSON.stringify(m.error))) : p.resolve(m.result);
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
}

async function open(width, height) {
  const dir = path.join(process.env.TEMP ?? ".", `chrome-interact-${Date.now()}`);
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
  for (let i = 0; i < 80; i++) {
    try {
      if ((await fetch(`http://127.0.0.1:${PORT}/json/version`)).ok) break;
    } catch {}
    await sleep(150);
  }
  const target = await (
    await fetch(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent("http://localhost:3000")}`, {
      method: "PUT",
    })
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
  await cdp.send("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-motion", value: "reduce" }],
  });
  // Wait for the document to be interactive rather than guessing with a fixed sleep,
  // otherwise the very first evaluate can run against about:blank.
  const deadline = Date.now() + 20000;
  while (Date.now() < deadline) {
    const { result } = await cdp.send("Runtime.evaluate", {
      expression: `document.readyState === "complete" && !!document.getElementById("mobile-menu")`,
      returnByValue: true,
    });
    if (result.value === true) break;
    await sleep(100);
  }
  await sleep(400);
  return { cdp, chrome, dir, ws };
}

async function evalIn(cdp, expression) {
  const { result, exceptionDetails } = await cdp.send("Runtime.evaluate", {
    expression,
    returnByValue: true,
    awaitPromise: true,
  });
  if (exceptionDetails) throw new Error(JSON.stringify(exceptionDetails));
  return result.value;
}

const results = [];
const log = (name, pass, detail = "") => {
  results.push({ name, pass, detail });
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? ` — ${detail}` : ""}`);
};

// ---- Mobile: menu ----
{
  const { cdp, chrome, dir, ws } = await open(390, 844);
  try {
    const before = await evalIn(
      cdp,
      `(() => {
        const b = document.querySelector('button[aria-label="Open menu"]');
        const m = document.getElementById('mobile-menu');
        const r = m.getBoundingClientRect();
        return {
          button: !!b,
          expanded: b?.getAttribute('aria-expanded'),
          menuVisible: getComputedStyle(m).visibility,
          menuH: Math.round(r.height),
          bodyOverflow: getComputedStyle(document.body).overflow,
        };
      })()`,
    );
    log("menu starts closed", before.expanded === "false", JSON.stringify(before));

    await evalIn(cdp, `document.querySelector('button[aria-label="Open menu"]').click()`);
    await sleep(500);
    const opened = await evalIn(
      cdp,
      `(() => {
        const b = document.querySelector('button[aria-label="Close menu"]');
        const m = document.getElementById('mobile-menu');
        const r = m.getBoundingClientRect();
        const link = m.querySelector('a');
        return {
          expanded: b?.getAttribute('aria-expanded'),
          ariaHidden: m.getAttribute('aria-hidden'),
          h: Math.round(r.height),
          top: Math.round(r.top),
          visibility: getComputedStyle(m).visibility,
          opacity: getComputedStyle(m).opacity,
          linkPointer: link ? getComputedStyle(link).pointerEvents : null,
          bodyOverflow: getComputedStyle(document.body).overflow,
        };
      })()`,
    );
    log(
      "menu opens",
      opened.expanded === "true" && opened.h > 100 && opened.opacity !== "0",
      JSON.stringify(opened),
    );

    const shot = await cdp.send("Page.captureScreenshot", { format: "png" });
    await writeFile("shots/mobile-menu.png", Buffer.from(shot.data, "base64"));

    await evalIn(
      cdp,
      `window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))`,
    );
    await sleep(400);
    const closed = await evalIn(
      cdp,
      `(() => {
        const b = document.querySelector('button[aria-label="Open menu"]');
        return { expanded: b?.getAttribute('aria-expanded'), bodyOverflow: getComputedStyle(document.body).overflow };
      })()`,
    );
    log("menu closes on Escape", closed.expanded === "false", JSON.stringify(closed));

    await evalIn(cdp, `document.querySelector('button[aria-label="Open menu"]').click()`);
    await sleep(400);
    await evalIn(cdp, `document.querySelector('#mobile-menu a[href="#how-it-works"]').click()`);
    await sleep(700);
    const afterNav = await evalIn(
      cdp,
      `(() => ({
        hash: location.hash,
        expanded: document.querySelector('button[aria-label="Open menu"]')?.getAttribute('aria-expanded'),
        bodyOverflow: getComputedStyle(document.body).overflow,
      }))()`,
    );
    log(
      "menu link closes menu and navigates",
      afterNav.hash === "#how-it-works" && afterNav.expanded === "false",
      JSON.stringify(afterNav),
    );
  } finally {
    ws.close();
    chrome.kill();
    await sleep(300);
    await rm(dir, { recursive: true, force: true }).catch(() => {});
  }
}

// ---- Desktop: FAQ + tabs + console errors ----
{
  const { cdp, chrome, dir, ws } = await open(1440, 900);
  try {
    const errors = [];
    cdp.ws.addEventListener("message", (e) => {
      const m = JSON.parse(e.data);
      if (m.method === "Runtime.exceptionThrown") {
        errors.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
      }
    });

    const faqBefore = await evalIn(
      cdp,
      `(() => {
        const s = document.getElementById('faq');
        s.scrollIntoView();
        const q = s.querySelector('[aria-live]').parentElement.parentElement.firstElementChild.textContent.trim();
        const pills = [...s.querySelectorAll('[aria-label="More questions"] button')].map(b => b.textContent.trim());
        return { q, pills };
      })()`,
    );
    await sleep(600);
    await evalIn(
      cdp,
      `document.querySelectorAll('#faq [aria-label="More questions"] button')[0].click()`,
    );
    await sleep(600);
    const faqAfter = await evalIn(
      cdp,
      `(() => {
        const s = document.getElementById('faq');
        const q = s.querySelector('[aria-live]').parentElement.parentElement.firstElementChild.textContent.trim();
        const a = s.querySelector('[aria-live]').textContent.trim();
        return { q, a };
      })()`,
    );
    log(
      "FAQ switching works",
      faqAfter.q === faqBefore.pills[0] && faqAfter.q !== faqBefore.q && faqAfter.a.length > 40,
      `${faqBefore.q.slice(0, 40)} -> ${faqAfter.q.slice(0, 40)}`,
    );

    const gsBefore = await evalIn(
      cdp,
      `(() => {
        const s = document.getElementById('getting-started');
        s.scrollIntoView();
        const tabs = [...s.querySelectorAll('[role="tab"]')];
        return { selected: tabs.findIndex(t => t.getAttribute('aria-selected') === 'true'), labels: tabs.map(t => t.querySelector('span').textContent.trim()) };
      })()`,
    );
    await evalIn(
      cdp,
      `(() => {
        const tabs = [...document.querySelectorAll('#getting-started [role="tab"]')];
        tabs[2].click();
      })()`,
    );
    await sleep(700);
    const gsAfterClick = await evalIn(
      cdp,
      `(() => {
        const s = document.getElementById('getting-started');
        const tabs = [...s.querySelectorAll('[role="tab"]')];
        return {
          selected: tabs.findIndex(t => t.getAttribute('aria-selected') === 'true'),
          panel: s.querySelector('#getting-panel').textContent.replace(/\\s+/g, ' ').trim().slice(0, 60),
        };
      })()`,
    );
    log(
      "Getting Started tab click works",
      gsBefore.selected === 1 && gsAfterClick.selected === 2 && /Deployments|Website/.test(gsAfterClick.panel),
      JSON.stringify(gsAfterClick),
    );

    await evalIn(
      cdp,
      `(() => {
        const tabs = [...document.querySelectorAll('#getting-started [role="tab"]')];
        const active = tabs.find(t => t.getAttribute('aria-selected') === 'true');
        active.focus();
        active.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
      })()`,
    );
    await sleep(700);
    const gsAfterKey = await evalIn(
      cdp,
      `(() => {
        const s = document.getElementById('getting-started');
        const tabs = [...s.querySelectorAll('[role="tab"]')];
        return {
          selected: tabs.findIndex(t => t.getAttribute('aria-selected') === 'true'),
          focused: tabs.findIndex(t => t === document.activeElement),
          panel: s.querySelector('#getting-panel').textContent.replace(/\\s+/g, ' ').trim().slice(0, 60),
        };
      })()`,
    );
    log(
      "Getting Started keyboard works",
      gsAfterKey.selected === 3 && gsAfterKey.focused === 3 && /Performance|Buyer questions/.test(gsAfterKey.panel),
      JSON.stringify(gsAfterKey),
    );

    log("no runtime exceptions", errors.length === 0, errors.join(" | "));
  } finally {
    ws.close();
    chrome.kill();
    await sleep(300);
    await rm(dir, { recursive: true, force: true }).catch(() => {});
  }
}

const failed = results.filter((r) => !r.pass).length;
console.log(`\n${results.length - failed}/${results.length} checks passed`);
process.exitCode = failed ? 1 : 0;
