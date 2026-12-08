// A pen for the drawings on this site.
// Every picture is built from strokes that this file draws with a seeded, slightly unsteady hand, so a build always gives the same picture.
// Strokes are filled outlines (perfect-freehand): they start light, swell in the middle and lift off at the end, like ink.
// Layers, bottom to top: mk (marker fill, shifted off the line like a hand-coloured print), ink, dash (dotted paths), bl (blue notes), rd (red pen).
import { getStroke } from "perfect-freehand";

const r1 = (n) => Math.round(n * 10) / 10;
const TAU = Math.PI * 2;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function seedFrom(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return h >>> 0;
}
const mulberry = (a) => () => {
  a = (a + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const plen = (pts) => pts.reduce((s, p, i) => (i ? s + dist(pts[i - 1], p) : 0), 0);

// outline points -> smooth closed path, written with relative coordinates to keep the files small
function outlinePath(pts) {
  const out = [pts[0]];
  for (let i = 1; i < pts.length; i++) if (dist(out[out.length - 1], pts[i]) > 1.4) out.push(pts[i]);
  const n = out.length;
  if (n < 3) return "";
  let cx = r1(out[0][0]), cy = r1(out[0][1]);
  let d = `M${cx} ${cy}q`;
  const num = (v) => {
    const s = String(r1(v));
    return s.startsWith("0.") ? s.slice(1) : s.startsWith("-0.") ? "-" + s.slice(2) : s;
  };
  for (let i = 0; i < n; i++) {
    const a = out[i], b = out[(i + 1) % n];
    const ex = (a[0] + b[0]) / 2, ey = (a[1] + b[1]) / 2;
    const c1 = r1(a[0] - cx), c2 = r1(a[1] - cy), e1 = r1(ex - cx), e2 = r1(ey - cy);
    d += `${num(c1)} ${num(c2)} ${num(e1)} ${num(e2)} `;
    cx = r1(cx + e1);
    cy = r1(cy + e2);
  }
  return d.trim() + "z";
}

// Catmull-Rom through points
function spline(pts, closed = false, per = 8) {
  const n = pts.length;
  if (n < 3) return pts;
  const P = (i) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  const out = [];
  const segs = closed ? n : n - 1;
  for (let i = 0; i < segs; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    const steps = Math.max(2, Math.min(per, Math.ceil(dist(p1, p2) / 7)));
    for (let s = 0; s < steps; s++) {
      const t = s / steps, t2 = t * t, t3 = t2 * t;
      out.push([
        0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
        0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
      ]);
    }
  }
  if (!closed) out.push(pts[n - 1]);
  return out;
}

export class Sheet {
  constructor(id, w, h, { title = "", desc = "", cls = "", k = 1 } = {}) {
    Object.assign(this, { id, w, h, title, desc, cls, k });
    this.rand = mulberry(seedFrom(id));
    this.layers = { mk: [], ink: [], dash: [], bl: [], rd: [] };
    this.wobble = 1;
  }

  rnd(a = 1) {
    return (this.rand() - 0.5) * 2 * a;
  }

  // ───────── the core stroke ─────────
  // pts: [[x,y],...] roughly evenly spaced. layer: where it is drawn. w: ink width.
  stroke(layer, pts, { w = 2.8, taper = true, flat = false } = {}) {
    if (pts.length < 2) return this;
    const K = this.k;
    const n = pts.length;
    const len = plen(pts);
    const hot = flat ? 0.12 : w > 2.2 ? 0.5 : 0.35;
    const withP = pts.map((p, i) => {
      const t = i / (n - 1);
      const base = 0.7 + 0.3 * Math.sin(Math.PI * Math.min(1, t * 1.1 + 0.02));
      return [p[0], p[1], Math.max(0.3, Math.min(1, base + this.rnd(0.05)))];
    });
    const long = taper && len > 70;
    const mid = taper && !long && len > 30;
    const out = getStroke(withP, {
      size: w * K,
      thinning: hot,
      smoothing: 0.55,
      streamline: 0.3,
      simulatePressure: false,
      last: true,
      start: { taper: long && !flat ? Math.min(8 * K, len * 0.07) : 0, cap: true },
      end: { taper: long ? Math.min(14 * K, len * 0.12) : mid && !flat ? 5 * K : 0, cap: true },
    });
    const d = outlinePath(out);
    if (d) this.layers[layer].push(`<path d="${d}"/>`);
    return this;
  }

  // points along a straight segment with a gentle bow and a little shake
  segPts(x1, y1, x2, y2, { step = 26, bow = 0.01, shake = 0.5, over = [0, 0] } = {}) {
    const L = Math.hypot(x2 - x1, y2 - y1) || 1;
    const ux = (x2 - x1) / L, uy = (y2 - y1) / L;
    const sx = x1 - ux * over[0], sy = y1 - uy * over[0];
    const ex = x2 + ux * over[1], ey = y2 + uy * over[1];
    const L2 = L + over[0] + over[1];
    const n = Math.max(2, Math.ceil(L2 / step));
    const b = this.rnd(bow * L2) * this.wobble;
    const ph = this.rand() * TAU;
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const off = b * Math.sin(Math.PI * t) + (i === 0 || i === n ? 0 : this.rnd(shake) * this.wobble) + Math.sin(t * 5 + ph) * 0.25 * this.wobble;
      pts.push([sx + (ex - sx) * t - uy * off, sy + (ey - sy) * t + ux * off]);
    }
    return pts;
  }

  // ───────── primitives ─────────
  line(x1, y1, x2, y2, { layer = "ink", w = 2.8, over = 2.2, step, flat = false } = {}) {
    const L = Math.hypot(x2 - x1, y2 - y1);
    const o = Math.min(over, L * 0.15);
    return this.stroke(layer, this.segPts(x1, y1, x2, y2, { over: [this.rand() * o * 0.6, this.rand() * o], step: step || (L < 60 ? 16 : 32) }), { w, flat });
  }

  // one stroke through a list of corners (rounded a little by the pen)
  poly(points, { layer = "ink", w = 2.8, closed = false, sep = false, over = 2 } = {}) {
    if (sep) {
      const n = points.length;
      const m = closed ? n : n - 1;
      for (let i = 0; i < m; i++) {
        const a = points[i], b = points[(i + 1) % n];
        this.line(a[0], a[1], b[0], b[1], { layer, w, over });
      }
      return this;
    }
    const pts = [];
    const n = points.length;
    const m = closed ? n : n - 1;
    for (let i = 0; i < m; i++) {
      const a = points[i], b = points[(i + 1) % n];
      const seg = this.segPts(a[0], a[1], b[0], b[1], { step: 24 });
      pts.push(...(i ? seg.slice(1) : seg));
    }
    if (closed) {
      // the pen runs a little past the start, like a hand closing a shape
      const a = points[0], b = points[1 % n];
      const L = dist(a, b) || 1;
      const k = Math.min(10, L * 0.2);
      pts.push([a[0] + ((b[0] - a[0]) / L) * k + this.rnd(0.5), a[1] + ((b[1] - a[1]) / L) * k + this.rnd(0.5)]);
    }
    return this.stroke(layer, pts, { w });
  }

  rect(x, y, w, h, { layer = "ink", sw = 2.8, over = 2.6, r = 0 } = {}) {
    if (r > 0) return this.rrect(x, y, w, h, r, { layer, sw });
    this.line(x, y, x + w, y, { layer, w: sw, over });
    this.line(x + w, y, x + w, y + h, { layer, w: sw, over });
    this.line(x + w, y + h, x, y + h, { layer, w: sw, over });
    this.line(x, y + h, x, y, { layer, w: sw, over });
    return this;
  }

  rrect(x, y, w, h, r, { layer = "ink", sw = 2.8 } = {}) {
    r = Math.min(r, w / 2, h / 2);
    const arc = (cx, cy, a0) => [0, 1, 2, 3].map((i) => [cx + Math.cos(a0 + (i * Math.PI) / 6) * r, cy + Math.sin(a0 + (i * Math.PI) / 6) * r]);
    const pts = [
      ...[[x + r, y], [x + w - r, y]],
      ...arc(x + w - r, y + r, -Math.PI / 2),
      ...[[x + w, y + r], [x + w, y + h - r]],
      ...arc(x + w - r, y + h - r, 0),
      ...[[x + w - r, y + h], [x + r, y + h]],
      ...arc(x + r, y + h - r, Math.PI / 2),
      ...[[x, y + h - r], [x, y + r]],
      ...arc(x + r, y + r, Math.PI),
      [x + r + 8, y],
    ];
    const jit = pts.map((p) => [p[0] + this.rnd(0.5), p[1] + this.rnd(0.5)]);
    return this.stroke(layer, spline(jit, false, 5), { w: sw });
  }

  curve(points, { layer = "ink", w = 2.8, closed = false } = {}) {
    const jit = points.map((p, i) => (closed || (i && i < points.length - 1) ? [p[0] + this.rnd(0.5), p[1] + this.rnd(0.5)] : p));
    return this.stroke(layer, spline(jit, closed), { w });
  }

  // quadratic or cubic bezier sampled into a stroke
  bez(p0, c1, c2, p1, { layer = "ink", w = 2.6 } = {}) {
    const pts = [];
    const n = Math.max(6, Math.ceil(dist(p0, p1) / 16));
    for (let i = 0; i <= n; i++) {
      const t = i / n, u = 1 - t;
      const x = c2 ? u * u * u * p0[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * p1[0] : u * u * p0[0] + 2 * u * t * c1[0] + t * t * p1[0];
      const y = c2 ? u * u * u * p0[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * p1[1] : u * u * p0[1] + 2 * u * t * c1[1] + t * t * p1[1];
      pts.push([x + (i && i < n ? this.rnd(0.35) : 0), y + (i && i < n ? this.rnd(0.35) : 0)]);
    }
    return this.stroke(layer, pts, { w });
  }

  // a hand-drawn circle never closes exactly: it runs past its start
  circle(cx, cy, r, { layer = "ink", w = 2.8, turns = 1.07, squash = 1, rot = 0 } = {}) {
    const n = Math.max(10, Math.min(40, Math.ceil((TAU * r) / 12)));
    const t0 = this.rand() * TAU;
    const e = 0.025 + this.rand() * 0.02;
    const ph = this.rand() * TAU;
    const total = Math.ceil(n * turns);
    const pts = [];
    for (let i = 0; i <= total; i++) {
      const th = t0 + (TAU * i) / n;
      const k = i / total;
      const rho = r * (1 + e * Math.sin(2 * th + ph) + (turns - 1) * 0.28 * k) + this.rnd(0.25);
      const x = Math.cos(th) * rho, y = Math.sin(th) * rho * squash;
      pts.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]);
    }
    return this.stroke(layer, pts, { w, taper: r > 7 });
  }

  ellipse(cx, cy, rx, ry, o = {}) {
    return this.circle(cx, cy, rx, { ...o, squash: ry / rx });
  }

  arc(cx, cy, r, a0, a1, { layer = "ink", w = 2.4 } = {}) {
    const n = Math.max(5, Math.ceil((Math.abs(a1 - a0) * r) / 9));
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const a = a0 + ((a1 - a0) * i) / n;
      const rho = r + (i && i < n ? this.rnd(0.3) : 0);
      pts.push([cx + Math.cos(a) * rho, cy + Math.sin(a) * rho]);
    }
    return this.stroke(layer, pts, { w });
  }

  // arrow: shaft is a soft curve, head is one chevron stroke
  arrow(x1, y1, x2, y2, { bend = 0.18, head = 12, layer = "bl", w = 2.3 } = {}) {
    const L = Math.hypot(x2 - x1, y2 - y1) || 1;
    const nx = -(y2 - y1) / L, ny = (x2 - x1) / L;
    const c = [(x1 + x2) / 2 + nx * L * bend, (y1 + y2) / 2 + ny * L * bend];
    this.bez([x1, y1], c, null, [x2, y2], { layer, w });
    // tangent at the tip
    const tx = x2 - c[0], ty = y2 - c[1];
    const tl = Math.hypot(tx, ty) || 1;
    const ang = Math.atan2(ty / tl, tx / tl);
    const a = 0.5 + this.rnd(0.06);
    const h = (head + this.rnd(1.2)) * this.k;
    const p = (da) => [x2 - Math.cos(ang + da) * h, y2 - Math.sin(ang + da) * h];
    return this.stroke(layer, spline([p(a), [x2 + this.rnd(0.4), y2 + this.rnd(0.4)], p(-a + this.rnd(0.08))], false, 3), { w: w - 0.1, taper: false });
  }

  // dotted or dashed path (plain stroked path: lightweight)
  dash(points, { cls = "d-bl", curve = true } = {}) {
    const pts = points.map((p, i) => (i && i < points.length - 1 ? [p[0] + this.rnd(0.6), p[1] + this.rnd(0.6)] : p));
    const sm = curve && pts.length > 2 ? spline(pts, false, 6) : pts;
    this.layers.dash.push(`<path class="${cls}" d="M${sm.map((p) => `${r1(p[0])} ${r1(p[1])}`).join("L")}"/>`);
    return this;
  }

  // diagonal hatching inside a polygon
  hatch(poly, { gap = 7, angle = -45, w = 1.3, layer = "ink", inset = 2 } = {}) {
    const a = (angle * Math.PI) / 180;
    const ux = Math.cos(a), uy = Math.sin(a);
    const nx = -uy, ny = ux;
    const proj = poly.map((p) => p[0] * nx + p[1] * ny);
    const lo = Math.min(...proj), hi = Math.max(...proj);
    for (let s = lo + gap / 2; s < hi; s += gap + this.rnd(0.7)) {
      const hits = [];
      for (let i = 0; i < poly.length; i++) {
        const p = poly[i], q = poly[(i + 1) % poly.length];
        const sp = p[0] * nx + p[1] * ny, sq = q[0] * nx + q[1] * ny;
        if ((sp - s) * (sq - s) < 0) {
          const t = (s - sp) / (sq - sp);
          const x = p[0] + (q[0] - p[0]) * t, y = p[1] + (q[1] - p[1]) * t;
          hits.push(x * ux + y * uy);
        }
      }
      hits.sort((m, n) => m - n);
      for (let k = 0; k + 1 < hits.length; k += 2) {
        const t0 = hits[k] + inset + this.rand() * 2, t1 = hits[k + 1] - inset - this.rand() * 2;
        if (t1 - t0 < 4) continue;
        this.stroke(layer, this.segPts(nx * s + ux * t0, ny * s + uy * t0, nx * s + ux * t1, ny * s + uy * t1, { step: 30, bow: 0.02, shake: 0.2 }), { w, taper: false });
      }
    }
    return this;
  }

  // marker colour: a flat shape pushed off the outline, like a misregistered print
  fill(poly, { dx = 3.5, dy = 3, layer = "mk" } = {}) {
    const pts = poly.map((p) => [p[0] + dx + this.rnd(0.9), p[1] + dy + this.rnd(0.9)]);
    this.layers[layer].push(`<path d="M${pts.map((p) => `${r1(p[0])} ${r1(p[1])}`).join("L")}Z"/>`);
    return this;
  }
  fillCircle(cx, cy, r, o = {}) {
    const pts = [];
    for (let i = 0; i < 20; i++) pts.push([cx + Math.cos((TAU * i) / 20) * r, cy + Math.sin((TAU * i) / 20) * r]);
    return this.fill(pts, o);
  }
  fillRect(x, y, w, h, o = {}) {
    return this.fill([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], o);
  }

  // a marker swipe behind a word or a part
  swipe(x, y, w, h, { tilt = -0.6 } = {}) {
    const j = () => this.rnd(1.2);
    return this.fill([[x + j(), y + h * 0.15 + j()], [x + w + j(), y + j() + tilt], [x + w + 3 + j(), y + h + j() + tilt], [x - 2 + j(), y + h * 0.9 + j()]], { dx: 0, dy: 0 });
  }

  // handwriting. anchor: start | middle | end
  text(x, y, str, { size = 24, rot = 0, anchor = "start", layer = "bl", cls = "" } = {}) {
    const tr = rot ? ` transform="rotate(${rot} ${r1(x)} ${r1(y)})"` : "";
    this.layers[layer].push(`<text class="hw${cls ? " " + cls : ""}" x="${r1(x)}" y="${r1(y)}" font-size="${r1(size * this.k)}"${anchor !== "start" ? ` text-anchor="${anchor}"` : ""}${tr}>${esc(str)}</text>`);
    return this;
  }

  // a red tick, as on a checked-off list
  tick(x, y, s = 22, { layer = "rd", w = 3.2 } = {}) {
    return this.stroke(layer, spline([[x, y + s * 0.52], [x + s * 0.34, y + s * 0.86], [x + s * 0.4, y + s * 0.9], [x + s * 1.05, y]], false, 4), { w, taper: true });
  }

  // a note: wrapped in a group so the page can write it in one after another
  note(i, fn) {
    const saved = this.layers;
    this.layers = { mk: [], ink: [], dash: [], bl: [], rd: [] };
    fn();
    const mine = this.layers;
    this.layers = saved;
    const wrap = (arr) => (arr.length ? `<g class="note" data-n="${i}" style="--n:${i}">${arr.join("")}</g>` : "");
    this.layers.bl.push(wrap(mine.bl));
    if (mine.rd.length) this.layers.rd.push(wrap(mine.rd));
    if (mine.dash.length) this.layers.dash.push(wrap(mine.dash));
    if (mine.ink.length) this.layers.ink.push(wrap(mine.ink));
    return this;
  }

  // a part: everything drawn inside fn is wrapped, in every layer it touches, in <g class="part part-NAME"> so the page can move it.
  // cx, cy: the point the part turns around (a wheel's hub). Parts can nest.
  part(name, fn, { cx, cy } = {}) {
    const saved = this.layers;
    this.layers = { mk: [], ink: [], dash: [], bl: [], rd: [] };
    fn();
    const mine = this.layers;
    this.layers = saved;
    const style = cx != null ? ` style="--cx:${r1(cx)}px;--cy:${r1(cy)}px"` : "";
    for (const k of Object.keys(mine)) if (mine[k].length) this.layers[k].push(`<g class="part part-${name}"${style}>${mine[k].join("")}</g>`);
    return this;
  }

  // ───────── output ─────────
  svg({ cls = "", decorative = false } = {}) {
    const { mk, ink, dash, bl, rd } = this.layers;
    const tid = `sk-${this.id}`;
    const a11y = decorative || !this.title ? ' aria-hidden="true" focusable="false"' : ` role="img" aria-labelledby="${tid}"`;
    const klass = ["sketch", this.cls, cls].filter(Boolean).join(" ");
    return `<svg class="${klass}" viewBox="0 0 ${this.w} ${this.h}"${a11y}>${
      !decorative && this.title ? `<title id="${tid}">${esc(this.title)}</title>` : ""
    }<g class="s-mk">${mk.join("")}</g><g class="s-ink">${ink.join("")}</g><g class="s-dash">${dash.join("")}</g><g class="s-bl">${bl.join("")}</g><g class="s-rd">${rd.join("")}</g></svg>`;
  }
}

export { spline, r1 };
