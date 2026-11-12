"use client";

// ---------------------------------------------------------------------------
// Build intro engine — "10 subagents build the page".
//
// Mental model (the thing to explain to an engineer):
//   - Every element with [data-build] is a TASK.
//   - 10 AGENTS pull tasks from a shared queue until it's empty.
//   - Each task runs 3 phases: MOVE (cursor glides to the element),
//     DRAW (an outline grows from its top-left corner), TYPE (text tasks
//     type their first few characters). Then the real element fades in
//     and the agent moves on without waiting for the fade.
//
// Positions are read LIVE from getBoundingClientRect() every frame, in
// viewport coordinates. That one decision lets the same code handle the
// fixed chrome (top bar, sidebar, index) and the scrolling page while it
// auto-scrolls underneath.
//
// This file has no React in it on purpose: the engine is plain DOM, the
// component (components/BuildIntro.tsx) only mounts it and wires buttons.
// ---------------------------------------------------------------------------

export const AGENT_COLORS = [
  "#ef4444", "#f97316", "#eab308", "#22c55e", "#14b8a6",
  "#22d3ee", "#3b82f6", "#8b5cf6", "#d946ef", "#ec4899",
];

// Pace of the whole intro. 1 = original fast cut (~9s), 1.5 = calmer (~13s).
// This is the one knob to turn: every duration below is multiplied by it.
const SLOWNESS = 1.5;

// Timing tokens (ms), before SLOWNESS is applied.
const BASE = {
  moveMin: 160,
  moveMax: 380,
  draw: 230,
  perChar: 8,
  agentStagger: 70,
  outlineHold: 220, // outline stays this long after the element appears
  outlineFade: 320,
};
const T = {
  ...Object.fromEntries(
    Object.entries(BASE).map(([k, v]) => [k, Math.round(v * SLOWNESS)])
  ) as Record<keyof typeof BASE, number>,
  maxChars: 16, // how much text gets typed: a count, not a duration
};

// How many agents work the fixed chrome first. The rest start on the page,
// so the sidebar and the main column build at the same time.
const CHROME_AGENTS = 4;

import { SEEN_KEY } from "./buildIntroBoot";

type Rect = { left: number; top: number; width: number; height: number };
type Agent = { i: number; color: string; el: HTMLDivElement; x: number; y: number };
type Outline = { el: HTMLElement; box: HTMLDivElement; pw: number; ph: number; color: string };

const easeOut = (p: number) => 1 - Math.pow(1 - p, 3);
const easeInOut = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

const cursorSVG = (c: string) =>
  `<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 1.5 L15.5 9 L9.2 10.3 L6.4 16.2 Z" fill="${c}" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/></svg>`;

function isVisible(el: HTMLElement) {
  if (el.getClientRects().length === 0) return false; // display:none (e.g. md:hidden copies)
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.height > 0;
}

function isFixed(el: HTMLElement) {
  for (let n: HTMLElement | null = el; n && n !== document.body; n = n.parentElement) {
    if (getComputedStyle(n).position === "fixed") return true;
  }
  return false;
}

// innerText keeps the visual spacing between grid/flex children.
function labelText(el: HTMLElement) {
  return (el.innerText || el.textContent || "").replace(/\s+/g, " ").trim().slice(0, T.maxChars);
}

export function createBuildEngine(layer: HTMLElement) {
  const html = document.documentElement;
  let runId = 0; // bump to cancel a run (skip, replay, unmount)
  let running = false;
  let userTookOver = false;
  let raf = 0;
  const outlines = new Set<Outline>();
  const held = new Set<HTMLElement>(); // scrolling tasks an agent is working on
  let agents: Agent[] = [];

  const alive = (id: number) => id === runId;

  function tween(id: number, ms: number, fn: (p: number) => void) {
    return new Promise<void>((res) => {
      const t0 = performance.now();
      const frame = (now: number) => {
        if (!alive(id)) return res();
        const p = Math.min(1, (now - t0) / ms);
        fn(p);
        if (p < 1) requestAnimationFrame(frame);
        else res();
      };
      requestAnimationFrame(frame);
    });
  }
  const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

  // One loop for everything that must track the page every frame:
  // outline positions and the auto-scroll.
  function loop() {
    for (const o of outlines) {
      const r = o.el.getBoundingClientRect();
      o.box.style.transform = `translate(${r.left}px, ${r.top}px)`;
      o.box.style.width = `${r.width * o.pw}px`;
      o.box.style.height = `${r.height * o.ph}px`;
    }

    if (running && !userTookOver && held.size) {
      // Follow the lowest box being worked on, keeping it ~72% down the screen.
      let frontier = 0;
      for (const el of held) {
        const r = el.getBoundingClientRect();
        frontier = Math.max(frontier, r.top + Math.min(r.height, 120)); // tall cards shouldn't yank the page
      }
      const over = frontier - innerHeight * 0.72;
      if (over > 0) window.scrollBy(0, Math.max(1, over * 0.12));
    }

    if (running || outlines.size) raf = requestAnimationFrame(loop);
    else raf = 0;
  }
  const ensureLoop = () => { if (!raf) raf = requestAnimationFrame(loop); };

  const onUserScroll = () => { if (running) userTookOver = true; };

  function makeAgent(i: number, x: number, y: number): Agent {
    const el = document.createElement("div");
    el.className = "bi-cursor";
    el.innerHTML = cursorSVG(AGENT_COLORS[i]);
    layer.appendChild(el);
    const a = { i, color: AGENT_COLORS[i], el, x, y };
    place(a, x, y);
    return a;
  }
  function place(a: Agent, x: number, y: number) {
    a.x = x; a.y = y;
    a.el.style.transform = `translate(${x}px, ${y}px)`;
  }

  async function runTask(id: number, a: Agent, el: HTMLElement, fixed: boolean) {
    if (!fixed) held.add(el);
    const r0: Rect = el.getBoundingClientRect();

    // 1. MOVE — target is re-read every frame, so it stays right while scrolling
    const fx = a.x, fy = a.y;
    const dist = Math.hypot(r0.left - fx, r0.top - fy);
    await tween(id, Math.min(T.moveMax, Math.max(T.moveMin, dist * 0.7)), (p) => {
      const r = el.getBoundingClientRect();
      const e = easeInOut(p);
      place(a, fx + (r.left - fx) * e, fy + (r.top - fy) * e);
    });
    if (!alive(id)) return;

    // 2. DRAW — outline grows from the top-left, cursor rides its corner
    const box = document.createElement("div");
    box.className = "bi-outline";
    box.style.borderColor = a.color;
    box.style.borderRadius = getComputedStyle(el).borderRadius;
    layer.insertBefore(box, layer.firstChild); // outlines under cursors
    const o: Outline = { el, box, pw: 0, ph: 0, color: a.color };
    outlines.add(o);
    ensureLoop();
    await tween(id, T.draw, (p) => {
      o.pw = o.ph = easeOut(p);
      const r = el.getBoundingClientRect();
      place(a, r.left + r.width * o.pw - 3, r.top + r.height * o.ph - 3);
    });
    if (!alive(id)) return;

    // 3. TYPE — text tasks only
    let lbl: HTMLSpanElement | null = null;
    if (el.dataset.build === "text") {
      lbl = document.createElement("span");
      lbl.className = "bi-label";
      box.appendChild(lbl);
      const txt = labelText(el);
      for (let k = 1; k <= txt.length; k++) {
        if (!alive(id)) return;
        lbl.textContent = txt.slice(0, k);
        await sleep(T.perChar);
      }
    }

    // SETTLE — real element in, outline out. The agent doesn't wait for this.
    if (lbl) lbl.style.opacity = "0"; // avoid doubled text during the crossfade
    el.setAttribute("data-built", "");
    held.delete(el);
    setTimeout(() => {
      box.style.opacity = "0";
      setTimeout(() => { outlines.delete(o); box.remove(); }, T.outlineFade);
    }, T.outlineHold);
  }

  function markSeen() {
    try { localStorage.setItem(SEEN_KEY, "1"); } catch { /* private mode etc. */ }
  }

  function clearLayer() {
    outlines.clear();
    held.clear();
    agents = [];
    layer.innerHTML = "";
  }

  function finishInstantly() {
    document.querySelectorAll<HTMLElement>("[data-build]").forEach((el) => el.setAttribute("data-built", ""));
    clearLayer();
    running = false;
    html.classList.remove("bi-pending", "bi-running");
    markSeen();
  }

  async function start(from?: { x: number; y: number }) {
    const id = ++runId;
    clearLayer();
    html.classList.add("bi", "bi-running");
    document.querySelectorAll<HTMLElement>("[data-built]").forEach((el) => el.removeAttribute("data-built"));
    window.scrollTo(0, 0);

    // Measure only after fonts settle, or outlines land in the wrong place.
    try { await document.fonts.ready; } catch { /* ignore */ }
    await new Promise((r) => requestAnimationFrame(() => r(null)));
    if (!alive(id)) return;
    html.classList.remove("bi-pending");

    // Split tasks: fixed chrome vs scrolling page. Hidden ones (other
    // breakpoint) are marked built so nothing stays invisible after a resize.
    const chrome: HTMLElement[] = [];
    const page: HTMLElement[] = [];
    document.querySelectorAll<HTMLElement>("[data-build]").forEach((el) => {
      if (!isVisible(el)) { el.setAttribute("data-built", ""); return; }
      (isFixed(el) ? chrome : page).push(el);
    });

    running = true;
    userTookOver = false;
    ensureLoop();

    const cx = from?.x ?? innerWidth / 2;
    const cy = from?.y ?? innerHeight / 2;
    agents = AGENT_COLORS.map((_, i) => makeAgent(i, cx + (i - 4.5) * 17, cy));

    // Pull model: whoever is free takes the next task. Chrome agents drain the
    // chrome queue first, then help with the page; page agents do the reverse.
    await Promise.all(
      agents.map(async (a) => {
        await sleep(a.i * T.agentStagger);
        const prefersChrome = a.i < CHROME_AGENTS;
        while (alive(id)) {
          let el: HTMLElement | undefined;
          let fixed = false;
          if (prefersChrome && chrome.length) { el = chrome.shift(); fixed = true; }
          else if (page.length) {
            // Don't run ahead of the viewer: if the next page task is still
            // below the fold and others are working, wait for the scroll.
            if (page[0].getBoundingClientRect().top > innerHeight * 0.95 && held.size > 0) {
              await sleep(40);
              continue;
            }
            el = page.shift();
          }
          else if (chrome.length) { el = chrome.shift(); fixed = true; }
          if (!el) break;
          await runTask(id, a, el, fixed);
        }
      })
    );
    if (!alive(id)) return;

    running = false;
    markSeen();
    await sleep(350);
    agents.forEach((a) => (a.el.style.opacity = "0"));
    await sleep(420);
    if (!alive(id)) return;
    agents.forEach((a) => a.el.remove());
    agents = [];
    html.classList.remove("bi-running");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function skip() {
    runId++;
    finishInstantly();
  }

  addEventListener("wheel", onUserScroll, { passive: true });
  addEventListener("touchmove", onUserScroll, { passive: true });
  addEventListener("keydown", onUserScroll);

  function destroy() {
    const wasRunning = running;
    runId++;
    if (wasRunning) finishInstantly(); // never leave content hidden
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    removeEventListener("wheel", onUserScroll);
    removeEventListener("touchmove", onUserScroll);
    removeEventListener("keydown", onUserScroll);
    clearLayer();
  }

  return { start, skip, destroy };
}
