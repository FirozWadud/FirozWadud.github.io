// The Work index and one case-study page per project that has page: true
import { site } from "../data/site.mjs";
import { projects, filters } from "../data/projects.mjs";
import { linker, img, icon, esc, inline } from "../lib/html.mjs";
import { pageHead, caseCard, miniCard, filterBar, chips } from "../lib/layout.mjs";
import { renderSection, renderGallery, renderLinks } from "../lib/blocks.mjs";

export function workIndex() {
  const L = linker(1);
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);
  const main = `
${pageHead({
  eyebrow: "Work",
  title: "Things I’ve built",
  lead: "Robots, vision systems and research prototypes. Three case studies go into detail; the smaller builds below are short summaries, and more will follow.",
})}
<div class="wrap filter-wrap">
  ${filterBar({ label: "Filter projects by topic", items: filters, target: "#work-items", noun: "projects" })}
</div>
<div class="wrap work-body" id="work-items">
  <section data-filter-section aria-labelledby="cases-h">
    <h2 class="sec-title" id="cases-h">Case studies</h2>
    <div class="case-grid">
      ${featured.map((p, i) => caseCard(L, p, { feature: i === 0, eager: i === 0 })).join("\n")}
    </div>
  </section>
  <section id="more" data-filter-section aria-labelledby="more-h">
    <h2 class="sec-title" id="more-h">Smaller builds and research</h2>
    <div class="mini-cards">
      ${more.map((p) => miniCard(L, p)).join("\n")}
    </div>
  </section>
  <p class="empty-note" data-filter-empty hidden>Nothing matches that filter yet.</p>
</div>`;
  return {
    path: "projects/",
    depth: 1,
    key: "work",
    title: `Work · ${site.name}`,
    description:
      "Projects by Md Firoz Wadud: the Mongol-Tori Mars rover, the Dichari rescue robots, a tomato-harvesting robot, edge AI for a CubeSat and more.",
    main,
  };
}

export function casePages() {
  const cases = projects.filter((p) => p.page);
  return cases.map((p, i) => {
    const L = linker(2);
    const prev = cases[(i + cases.length - 1) % cases.length];
    const next = cases[(i + 1) % cases.length];
    const sections = [
      ...p.sections.map((s) => ({ id: s.id, title: s.title })),
      ...(p.gallery?.length ? [{ id: "photos", title: "Photos" }] : []),
      ...(p.links?.length ? [{ id: "links", title: "Read and see more" }] : []),
    ];
    const nextCard = (q, dir) => `<a class="next-card ${dir}" href="${L("projects/" + q.slug + "/")}" rel="${dir === "prev" ? "prev" : "next"}">
      <span class="nc-dir">${dir === "prev" ? icon("arrow-left") + "Previous case study" : "Next case study" + icon("arrow")}</span>
      <strong>${esc(q.title)}</strong><span>${esc(q.kicker)}</span></a>`;

    const main = `
<article class="case">
  <header class="case-head">
    <div class="wrap">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="${L("projects/")}">Work</a><span aria-hidden="true">/</span><span aria-current="page">${esc(p.title)}</span></nav>
      <div class="case-head-grid">
        <div class="case-head-text">
          <p class="eyebrow">${esc(p.kicker)}</p>
          <h1>${esc(p.title)}</h1>
          <p class="lead">${esc(p.tagline)}</p>
          ${chips(p.chips)}
        </div>
        <figure class="case-hero" style="view-transition-name:img-${p.slug}">${img(L, p.hero.img, { alt: p.hero.alt, sizes: "(min-width: 900px) 560px, 100vw", eager: true, focus: p.hero.focus })}</figure>
      </div>
    </div>
  </header>
  <div class="wrap case-summary">
    <dl class="facts">
      ${p.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${inline(v)}</dd></div>`).join("")}
    </dl>
    <ul class="outcomes" aria-label="Outcomes">
      ${p.outcomes.map((o) => `<li><strong>${esc(o.n)}</strong><span>${esc(o.label)}</span></li>`).join("")}
    </ul>
  </div>
  <div class="wrap case-layout">
    <aside class="toc" aria-label="On this page">
      <p class="toc-title">On this page</p>
      <ol class="wp-list" data-waypoints>
        ${sections.map((s) => `<li><a data-wp href="#${s.id}">${esc(s.title)}</a></li>`).join("")}
        <li class="wp-rover" aria-hidden="true">${icon("rover-top", "rover")}</li>
      </ol>
    </aside>
    <div class="case-main">
      ${p.sections.map((s) => renderSection(L, s)).join("\n")}
      ${renderGallery(L, p.gallery)}
      ${renderLinks(p.links)}
    </div>
  </div>
  <nav class="wrap case-next" aria-label="More case studies">
    ${nextCard(prev, "prev")}
    ${nextCard(next, "next")}
  </nav>
</article>`;
    return {
      path: `projects/${p.slug}/`,
      depth: 2,
      key: "work",
      title: `${p.title}: ${p.kicker.split(" · ")[0]} · ${site.name}`,
      description: p.summary,
      image: `assets/img/og-${p.slug}.jpg`,
      main,
    };
  });
}
