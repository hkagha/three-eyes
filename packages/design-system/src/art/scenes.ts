/**
 * The Three Eyes illustration set, drawn in pen and watercolour. Each scene is a function of a
 * seed, so it renders identically every time. Scenes return SVG markup with hooks for the
 * motion script (art-motion.ts): layers with data-depth move with the pointer, .ink strokes
 * draw in, [data-at] marks appear as the reader scrolls, [data-route]/[data-rider] travel.
 *
 * Palette: fjord navy ink, birch paper, moss, ochre lichen, falu-red clay, stone grey.
 */
import { rng, line, stroke, circle, blob, hatch, leaf, marks, jit, type Pt, type Rand } from "./sketch";

const C = {
  ink: "var(--te-navy-900, #1b2a41)",
  ink2: "var(--te-navy-600, #4a5160)",
  moss: "var(--te-moss-600, #3d7a57)",
  mossWash: "#9cc3a8",
  ochre: "var(--te-ochre-600, #8a5a12)",
  ochreWash: "#e9c88a",
  clay: "#a8473a",
  clayWash: "#e3a594",
  stone: "#8f959e",
  stoneWash: "#c9ccd0",
  sea: "#9fb4c4",
  paper: "var(--te-birch-50, #f7f5f0)",
};

export interface Scene { viewBox: string; svg: string; label: string }

let uid = 0;
/** Shared defs: a paper-grain wobble for ink and a bleeding edge for watercolour. */
function defs(id: string) {
  return `<defs>
  <filter id="${id}-ink" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="${(uid * 7) % 97}"/><feDisplacementMap in="SourceGraphic" scale="2.2"/></filter>
  <filter id="${id}-wash" x="-15%" y="-15%" width="130%" height="130%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" seed="${(uid * 13) % 89}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="8" result="d"/><feGaussianBlur in="d" stdDeviation="0.8" result="b"/><feMorphology in="b" operator="erode" radius="1.6" result="e"/><feComposite in="b" in2="e" operator="out" result="edge"/><feMerge><feMergeNode in="b"/><feMergeNode in="edge"/></feMerge></filter>
</defs>`;
}
const ink = (d: string, color = C.ink, w = 1.15, extra = "") => `<path class="ink" pathLength="1" d="${d}" stroke="${color}" stroke-width="${w}" ${extra}/>`;
const wash = (d: string, color: string, op = 0.55, extra = "") => `<path class="wash" d="${d}" fill="${color}" fill-opacity="${op}" ${extra}/>`;
function frame(label: string, w: number, h: number, body: string, id: string) {
  return { label, viewBox: `0 0 ${w} ${h}`, svg: `${defs(id)}<g class="art-ink" filter="url(#${id}-ink)" fill="none" stroke-linecap="round" stroke-linejoin="round">${body.replace(/__WASH__/g, `url(#${id}-wash)`)}</g>` };
}
const layer = (depth: number, inner: string, extra = "") => `<g data-depth="${depth}" ${extra}>${inner}</g>`;

function grass(r: Rand, x0: number, x1: number, y: number, n: number, h = 9) {
  let d = "";
  for (let i = 0; i < n; i++) {
    const x = x0 + (x1 - x0) * r();
    const hh = h * (0.5 + r());
    d += " " + stroke(r, [[x, y], [x + jit(r, 2), y - hh * 0.6], [x + jit(r, 4), y - hh]], 0.3);
  }
  return d;
}
function sprig(r: Rand, x: number, y: number, size: number, angle: number, berries = true) {
  const a = (angle * Math.PI) / 180;
  const end: Pt = [x + Math.cos(a) * size, y + Math.sin(a) * size];
  let out = ink(stroke(r, [[x, y], [(x + end[0]) / 2 + jit(r, 3), (y + end[1]) / 2 + jit(r, 3)], end], 0.5), C.ink2, 0.9);
  for (let i = 1; i <= 5; i++) {
    const t = i / 6, px = x + (end[0] - x) * t, py = y + (end[1] - y) * t;
    const side = i % 2 ? -1 : 1;
    const L = leaf(r, px, py, size * 0.28, angle + side * (55 + jit(r, 10)), 0.55);
    out += `<g data-sway="${(0.6 + r() * 0.8).toFixed(2)}" style="transform-origin:${px.toFixed(1)}px ${py.toFixed(1)}px">${wash(L.body, C.mossWash, 0.7, `filter="__WASH__"`)}${ink(L.body, C.moss, 0.8)}</g>`;
  }
  if (berries) for (let i = 0; i < 3; i++) {
    const bx = end[0] + jit(r, 5), by = end[1] + 3 + i * 3 + jit(r, 2);
    out += `<g data-at="${(0.35 + i * 0.12).toFixed(2)}">${wash(blob(r, bx, by, 2.6, 2.6, 0.1, 8), C.clay, 0.85)}</g>`;
  }
  return out;
}

/** About: three birches and three suns. Three ways of seeing one landscape. */
export function birches(seed = 3): Scene {
  const r = rng(seed), id = `te-art-${++uid}`;
  const W = 480, H = 420, ground = 340;
  let sky = "";
  const suns: [number, number, number, string][] = [[300, 112, 46, C.ochreWash], [352, 128, 40, C.mossWash], [326, 158, 36, C.clayWash]];
  suns.forEach(([x, y, rad, col], i) => {
    sky += `<g data-at="${(0.1 + i * 0.15).toFixed(2)}">${wash(blob(r, x, y, rad, rad, 0.06, 18), col, 0.5, `filter="__WASH__"`)}${ink(circle(r, x, y, rad), C.ink2, 0.9)}</g>`;
  });
  let trees = "";
  const trunks: [number, number, number][] = [[118, 84, 20], [178, 46, 17], [236, 120, 14]];
  trunks.forEach(([x, top, w], i) => {
    const lean = jit(r, 6);
    const L: Pt[] = [[x - w / 2, ground], [x - w / 2 + lean * 0.5, (ground + top) / 2], [x - w * 0.3 + lean, top]];
    const R: Pt[] = [[x + w / 2, ground], [x + w / 2 + lean * 0.5, (ground + top) / 2], [x + w * 0.3 + lean, top]];
    trees += wash(stroke(r, [...L, ...[...R].reverse()], 0.3, true), C.paper, 1);
    trees += ink(stroke(r, L, 0.5)) + ink(stroke(r, R, 0.5));
    trees += ink(marks(r, x + lean * 0.4, top + 10, ground - 6, w, Math.round((ground - top) / 14)), C.ink, 1.3);
    // A few branches and a crown of small leaves that sway with the pointer.
    let crown = "";
    for (let b = 0; b < 4; b++) {
      const by = top + 10 + b * 22 + jit(r, 6), side = b % 2 ? 1 : -1;
      const bx = x + lean * ((by - top) / (ground - top));
      const ex = bx + side * (26 + r() * 22), ey = by - 18 - r() * 14;
      crown += ink(stroke(r, [[bx, by], [(bx + ex) / 2, by - 6], [ex, ey]], 0.4), C.ink2, 0.8);
      for (let k = 0; k < 7; k++) {
        const lx = ex + jit(r, 18), ly = ey + jit(r, 14);
        const lf = leaf(r, lx, ly, 7 + r() * 4, 60 + jit(r, 70), 0.6);
        crown += `<g data-sway="${(0.7 + r()).toFixed(2)}" style="transform-origin:${lx.toFixed(1)}px ${ly.toFixed(1)}px">${wash(lf.body, i === 1 ? C.ochreWash : C.mossWash, 0.75)}${ink(lf.body, C.moss, 0.7)}</g>`;
      }
    }
    trees += `<g data-at="${(0.05 + i * 0.1).toFixed(2)}">${crown}</g>`;
  });
  const land = ink(line(r, [24, ground], [W - 30, ground + 4], 2, 1)) + ink(grass(r, 40, W - 50, ground + 1, 46), C.moss, 0.8) + sprig(r, 380, ground + 2, 46, -62) + sprig(r, 60, ground + 2, 34, -110, false);
  const body = layer(0.55, sky) + layer(0.18, trees) + layer(0.08, land);
  return frame("Three birches under three suns", W, H, body, id);
}

/** CV seal and verification: a carved stone; each carved line gets its mark as you read. */
export function runestone(seed = 11): Scene {
  const r = rng(seed), id = `te-art-${++uid}`;
  const W = 440, H = 440, ground = 392;
  const cx = 214;
  const stoneD = stroke(r, [[cx - 92, ground], [cx - 104, 280], [cx - 86, 150], [cx - 40, 66], [cx + 18, 44], [cx + 70, 74], [cx + 98, 170], [cx + 104, 300], [cx + 88, ground]], 1.2, true);
  let stone = wash(stoneD, C.stoneWash, 0.5, `filter="__WASH__"`) + ink(stoneD, C.ink, 1.3);
  stone += `<clipPath id="${id}-st"><path d="${stoneD}"/></clipPath><g clip-path="url(#${id}-st)" opacity="0.35">${ink(hatch(r, cx + 30, 40, 90, 360, -58, 6), C.ink2, 0.6)}</g>`;
  // The carved band: a ribbon that runs up one side, over the top and down the other.
  const band: Pt[] = [[cx - 70, ground - 14], [cx - 80, 280], [cx - 64, 160], [cx - 26, 96], [cx + 18, 80], [cx + 56, 104], [cx + 76, 180], [cx + 80, 300], [cx + 66, ground - 14]];
  const inner = band.map(([x, y]) => [x + (x < cx ? 14 : -14), y + (y < 120 ? 14 : 0)] as Pt);
  stone += ink(stroke(r, band, 0.6), C.clay, 1.4) + ink(stroke(r, inner, 0.6), C.clay, 1.1);
  // The serpent's head where the band ends, as on the old carved stones.
  const [hx, hy] = band[band.length - 1];
  stone += ink(stroke(r, [[hx - 8, hy], [hx - 2, hy + 10], [hx + 12, hy + 6], [hx + 10, hy - 4], [hx - 8, hy]], 0.4), C.clay, 1.3) + ink(circle(r, hx + 4, hy + 3, 1.6, 0.1), C.clay, 1.4);
  // Rows of carved staves, each with its mark once confirmed.
  const h0 = 11;
  let lines = "";
  for (let i = 0; i < 6; i++) {
    const y = 140 + i * 36, half = 32 - Math.abs(i - 2) * 3;
    let x = cx - half;
    while (x < cx + half - 8) {
      const h = 14 + jit(r, 2);
      lines += ink(line(r, [x, y - h / 2], [x + jit(r, 1), y + h / 2], 0.4), C.ink, 1.5);
      const kind = Math.floor(r() * 4);
      if (kind === 0) lines += ink(line(r, [x, y - h / 4], [x + 6, y - h / 2 + 2], 0.3), C.ink, 1.3);
      if (kind === 1) lines += ink(line(r, [x, y], [x + 5, y - 5], 0.3), C.ink, 1.3) + ink(line(r, [x, y], [x + 5, y + 5], 0.3), C.ink, 1.3);
      if (kind === 2) lines += ink(line(r, [x - 4, y - 2], [x + 4, y + 2], 0.3), C.ink, 1.3);
      x += 9 + r() * 4;
    }
    lines += ink(line(r, [cx - half - 4, y + h0], [cx + half - 2, y + h0 + jit(r, 1)], 0.6), C.ink2, 0.7);
    const mx = cx + half + 6, my = y + 1;
    lines += `<g data-at="${(0.12 + i * 0.11).toFixed(2)}">${ink(stroke(r, [[mx, my], [mx + 5, my + 6], [mx + 15, my - 9]], 0.4), C.moss, 2)}</g>`;
  }
  // Lichen.
  let lichen = "";
  for (let i = 0; i < 9; i++) lichen += wash(blob(r, cx - 70 + r() * 150, 70 + r() * 300, 3 + r() * 5, 3 + r() * 4, 0.3, 9), C.ochreWash, 0.8);
  const land = ink(line(r, [30, ground], [W - 30, ground + 3], 2)) + ink(grass(r, 40, W - 40, ground + 1, 40, 11), C.moss, 0.8) + sprig(r, 352, ground + 2, 44, -70) + sprig(r, 70, ground + 1, 40, -112);
  return frame("A carved stone with marked lines", W, H, layer(0.12, stone + lichen + lines) + layer(0.05, land), id);
}

/** Recruitment and jobs: an archipelago. The boat follows the route as you scroll. */
export function archipelago(seed = 21): Scene {
  const r = rng(seed), id = `te-art-${++uid}`;
  const W = 520, H = 380;
  let sea = "";
  for (let i = 0; i < 14; i++) {
    const y = 150 + i * 16 + jit(r, 3), x = 20 + r() * 380, l = 30 + r() * 90;
    sea += ink(line(r, [x, y], [x + l, y + jit(r, 1)], 0.8), C.sea, 1.1);
  }
  const islands: [number, number, number, number][] = [[100, 196, 78, 26], [300, 168, 56, 18], [436, 262, 70, 26], [208, 304, 50, 16]];
  let isl = "";
  islands.forEach(([x, y, rx, ry], i) => {
    const d = blob(r, x, y, rx, ry, 0.22, 16);
    isl += wash(d, i % 2 ? C.mossWash : C.stoneWash, 0.75, `filter="__WASH__"`) + ink(d, C.ink, 1.1);
    isl += `<clipPath id="${id}-i${i}"><path d="${d}"/></clipPath><g clip-path="url(#${id}-i${i})" opacity="0.4">${ink(hatch(r, x - rx, y - ry, rx * 2, ry * 2, -30, 5), C.ink2, 0.6)}</g>`;
    // Pines on the larger islands.
    for (let t = 0; t < (rx > 60 ? 4 : 2); t++) {
      const tx = x - rx * 0.4 + t * (rx * 0.3) + jit(r, 4), ty = y - ry * 0.4;
      const h = 26 + r() * 16;
      let fir = ink(line(r, [tx, ty + 3], [tx, ty - h], 0.3), C.ink2, 0.9);
      for (let k = 0; k < 4; k++) {
        const yy = ty - h * (0.15 + k * 0.22), ww = 8 * (1 - k * 0.2);
        fir += ink(stroke(r, [[tx - ww, yy + 3], [tx, yy - 5], [tx + ww, yy + 3]], 0.3), C.moss, 1.1);
      }
      isl += wash(stroke(r, [[tx - 8, ty], [tx, ty - h - 2], [tx + 8, ty]], 0.4, true), C.mossWash, 0.6) + fir;
    }
  });
  // A falu-red cabin on the first island, and a lighthouse on the far one.
  const hx = 70, hy = 186;
  const cabin = stroke(r, [[hx, hy], [hx, hy - 12], [hx + 9, hy - 20], [hx + 18, hy - 12], [hx + 18, hy]], 0.3, true);
  isl += wash(cabin, C.clay, 0.9) + ink(cabin, C.ink, 1) + ink(line(r, [hx + 7, hy], [hx + 7, hy - 6], 0.2), C.paper, 1.4);
  const lx = 452, ly = 246;
  const tower = stroke(r, [[lx - 6, ly], [lx - 4, ly - 38], [lx + 4, ly - 38], [lx + 6, ly]], 0.3, true);
  isl += wash(tower, C.paper, 1) + ink(tower) + ink(line(r, [lx - 5, ly - 14], [lx + 5, ly - 14], 0.3), C.clay, 3) + ink(line(r, [lx - 4.5, ly - 28], [lx + 4.5, ly - 28], 0.3), C.clay, 3);
  isl += `<g data-at="0.85">${wash(blob(r, lx, ly - 44, 9, 7, 0.1, 10), C.ochreWash, 0.9)}${ink(circle(r, lx, ly - 44, 4), C.ochre, 1)}</g>`;
  // The route and the boat.
  const route: Pt[] = [[34, 268], [120, 252], [196, 226], [250, 236], [330, 220], [386, 236], [420, 222]];
  const routeD = stroke(r, route, 1);
  const path = `<path d="${routeD}" stroke="${C.ink2}" stroke-width="1.1" stroke-dasharray="2 6" data-route/>`;
  const boat = `<g data-rider>${ink(stroke(r, [[-11, -2], [-8, 4], [8, 4], [12, -2]], 0.3, true), C.ink, 1.2)}${wash(stroke(r, [[-1, -3], [-1, -20], [9, -4]], 0.3, true), C.paper, 1)}${ink(stroke(r, [[-1, -3], [-1, -20], [9, -4]], 0.3, true), C.ink, 1)}</g>`;
  let gulls = "";
  for (let i = 0; i < 3; i++) {
    const gx = 160 + i * 70 + jit(r, 20), gy = 60 + jit(r, 20), s = 6 + r() * 3;
    gulls += ink(stroke(r, [[gx - s, gy], [gx - s / 3, gy - s / 2], [gx, gy], [gx + s / 3, gy - s / 2], [gx + s, gy]], 0.3), C.ink2, 1);
  }
  const sun = `<g data-at="0.05">${wash(blob(r, 400, 78, 34, 34, 0.05, 18), C.ochreWash, 0.55, `filter="__WASH__"`)}</g>`;
  return frame("An archipelago with a boat on its route", W, H, layer(0.5, sun + gulls) + layer(0.1, sea) + layer(0.2, isl + path + boat), id);
}

/** Hiring platform: a loom. Every column is a stage; the weave grows as the page is read. */
export function loom(seed = 31): Scene {
  const r = rng(seed), id = `te-art-${++uid}`;
  const W = 460, H = 420;
  const x0 = 90, x1 = 380, top = 70, bottom = 360;
  let frameD = ink(line(r, [x0 - 30, top - 10], [x1 + 30, top - 10], 1.2, 2), C.ink, 1.6) + ink(line(r, [x0 - 30, bottom + 14], [x1 + 30, bottom + 14], 1.2, 2), C.ink, 1.6);
  frameD += ink(line(r, [x0 - 22, top - 26], [x0 - 22, bottom + 30], 1)) + ink(line(r, [x1 + 22, top - 26], [x1 + 22, bottom + 30], 1));
  let warp = "";
  const N = 16;
  for (let i = 0; i < N; i++) {
    const x = x0 + ((x1 - x0) * i) / (N - 1);
    warp += ink(line(r, [x, top - 8], [x, bottom + 12], 0.7), C.ink2, 0.8);
  }
  const colours = [C.moss, C.ochre, C.clay, C.ink, C.moss, C.ochre];
  const washes = [C.mossWash, C.ochreWash, C.clayWash, C.stoneWash, C.mossWash, C.ochreWash];
  let weft = "";
  const rows = 22;
  for (let j = 0; j < rows; j++) {
    const y = bottom - 4 - j * 11.5;
    const band = Math.floor(j / 4) % colours.length;
    let d = "";
    for (let i = 0; i < N - 1; i++) {
      const xa = x0 + ((x1 - x0) * i) / (N - 1), xb = x0 + ((x1 - x0) * (i + 1)) / (N - 1);
      const over = (i + j) % 2 === 0;
      d += " " + stroke(r, [[xa + 1, y], [(xa + xb) / 2, y + (over ? -2.2 : 2.2)], [xb - 1, y]], 0.25);
    }
    const strip = blob(r, (x0 + x1) / 2, y, (x1 - x0) / 2 + 2, 4.6, 0.04, 16);
    weft += `<g data-at="${(j / rows * 0.9).toFixed(3)}">${wash(strip, washes[band], 0.55)}${ink(d, colours[band], 1.4)}</g>`;
  }
  // The shuttle, resting on the newest row.
  const sh = stroke(r, [[-20, 0], [-10, -5], [10, -5], [20, 0], [10, 5], [-10, 5]], 0.3, true);
  const shuttle = `<g data-shuttle data-rows="${rows}" data-top="${bottom - 4 - (rows - 1) * 11.5}" data-bottom="${bottom - 4}">${wash(sh, C.ochreWash, 0.9)}${ink(sh, C.ink, 1.1)}</g>`;
  return frame("A loom with a half-woven band", W, H, layer(0.08, frameD + warp) + layer(0.14, weft + shuttle), id);
}

/** Trust and verification: a sunstone splits one ray of light into three. */
export function sunstone(seed = 41): Scene {
  const r = rng(seed), id = `te-art-${++uid}`;
  const W = 460, H = 380;
  const sx = 70, sy = 70;
  let sun = wash(blob(r, sx, sy, 32, 32, 0.05, 18), C.ochreWash, 0.6, `filter="__WASH__"`) + ink(circle(r, sx, sy, 24), C.ochre, 1.1);
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + 0.2;
    sun += ink(line(r, [sx + Math.cos(a) * 32, sy + Math.sin(a) * 32], [sx + Math.cos(a) * 44, sy + Math.sin(a) * 44], 0.4), C.ochre, 1);
  }
  const cx = 220, cy = 196;
  const crystal = stroke(r, [[cx - 50, cy + 10], [cx - 16, cy - 46], [cx + 46, cy - 30], [cx + 54, cy + 22], [cx + 8, cy + 52]], 0.6, true);
  let stone = wash(crystal, "#d5e2ea", 0.9, `filter="__WASH__"`) + ink(crystal, C.ink, 1.3);
  stone += ink(line(r, [cx - 16, cy - 46], [cx + 8, cy + 52], 0.6), C.ink2, 0.8) + ink(line(r, [cx - 50, cy + 10], [cx + 46, cy - 30], 0.6), C.ink2, 0.8);
  stone += `<clipPath id="${id}-c"><path d="${crystal}"/></clipPath><g clip-path="url(#${id}-c)" opacity="0.35">${ink(hatch(r, cx - 50, cy - 50, 110, 110, 30, 6), C.ink2, 0.6)}</g>`;
  const beam = ink(line(r, [sx + 30, sy + 26], [cx - 28, cy - 16], 0.8), C.ochre, 1.6);
  const outs: [number, number, string, string][] = [[408, 110, C.moss, C.mossWash], [418, 208, C.ochre, C.ochreWash], [400, 300, C.clay, C.clayWash]];
  let rays = "";
  outs.forEach(([x, y, c, w], i) => {
    rays += `<g data-at="${(0.15 + i * 0.18).toFixed(2)}">${ink(line(r, [cx + 46, cy - 4 + (i - 1) * 10], [x - 22, y], 0.8), c, 1.4)}${wash(blob(r, x, y, 18, 18, 0.06, 14), w, 0.65, `filter="__WASH__"`)}${ink(circle(r, x, y, 15), c, 1.1)}</g>`;
  });
  const ground = ink(line(r, [30, 352], [W - 30, 356], 2)) + ink(grass(r, 40, W - 40, 353, 30), C.moss, 0.8);
  return frame("A sunstone splitting one ray into three", W, H, layer(0.45, sun) + layer(0.15, beam + stone + rays) + layer(0.05, ground), id);
}

/** Home: three circles rising over a still lake. One standard, three views. */
export function lake(seed = 51): Scene {
  const r = rng(seed), id = `te-art-${++uid}`;
  const W = 480, H = 400, horizon = 230;
  let sky = "";
  const cs: [number, number, number, string, string][] = [[180, 150, 48, C.ochreWash, C.ochre], [240, 128, 48, C.mossWash, C.moss], [300, 150, 48, C.clayWash, C.clay]];
  cs.forEach(([x, y, rad, w, c], i) => {
    sky += `<g data-at="${(0.05 + i * 0.2).toFixed(2)}">${wash(blob(r, x, y, rad, rad, 0.05, 18), w, 0.45, `filter="__WASH__"`)}${ink(circle(r, x, y, rad), c, 1.1)}</g>`;
  });
  let water = ink(line(r, [24, horizon], [W - 24, horizon + 2], 1.5, 2), C.ink, 1.2);
  cs.forEach(([x, , rad, w], i) => {
    for (let k = 0; k < 6; k++) {
      const y = horizon + 14 + k * 13, half = rad * (1 - k * 0.12) * (0.8 + r() * 0.3);
      water += `<g data-at="${(0.2 + i * 0.2 + k * 0.03).toFixed(2)}">${ink(line(r, [x - half, y], [x + half, y + jit(r, 1)], 0.8), i === 0 ? C.ochre : i === 1 ? C.moss : C.clay, 1)}</g>`;
    }
    void w;
  });
  for (let i = 0; i < 10; i++) {
    const y = horizon + 20 + r() * 130, x = 20 + r() * 420, l = 20 + r() * 60;
    water += ink(line(r, [x, y], [x + l, y], 0.6), C.sea, 1);
  }
  // A birch shore on the left.
  let shore = "";
  const hill = stroke(r, [[24, horizon], [60, horizon - 22], [110, horizon - 30], [150, horizon - 8], [170, horizon]], 0.8);
  shore += wash(`${hill} L24 ${horizon} Z`, C.mossWash, 0.7, `filter="__WASH__"`) + ink(hill, C.moss, 1.1);
  for (let t = 0; t < 5; t++) {
    const x = 50 + t * 22 + jit(r, 5), h = 34 + r() * 22, base = horizon - 12 - Math.sin((t / 4) * Math.PI) * 16;
    shore += ink(line(r, [x, base], [x + jit(r, 2), base - h], 0.4), C.ink2, 1.2);
    shore += ink(marks(r, x, base - h + 4, base - 4, 4, 4), C.ink, 1);
    for (let k = 0; k < 5; k++) {
      const lx = x + jit(r, 10), ly = base - h + jit(r, 8);
      const lf = leaf(r, lx, ly, 6, 70 + jit(r, 70), 0.6);
      shore += `<g data-sway="${(0.8 + r()).toFixed(2)}" style="transform-origin:${lx.toFixed(1)}px ${ly.toFixed(1)}px">${wash(lf.body, C.mossWash, 0.8)}${ink(lf.body, C.moss, 0.7)}</g>`;
    }
  }
  return frame("Three suns over a still lake", W, H, layer(0.5, sky) + layer(0.1, water) + layer(0.22, shore), id);
}

/** Resources: an open book with a pressed birch leaf. */
export function book(seed = 61): Scene {
  const r = rng(seed), id = `te-art-${++uid}`;
  const W = 440, H = 340, cx = 220;
  const left = stroke(r, [[cx, 110], [cx - 70, 94], [cx - 160, 104], [cx - 166, 260], [cx - 80, 250], [cx, 272]], 0.8, true);
  const right = stroke(r, [[cx, 110], [cx + 70, 94], [cx + 160, 104], [cx + 166, 260], [cx + 80, 250], [cx, 272]], 0.8, true);
  let b = wash(left, C.paper, 1) + wash(right, C.paper, 1) + ink(left) + ink(right);
  for (let i = 0; i < 7; i++) {
    const y = 128 + i * 17;
    b += `<g data-at="${(i * 0.08).toFixed(2)}">${ink(line(r, [cx - 140, y + 4], [cx - 22, y], 0.6), C.ink2, 0.9)}</g>`;
  }
  const L = leaf(r, cx + 50, 196, 78, -38, 0.7);
  b += `<g data-sway="0.4" style="transform-origin:${cx + 50}px 196px">${wash(L.body, C.ochreWash, 0.8, `filter="__WASH__"`)}${ink(L.body, C.ochre, 1.1)}${ink(L.rib, C.ochre, 0.9)}${ink(line(r, [cx + 50, 196], [cx + 30, 222], 0.4), C.ochre, 1)}</g>`;
  b += ink(line(r, [cx - 170, 286], [cx + 170, 290], 1.5), C.ink2, 1);
  return frame("An open book with a pressed birch leaf", W, H, layer(0.12, b), id);
}

/** Platform empty states: a woven birch-bark basket, empty, with a lingonberry sprig. */
export function basket(seed = 71): Scene {
  const r = rng(seed), id = `te-art-${++uid}`;
  const W = 220, H = 150;
  const bx = 70, by = 60, bw = 90, bh = 66;
  const body = stroke(r, [[bx, by], [bx + bw, by], [bx + bw - 8, by + bh], [bx + 8, by + bh]], 0.6, true);
  let b = wash(body, C.ochreWash, 0.7, `filter="__WASH__"`) + ink(body);
  b += `<clipPath id="${id}-b"><path d="${body}"/></clipPath><g clip-path="url(#${id}-b)">`;
  for (let i = -6; i < 12; i++) b += ink(line(r, [bx + i * 12, by], [bx + i * 12 + 50, by + bh], 0.5), C.ochre, 0.8) + ink(line(r, [bx + i * 12 + 50, by], [bx + i * 12, by + bh], 0.5), C.ochre, 0.8);
  b += `</g>` + ink(stroke(r, [[bx + 6, by], [bx + bw / 2, by - 40], [bx + bw - 6, by]], 0.6), C.ink, 1.3);
  b += sprig(r, 176, 126, 30, -120);
  b += ink(line(r, [24, 127], [200, 128], 1), C.ink2, 1);
  return frame("An empty birch-bark basket", W, H, layer(0.1, b), id);
}


/** People: fika. Three cups and a cardamom bun on a wooden table; the steam follows the pointer. */
export function fika(seed = 81): Scene {
  const r = rng(seed), id = `te-art-${++uid}`;
  const W = 460, H = 340, table = 250;
  let t = wash(stroke(r, [[30, table], [430, table - 4], [440, table + 22], [22, table + 26]], 0.6, true), C.ochreWash, 0.55, `filter="__WASH__"`);
  t += ink(line(r, [26, table], [434, table - 4], 1.2, 2), C.ink, 1.3) + ink(line(r, [22, table + 24], [440, table + 20], 1.2), C.ink2, 1);
  for (let i = 0; i < 6; i++) { const x = 40 + r() * 360; t += ink(line(r, [x, table + 6 + r() * 12], [x + 30 + r() * 50, table + 6 + r() * 12], 0.6), C.ochre, 0.7); }
  t += ink(line(r, [60, table + 24], [64, 320], 0.6), C.ink2, 1.2) + ink(line(r, [400, table + 22], [396, 320], 0.6), C.ink2, 1.2);
  const cups: [number, string, string][] = [[130, C.moss, C.mossWash], [228, C.clay, C.clayWash], [318, C.ink2, C.stoneWash]];
  let cupsD = "";
  cups.forEach(([x, c, w], i) => {
    const y = table - 6 - (i === 1 ? 4 : 0);
    const body = stroke(r, [[x - 24, y - 52], [x - 22, y - 10], [x - 12, y], [x + 12, y], [x + 22, y - 10], [x + 24, y - 52]], 0.5);
    cupsD += wash(`${body} Z`, w, 0.75, `filter="__WASH__"`) + ink(body, C.ink, 1.3) + wash(blob(r, x, y - 52, 22, 5, 0.05, 14), "#7a5a3a", 0.55) + ink(blob(r, x, y - 52, 24, 6, 0.04, 14), C.ink, 1.1);
    cupsD += ink(stroke(r, [[x + 23, y - 42], [x + 36, y - 40], [x + 36, y - 22], [x + 21, y - 20]], 0.4), C.ink, 1.2);
    cupsD += ink(line(r, [x - 34, y + 2], [x + 34, y + 2], 0.6), C.ink2, 1);
    // A simple folk pattern band on each cup.
    for (let k = -2; k <= 2; k++) cupsD += ink(stroke(r, [[x + k * 8 - 3, y - 34], [x + k * 8, y - 38], [x + k * 8 + 3, y - 34]], 0.2), c, 1);
    let steam = "";
    for (let k = 0; k < 2; k++) {
      const sx = x - 6 + k * 12;
      steam += `<g data-sway="${(1.2 + r()).toFixed(2)}" style="transform-origin:${sx}px ${y - 60}px">${ink(stroke(r, [[sx, y - 62], [sx - 5, y - 78], [sx + 4, y - 94], [sx - 3, y - 112]], 0.6), C.stone, 1)}</g>`;
    }
    cupsD += `<g data-at="${(0.2 + i * 0.15).toFixed(2)}">${steam}</g>`;
  });
  // Cardamom bun: a knot of dough on a small plate.
  const bx = 380, by = table - 12;
  let bun = ink(blob(r, bx, by + 6, 30, 7, 0.05, 14), C.ink2, 1) + wash(blob(r, bx, by - 6, 20, 13, 0.15, 12), C.ochreWash, 0.9, `filter="__WASH__"`);
  bun += ink(stroke(r, [[bx - 16, by - 2], [bx - 8, by - 16], [bx + 4, by - 8], [bx - 4, by - 2], [bx + 10, by - 16], [bx + 18, by - 4]], 0.5), C.ochre, 1.3);
  for (let i = 0; i < 7; i++) bun += wash(blob(r, bx - 12 + r() * 24, by - 14 + r() * 10, 1.2, 1.2, 0.1, 6), C.paper, 1);
  const lamp = ink(line(r, [230, 0], [230, 46], 0.4), C.ink2, 1) + ink(stroke(r, [[200, 72], [212, 48], [248, 48], [260, 72]], 0.5, true), C.ink, 1.2) + `<g data-at="0.5">${wash(blob(r, 230, 84, 26, 10, 0.2, 12), C.ochreWash, 0.7, `filter="__WASH__"`)}</g>`;
  return frame("Fika: three cups and a bun on a table", W, H, layer(0.35, lamp) + layer(0.08, t) + layer(0.15, cupsD + bun), id);
}

/** Search: a wooden rowing boat moored at a jetty, ripples drifting with the pointer. */
export function jetty(seed = 91): Scene {
  const r = rng(seed), id = `te-art-${++uid}`;
  const W = 460, H = 320, water = 200;
  let w = "";
  for (let i = 0; i < 12; i++) { const y = water + 10 + i * 9 + jit(r, 2), x = 20 + r() * 360, l = 30 + r() * 80; w += ink(line(r, [x, y], [x + l, y], 0.6), C.sea, 1); }
  let j = "";
  const deck = stroke(r, [[20, water - 30], [250, water - 34], [250, water - 24], [20, water - 20]], 0.5, true);
  j += wash(deck, C.ochreWash, 0.7, `filter="__WASH__"`) + ink(deck, C.ink, 1.2);
  for (let x = 30; x < 250; x += 22) j += ink(line(r, [x, water - 31], [x + jit(r, 1), water - 21], 0.3), C.ochre, 0.9);
  for (const x of [40, 130, 230]) j += ink(line(r, [x, water - 20], [x + jit(r, 2), water + 30], 0.6), C.ink, 1.6) + ink(line(r, [x - 6, water + 2], [x + 6, water + 2], 0.4), C.sea, 1);
  const bx = 330, by = water + 14;
  const hull = stroke(r, [[bx - 70, by - 18], [bx - 50, by + 6], [bx + 50, by + 6], [bx + 76, by - 20]], 0.5);
  let boat = wash(`${hull} Z`, C.clay, 0.75, `filter="__WASH__"`) + ink(hull, C.ink, 1.4) + ink(line(r, [bx - 70, by - 18], [bx + 76, by - 20], 0.5), C.ink, 1.2);
  for (let k = 0; k < 3; k++) boat += ink(line(r, [bx - 54 + k * 6, by - 8 + k * 4], [bx + 58 - k * 6, by - 9 + k * 4], 0.4), C.paper, 1);
  boat += ink(line(r, [bx - 20, by - 26], [bx + 60, by + 12], 0.4), C.ochre, 1.3) + ink(line(r, [bx - 62, by - 16], [240, water - 26], 0.5), C.ink2, 0.8);
  const rocking = `<g data-sway="0.5" style="transform-origin:${bx}px ${by}px">${boat}</g>`;
  let reeds = "";
  for (let i = 0; i < 9; i++) { const x = 400 + i * 6 + jit(r, 3), h = 30 + r() * 30; reeds += `<g data-sway="${(0.8 + r()).toFixed(2)}" style="transform-origin:${x}px ${water + 4}px">${ink(stroke(r, [[x, water + 4], [x + jit(r, 3), water - h / 2], [x + jit(r, 6), water - h]], 0.3), C.moss, 1.1)}</g>`; }
  const birds = ink(stroke(r, [[300, 60], [308, 54], [314, 60], [320, 54], [328, 60]], 0.3), C.ink2, 1);
  return frame("A rowing boat at a wooden jetty", W, H, layer(0.45, birds) + layer(0.08, w) + layer(0.16, j + rocking + reeds), id);
}

export const SCENES = { birches, runestone, archipelago, loom, sunstone, lake, book, basket, fika, jetty } as const;
export type SceneName = keyof typeof SCENES;
