/**
 * Nordic cities in pencil, for faint watermarks behind public pages. Each drawing is built from
 * seeded hand-drawn strokes (sketch.ts), so it looks drawn by hand and is identical on every render.
 * Buildings only, as seen from public places. No sculptures or other artworks.
 * Every stroke has pathLength=1, so the watermark script can draw it in line by line.
 */
import { rng, line, stroke, circle, jit, type Pt, type Rand } from "./sketch";

export interface CityScene { id: string; city: string; place: string; viewBox: string; svg: string }

const W = 600, H = 340, G = 296; // canvas and ground line

class Pen {
  parts: string[] = [];
  constructor(public r: Rand) {}
  private push(d: string, w = 1) { if (d) this.parts.push(`<path pathLength="1" d="${d}"${w !== 1 ? ` stroke-width="${w}"` : ""}/>`); }
  l(a: Pt, b: Pt, w = 1) { this.push(line(this.r, a, b, 0.7), w); }
  poly(pts: Pt[], closed = false, w = 1) {
    let d = "";
    for (let i = 0; i < pts.length - 1; i++) d += line(this.r, pts[i], pts[i + 1], 0.6) + " ";
    if (closed) d += line(this.r, pts[pts.length - 1], pts[0], 0.6);
    this.push(d.trim(), w);
  }
  rect(x: number, y: number, w: number, h: number, sw = 1) { this.poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], true, sw); }
  curve(pts: Pt[], w = 1) { this.push(stroke(this.r, pts, 0.5), w); }
  circ(cx: number, cy: number, rad: number, w = 1) { this.push(circle(this.r, cx, cy, rad, 0.03), w); }
  /** A grid of small windows. */
  windows(x: number, y: number, w: number, h: number, cols: number, rows: number, ww = 0.42, wh = 0.5, arched = false) {
    const cw = w / cols, rh = h / rows;
    for (let c = 0; c < cols; c++) for (let rr = 0; rr < rows; rr++) {
      const wx = x + c * cw + (cw * (1 - ww)) / 2, wy = y + rr * rh + (rh * (1 - wh)) / 2, wwid = cw * ww, whei = rh * wh;
      if (arched) this.arch(wx, wy, wwid, whei, 0.8);
      else this.rect(wx + jit(this.r, 0.3), wy + jit(this.r, 0.3), wwid, whei, 0.8);
    }
  }
  /** A window or opening with a round top. */
  arch(x: number, y: number, w: number, h: number, sw = 1) {
    const rad = w / 2, top = y + rad;
    const pts: Pt[] = [[x, y + h], [x, top]];
    for (let i = 1; i < 8; i++) { const a = Math.PI + (Math.PI * i) / 8; pts.push([x + rad + Math.cos(a) * rad, top + Math.sin(a) * rad]); }
    pts.push([x + w, top], [x + w, y + h]);
    this.curve(pts, sw);
  }
  /** Gentle water lines below the ground. */
  water(x0: number, x1: number, y0: number, rows = 4) {
    for (let i = 0; i < rows; i++) {
      const y = y0 + 8 + i * 9;
      let x = x0 + this.r() * 30;
      while (x < x1 - 20) {
        const len = 14 + this.r() * 40;
        this.curve([[x, y + jit(this.r, 1)], [x + len / 2, y + jit(this.r, 1.5)], [Math.min(x + len, x1), y + jit(this.r, 1)]], 0.7);
        x += len + 12 + this.r() * 30;
      }
    }
  }
  /** A short spire: base box, pyramid, needle. */
  spire(cx: number, base: number, w: number, h: number, needle: number) {
    this.poly([[cx - w / 2, base], [cx, base - h], [cx + w / 2, base]]);
    this.l([cx, base - h], [cx, base - h - needle], 0.8);
  }
  svg() { return this.parts.join(""); }
}

function frame(id: string, city: string, place: string, draw: (p: Pen) => void): CityScene {
  const p = new Pen(rng(id.split("").reduce((a, c) => a * 31 + c.charCodeAt(0), 7)));
  draw(p);
  return { id, city, place, viewBox: `0 0 ${W} ${H}`, svg: p.svg() };
}

/** Stockholm City Hall from the water: long brick hall, tall square tower with its three crowns. */
const stadshuset = frame("stadshuset", "Stockholm", "City Hall", (p) => {
  p.l([40, G], [560, G]);
  // main hall
  p.rect(110, 196, 270, 100);
  p.l([110, 196], [120, 186]); p.l([120, 186], [372, 186]); p.l([372, 186], [380, 196]);
  for (let i = 0; i < 9; i++) p.arch(124 + i * 28, 252, 16, 44, 0.9);
  p.windows(118, 202, 254, 40, 12, 1, 0.35, 0.6, true);
  // small corner tower on the left with a little dome
  p.rect(84, 176, 30, 120);
  p.curve([[84, 176], [92, 160], [99, 154], [106, 160], [114, 176]]);
  p.l([99, 154], [99, 142], 0.8);
  p.windows(88, 186, 22, 60, 1, 3, 0.4, 0.5, true);
  // the tower
  p.rect(388, 74, 54, 222);
  p.windows(394, 92, 42, 170, 2, 7, 0.32, 0.55, true);
  p.rect(384, 66, 62, 8, 0.9);
  // lantern
  p.rect(400, 36, 30, 30);
  p.windows(402, 38, 26, 26, 3, 1, 0.45, 0.7, true);
  p.poly([[396, 36], [415, 22], [434, 36]]);
  p.l([415, 22], [415, 12], 0.8);
  // three crowns
  for (const [x, y] of [[409, 9], [421, 9], [415, 3]] as Pt[]) p.poly([[x - 4, y + 3], [x - 4, y - 1], [x - 2, y + 1], [x, y - 2], [x + 2, y + 1], [x + 4, y - 1], [x + 4, y + 3]], true, 0.7);
  // wing to the right
  p.rect(442, 220, 90, 76);
  p.poly([[442, 220], [487, 200], [532, 220]]);
  p.windows(448, 228, 80, 60, 5, 2, 0.4, 0.5, true);
  p.water(30, 570, G, 4);
  // a small boat
  p.curve([[170, 318], [176, 324], [214, 324], [222, 316]]); p.l([170, 318], [222, 316], 0.8); p.l([196, 318], [196, 300], 0.7);
});

/** Gamla stan: tall narrow merchant houses with gables, a church spire behind. */
const gamlaStan = frame("gamla-stan", "Stockholm", "Gamla stan", (p) => {
  p.l([30, G], [570, G]);
  // church tower rising behind the flat-roofed house
  p.poly([[446, 154], [446, 100], [474, 100], [474, 154]]); p.windows(450, 106, 20, 40, 1, 2, 0.4, 0.55, true); p.spire(460, 100, 28, 60, 16);
  const houses: { w: number; h: number; roof: "step" | "curve" | "tri" | "flat" }[] = [
    { w: 64, h: 150, roof: "tri" }, { w: 52, h: 176, roof: "step" }, { w: 70, h: 140, roof: "curve" }, { w: 48, h: 186, roof: "step" },
    { w: 66, h: 156, roof: "tri" }, { w: 58, h: 168, roof: "curve" }, { w: 72, h: 138, roof: "flat" }, { w: 54, h: 172, roof: "tri" },
  ];
  let x = 66;
  for (const h of houses) {
    const top = G - h.h;
    p.l([x, G], [x, top]); p.l([x + h.w, G], [x + h.w, top]);
    if (h.roof === "tri") p.poly([[x, top], [x + h.w / 2, top - 30], [x + h.w, top]]);
    else if (h.roof === "flat") { p.l([x, top], [x + h.w, top]); p.l([x - 3, top - 4], [x + h.w + 3, top - 4], 0.8); }
    else if (h.roof === "step") {
      const s = h.w / 6, pts: Pt[] = [[x, top]];
      for (let i = 0; i < 3; i++) pts.push([x + s * i, top - 10 * (i + 1)], [x + s * (i + 1), top - 10 * (i + 1)]);
      for (let i = 2; i >= 0; i--) pts.push([x + h.w - s * (i + 1), top - 10 * (i + 1)], [x + h.w - s * i, top - 10 * (i + 1)]);
      pts.push([x + h.w, top]); p.poly(pts);
    } else p.curve([[x, top], [x + h.w * 0.12, top - 10], [x + h.w * 0.3, top - 14], [x + h.w * 0.38, top - 30], [x + h.w / 2, top - 36], [x + h.w * 0.62, top - 30], [x + h.w * 0.7, top - 14], [x + h.w * 0.88, top - 10], [x + h.w, top]]);
    const rows = Math.floor((h.h - 40) / 26);
    p.windows(x + 4, top + 12, h.w - 8, rows * 26, Math.max(2, Math.round(h.w / 22)), rows, 0.42, 0.55);
    p.arch(x + h.w / 2 - 7, G - 30, 14, 30, 0.9);
    x += h.w;
  }
  // cobbles
  for (let i = 0; i < 26; i++) { const cx = 40 + p.r() * 520, cy = G + 10 + p.r() * 28; p.curve([[cx, cy], [cx + 5, cy - 1], [cx + 9, cy]], 0.6); }
});

/** Copenhagen, Nyhavn: a row of gabled canal houses, boats with masts. */
const nyhavn = frame("nyhavn", "Copenhagen", "Nyhavn", (p) => {
  p.l([20, 250], [580, 250]);
  let x = 30;
  const widths = [62, 54, 70, 58, 66, 52, 74, 60];
  widths.forEach((w, i) => {
    const h = 110 + ((i * 37) % 50), top = 250 - h;
    p.l([x, 250], [x, top]); p.l([x + w, 250], [x + w, top]);
    if (i % 3 === 0) p.poly([[x, top], [x + w / 2, top - 26], [x + w, top]]);
    else if (i % 3 === 1) { p.l([x, top], [x + w, top]); p.poly([[x + w * 0.3, top], [x + w * 0.3, top - 16], [x + w * 0.7, top - 16], [x + w * 0.7, top]], false, 0.9); }
    else p.poly([[x - 2, top], [x + w * 0.2, top - 20], [x + w * 0.8, top - 20], [x + w + 2, top]]);
    p.windows(x + 4, top + 10, w - 8, h - 40, Math.max(2, Math.round(w / 20)), Math.floor((h - 40) / 22), 0.45, 0.55);
    p.rect(x + w / 2 - 6, 230, 12, 20, 0.8);
    x += w + 2;
  });
  // quay edge and canal
  p.l([20, 258], [580, 258], 0.9);
  p.water(20, 580, 262, 4);
  // boats: hull, mast, rigging
  for (const [bx, len, mast] of [[70, 110, 120], [250, 90, 96], [400, 130, 140]] as [number, number, number][]) {
    p.curve([[bx, 272], [bx + 8, 286], [bx + len - 10, 286], [bx + len, 270]]); p.l([bx, 272], [bx + len, 270], 0.8);
    const mx = bx + len * 0.45;
    p.l([mx, 271], [mx, 271 - mast]);
    p.l([mx, 271 - mast], [bx + 4, 272], 0.6); p.l([mx, 271 - mast], [bx + len - 4, 270], 0.6);
    p.l([mx - 18, 271 - mast * 0.6], [mx + 18, 271 - mast * 0.6], 0.7);
  }
});

/** Oslo Opera House: white planes sloping into the fjord, the fly tower, the glass front. */
const operaen = frame("operaen", "Oslo", "The Opera House", (p) => {
  p.l([20, G], [580, G]);
  // the sloping roof planes, walkable from the water
  p.poly([[40, G], [250, 196], [520, 196], [560, G]]);
  p.l([120, 258], [470, 258], 0.6);
  for (let i = 0; i < 9; i++) p.l([60 + i * 22, G - i * 2], [250 + i * 6, 196 + i * 1], 0.5);
  // glass front
  p.poly([[300, 196], [300, 150], [470, 150], [470, 196]]);
  for (let i = 1; i < 9; i++) p.l([300 + i * 19, 150], [300 + i * 19, 196], 0.6);
  p.l([300, 172], [470, 172], 0.6);
  // fly tower with vertical cladding
  p.rect(360, 92, 92, 58);
  for (let i = 1; i < 10; i++) p.l([360 + i * 9.2, 92], [360 + i * 9.2, 150], 0.5);
  // people on the roof
  for (const [x, y] of [[180, 228], [196, 224], [272, 202], [410, 198], [430, 199]] as Pt[]) { p.l([x, y], [x, y - 9], 0.8); p.circ(x, y - 11, 1.6, 0.7); }
  // city behind
  p.poly([[480, 196], [480, 130], [510, 130], [510, 196]], false, 0.7); p.windows(482, 136, 26, 54, 2, 4, 0.4, 0.5);
  p.poly([[520, 196], [520, 110], [548, 110], [548, 196]], false, 0.7); p.windows(522, 116, 24, 74, 2, 5, 0.4, 0.5);
  p.water(20, 580, G, 4);
});

/** Helsinki Cathedral above its wide steps: columns, pediment, the green dome and four small ones. */
const tuomiokirkko = frame("tuomiokirkko", "Helsinki", "Cathedral", (p) => {
  // steps
  for (let i = 0; i < 9; i++) p.l([110 - i * 10, 252 + i * 5], [490 + i * 10, 252 + i * 5], 0.8);
  // body
  p.rect(170, 160, 260, 92);
  // portico: columns and pediment
  p.poly([[230, 160], [300, 126], [370, 160]], true);
  for (let i = 0; i < 6; i++) { const cx = 236 + i * 25.6; p.l([cx, 162], [cx, 250], 0.9); p.l([cx + 7, 162], [cx + 7, 250], 0.6); }
  p.l([226, 166], [374, 166], 0.8);
  p.windows(176, 178, 50, 60, 2, 1, 0.4, 0.6, true); p.windows(374, 178, 50, 60, 2, 1, 0.4, 0.6, true);
  // drum and dome
  p.rect(256, 96, 88, 40);
  for (let i = 0; i < 8; i++) p.l([262 + i * 11, 100], [262 + i * 11, 132], 0.6);
  p.curve([[250, 96], [258, 70], [280, 54], [300, 50], [320, 54], [342, 70], [350, 96]]);
  p.l([250, 96], [350, 96], 0.8);
  p.rect(293, 34, 14, 16, 0.8); p.curve([[293, 34], [300, 26], [307, 34]], 0.8); p.l([300, 26], [300, 16], 0.8);
  // four small domes on the corners
  for (const cx of [186, 414]) for (const dy of [0, 1]) {
    const x = cx + (dy ? (cx < 300 ? 22 : -22) : 0), base = 160 - dy * 6;
    p.rect(x - 9, base - 18, 18, 18, 0.8); p.curve([[x - 10, base - 18], [x - 6, base - 28], [x, base - 31], [x + 6, base - 28], [x + 10, base - 18]], 0.8); p.l([x, base - 31], [x, base - 37], 0.7);
  }
});

/** Bergen, Bryggen: the wooden wharf houses, steep gables, the mountain behind. */
const bryggen = frame("bryggen", "Bergen", "Bryggen", (p) => {
  // Fløyen behind, with a few trees
  p.curve([[10, 150], [90, 100], [180, 70], [280, 56], [380, 76], [470, 110], [590, 140]], 0.8);
  for (let i = 0; i < 18; i++) { const x = 30 + p.r() * 540, y = 120 + p.r() * 40 - Math.abs(x - 290) * -0.05; p.poly([[x - 4, y], [x, y - 12], [x + 4, y]], false, 0.6); }
  p.l([20, G], [580, G]);
  let x = 40;
  for (let i = 0; i < 9; i++) {
    const w = 52 + (i % 3) * 6, h = 96 + ((i * 29) % 30), top = G - h;
    p.l([x, G], [x, top]); p.l([x + w, G], [x + w, top]);
    p.poly([[x - 3, top], [x + w / 2, top - w * 0.75], [x + w + 3, top]]);
    for (let k = 1; k < 6; k++) p.l([x + (w * k) / 6, top + 4], [x + (w * k) / 6, G - 2], 0.4);
    p.windows(x + 6, top + 8, w - 12, h - 44, 2, Math.floor((h - 44) / 22), 0.42, 0.5);
    p.rect(x + w / 2 - 7, G - 26, 14, 26, 0.8);
    x += w + 4;
  }
  p.water(20, 580, G, 4);
});

/** Gothenburg: the fish market hall shaped like a church, and a shipyard crane across the river. */
const feskekorka = frame("feskekorka", "Gothenburg", "Feskekôrka", (p) => {
  p.l([20, G], [580, G]);
  // the hall
  p.rect(120, 210, 230, 86);
  p.poly([[104, 214], [235, 104], [366, 214]]);
  p.l([235, 104], [235, 96], 0.8);
  for (let i = 0; i < 5; i++) p.poly([[140 + i * 44, 280], [140 + i * 44, 238], [151 + i * 44, 222], [162 + i * 44, 238], [162 + i * 44, 280]], false, 0.9);
  p.poly([[210, 196], [235, 160], [260, 196]], true, 0.8);
  p.curve([[223, 196], [235, 176], [247, 196]], 0.7);
  // the crane
  p.l([450, G], [470, 120]); p.l([510, G], [490, 120]); p.l([470, 120], [490, 120]);
  for (let i = 0; i < 6; i++) { const y = G - i * 30; p.l([450 + i * 3.3, y], [510 - i * 3.3 - 3.3, y - 30], 0.5); }
  p.rect(462, 96, 36, 24, 0.9);
  p.l([380, 96], [580, 96]); p.l([380, 104], [580, 104], 0.8);
  for (let i = 0; i < 10; i++) p.l([380 + i * 20, 104], [390 + i * 20, 96], 0.5);
  p.l([400, 104], [400, 160], 0.6);
  p.water(20, 580, G, 4);
});

/** Reykjavik: the stepped tower of Hallgrímskirkja above small houses with pitched roofs. */
const hallgrims = frame("hallgrimskirkja", "Reykjavik", "Hallgrímskirkja", (p) => {
  p.l([20, G], [580, G]);
  // the stepped wings, like basalt columns
  const cx = 300;
  for (let s = 0; s < 7; s++) {
    const off = 18 + s * 16, top = 120 + s * 20;
    p.l([cx - off, top], [cx - off, G - 40]); p.l([cx + off, top], [cx + off, G - 40]);
    p.l([cx - off, top], [cx - off + 16, top], 0.8); p.l([cx + off, top], [cx + off - 16, top], 0.8);
  }
  // the tower
  p.poly([[cx - 18, 120], [cx - 18, 60], [cx, 20], [cx + 18, 60], [cx + 18, 120]]);
  p.l([cx, 20], [cx, 6], 0.8); p.l([cx - 5, 12], [cx + 5, 12], 0.7);
  p.rect(cx - 7, 70, 14, 22, 0.8); p.l([cx, 70], [cx, 92], 0.6);
  // the nave and door
  p.l([cx - 130, G - 40], [cx + 130, G - 40]);
  p.poly([[cx - 12, G - 40], [cx - 12, G - 70], [cx, G - 84], [cx + 12, G - 70], [cx + 12, G - 40]], false, 0.9);
  // small houses in front
  let x = 40;
  for (let i = 0; i < 8; i++) {
    const w = 46 + (i % 3) * 10, h = 30 + (i % 2) * 10;
    if (x + w > 560) break;
    if (x > 190 && x < 410) { x = 420; continue; }
    p.rect(x, G - h, w, h, 0.9); p.poly([[x - 3, G - h], [x + w / 2, G - h - 20], [x + w + 3, G - h]], false, 0.9);
    p.windows(x + 4, G - h + 6, w - 8, h - 12, 2, 1, 0.4, 0.5);
    x += w + 14;
  }
});

export const CITY_SCENES: CityScene[] = [stadshuset, gamlaStan, nyhavn, operaen, tuomiokirkko, bryggen, feskekorka, hallgrims];
