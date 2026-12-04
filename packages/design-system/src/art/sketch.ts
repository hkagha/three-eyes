/**
 * Pen-and-ink primitives for the Three Eyes illustrations. Every mark is drawn from a seed, so
 * a drawing is the same on every render, but no two strokes are mechanically identical: lines
 * bow a little, circles overshoot where the pen lifts, hatching drifts. Output is SVG path data.
 */
export type Pt = [number, number];

export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export type Rand = ReturnType<typeof rng>;
const f = (n: number) => Math.round(n * 10) / 10;
export const jit = (r: Rand, amt: number) => (r() - 0.5) * 2 * amt;

/** A smooth path through points (Catmull-Rom as cubic Béziers). */
export function smooth(pts: Pt[], closed = false): string {
  if (pts.length < 2) return "";
  const p = closed ? [pts[pts.length - 1], ...pts, pts[0], pts[1]] : [pts[0], ...pts, pts[pts.length - 1]];
  let d = `M${f(p[1][0])} ${f(p[1][1])}`;
  for (let i = 1; i < p.length - 2; i++) {
    const [p0, p1, p2, p3] = [p[i - 1], p[i], p[i + 1], p[i + 2]];
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return closed ? d + " Z" : d;
}

/** A hand-drawn straight line: slightly bowed, ends a touch off, drawn in one or two passes. */
export function line(r: Rand, a: Pt, b: Pt, wob = 1.2, passes = 1): string {
  const out: string[] = [];
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const nx = -(b[1] - a[1]) / (len || 1), ny = (b[0] - a[0]) / (len || 1);
  for (let k = 0; k < passes; k++) {
    const bow = jit(r, wob * (0.6 + len / 300));
    const steps = Math.max(2, Math.round(len / 40));
    const pts: Pt[] = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps, s = Math.sin(Math.PI * t) * bow;
      pts.push([a[0] + (b[0] - a[0]) * t + nx * s + jit(r, wob * 0.25), a[1] + (b[1] - a[1]) * t + ny * s + jit(r, wob * 0.25)]);
    }
    pts[0] = [a[0] + jit(r, wob), a[1] + jit(r, wob)];
    out.push(smooth(pts));
  }
  return out.join(" ");
}

/** A freehand path through points, with tremor. */
export function stroke(r: Rand, pts: Pt[], wob = 1, closed = false): string {
  return smooth(pts.map(([x, y]) => [x + jit(r, wob), y + jit(r, wob)] as Pt), closed);
}

/** A circle as a pen draws it: starts somewhere, goes round a little more than once, never closes perfectly. */
export function circle(r: Rand, cx: number, cy: number, rad: number, wob = 0.04, turns = 1.08): string {
  const start = r() * Math.PI * 2;
  const n = Math.max(10, Math.round(rad / 4));
  const pts: Pt[] = [];
  const total = Math.round(n * turns);
  const ex = 1 + jit(r, wob), ey = 1 + jit(r, wob);
  for (let i = 0; i <= total; i++) {
    const t = start + (i / n) * Math.PI * 2;
    const k = 1 + jit(r, wob * 0.35) + (i / total) * jit(r, wob * 0.5);
    pts.push([cx + Math.cos(t) * rad * ex * k, cy + Math.sin(t) * rad * ey * k]);
  }
  return smooth(pts);
}

/** Closed organic blob, for washes, islands and stones. */
export function blob(r: Rand, cx: number, cy: number, rx: number, ry: number, rough = 0.18, n = 14): string {
  const pts: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2;
    const k = 1 + jit(r, rough);
    pts.push([cx + Math.cos(t) * rx * k, cy + Math.sin(t) * ry * k]);
  }
  return smooth(pts, true);
}

/** Parallel hatching across a box at an angle. Clip it to a shape in SVG. */
export function hatch(r: Rand, x: number, y: number, w: number, h: number, angle = -35, gap = 5, wob = 0.6): string {
  const a = (angle * Math.PI) / 180, cos = Math.cos(a), sin = Math.sin(a);
  const cx = x + w / 2, cy = y + h / 2, R = Math.hypot(w, h) / 2;
  const out: string[] = [];
  for (let o = -R; o <= R; o += gap + jit(r, gap * 0.25)) {
    const px = cx - sin * o, py = cy + cos * o;
    out.push(line(r, [px - cos * R, py - sin * R], [px + cos * R, py + sin * R], wob));
  }
  return out.join(" ");
}

/** An almond leaf, pointing along angle (degrees), with a midrib. */
export function leaf(r: Rand, x: number, y: number, len: number, angle: number, width = 0.42): { body: string; rib: string } {
  const a = (angle * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  const w = len * width * (0.85 + r() * 0.3);
  const P = (u: number, v: number): Pt => [x + c * u - s * v, y + s * u + c * v];
  const tip = P(len, jit(r, len * 0.05));
  const body = smooth([P(0, 0), P(len * 0.35, -w / 2), tip, P(len * 0.4, w / 2)], true);
  const rib = smooth([P(len * 0.05, 0), P(len * 0.5, jit(r, 1)), P(len * 0.88, 0)]);
  return { body, rib };
}

/** Short ticks along a path segment, like the dark lenticels on a birch trunk. */
export function marks(r: Rand, x: number, y0: number, y1: number, width: number, count: number): string {
  const out: string[] = [];
  for (let i = 0; i < count; i++) {
    const y = y0 + (y1 - y0) * (i / count) + jit(r, (y1 - y0) / count / 3);
    const l = width * (0.25 + r() * 0.45);
    const side = r() > 0.5 ? 1 : -1;
    const sx = x + side * (width / 2 - l / 2) + jit(r, 1);
    out.push(line(r, [sx - l / 2, y], [sx + l / 2, y + jit(r, 1.5)], 0.6));
  }
  return out.join(" ");
}
