/**
 * Wide painted landscapes that sit across the top of a page: layered watercolour hills, forest,
 * water and sky, with ink drawn over. Each layer moves at its own pace with scrolling and the
 * pointer, so the picture has depth. Themes follow the page: forest, coast, meadow, village, lake.
 */
import { rng, line, stroke, circle, blob, leaf, marks, jit, type Pt, type Rand } from "./sketch";

export type LandTheme = "forest" | "coast" | "meadow" | "village" | "lake";
const W = 1600, H = 380;
const P = {
  ink: "#1b2a41", ink2: "#4a5160", moss: "#3d7a57", mossW: "#9cc3a8", mossD: "#6f9f80", pine: "#4f7a63",
  ochre: "#8a5a12", ochreW: "#e9c88a", clay: "#a8473a", clayW: "#e3a594", rose: "#efc9bd",
  stone: "#8f959e", stoneW: "#c9ccd0", hill: "#b9c6cf", hill2: "#a3b4bf", sea: "#a9bfcd", seaD: "#86a3b6", paper: "#f7f5f0",
};

let n = 0;
const ink = (d: string, c = P.ink, w = 1.2) => `<path class="ink" pathLength="1" d="${d}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
const wash = (d: string, c: string, o = 0.6, f = "") => `<path class="wash" d="${d}" fill="${c}" fill-opacity="${o}"${f ? ` filter="url(#${f})"` : ""}/>`;

/** A ridge line across the whole width, closed down to the bottom edge. */
function ridge(r: Rand, base: number, amp: number, step = 80, rough = 0.5): { top: string; fill: string } {
  const pts: Pt[] = [];
  let y = base;
  for (let x = -40; x <= W + 40; x += step * (0.7 + r() * 0.6)) {
    y = base + Math.sin(x / (300 + r() * 200)) * amp + jit(r, amp * rough);
    pts.push([x, y]);
  }
  const top = stroke(r, pts, 1);
  return { top, fill: `${top} L${W + 40} ${H + 20} L-40 ${H + 20} Z` };
}

function spruce(r: Rand, x: number, base: number, h: number, colour: string, f: string) {
  const w = h * 0.32;
  const body = stroke(r, [[x - w, base], [x - w * 0.55, base - h * 0.4], [x - w * 0.7, base - h * 0.42], [x - w * 0.3, base - h * 0.7], [x - w * 0.42, base - h * 0.72], [x, base - h], [x + w * 0.42, base - h * 0.72], [x + w * 0.3, base - h * 0.7], [x + w * 0.7, base - h * 0.42], [x + w * 0.55, base - h * 0.4], [x + w, base]], h * 0.02, true);
  return wash(body, colour, 0.85, f);
}

function birch(r: Rand, x: number, base: number, h: number, f: string) {
  const w = Math.max(5, h / 18);
  let s = wash(stroke(r, [[x - w / 2, base], [x - w * 0.35, base - h], [x + w * 0.35, base - h], [x + w / 2, base]], 0.3, true), P.paper, 1);
  s += ink(line(r, [x - w / 2, base], [x - w * 0.35, base - h], 0.5), P.ink2, 1) + ink(line(r, [x + w / 2, base], [x + w * 0.35, base - h], 0.5), P.ink2, 1);
  s += ink(marks(r, x, base - h + 8, base - 4, w, Math.round(h / 16)), P.ink, 1.4);
  let crown = "";
  for (let k = 0; k < 16; k++) {
    const lx = x + jit(r, h * 0.28), ly = base - h + jit(r, h * 0.22) - h * 0.05;
    const lf = leaf(r, lx, ly, 7 + r() * 5, 50 + jit(r, 80), 0.6);
    crown += `<g data-sway="${(0.6 + r()).toFixed(2)}" style="transform-origin:${lx.toFixed(0)}px ${ly.toFixed(0)}px">${wash(lf.body, r() > 0.75 ? P.ochreW : P.mossW, 0.85)}${ink(lf.body, P.moss, 0.6)}</g>`;
  }
  return s + crown + `<g>${wash(blob(r, x, base - h * 0.95, h * 0.3, h * 0.2, 0.3, 12), P.mossW, 0.35, f)}</g>`;
}

function house(r: Rand, x: number, base: number, s: number, colour: string) {
  const w = 34 * s, h = 22 * s, roof = 16 * s;
  const body = stroke(r, [[x, base], [x, base - h], [x + w, base - h], [x + w, base]], 0.4, true);
  const rf = stroke(r, [[x - 4 * s, base - h], [x + w / 2, base - h - roof], [x + w + 4 * s, base - h]], 0.4, true);
  let o = wash(body, colour, 0.92) + ink(body, P.ink, 1.1) + wash(rf, P.ink2, 0.75) + ink(rf, P.ink, 1.1);
  o += ink(line(r, [x + 2, base - h], [x + 2, base], 0.2), P.paper, 1.6) + ink(line(r, [x + w - 2, base - h], [x + w - 2, base], 0.2), P.paper, 1.6);
  const wx = x + w * 0.62, wy = base - h * 0.7;
  o += `<g data-at="0.5">${wash(stroke(r, [[wx, wy], [wx + 7 * s, wy], [wx + 7 * s, wy + 7 * s], [wx, wy + 7 * s]], 0.2, true), P.ochreW, 1)}</g>` + ink(stroke(r, [[wx, wy], [wx + 7 * s, wy], [wx + 7 * s, wy + 7 * s], [wx, wy + 7 * s]], 0.2, true), P.paper, 1.4);
  o += ink(stroke(r, [[x + w * 0.2, base], [x + w * 0.2, base - h * 0.55], [x + w * 0.38, base - h * 0.55], [x + w * 0.38, base]], 0.2), P.paper, 1.4);
  return o;
}

export function landscape(theme: LandTheme, seed = 1) {
  const r = rng(seed * 101 + theme.length), id = `te-land-${++n}`;
  const defs = `<defs>
<filter id="${id}-w" x="-5%" y="-20%" width="110%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="3" seed="${seed}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="14" result="d"/><feGaussianBlur in="d" stdDeviation="1.2" result="b"/><feMorphology in="b" operator="erode" radius="2" result="e"/><feComposite in="b" in2="e" operator="out" result="edge"/><feMerge><feMergeNode in="b"/><feMergeNode in="edge"/></feMerge></filter>
<filter id="${id}-i"><feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="${seed + 3}"/><feDisplacementMap in="SourceGraphic" scale="2"/></filter>
</defs>`;
  const f = `${id}-w`;
  const L: string[] = [];
  // Low evening sun, half behind the hills, and a few strokes of cloud.
  const sunX = theme === "coast" ? 1180 : theme === "village" ? 300 : 1120;
  let sky = wash(blob(r, sunX, 214, 54, 50, 0.05, 20), P.ochreW, 0.7, f) + ink(circle(r, sunX, 214, 36), P.ochre, 1);
  for (let i = 0; i < 3; i++) { const cx = sunX - 260 + i * 210 + jit(r, 30), cy = 168 + i * 9 + jit(r, 6); sky += ink(stroke(r, [[cx - 70, cy + 3], [cx, cy - 3], [cx + 80, cy + 2]], 1), P.stone, 0.8); }
  L.push(`<g data-depth="0.6" data-scroll="0.35">${sky}</g>`);
  // Birds.
  let birds = "";
  for (let i = 0; i < 4; i++) { const bx = 500 + i * 70 + jit(r, 30), by = 150 + jit(r, 18), s = 5 + r() * 3; birds += ink(stroke(r, [[bx - s, by], [bx - s / 3, by - s / 2], [bx, by], [bx + s / 3, by - s / 2], [bx + s, by]], 0.3), P.ink2, 1); }
  L.push(`<g data-depth="0.5" data-scroll="0.3" data-drift>${birds}</g>`);
  // Far hills.
  const far = ridge(r, 220, 26, 90);
  L.push(`<g data-depth="0.35" data-scroll="0.22">${wash(far.fill, P.hill, 0.55, f)}${ink(far.top, P.stone, 0.9)}</g>`);
  // Middle: forest band.
  const mid = ridge(r, 262, 16, 70);
  let forest = wash(mid.fill, P.mossD, 0.5, f);
  const treeRow = theme === "coast" ? [[60, 520], [980, 1180]] : theme === "village" ? [[0, 260], [1180, 1600]] : [[0, 1600]];
  for (const [a, b] of treeRow) for (let x = a; x < b; x += 16 + r() * 22) forest += spruce(r, x, 262 + Math.sin(x / 300) * 12 + 8, 40 + r() * 46, r() > 0.5 ? P.pine : P.mossD, f);
  forest += ink(mid.top, P.moss, 0.8);
  L.push(`<g data-depth="0.22" data-scroll="0.14">${forest}</g>`);
  // Foreground by theme.
  let fg = "";
  if (theme === "coast" || theme === "lake") {
    const water = `M-40 ${292} L${W + 40} 292 L${W + 40} ${H + 20} L-40 ${H + 20} Z`;
    fg += wash(water, P.sea, 0.6, f);
    for (let i = 0; i < 26; i++) { const y = 300 + r() * 70, x = r() * W, l = 40 + r() * 140; fg += ink(line(r, [x, y], [x + l, y], 0.8), r() > 0.5 ? P.seaD : P.paper, r() > 0.5 ? 1 : 1.6); }
    // Sun reflection.
    for (let k = 0; k < 6; k++) { const y = 300 + k * 11, hw = 50 - k * 6; fg += `<g data-at="${(0.1 + k * 0.05).toFixed(2)}">${ink(line(r, [sunX - hw, y], [sunX + hw, y], 0.6), P.ochre, 1.2)}</g>`; }
    if (theme === "coast") {
      const isl = blob(r, 760, 300, 120, 16, 0.2, 16);
      fg += wash(isl, P.stoneW, 0.9, f) + ink(isl, P.ink, 1.1) + house(r, 720, 292, 0.8, P.clay);
      for (let x = 780; x < 850; x += 22) fg += spruce(r, x, 294, 34 + r() * 12, P.pine, f);
      const lx = 1420, ly = 298;
      const tower = stroke(r, [[lx - 9, ly], [lx - 6, ly - 70], [lx + 6, ly - 70], [lx + 9, ly]], 0.3, true);
      fg += wash(blob(r, lx, ly + 4, 60, 10, 0.2, 12), P.stoneW, 0.9, f) + wash(tower, P.paper, 1) + ink(tower) + ink(line(r, [lx - 8, ly - 24], [lx + 8, ly - 24], 0.2), P.clay, 5) + ink(line(r, [lx - 7, ly - 50], [lx + 7, ly - 50], 0.2), P.clay, 5);
      fg += `<g data-at="0.6">${wash(blob(r, lx, ly - 80, 16, 12, 0.1, 10), P.ochreW, 0.95)}</g>`;
      fg += `<g data-rider-x data-from="200" data-to="1300" data-y="330" transform="translate(750 330)">${ink(stroke(r, [[-16, -3], [-11, 5], [11, 5], [17, -3]], 0.3, true), P.ink, 1.3)}${wash(stroke(r, [[-1, -4], [-1, -30], [14, -6]], 0.3, true), P.paper, 1)}${ink(stroke(r, [[-1, -4], [-1, -30], [14, -6]], 0.3, true), P.ink, 1.1)}</g>`;
    } else {
      const shore = ridge(r, 300, 6, 60);
      fg += wash(`M-40 296 ${shore.top.replace(/^M[^C]+/, "")} L${W + 40} 330 L-40 330 Z`, P.mossW, 0.0);
      for (const x of [140, 230, 1440]) fg += birch(r, x, 304, 120 + r() * 50, f);
      fg += `<g data-sway="0.5" style="transform-origin:900px 330px">${wash(stroke(r, [[840, 322], [856, 336], [944, 336], [962, 322]], 0.3, true), P.clay, 0.85, f)}${ink(stroke(r, [[840, 322], [856, 336], [944, 336], [962, 322]], 0.3), P.ink, 1.2)}</g>`;
    }
  } else {
    const near = ridge(r, 316, 10, 60, 0.3);
    fg += wash(near.fill, theme === "meadow" ? P.mossW : "#c8d9b8", 0.8, f) + ink(near.top, P.moss, 1);
    for (let i = 0; i < 120; i++) { const x = r() * W, y = 322 + r() * 50, h = 6 + r() * 12; fg += ink(stroke(r, [[x, y], [x + jit(r, 3), y - h]], 0.3), P.moss, 0.8); }
    if (theme === "meadow") {
      // A carved stone in the field, and flowers.
      const sx = 1180, sy = 326;
      const st = stroke(r, [[sx - 34, sy], [sx - 38, sy - 60], [sx - 20, sy - 104], [sx + 8, sy - 112], [sx + 32, sy - 80], [sx + 36, sy]], 0.6, true);
      fg += wash(st, P.stoneW, 0.9, f) + ink(st, P.ink, 1.3) + ink(stroke(r, [[sx - 24, sy - 6], [sx - 26, sy - 60], [sx - 8, sy - 96], [sx + 12, sy - 98], [sx + 24, sy - 70], [sx + 24, sy - 6]], 0.4), P.clay, 1.3);
      for (let k = 0; k < 4; k++) { const y = sy - 76 + k * 16; fg += `<g data-at="${(0.2 + k * 0.15).toFixed(2)}">${ink(line(r, [sx - 12, y], [sx + 8, y], 0.4), P.ink, 1.5)}${ink(stroke(r, [[sx + 12, y], [sx + 15, y + 4], [sx + 21, y - 5]], 0.2), P.moss, 1.8)}</g>`; }
      for (let i = 0; i < 40; i++) { const x = r() * W, y = 330 + r() * 40; fg += wash(blob(r, x, y, 2.4, 2.4, 0.2, 7), [P.clay, P.ochreW, P.paper, "#9a8ec2"][i % 4], 0.95); }
    } else if (theme === "village") {
      const cols = [P.clay, P.ochreW, P.clay, P.paper, P.clay, "#9fb7a6"];
      let x = 420;
      cols.forEach((c, i) => { fg += house(r, x, 322 - (i % 2) * 4, 1.1 + (i % 3) * 0.15, c); x += 70 + r() * 40; });
      fg += ink(line(r, [380, 326], [1160, 324], 1.2), P.ink2, 1);
      for (let p = 400; p < 1160; p += 14) fg += ink(line(r, [p, 326], [p, 316], 0.2), P.ink2, 0.8);
    } else {
      for (const x of [110, 200, 290, 1320, 1420, 1500]) fg += birch(r, x, 330, 130 + r() * 70, f);
    }
  }
  L.push(`<g data-depth="0.1" data-scroll="0.06">${fg}</g>`);
  return { viewBox: `0 0 ${W} ${H}`, svg: `${defs}<g filter="url(#${id}-i)" stroke-linecap="round" stroke-linejoin="round">${L.join("")}</g>` };
}
