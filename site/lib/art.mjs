// The drawings. Each function returns an inline SVG made with the pen in pen.mjs.
// Coordinates are plain numbers on a small canvas, so a drawing can be changed by editing a number.
import { Sheet, spline } from "./pen.mjs";

const TAU = Math.PI * 2;
const ring = (cx, cy, r, n = 16) => Array.from({ length: n }, (_, i) => [cx + Math.cos((TAU * i) / n) * r, cy + Math.sin((TAU * i) / n) * r]);

// a wheel seen from the side: tyre, rim, hub, tread marks
function wheel(s, cx, cy, r, { tread = 14, mark = false } = {}) {
  if (mark) s.fillCircle(cx, cy, r * 0.72, { dx: 4, dy: 3 });
  s.circle(cx, cy, r, { w: 3.2 });
  s.circle(cx, cy, r * 0.62, { w: 2 });
  s.circle(cx, cy, r * 0.13, { w: 2.2, turns: 1.1 });
  for (let i = 0; i < tread; i++) {
    const a = (TAU * i) / tread + 0.15;
    s.line(cx + Math.cos(a) * (r * 0.8), cy + Math.sin(a) * (r * 0.8), cx + Math.cos(a) * (r * 0.97), cy + Math.sin(a) * (r * 0.97), { w: 1.7, over: 0 });
  }
  for (let i = 0; i < 3; i++) {
    const a = (TAU * i) / 3 + 0.5;
    s.line(cx + Math.cos(a) * r * 0.14, cy + Math.sin(a) * r * 0.14, cx + Math.cos(a) * r * 0.6, cy + Math.sin(a) * r * 0.6, { w: 1.8, over: 0 });
  }
}

// a pointed leaf from its base along an angle
function leaf(s, x, y, len, ang, bulge = 0.34) {
  const tx = x + Math.cos(ang) * len, ty = y + Math.sin(ang) * len;
  const nx = -Math.sin(ang), ny = Math.cos(ang);
  const mx = x + Math.cos(ang) * len * 0.5, my = y + Math.sin(ang) * len * 0.5;
  s.bez([x, y], [mx + nx * len * bulge, my + ny * len * bulge], null, [tx, ty], { w: 2.4 });
  s.bez([x, y], [mx - nx * len * bulge, my - ny * len * bulge], null, [tx, ty], { w: 2.4 });
  s.line(x, y, x + Math.cos(ang) * len * 0.78, y + Math.sin(ang) * len * 0.78, { w: 1.4, over: 0 });
}

// a pivot: small circle with a dot
const pivot = (s, x, y, r = 6) => {
  s.circle(x, y, r, { w: 2.2 });
};

// ground: a broken line, short hatching under it, a few stones
function ground(s, y, x0, x1, { stones = [], gaps = [] } = {}) {
  let x = x0;
  const cuts = [...gaps, x1 + 1].sort((a, b) => a - b);
  for (const c of cuts) {
    if (c - x > 12) s.line(x + 2, y + s.rnd(1), c - 8, y + s.rnd(1), { w: 2.4, over: 1 });
    x = c + 14;
  }
  for (let hx = x0 + 22; hx < x1 - 14; hx += 38 + s.rand() * 26) {
    s.line(hx, y + 8, hx - 9, y + 18, { w: 1.6, over: 0 });
    s.line(hx + 9, y + 8, hx, y + 18, { w: 1.6, over: 0 });
  }
  for (const [sx, r] of stones) s.circle(sx, y - r + 1, r, { w: 2, turns: 1.1 });
}

/* ─────────────────────────────  home: a rover that sees, moves and learns  ───────────────────────────── */
export function rover({ notes = true } = {}) {
  const s = new Sheet("rover", 720, 400, {
    title: notes
      ? "Pen sketch of a six-wheeled rover with a robotic arm and a camera on a mast. Notes in blue point at the camera, the wheels and the computer box: sees, moves, learns."
      : "Pen sketch of a six-wheeled rover with a robotic arm and a camera on a mast.",
  });
  const G = 336;
  // the rover is one part (the page rolls it in) and each wheel is a part of its own (the page turns it); the ground stays put
  s.part("rover", () => {
    // marker colour first (it sits under the ink)
    s.fillRect(449, 36, 52, 28);
    s.fillRect(326, 164, 96, 58, { dx: 5, dy: 4 });
    s.fillCircle(505, 296, 29, { dx: 4, dy: 3 });
    // body
    s.rrect(215, 140, 300, 88, 11, { sw: 3.2 });
    s.line(228, 160, 500, 160, { w: 1.7 });
    for (const [x, y] of [[232, 150], [494, 150], [232, 216], [494, 216]]) s.circle(x, y, 2.6, { w: 1.5, turns: 1.1 });
    // a small neural net inside the box
    const cols = [[[340, 178], [340, 208]], [[372, 172], [372, 192], [372, 212]], [[404, 183], [404, 203]]];
    cols.forEach((c, i) => {
      if (cols[i + 1]) c.forEach((a) => cols[i + 1].forEach((b) => s.line(a[0], a[1], b[0], b[1], { w: 1.1, over: 0 })));
    });
    cols.flat().forEach(([x, y]) => s.circle(x, y, 5, { w: 2, turns: 1.12 }));
    // vent slots
    for (let i = 0; i < 4; i++) s.line(440, 176 + i * 11, 484, 176 + i * 11, { w: 1.7, over: 0 });
    // suspension
    s.line(165, 296, 285, 238, { w: 3 });
    s.line(285, 238, 285, 228, { w: 2.8 });
    s.line(335, 296, 425, 240, { w: 3 });
    s.line(505, 296, 425, 240, { w: 3 });
    s.line(425, 240, 425, 228, { w: 2.8 });
    pivot(s, 285, 238, 6);
    pivot(s, 425, 240, 6);
    // wheels
    for (const x of [165, 335, 505]) s.part("wheel", () => wheel(s, x, 296, 40, { mark: false }), { cx: x, cy: 296 });
    // mast and camera
    s.line(470, 140, 470, 66, { w: 3 });
    s.line(458, 140, 482, 140, { w: 2.2, over: 0 });
    s.rect(449, 36, 52, 28, { sw: 3 });
    s.circle(449, 50, 9, { w: 2.6 });
    s.circle(449, 50, 3, { w: 1.8, turns: 1.1 });
    // arm
    s.line(246, 142, 160, 84, { w: 3.2 });
    s.line(160, 84, 88, 120, { w: 3.2 });
    pivot(s, 246, 142, 8);
    pivot(s, 160, 84, 7);
    pivot(s, 88, 120, 6);
    s.bez([88, 126], [62, 138], null, [66, 158], { w: 2.8 });
    s.bez([88, 126], [112, 138], null, [104, 160], { w: 2.8 });
    s.circle(85, 154, 9, { w: 2.2, turns: 1.1 });
  });
  // ground
  ground(s, G, 24, 700, { gaps: [262, 560], stones: [[110, 6], [612, 8], [658, 5]] });
  if (notes) {
    s.note(0, () => {
      s.text(556, 52, "sees", { size: 34, rot: -4 });
      s.arrow(552, 46, 512, 50, { bend: -0.25 });
      for (const a of [-0.45, 0, 0.45]) s.line(437 + Math.cos(Math.PI + a) * 4, 50 + Math.sin(Math.PI + a) * 4, 408 + Math.cos(Math.PI + a) * 20, 50 + Math.sin(Math.PI + a) * 26, { layer: "bl", w: 1.9, over: 0 });
    });
    s.note(1, () => {
      s.text(566, 382, "moves", { size: 34, rot: -3 });
      s.arrow(584, 360, 548, 332, { bend: 0.3 });
    });
    s.note(2, () => {
      s.text(262, 92, "learns", { size: 34, rot: -3 });
      s.arrow(330, 108, 352, 168, { bend: 0.22 });
    });
  }
  return s.svg();
}


/* ─────────────────────────────  small parts used by several drawings  ───────────────────────────── */
const blobPts = (cx, cy, radii, rot = 0) => radii.map((r, i) => [cx + Math.cos(rot + (TAU * i) / radii.length) * r, cy + Math.sin(rot + (TAU * i) / radii.length) * r]);

function kit(s, x, y, w = 24, h = 18) {
  s.rect(x, y, w, h, { sw: 2.2, over: 1.2 });
  const cx = x + w / 2, cy = y + h / 2;
  s.line(cx - 5, cy, cx + 5, cy, { layer: "rd", w: 2.6, over: 0 });
  s.line(cx, cy - 5, cx, cy + 5, { layer: "rd", w: 2.6, over: 0 });
}

// a mannequin lying on the ground, seen from above (head up before rotation)
function mannequin(s, x, y, rot = 0) {
  const R = (px, py) => {
    const dx = px - x, dy = py - y, c = Math.cos(rot), sn = Math.sin(rot);
    return [x + dx * c - dy * sn, y + dx * sn + dy * c];
  };
  const [hx, hy] = R(x, y - 30);
  s.circle(hx, hy, 9, { w: 2.4 });
  s.poly([R(x - 11, y - 18), R(x + 11, y - 18), R(x + 9, y + 8), R(x - 9, y + 8)], { w: 2.4, closed: true });
  s.line(...R(x - 11, y - 15), ...R(x - 27, y + 6), { w: 2.2 });
  s.line(...R(x + 11, y - 15), ...R(x + 27, y + 6), { w: 2.2 });
  s.line(...R(x - 5, y + 8), ...R(x - 8, y + 36), { w: 2.2 });
  s.line(...R(x + 5, y + 8), ...R(x + 8, y + 36), { w: 2.2 });
}

// a tracked robot from above; x,y is the top left of its body
function trackedTop(s, x, y, w, h) {
  s.rrect(x, y, w, h, 7, { sw: 2.8 });
  s.rrect(x - 8, y - 14, w + 16, 14, 7, { sw: 2.4 });
  s.rrect(x - 8, y + h, w + 16, 14, 7, { sw: 2.4 });
  for (let tx = x + 4; tx < x + w; tx += 11) {
    s.line(tx, y - 11, tx, y - 3, { w: 1.3, over: 0, flat: true });
    s.line(tx, y + h + 3, tx, y + h + 11, { w: 1.3, over: 0, flat: true });
  }
  s.circle(x + w * 0.68, y + h / 2, 6, { w: 2.2 });
}

// a quadcopter from above, centre x,y
function quad(s, x, y, a = 20) {
  s.fillCircle(x, y, 8, { dx: 3, dy: 3 });
  for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    s.line(x, y, x + dx * a, y + dy * a, { w: 2.6 });
    s.circle(x + dx * a, y + dy * a, 12, { w: 2.2, turns: 1.1 });
    s.line(x + dx * a - 7, y + dy * a, x + dx * a + 7, y + dy * a, { w: 1.4, over: 0 });
  }
  s.circle(x, y, 8, { w: 2.6 });
}

/* ─────────────────────────────  Mongol-Tori: driving itself  ───────────────────────────── */
export function autonomy() {
  const s = new Sheet("autonomy", 760, 440, {
    title: "Top-down pen sketch of a rover driving along waypoints 1, 2 and 3, steering around a boulder and reading an AR tag. Notes: GPS holds the path, LiDAR sees the boulder, the camera reads the tag.",
  });
  const boulder = blobPts(420, 270, [40, 35, 42, 37, 43, 36, 40, 34], 0.4);
  s.fill(boulder, { dx: 4, dy: 3 });
  // rover from above, facing right
  s.rrect(66, 322, 86, 54, 8, { sw: 3 });
  for (const wy of [308, 376]) for (const wx of [70, 98, 126]) s.rrect(wx, wy, 22, 12, 4, { sw: 2.2 });
  s.circle(132, 349, 5, { w: 2.2 });
  s.line(80, 349, 118, 349, { w: 1.6, over: 0 });
  // boulder
  s.poly(boulder, { closed: true, w: 3 });
  s.hatch(boulder, { gap: 9, angle: -50, w: 1.2, inset: 5 });
  // tag on a post
  s.line(653, 137, 653, 212, { w: 3 });
  s.rect(631, 93, 44, 44, { sw: 3 });
  for (const [cx, cy] of [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]]) s.hatch([[635 + cx * 13, 97 + cy * 13], [635 + cx * 13 + 12, 97 + cy * 13], [635 + cx * 13 + 12, 97 + cy * 13 + 12], [635 + cx * 13, 97 + cy * 13 + 12]], { gap: 4, w: 1.5, inset: 0.5 });
  // path and scan
  s.dash([[162, 349], [228, 340], [290, 306], [338, 254], [398, 205], [470, 186], [545, 214], [600, 236], [652, 228]], { cls: "d-dash" });
  s.arc(112, 349, 84, -1.4, 0.75, { layer: "ink", w: 1.5 });
  s.arc(112, 349, 112, -1.3, 0.62, { layer: "ink", w: 1.5 });
  // waypoints
  for (const [n, x, y] of [[1, 290, 306], [2, 545, 214], [3, 652, 228]]) {
    s.circle(x, y, 17, { w: 2.6 });
    s.text(x, y + 9, String(n), { size: 28, anchor: "middle", layer: "ink", cls: "ink" });
  }
  s.note(0, () => {
    s.text(86, 222, "GPS holds the path", { size: 30, rot: -2 });
    s.arrow(200, 238, 246, 322, { bend: 0.22 });
  });
  s.note(1, () => {
    s.text(320, 376, "LiDAR sees the boulder", { size: 30, rot: -2 });
    s.arrow(412, 354, 412, 320, { bend: -0.15 });
  });
  s.note(2, () => {
    s.text(494, 76, "the camera reads the tag", { size: 30, rot: -2 });
    s.arrow(618, 88, 628, 108, { bend: 0.25 });
  });
  return s.svg();
}

/* ─────────────────────────────  Dichari: two robots, one mission  ───────────────────────────── */
export function mission() {
  const s = new Sheet("mission", 760, 470, {
    title: "Top-down pen sketch of the rescue scene. A tracked rover drives into a building to a mannequin, a drone sweeps above the building to map it, and delivers a first-aid kit to a second mannequin outside.",
  });
  // building: two walls with a door gap at the bottom
  s.poly([[372, 330], [250, 330], [250, 130], [540, 130], [540, 330], [410, 330]], { w: 3.2 });
  s.poly([[374, 320], [260, 320], [260, 140], [530, 140], [530, 320], [408, 320]], { w: 1.8 });
  // the drone's sweep across the roof
  s.dash([[515, 160], [280, 160], [280, 188], [515, 188]], { cls: "d-dash", curve: false });
  quad(s, 590, 120, 19);
  s.dash([[573, 130], [535, 138], [518, 158]], { cls: "d-bl" });
  // inside: a mannequin and its kit
  mannequin(s, 300, 262, 0.15);
  s.fillRect(331, 266, 30, 24, { dx: 3, dy: 2 });
  kit(s, 336, 270);
  // outside: a second mannequin and its kit
  mannequin(s, 650, 348, -0.5);
  s.fillRect(683, 388, 30, 24, { dx: 3, dy: 2 });
  kit(s, 688, 392);
  s.dash([[596, 148], [628, 238], [684, 372]], { cls: "d-bl" });
  // the rover and its way in
  trackedTop(s, 84, 380, 76, 40);
  s.dash([[170, 400], [270, 392], [350, 366], [385, 338], [388, 290], [352, 280]], { cls: "d-dash" });
  s.note(0, () => {
    s.text(276, 98, "the drone maps from above", { size: 30, rot: -2 });
    s.arrow(450, 108, 440, 150, { bend: 0.2 });
  });
  s.note(1, () => {
    s.text(140, 458, "the rover goes in", { size: 30, rot: -2 });
    s.arrow(266, 438, 300, 408, { bend: -0.2 });
  });
  s.note(2, () => {
    s.text(520, 452, "a kit for each", { size: 30, rot: -2 });
    s.arrow(618, 424, 684, 408, { bend: -0.2 });
  });
  return s.svg();
}

/* ─────────────────────────────  Greenhouse robot: see, follow, reach  ───────────────────────────── */
export function pipeline() {
  const s = new Sheet("pipeline", 760, 320, {
    title: "Three pen sketches in a row. See: a camera view with two ripe tomatoes boxed. Follow: the same tomato tracked from frame to frame. Reach: a robot arm working out the joint angles to grab it.",
  });
  const tomato = (cx, cy, r, ripe) => {
    s.circle(cx, cy, r, { w: 2.8 });
    s.line(cx - r * 0.35, cy - r * 0.95, cx + r * 0.1, cy - r * 1.18, { w: 2, over: 0 });
    s.line(cx + r * 0.1, cy - r * 1.18, cx + r * 0.42, cy - r * 0.92, { w: 2, over: 0 });
    if (ripe) s.hatch(ring(cx, cy, r * 0.82, 12), { gap: 5.5, angle: -40, w: 1.5, layer: "rd", inset: 2 });
  };
  // 1. see
  for (const [x, y, dx, dy] of [[24, 44, 1, 1], [232, 44, -1, 1], [24, 232, 1, -1], [232, 232, -1, -1]]) {
    s.line(x, y, x + dx * 26, y, { w: 2.6, over: 0 });
    s.line(x, y, x, y + dy * 26, { w: 2.6, over: 0 });
  }
  leaf(s, 38, 214, 92, -0.62);
  tomato(96, 96, 24, true);
  tomato(186, 170, 21, true);
  tomato(184, 96, 15, false);
  s.hatch(ring(184, 96, 12, 10), { gap: 7, angle: -40, w: 1.2, inset: 2 });
  s.rect(62, 62, 66, 66, { layer: "bl", sw: 2.4, over: 2 });
  s.rect(160, 142, 52, 56, { layer: "bl", sw: 2.4, over: 2 });
  s.text(62, 54, "ripe", { size: 22 });
  s.text(160, 134, "ripe", { size: 22 });
  s.text(132, 298, "see", { size: 38, anchor: "middle", rot: -2 });
  s.arrow(244, 138, 278, 138, { bend: -0.2, head: 11 });
  // 2. follow
  for (const [cx, cy, n] of [[300, 188, 0], [388, 130, 1], [476, 176, 2]]) {
    tomato(cx, cy, 17, true);
    s.rect(cx - 28, cy - 28, 56, 58, { layer: "bl", sw: 2.2, over: 1.6 });
    s.text(cx - 26, cy - 36, "#3", { size: 20 });
  }
  s.dash([[320, 176], [354, 150], [370, 138]], { cls: "d-bl" });
  s.dash([[408, 134], [442, 150], [456, 164]], { cls: "d-bl" });
  s.text(388, 298, "follow", { size: 38, anchor: "middle", rot: -2 });
  s.arrow(510, 138, 546, 138, { bend: -0.2, head: 11 });
  // 3. reach
  s.rrect(566, 232, 116, 40, 18, { sw: 2.8 });
  for (const x of [590, 624, 658]) s.circle(x, 252, 7, { w: 1.9 });
  s.rrect(584, 214, 60, 20, 5, { sw: 2.4 });
  s.line(612, 214, 640, 128, { w: 3.2 });
  s.line(640, 128, 712, 106, { w: 3.2 });
  s.circle(612, 214, 7, { w: 2.2 });
  s.circle(640, 128, 7, { w: 2.2 });
  s.bez([712, 106], [722, 100], null, [728, 112], { w: 2.6 });
  s.bez([712, 106], [724, 118], null, [722, 132], { w: 2.6 });
  tomato(734, 126, 15, true);
  s.arc(612, 214, 36, -1.28, -0.25, { layer: "bl", w: 2.2 });
  s.arc(640, 128, 28, -0.6, 0.55, { layer: "bl", w: 2.2 });
  s.text(524, 70, "which angles?", { size: 28, rot: -3 });
  s.arrow(596, 82, 628, 112, { bend: 0.2, head: 10 });
  s.text(640, 298, "reach", { size: 38, anchor: "middle", rot: -2 });
  return s.svg();
}

/* ─────────────────────────────  Fire alerts: press, text, sound  ───────────────────────────── */
export function alerts() {
  const s = new Sheet("alerts", 760, 320, {
    title: "Three pen sketches in a row. Press: a box with a red push button on top, and a note saying up to five buttons. Text: a mobile mast sending a speech bubble with an alert mark to up to five phones. Sound: a siren horn with a warning lamp and sound waves.",
  });
  const oval = (cx, cy, rx, ry, n = 14) => Array.from({ length: n }, (_, i) => [cx + Math.cos((TAU * i) / n) * rx, cy + Math.sin((TAU * i) / n) * ry]);
  // 1. press: a slab-shaped box, a red button on its lid, two screw holes
  s.fillCircle(134, 190, 30, { dx: 3, dy: 3 });
  s.poly([[52, 216], [84, 192], [218, 192], [186, 216]], { w: 2.8, closed: true });
  s.poly([[52, 216], [186, 216], [186, 264], [52, 264]], { w: 3, closed: true });
  s.poly([[186, 216], [218, 192], [218, 240], [186, 264]], { w: 2.8, closed: true });
  s.circle(94, 205, 3, { w: 1.6, turns: 1.1 });
  s.circle(172, 205, 3, { w: 1.6, turns: 1.1 });
  s.ellipse(134, 200, 21, 8, { w: 2.6 });
  s.line(113, 200, 113, 191, { w: 2.4, over: 0 });
  s.line(155, 200, 155, 191, { w: 2.4, over: 0 });
  s.ellipse(134, 191, 21, 8, { w: 2.6 });
  s.hatch(oval(134, 191, 17, 5.5, 12), { gap: 4.2, angle: -40, w: 1.5, layer: "rd", inset: 1.2 });
  s.arrow(134, 112, 134, 164, { bend: 0.14, head: 11 });
  s.line(100, 178, 88, 170, { w: 1.9, over: 0 });
  s.line(168, 178, 180, 170, { w: 1.9, over: 0 });
  s.note(0, () => s.text(134, 96, "up to 5 buttons", { size: 24, anchor: "middle", rot: -2 }));
  s.text(134, 298, "press", { size: 38, anchor: "middle", rot: -2 });
  s.arrow(236, 200, 286, 200, { bend: -0.2, head: 11 });
  // 2. text: a mast, signal, a speech bubble with an alert mark
  s.line(310, 262, 322, 168, { w: 2.8 });
  s.line(348, 262, 326, 168, { w: 2.8 });
  for (const [y, a, b] of [[246, 313, 345], [222, 316, 340], [198, 319, 335]]) s.line(a, y, b, y - 16, { w: 1.8, over: 0 });
  for (const [y, a, b] of [[246, 345, 313], [222, 340, 316]]) s.line(a, y - 24, b, y, { w: 1.8, over: 0 });
  s.circle(324, 162, 5, { w: 2.2, turns: 1.1 });
  s.arc(324, 162, 22, -1, 1, { layer: "bl", w: 2.1 });
  s.arc(324, 162, 40, -0.95, 0.95, { layer: "bl", w: 2.1 });
  s.arc(324, 162, 22, Math.PI - 1, Math.PI + 1, { layer: "bl", w: 2.1 });
  s.fillRect(384, 126, 112, 78, { dx: 4, dy: 3 });
  s.rrect(380, 122, 116, 80, 14, { sw: 3 });
  s.poly([[398, 202], [388, 230], [424, 202]], { w: 2.6 });
  s.line(404, 142, 404, 170, { layer: "rd", w: 4.4, over: 0 });
  s.circle(404, 183, 3.4, { layer: "rd", w: 3.4, turns: 1.2 });
  s.line(424, 148, 480, 148, { w: 2.2, over: 0 });
  s.line(424, 164, 468, 164, { w: 2.2, over: 0 });
  s.line(424, 180, 476, 180, { w: 2.2, over: 0 });
  s.note(1, () => s.text(438, 100, "up to 5 phones", { size: 24, anchor: "middle", rot: -2 }));
  s.text(405, 298, "text", { size: 38, anchor: "middle", rot: -2 });
  s.arrow(514, 200, 562, 200, { bend: -0.2, head: 11 });
  // 3. sound: a siren with a lamp on top, and sound waves
  s.fillCircle(606, 160, 18, { dx: 3, dy: 3 });
  s.rect(584, 184, 36, 58, { sw: 2.8 });
  s.poly([[620, 192], [668, 160], [668, 266], [620, 234]], { w: 2.8, closed: true });
  s.poly([[592, 184], [592, 168], [606, 156], [620, 168], [620, 184]], { w: 2.4 });
  for (const [x1, y1, x2, y2] of [[606, 148, 606, 134], [590, 154, 580, 144], [622, 154, 632, 144]]) s.line(x1, y1, x2, y2, { w: 2, over: 0 });
  s.arc(676, 213, 22, -0.75, 0.75, { layer: "bl", w: 2.2 });
  s.arc(676, 213, 42, -0.75, 0.75, { layer: "bl", w: 2.2 });
  s.arc(676, 213, 62, -0.72, 0.72, { layer: "bl", w: 2.2 });
  s.line(580, 242, 580, 262, { w: 2.4, over: 0 });
  s.line(624, 242, 624, 262, { w: 2.4, over: 0 });
  s.note(2, () => s.text(640, 112, "a relay switches it", { size: 24, anchor: "middle", rot: -2 }));
  s.text(640, 298, "sound", { size: 38, anchor: "middle", rot: -2 });
  return s.svg();
}

/* ─────────────────────────────  Greenhouse robot: speed against accuracy  ───────────────────────────── */
export const detectors = [
  { name: "YOLOv5n", map: 0.65, fps: 4 },
  { name: "YOLOv5s", map: 0.74, fps: 3 },
  { name: "Detectron2", map: 0.78, fps: 2.7 },
  { name: "YOLOR", map: 0.85, fps: 2.5 },
];
export function tradeoff() {
  const s = new Sheet("tradeoff", 640, 430, {
    title: "Hand-drawn chart of four detectors on a Jetson Nano, frames per second across and accuracy up. YOLOv5n runs at 4 frames per second with 0.65 mAP, YOLOv5s at 3 with 0.74, Detectron2 at 2.7 with 0.78, YOLOR at 2.5 with 0.85. YOLOR is circled as the pick.",
  });
  const X = (fps) => 110 + (fps - 2) * 190;
  const Y = (m) => 340 - ((m - 0.6) / 0.3) * 280;
  s.arrow(84, 352, 616, 352, { layer: "ink", bend: 0, head: 14, w: 2.6 });
  s.arrow(84, 352, 84, 36, { layer: "ink", bend: 0, head: 14, w: 2.6 });
  for (const f of [2, 3, 4]) {
    s.line(X(f), 346, X(f), 358, { w: 2, over: 0 });
    s.text(X(f), 384, String(f), { size: 24, anchor: "middle", layer: "ink", cls: "ink" });
  }
  for (const m of [0.7, 0.8, 0.9]) {
    s.line(78, Y(m), 90, Y(m), { w: 2, over: 0 });
    s.text(58, Y(m) + 7, "." + String(m).slice(2), { size: 24, anchor: "middle", layer: "ink", cls: "ink" });
  }
  s.text(360, 420, "frames per second", { size: 28, anchor: "middle" });
  s.text(26, 190, "accuracy (mAP)", { size: 28, anchor: "middle", rot: -90 });
  const yolor = detectors[3];
  s.fillCircle(X(yolor.fps), Y(yolor.map), 16, { dx: 3, dy: 3 });
  detectors.forEach((d) => {
    s.circle(X(d.fps), Y(d.map), 10, { w: 3 });
  });
  s.text(X(4) + 18, Y(0.65) + 8, "YOLOv5n", { size: 26, layer: "ink", cls: "ink" });
  s.text(X(3) + 18, Y(0.74) + 8, "YOLOv5s", { size: 26, layer: "ink", cls: "ink" });
  s.text(X(2.7) + 18, Y(0.78) + 8, "Detectron2", { size: 26, layer: "ink", cls: "ink" });
  s.text(X(2.5) + 36, Y(0.85) + 8, "YOLOR", { size: 26, layer: "ink", cls: "ink" });
  s.circle(X(yolor.fps), Y(yolor.map), 24, { layer: "rd", w: 3, turns: 1.12 });
  s.tick(X(yolor.fps) + 100, Y(yolor.map) - 56, 22);
  s.note(0, () => {
    s.text(X(yolor.fps) + 128, Y(yolor.map) - 36, "my pick", { size: 30, rot: -3 });
  });
  s.note(1, () => {
    s.text(372, 262, "more accurate, slower", { size: 28, rot: -3 });
    s.arrow(470, 240, 432, 172, { bend: -0.25, head: 12 });
  });
  return s.svg();
}


/* ─────────────────────────────  margin doodles for the research page  ───────────────────────────── */
// a drone seen from the side, centre x,y; sc scales it
function droneSide(s, x, y, sc = 1) {
  const X = (v) => x + v * sc, Y = (v) => y + v * sc;
  s.fillRect(X(-20), Y(-8), 40 * sc, 16 * sc, { dx: 3, dy: 2 });
  s.rrect(X(-20), Y(-8), 40 * sc, 16 * sc, 5 * sc, { sw: 2.6 });
  s.line(X(-14), Y(8), X(-22), Y(22), { w: 2.2 });
  s.line(X(14), Y(8), X(22), Y(22), { w: 2.2 });
  s.line(X(-12), Y(-8), X(-12), Y(-15), { w: 2 });
  s.line(X(12), Y(-8), X(12), Y(-15), { w: 2 });
  s.line(X(-34), Y(-16), X(-4), Y(-16), { w: 2.4 });
  s.line(X(4), Y(-16), X(34), Y(-16), { w: 2.4 });
}

export function docLanding() {
  const s = new Sheet("doc-landing", 240, 170, { title: "Pen sketch of a drone descending onto a landing pad inside a dotted tolerance ring." });
  s.line(8, 142, 232, 142, { w: 2.4 });
  s.ellipse(120, 142, 46, 8, { w: 2.4 });
  s.text(120, 150, "H", { size: 22, anchor: "middle", layer: "ink", cls: "ink" });
  s.dash([[120, 80], [124, 98], [117, 116], [120, 132]], { cls: "d-bl" });
  s.arrow(120, 122, 120, 134, { bend: 0, head: 8 });
  s.ellipse(120, 142, 66, 12, { layer: "bl", w: 1.8, turns: 1.1 });
  droneSide(s, 120, 52, 1);
  return s.svg({ decorative: true });
}

export function oceanDrone() {
  const s = new Sheet("ocean-drone", 240, 170, { title: "Pen sketch of a drone over waves, linked to a satellite." });
  const wave = (y, x0, x1, amp) => {
    const pts = [];
    for (let x = x0; x <= x1; x += 18) pts.push([x, y + Math.sin((x - x0) / 14) * amp]);
    s.curve(pts, { w: 2.4 });
  };
  wave(128, 10, 230, 5);
  wave(148, 40, 200, 4);
  droneSide(s, 96, 74, 1);
  s.dash([[96, 104], [98, 112], [96, 120]], { cls: "d-bl" });
  // satellite
  s.fillRect(193, 22, 16, 12, { dx: 2, dy: 2 });
  s.rect(193, 22, 16, 12, { sw: 2.2, over: 1 });
  s.rect(170, 25, 20, 7, { sw: 1.8, over: 1 });
  s.rect(212, 25, 20, 7, { sw: 1.8, over: 1 });
  s.dash([[132, 62], [160, 50], [190, 40]], { cls: "d-bl" });
  return s.svg({ decorative: true });
}

export function terrainDoodle() {
  const s = new Sheet("terrain", 240, 170, { title: "Pen sketch of a rover on bumpy ground with a LiDAR scan ahead of it." });
  s.curve([[8, 134], [50, 132], [90, 130], [124, 120], [148, 96], [172, 82], [198, 90], [232, 102]], { w: 2.6 });
  s.rrect(30, 74, 76, 26, 6, { sw: 2.8 });
  s.line(88, 74, 88, 50, { w: 2.2 });
  s.rect(80, 40, 18, 10, { sw: 2, over: 1 });
  for (const x of [44, 68, 92]) s.circle(x, 114, 13, { w: 2.4 });
  s.arc(104, 86, 46, -0.95, 0.35, { layer: "bl", w: 1.8 });
  s.arc(104, 86, 66, -0.8, 0.28, { layer: "bl", w: 1.8 });
  s.fillCircle(176, 74, 7, { dx: 2, dy: 2 });
  return s.svg({ decorative: true });
}

export function thesisDoodle() {
  const s = new Sheet("thesis-bot", 240, 170, { title: "Pen sketch of a tracked robot with a jointed arm reaching a tomato." });
  s.line(8, 152, 232, 152, { w: 2.4 });
  s.rrect(38, 118, 112, 34, 16, { sw: 2.8 });
  for (const x of [0, 1, 2]) s.circle(66 + x * 28, 135, 6, { w: 1.8 });
  s.rrect(62, 100, 64, 18, 5, { sw: 2.4 });
  s.line(92, 100, 124, 58, { w: 3 });
  s.line(124, 58, 176, 44, { w: 3 });
  s.circle(92, 100, 6, { w: 2.2 });
  s.circle(124, 58, 6, { w: 2.2 });
  s.bez([176, 44], [188, 38], null, [190, 52], { w: 2.4 });
  s.bez([176, 44], [186, 58], null, [182, 68], { w: 2.4 });
  s.circle(198, 62, 13, { w: 2.6 });
  s.hatch(ring(198, 62, 10, 10), { gap: 5, angle: -40, w: 1.4, layer: "rd", inset: 1.5 });
  return s.svg({ decorative: true });
}

/* ─────────────────────────────  pen marks on a real photo  ───────────────────────────── */
// items: { ring:[cx,cy,rx,ry] } | { label:[x,y,text], arrow:[x1,y1,x2,y2,bend] }  in photo pixels
export function marked(id, w, h, items) {
  const s = new Sheet(id, w, h, { cls: "on-photo", k: w / 720 });
  let n = 0;
  items.forEach((it) => {
    if (it.ring) s.ellipse(it.ring[0], it.ring[1], it.ring[2], it.ring[3], { layer: "rd", w: 3.4, turns: 1.1 });
    if (it.label) {
      const [x, y, t] = it.label;
      s.note(n++, () => {
        s.text(x, y, t, { size: 32, rot: it.rot ?? -3 });
        if (it.arrow) s.arrow(it.arrow[0], it.arrow[1], it.arrow[2], it.arrow[3], { bend: it.arrow[4] ?? 0.2, head: 12, w: 2.6 });
      });
    }
  });
  return s.svg({ decorative: true });
}

export const MARKS = {
  "mongoltori-rover-field": { w: 703, h: 527, items: [
    { ring: [466, 46, 34, 30] },
    { ring: [336, 232, 68, 98] },
    { ring: [448, 354, 106, 36] },
    { ring: [250, 440, 48, 52] },
    { label: [96, 58, "camera on a mast"], arrow: [330, 56, 424, 48, -0.12] },
    { label: [66, 140, "robotic arm"], arrow: [190, 150, 262, 196, 0.2] },
    { label: [500, 296, "electronics box"], arrow: [592, 304, 552, 334, -0.2] },
    { label: [36, 508, "wheels"], arrow: [126, 494, 204, 464, -0.2] },
  ] },
  "dichari-rover": { w: 960, h: 767, items: [
    { ring: [528, 110, 86, 64] },
    { ring: [417, 368, 40, 44] },
    { ring: [345, 545, 100, 76] },
    { label: [590, 50, "mast with sensors"], arrow: [700, 66, 616, 96, 0.25] },
    { label: [96, 318, "beacon"], arrow: [214, 326, 372, 360, 0.15] },
    { label: [110, 700, "tracks"], arrow: [210, 676, 292, 624, -0.2] },
  ] },
  "greenhouse-robot": { w: 960, h: 720, items: [
    { ring: [790, 305, 70, 62] },
    { ring: [300, 414, 56, 44] },
    { ring: [340, 592, 152, 114] },
    { label: [560, 452, "picks the fruit"], arrow: [740, 424, 788, 380, 0.2] },
    { label: [60, 60, "arm with six joints"], arrow: [330, 78, 520, 118, 0.12] },
    { label: [40, 345, "control box"], arrow: [200, 360, 262, 410, 0.2] },
    { label: [590, 686, "tracks"], arrow: [660, 668, 520, 640, 0.15] },
  ] },
  "iot-all-devices": { w: 1143, h: 859, items: [
    { ring: [507, 603, 190, 178] },
    { ring: [757, 187, 64, 42] },
    { ring: [172, 405, 36, 31] },
    { ring: [922, 468, 40, 33] },
    { label: [30, 70, "emergency buttons"], arrow: [120, 96, 150, 366, 0.12] },
    { label: [590, 70, "siren box"], arrow: [690, 92, 742, 140, 0.18] },
    { label: [560, 818, "break-glass detector"], arrow: [548, 806, 540, 782, -0.2] },
  ] },
};

/* ─────────────────────────────  a hand-drawn tick for tables  ───────────────────────────── */
export function tickSvg(seed) {
  const s = new Sheet("tick-" + seed, 36, 34, {});
  s.tick(3, 4, 27, { w: 3.6 });
  return s.svg({ decorative: true, cls: "tickmark" });
}

/* ─────────────────────────────  small hand marks used in lists  ───────────────────────────── */
// a blue arrow, a red cross, and a plain tick for lists (the tick is tickSvg above)
export function arrowSvg(seed) {
  const s = new Sheet("arrow-" + seed, 60, 40, {});
  s.arrow(5, 31, 54, 11, { bend: -0.3, head: 11, w: 2.7 });
  return s.svg({ decorative: true, cls: "handarrow" });
}
export function crossSvg(seed) {
  const s = new Sheet("cross-" + seed, 30, 30, {});
  s.line(5, 6, 25, 25, { layer: "rd", w: 3.6, over: 1 });
  s.line(25, 5, 6, 25, { layer: "rd", w: 3.6, over: 1 });
  return s.svg({ decorative: true, cls: "crossmark" });
}
// an empty checkbox drawn with the pen (used on the contact page); the tick is added by CSS when ticked
export function boxSvg(seed) {
  const s = new Sheet("box-" + seed, 34, 34, {});
  s.poly([[6, 7], [28, 6], [29, 28], [6, 29], [6, 6]], { w: 2.8, over: 1.6 });
  return s.svg({ decorative: true, cls: "boxmark" });
}

/* ─────────────────────────────  the favicon: an F, inked by hand, on marker yellow  ───────────────────────────── */
export function favicon() {
  const s = new Sheet("favicon", 64, 64, {});
  s.fill([[6, 6], [58, 6], [58, 58], [6, 58]], { dx: 0, dy: 0 });
  s.line(22, 15, 22, 50, { w: 7.5, over: 0, flat: true });
  s.line(21, 16, 46, 15, { w: 7, over: 0, flat: true });
  s.line(22, 33, 40, 32, { w: 6.5, over: 0, flat: true });
  const { mk, ink } = s.layers;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><style>.m{fill:#FFE14D}.i{fill:#22262D}@media (prefers-color-scheme:dark){.m{fill:#F2C94C}}</style><g class="m" clip-path="inset(0 round 14)">${mk.join("")}</g><g class="i">${ink.join("")}</g></svg>`;
}

export const ARTS = { rover, autonomy, mission, pipeline, alerts, tradeoff, docLanding, oceanDrone, terrainDoodle, thesisDoodle };
