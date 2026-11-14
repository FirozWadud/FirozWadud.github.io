// Turns the content blocks in projects.mjs into HTML.
import { esc, inline, img, imgLarge, icon } from "./html.mjs";

const list = (items, cls = "ticks") => `<ul class="${cls}">${items.map((t) => `<li>${inline(t)}</li>`).join("")}</ul>`;

export function renderBlock(L, b) {
  if (b.p) return `<p>${inline(b.p)}</p>`;
  if (b.ul) return list(b.ul);
  if (b.note) return `<aside class="note">${icon("leaf")}<p>${inline(b.note)}</p></aside>`;
  if (b.cards)
    return `<div class="mini-grid">${b.cards.map((c) => `<article class="tile"><h3>${esc(c.title)}</h3><p>${inline(c.text)}</p></article>`).join("")}</div>`;
  if (b.stats)
    return `<ul class="stat-row">${b.stats.map((s) => `<li><strong>${esc(s.n)}</strong><span>${esc(s.label)}</span></li>`).join("")}</ul>`;
  if (b.steps)
    return `<ol class="steps">${b.steps.map((s) => `<li><h3>${esc(s.title)}</h3><p>${inline(s.text)}</p></li>`).join("")}</ol>`;
  if (b.cols)
    return `<div class="cols">${b.cols.map((c) => `<div class="col"><h3>${esc(c.title)}</h3>${list(c.ul)}</div>`).join("")}</div>`;
  if (b.table) {
    const t = b.table;
    return `<figure class="table-fig"><div class="table-wrap" tabindex="0" role="region" aria-label="${esc(t.label || "Table")}"><table>
<thead><tr>${t.head.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead>
<tbody>${t.rows.map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${inline(c)}</th>` : `<td>${inline(c)}</td>`)).join("")}</tr>`).join("")}</tbody>
</table></div>${t.caption ? `<figcaption>${inline(t.caption)}</figcaption>` : ""}</figure>`;
  }
  if (b.figure) {
    const f = b.figure;
    return `<figure class="inline-fig">${img(L, f.img, { alt: f.alt, sizes: "(min-width: 900px) 720px, 100vw" })}${f.caption ? `<figcaption>${inline(f.caption)}</figcaption>` : ""}</figure>`;
  }
  throw new Error("Unknown block: " + JSON.stringify(b).slice(0, 80));
}

export const renderSection = (L, s) => `
<section class="case-sec reveal" id="${s.id}" data-section>
  <h2>${esc(s.title)}</h2>
  ${s.blocks.map((b) => renderBlock(L, b)).join("\n")}
</section>`;

export function renderGallery(L, items, { title = "Photos" } = {}) {
  if (!items?.length) return "";
  // The grid has two columns. Work out which pictures would sit alone on a row
  // and let them span both columns, so there are never gaps.
  const span = [];
  let col = 0;
  items.forEach((g, i) => {
    const next = items[i + 1];
    if (g.wide || (col === 0 && (!next || next.wide))) {
      span[i] = true;
      col = 0;
    } else {
      span[i] = false;
      col = (col + 1) % 2;
    }
  });
  return `
<section class="case-sec gallery-sec reveal" id="photos" data-section>
  <h2>${esc(title)}</h2>
  <ul class="gallery" data-gallery>
    ${items
      .map(
        (g, i) => `<li class="${span[i] ? "wide" : ""}"><figure>
      <a class="lb" href="${imgLarge(L, g.img)}" data-caption="${esc(g.caption || "")}" data-alt="${esc(g.alt)}">${img(L, g.img, { alt: g.alt, sizes: span[i] ? "(min-width: 900px) 740px, 100vw" : "(min-width: 900px) 360px, (min-width: 701px) 50vw, 100vw", focus: g.focus })}<span class="lb-zoom" aria-hidden="true">${icon("up-right")}</span></a>
      ${g.caption ? `<figcaption>${esc(g.caption)}</figcaption>` : ""}
    </figure></li>`
      )
      .join("\n")}
  </ul>
</section>`;
}

export function renderLinks(links) {
  if (!links?.length) return "";
  return `
<section class="case-sec reveal" id="links" data-section>
  <h2>Read and see more</h2>
  <ul class="link-list">
    ${links
      .map(
        (l) => `<li><a href="${l.href}" target="_blank" rel="noopener"><span class="ll-title">${esc(l.label)}</span><span class="ll-note">${esc(l.note || "")}</span>${icon("up-right")}<span class="sr-only"> (opens in a new tab)</span></a></li>`
      )
      .join("\n")}
  </ul>
</section>`;
}
