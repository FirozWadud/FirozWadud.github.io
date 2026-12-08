// The Work index and one case-study page per project that has page: true
import { site } from "../data/site.mjs";
import { projects } from "../data/projects.mjs";
import { linker, icon, esc, inline } from "../lib/html.mjs";
import { tick, arrow, hand, print, chips } from "../lib/parts.mjs";
import { renderPlates, renderFold, renderGallery, renderLinks } from "../lib/blocks.mjs";

const hrefOf = (p) => (p.page ? `projects/${p.slug}/` : p.href || `projects/#${p.slug}`);

// A big entry: date in the margin, text on the left, a print and a hand note on the right.
export function entry(L, p, { n = 0, compact = false } = {}) {
  return `
<li class="nb-entry${compact ? " compact" : ""}" id="${p.slug}">
  <p class="hand nb-date">${esc(p.date)}</p>
  <div class="ent-text">
    <p class="nb-kicker">${esc(p.kicker)}</p>
    <h3><a href="${L(hrefOf(p))}">${esc(p.title)}</a></h3>
    <p class="sum">${esc(p.summary)}</p>
    ${chips(p.chips.slice(0, 4))}
    <p class="nb-result">${tick(n)}<span><strong>${esc(p.result[0])}</strong> ${esc(p.result[1])}</span></p>
    <a class="nb-textlink" href="${L(hrefOf(p))}">Read the case study</a>
  </div>
  <div class="ent-pic">
    ${print(L, p.card.img, { alt: p.card.alt, focus: p.card.focus, sizes: compact ? "(min-width: 900px) 360px, 100vw" : "(min-width: 1100px) 520px, 100vw" })}
    <p class="nb-note">${arrow(n)}<span class="hand">${esc(p.note)}</span></p>
  </div>
</li>`;
}

// A row of links to everything else, for the home page
export const moreStrip = (L, items) => `
<div class="nb-more">
  <h3>Also built</h3>
  <ul>${items.map((p) => `<li><a href="${L(hrefOf(p))}">${esc(p.title)}</a></li>`).join("")}</ul>
</div>`;

export function workIndex() {
  const L = linker(1);
  const featured = projects.filter((p) => p.featured);
  const earlier = projects.filter((p) => !p.featured && p.page);
  const short = projects.filter((p) => !p.featured && !p.page);
  const main = `
<section class="nb-pagehead">
  <h1>Things I’ve built</h1>
  ${hand("two long stories, then the short ones")}
</section>
<ul class="nb-entries first">${featured.map((p, i) => entry(L, p, { n: i })).join("")}</ul>
<section class="nb-sec" id="earlier">
  <div class="nb-head"><h2>Earlier</h2></div>
  <ul class="nb-entries">${earlier.map((p, i) => entry(L, p, { n: i + 2, compact: true })).join("")}</ul>
</section>
<section class="nb-sec" id="more">
  <div class="nb-head"><h2>Smaller builds and research</h2>${hand("shorter, but real")}</div>
  <ul class="nb-index">
    ${short
      .map(
        (p) => `<li id="${p.slug}">
      <p class="nb-kicker">${esc(p.kicker)}</p>
      <h3>${p.href ? `<a href="${L(p.href)}">${esc(p.title)}</a>` : esc(p.title)}</h3>
      <p class="sum">${esc(p.summary)}</p>
      <p class="role hand">${esc(p.role)}</p>
      ${chips(p.chips)}
    </li>`
      )
      .join("")}
  </ul>
</section>`;
  return {
    path: "projects/",
    depth: 1,
    key: "work",
    title: `Work · ${site.name}`,
    description:
      "Projects by Md Firoz Wadud: the Dichari rescue robots, a tomato-harvesting robot, the Mongol-Tori Mars rover, SMS fire alarms, edge AI for a CubeSat and more.",
    main,
  };
}

export function casePages() {
  const cases = projects.filter((p) => p.page);
  return cases.map((p, i) => {
    const L = linker(2);
    const prev = cases[(i + cases.length - 1) % cases.length];
    const next = cases[(i + 1) % cases.length];
    const nextLink = (q, dir) => `<a class="${dir}" href="${L("projects/" + q.slug + "/")}" rel="${dir}">
      <span class="hand">${dir === "prev" ? "previous" : "next"}</span>
      <strong>${dir === "prev" ? icon("arrow-left") : ""}${esc(q.title)}${dir === "next" ? icon("arrow") : ""}</strong></a>`;

    const main = `
<article class="nb-case">
  <nav class="nb-crumbs" aria-label="Breadcrumb"><a href="${L("projects/")}">Work</a><span aria-hidden="true">/</span><span aria-current="page">${esc(p.title)}</span></nav>
  <header class="nb-case-head">
    <div>
      <p class="nb-kicker">${esc(p.kicker)}</p>
      <h1>${esc(p.title)}</h1>
      <p class="tag">${esc(p.tagline)}</p>
      ${chips(p.chips)}
    </div>
    ${print(L, p.hero.img, { alt: p.hero.alt, shape: "nat", marks: p.hero.marks, eager: true, sizes: "(min-width: 1100px) 440px, 100vw", cls: "hero-print" })}
  </header>
  <div class="nb-case-sum">
    <dl class="nb-facts nb-card plain">
      ${p.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${inline(v)}</dd></div>`).join("")}
    </dl>
    <ul class="nb-outcomes" aria-label="Outcomes">
      ${p.outcomes.map((o, j) => `<li>${tick(j)}<span><strong>${esc(o.n)}</strong> ${esc(o.label)}</span></li>`).join("")}
    </ul>
  </div>
  ${renderPlates(p.plates)}
  ${renderFold(L, p.sections)}
  ${renderGallery(L, p.gallery)}
  ${renderLinks(p.links)}
  <nav class="nb-next" aria-label="More case studies">
    ${nextLink(prev, "prev")}
    ${nextLink(next, "next")}
  </nav>
</article>`;
    return {
      path: `projects/${p.slug}/`,
      depth: 2,
      key: "work",
      title: `${p.title}: ${p.kicker.split(",")[0]} · ${site.name}`,
      description: p.summary,
      image: `assets/img/og-${p.slug}.jpg`,
      main,
    };
  });
}
