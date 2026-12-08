// Turns the content in projects.mjs into HTML: plates (drawings with a line each), the folded full story, photos, links.
import { esc, inline, icon } from "./html.mjs";
import { tick, arrow, mark, hand, print, printLink, drawing } from "./parts.mjs";

const list = (items) => `<ul class="nb-list">${items.map((t) => `<li>${inline(t)}</li>`).join("")}</ul>`;

export function renderBlock(L, b) {
  if (b.p) return `<p>${inline(b.p)}</p>`;
  if (b.ul) return list(b.ul);
  if (b.note) return `<aside class="nb-aside"><p class="hand">${inline(b.note)}</p></aside>`;
  if (b.cards)
    return `<div class="nb-cards">${b.cards.map((c) => `<article class="nb-card"><h4>${esc(c.title)}</h4><p>${inline(c.text)}</p></article>`).join("")}</div>`;
  if (b.stats)
    return `<ul class="nb-stats">${b.stats.map((s) => `<li><strong>${esc(s.n)}</strong><span>${esc(s.label)}</span></li>`).join("")}</ul>`;
  if (b.steps)
    return `<ol class="nb-steps">${b.steps.map((s) => `<li><h4>${esc(s.title)}</h4><p>${inline(s.text)}</p></li>`).join("")}</ol>`;
  if (b.cols)
    return `<div class="nb-cols">${b.cols.map((c) => `<div><h4>${esc(c.title)}</h4>${list(c.ul)}</div>`).join("")}</div>`;
  if (b.table) {
    const t = b.table;
    return `<figure class="nb-tablefig"><div class="nb-tablewrap" tabindex="0" role="region" aria-label="${esc(t.label || "Table")}"><table class="nb-table">
<thead><tr>${t.head.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead>
<tbody>${t.rows.map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${inline(c)}</th>` : `<td>${inline(c)}</td>`)).join("")}</tr>`).join("")}</tbody>
</table></div>${t.caption ? `<figcaption>${inline(t.caption)}</figcaption>` : ""}</figure>`;
  }
  if (b.figure) {
    const f = b.figure;
    return print(L, f.img, { alt: f.alt, caption: f.caption, sizes: "(min-width: 900px) 640px, 100vw", cls: "inline" });
  }
  throw new Error("Unknown block: " + JSON.stringify(b).slice(0, 80));
}

// ───────────── plates: a drawing (or a short log) with a heading and one sentence ─────────────
const logMark = { cross: () => mark("xx", 0, "nb-tick cross"), arrow: () => arrow(0, "log-arrow"), tick: () => tick(1) };

export function renderPlates(plates) {
  return plates
    .map(
      (p) => `
<section class="nb-plate" id="${p.id}">
  <h2>${esc(p.title)}</h2>
  ${p.art ? `<div class="nb-art">${drawing(p.art)}</div>` : ""}
  ${
    p.log
      ? `<ol class="nb-log">${p.log
          .map((r) => `<li><span class="lg-mark">${logMark[r.mark]()}</span><div><p class="hand">${esc(r.label)}</p><p>${inline(r.text)}</p></div></li>`)
          .join("")}</ol>`
      : ""
  }
  ${p.text ? `<p class="plate-text">${inline(p.text)}</p>` : ""}
</section>`
    )
    .join("\n");
}

// ───────────── the long version, folded away ─────────────
export const renderFold = (L, sections) => `
<section class="nb-full" id="full-story">
  <div class="nb-head"><h2>The full story</h2>${hand("open what you want to read")}</div>
  <div class="folds">
  ${sections
    .map(
      (s) => `<details class="nb-fold" id="${s.id}">
    <summary><span class="fold-title">${esc(s.title)}</span><span class="fold-plus" aria-hidden="true"></span></summary>
    <div class="nb-prose">${s.blocks.map((b) => renderBlock(L, b)).join("\n")}</div>
  </details>`
    )
    .join("\n")}
  </div>
</section>`;

export function renderGallery(L, items, { title = "Photos" } = {}) {
  if (!items?.length) return "";
  return `
<section class="nb-sec nb-gallery-sec" id="photos">
  <div class="nb-head"><h2>${esc(title)}</h2>${hand("tap one to see it bigger")}</div>
  <ul class="nb-gallery" data-gallery>
    ${items
      .map(
        (g, i) => `<li class="${g.wide ? "wide" : ""}${i % 3 === 1 ? " drop" : ""}">${printLink(L, g.img, {
          alt: g.alt,
          caption: g.caption,
          handCaption: true,
          focus: g.focus,
          shape: g.shape,
          cls: g.cls,
          sizes: g.wide ? "(min-width: 900px) 700px, 100vw" : "(min-width: 900px) 340px, (min-width: 701px) 50vw, 100vw",
        })}</li>`
      )
      .join("\n")}
  </ul>
</section>`;
}

export function renderLinks(links) {
  if (!links?.length) return "";
  return `
<section class="nb-sec" id="links">
  <div class="nb-head"><h2>Read more</h2></div>
  <ul class="nb-linklist">
    ${links
      .map(
        (l) => `<li><a href="${l.href}" target="_blank" rel="noopener"><span class="ll-title">${esc(l.label)}</span><span class="ll-note">${esc(l.note || "")}</span>${icon("up-right")}<span class="sr-only"> (opens in a new tab)</span></a></li>`
      )
      .join("\n")}
  </ul>
</section>`;
}
