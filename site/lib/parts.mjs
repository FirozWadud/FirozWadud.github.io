// Small pieces of markup that every page uses: pen-drawn marks, photo prints, hand notes, chips.
import { esc, img, imgLarge, images } from "./html.mjs";
import { marked, MARKS, ARTS } from "./art.mjs";
import { MARK_VIEW } from "./icons.mjs";

// A pen-drawn mark from the sprite. kind: tk (tick), ar (arrow), xx (cross), bx (box). i picks a variant so no two look the same.
const VARIANTS = { tk: 4, ar: 2, xx: 1, bx: 3 };
export const mark = (kind, i = 0, cls = "") =>
  `<svg class="mk mk-${kind}${cls ? " " + cls : ""}" viewBox="${MARK_VIEW[kind]}" aria-hidden="true" focusable="false"><use href="#${kind}${i % VARIANTS[kind]}"/></svg>`;
export const tick = (i = 0) => mark("tk", i, "nb-tick");
export const arrow = (i = 0, cls = "") => mark("ar", i, "nb-arrow" + (cls ? " " + cls : ""));

// handwriting, in blue ink
export const hand = (text, cls = "") => `<p class="hand${cls ? " " + cls : ""}">${esc(text)}</p>`;

export const chips = (arr, cls = "") =>
  arr && arr.length ? `<ul class="nb-chips${cls ? " " + cls : ""}">${arr.map((c) => `<li class="nb-chip">${esc(c)}</li>`).join("")}</ul>` : "";

const corners = '<span class="pc tl"></span><span class="pc tr"></span><span class="pc bl"></span><span class="pc br"></span>';

// A photo as a print held by four corners.
//   shape: "r43" crops to 4:3, "portrait" to 4:5, "nat" keeps the picture's own shape (needed when pen marks sit on top)
//   marks: the name of a pen overlay in art.mjs MARKS, drawn over the photo in the photo's own pixels
export function print(L, name, { alt = "", shape = "r43", sizes = "(min-width: 900px) 520px, 100vw", focus, caption = "", handCaption = false, eager = false, marks = "", cls = "", tag = "figure" } = {}) {
  const m = images[name];
  const overlay = marks ? marked(marks, MARKS[marks].w, MARKS[marks].h, MARKS[marks].items) : "";
  if (marks) alt += ` Hand-drawn notes point out: ${MARKS[marks].items.filter((i) => i.label).map((i) => i.label[2]).join(", ")}.`;
  const style = shape === "nat" && m ? ` style="--ar:${m.w} / ${m.h}"` : "";
  return `<${tag} class="print ${shape}${cls ? " " + cls : ""}${handCaption ? " hand-cap" : ""}"><div class="pic"${style}>${corners}${img(L, name, { alt, sizes, focus, eager })}${overlay}</div>${caption ? `<figcaption>${esc(caption)}</figcaption>` : ""}</${tag}>`;
}

// A print that opens in the photo viewer
export function printLink(L, name, { alt, caption = "", ...rest }) {
  const href = imgLarge(L, name);
  return `<a class="lb" href="${href}" data-caption="${esc(caption)}" data-alt="${esc(alt)}">${print(L, name, { alt, caption, tag: "div", ...rest })}</a>`;
}

// A small picture for a quiet row: no tape, no caption, no tilt. It still opens in the photo viewer.
// The height is set in CSS (.nb-thumb img), so the row stays even whatever shape each picture has.
export function thumbLink(L, name, { alt = "", sizes = "180px" } = {}) {
  return `<a class="lb nb-thumb" href="${imgLarge(L, name)}" data-caption="" data-alt="${esc(alt)}">${img(L, name, { alt, sizes })}</a>`;
}

// A pen drawing from art.mjs by name, wrapped as a plate
export const drawing = (name) => {
  if (!ARTS[name]) throw new Error(`Unknown drawing "${name}". Add it to ARTS in lib/art.mjs.`);
  return ARTS[name]();
};
