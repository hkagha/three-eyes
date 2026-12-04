/**
 * Brings the illustrations to life without getting in the way: strokes draw in when a drawing
 * comes into view, marks appear as the reader moves down the page, layers drift with the
 * pointer, leaves move in the "wind" of the pointer, the boat follows its route. Runs only while
 * a drawing is on screen. Everything is still under reduced motion.
 */
const reduce = matchMedia("(prefers-reduced-motion: reduce)");

interface Live {
  el: HTMLElement; svg: SVGSVGElement; visible: boolean; start: number;
  layers: { g: SVGGElement; depth: number; scroll: number; drift: boolean; x: number; y: number }[];
  riders: { g: SVGGElement; from: number; to: number; y: number }[];
  sway: { g: SVGGElement; k: number; phase: number }[];
  at: { g: SVGGElement; at: number }[];
  route?: SVGPathElement; rider?: SVGGElement; len: number;
  shuttle?: SVGGElement; p: number; track?: HTMLElement;
}
const lives: Live[] = [];
let px = 0, py = 0, wind = 0, lastX = 0, raf = 0, lastInput = 0;
// Drawings move while the reader scrolls or moves the pointer, and for a while after a drawing
// appears; otherwise they rest, so the page does no work when nobody is doing anything.
const REST_AFTER = 1800, INTRO = 4500;

function progress(l: Live, t: number) {
  const vh = innerHeight;
  let scrollP: number;
  if (l.track) {
    const r = l.track.getBoundingClientRect();
    scrollP = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height - vh * 0.35)));
  } else {
    const r = l.el.getBoundingClientRect();
    scrollP = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.55 + r.height * 0.6)));
  }
  const age = (t - l.start) / 1000;
  const timeP = Math.min(1, age < 2.4 ? (age / 2.4) * 0.6 : 0.6 + ((age - 2.4) / 9) * 0.4);
  return Math.max(scrollP, l.track ? Math.min(timeP, 0.2) : timeP);
}

function frame(t: number) {
  raf = 0;
  wind *= 0.94;
  let any = false;
  for (const l of lives) {
    if (!l.visible) continue;
    any = true;
    const box = l.el.getBoundingClientRect();
    const dx = (px - (box.left + box.width / 2)) / innerWidth, dy = (py - (box.top + box.height / 2)) / innerHeight;
    const s = t / 1000;
    // How far the drawing's centre sits above the middle of the screen: distant layers lag behind.
    const lift = Math.max(-40, Math.min(420, innerHeight / 2 - (box.top + box.height / 2)));
    for (const ly of l.layers) {
      ly.x += (dx * ly.depth * 26 - ly.x) * 0.06;
      ly.y += (dy * ly.depth * 18 + lift * ly.scroll * 0.5 - ly.y) * 0.08;
      const drift = ly.drift ? ((s * 14) % 2200) - 900 : 0;
      ly.g.style.transform = `translate(${(ly.x + drift).toFixed(2)}px, ${ly.y.toFixed(2)}px)`;
    }
    for (const rd of l.riders) {
      // Sails slowly back and forth; scrolling gives it a push.
      const u = s * 0.018 + l.p * 0.25, tri = 1 - Math.abs((u % 2) - 1), dir = u % 2 < 1 ? 1 : -1;
      const x = rd.from + (rd.to - rd.from) * tri;
      rd.g.style.transform = `translate(${x.toFixed(1)}px, ${(rd.y + Math.sin(s * 1.6) * 1.6).toFixed(1)}px) rotate(${(Math.sin(s * 1.6 + 1) * 2).toFixed(2)}deg) scale(${dir}, 1)`;
    }
    for (const w of l.sway) w.g.style.transform = `rotate(${(Math.sin(s * 1.3 * w.k + w.phase) * 2.2 * w.k + wind * w.k * 9).toFixed(2)}deg)`;
    const p = progress(l, t);
    l.p += (p - l.p) * 0.08;
    for (const a of l.at) a.g.classList.toggle("on", l.p >= a.at);
    if (l.route && l.rider) {
      const q = l.route.getPointAtLength(l.p * l.len), q2 = l.route.getPointAtLength(Math.min(l.len, l.p * l.len + 2));
      const ang = (Math.atan2(q2.y - q.y, q2.x - q.x) * 180) / Math.PI;
      l.rider.style.transform = `translate(${q.x.toFixed(1)}px, ${(q.y + Math.sin(s * 2) * 1.2).toFixed(1)}px) rotate(${(ang * 0.4).toFixed(1)}deg)`;
    }
    if (l.shuttle) {
      const top = Number(l.shuttle.dataset.top), bottom = Number(l.shuttle.dataset.bottom);
      const y = bottom - (bottom - top) * Math.min(1, l.p / 0.9) - 6;
      l.shuttle.style.transform = `translate(${(235 + Math.sin(s * 0.9) * 120).toFixed(1)}px, ${y.toFixed(1)}px)`;
    }
  }
  const intro = lives.some((l) => l.visible && t - l.start < INTRO);
  if (any && !document.hidden && (intro || t - lastInput < REST_AFTER || Math.abs(wind) > 0.002)) raf = requestAnimationFrame(frame);
}
const kick = () => { lastInput = performance.now(); if (!raf) raf = requestAnimationFrame(frame); };

function still(el: HTMLElement) {
  el.querySelectorAll("[data-at]").forEach((g) => g.classList.add("on"));
  const route = el.querySelector<SVGPathElement>("[data-route]"), rider = el.querySelector<SVGGElement>("[data-rider]");
  if (route && rider) { const q = route.getPointAtLength(route.getTotalLength() * 0.62); rider.style.transform = `translate(${q.x}px, ${q.y}px)`; }
  el.querySelectorAll<SVGGElement>("[data-rider-x]").forEach((g) => { g.style.transform = `translate(${(Number(g.dataset.from) + Number(g.dataset.to)) / 2}px, ${g.dataset.y}px)`; });
  const sh = el.querySelector<SVGGElement>("[data-shuttle]");
  if (sh) sh.style.transform = `translate(235px, ${Number(sh.dataset.top) - 6}px)`;
}

export function initArt(root: ParentNode = document) {
  const io = new IntersectionObserver((es) => {
    for (const e of es) {
      const l = lives.find((x) => x.el === e.target);
      if (!l) continue;
      l.visible = e.isIntersecting;
      if (e.isIntersecting) { if (!l.start) l.start = performance.now(); l.el.classList.add("is-on"); kick(); }
    }
  }, { rootMargin: "80px" });
  root.querySelectorAll<HTMLElement>("[data-art]:not([data-art-ready])").forEach((el) => {
    el.dataset.artReady = "1";
    const svg = el.querySelector("svg")!;
    if (reduce.matches) { el.classList.add("is-on", "is-still"); still(el); return; }
    el.classList.add("art--live");
    // Stagger the draw-in so strokes appear in the order they were drawn.
    svg.querySelectorAll<SVGPathElement>(".ink").forEach((p, i) => p.style.setProperty("--d", `${Math.min(i * 18, 1800)}ms`));
    const route = svg.querySelector<SVGPathElement>("[data-route]") ?? undefined;
    lives.push({
      el, svg, visible: false, start: 0, p: 0,
      layers: [...svg.querySelectorAll<SVGGElement>("[data-depth]")].map((g) => ({ g, depth: Number(g.dataset.depth), scroll: Number(g.dataset.scroll ?? 0), drift: g.hasAttribute("data-drift"), x: 0, y: 0 })),
      riders: [...svg.querySelectorAll<SVGGElement>("[data-rider-x]")].map((g) => ({ g, from: Number(g.dataset.from), to: Number(g.dataset.to), y: Number(g.dataset.y) })),
      sway: [...svg.querySelectorAll<SVGGElement>("[data-sway]")].map((g) => ({ g, k: Number(g.dataset.sway), phase: Math.random() * 6 })),
      at: [...svg.querySelectorAll<SVGGElement>("[data-at]")].map((g) => ({ g, at: Number(g.dataset.at) })),
      route, rider: svg.querySelector<SVGGElement>("[data-rider]") ?? undefined, len: route?.getTotalLength() ?? 0,
      shuttle: svg.querySelector<SVGGElement>("[data-shuttle]") ?? undefined,
      track: el.dataset.track ? (el.closest<HTMLElement>(el.dataset.track) ?? undefined) : undefined,
    });
    io.observe(el);
  });
  addEventListener("pointermove", (e) => { px = e.clientX; py = e.clientY; wind += Math.max(-1, Math.min(1, (e.clientX - lastX) / 60)) * 0.08; lastX = e.clientX; kick(); }, { passive: true });
  addEventListener("scroll", kick, { passive: true });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) kick(); });
  px = innerWidth / 2; py = innerHeight / 2;
}
