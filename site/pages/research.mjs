import { site } from "../data/site.mjs";
import { papers, thesis, interests, me } from "../data/research.mjs";
import { linker, icon, esc } from "../lib/html.mjs";
import { emailLink } from "../lib/layout.mjs";
import { hand, drawing, chips, mark } from "../lib/parts.mjs";

const norm = (s) => s.toLowerCase().replace(/[.\s]/g, "");

// "J. Uddin, Md. F. Wadud" style short names for a copyable citation
function citation(p) {
  const initials = (name) => {
    const parts = name.replace(/\./g, "").split(/\s+/);
    const last = parts.pop();
    return parts.map((x) => x[0].toUpperCase() + ".").join(" ") + " " + last;
  };
  const authors = p.authors.map(initials).join(", ");
  const where = p.doi ? `, ${p.publisher}, ${p.year}, doi: ${p.doi}.` : `, ${p.year}, paper ${p.code}.`;
  return `${authors}, “${p.title},” in ${p.venue}, ${p.place}${where}`;
}

export default function research() {
  const L = linker(1);
  const authorList = (arr) => arr.map((a) => (norm(a) === norm(me) ? `<strong class="me">${esc(a)}</strong>` : esc(a))).join(", ");

  const paper = (p) => `
<article class="nb-paper" id="paper-${p.id}">
  <div class="doodle">${drawing(p.doodle)}</div>
  <div class="pp-body">
    <p class="hand yr">${p.year}, ${esc(p.publisher)}</p>
    <h2>${esc(p.title)}</h2>
    <p class="plain">${esc(p.plain)}</p>
    <p class="authors">${authorList(p.authors)}</p>
    <p class="venue">${esc(p.venue)}. ${esc(p.place)}${p.code ? ` (${esc(p.code)})` : ""}.</p>
    ${chips(p.keywords)}
    <p class="pp-actions">
      ${p.link ? `<a class="nb-btn small" href="${p.link.href}" target="_blank" rel="noopener">${icon("up-right")}${p.doi ? "Open the paper" : "Open the listing"}<span class="sr-only"> (opens in a new tab)</span></a>` : ""}
      <button class="nb-btn small" type="button" data-copy-text="${esc(citation(p))}">${icon("copy")}<span>Copy citation</span></button>
    </p>
  </div>
</article>`;

  const main = `
<section class="nb-pagehead">
  <h1>Papers and a thesis</h1>
  ${hand("each one starts with a plain summary")}
</section>
<section class="nb-papers">
  ${papers.map(paper).join("\n")}
  <article class="nb-paper" id="thesis">
    <div class="doodle">${drawing(thesis.doodle)}</div>
    <div class="pp-body">
      <p class="hand yr">${esc(thesis.date)}, B.Sc. thesis</p>
      <h2>${esc(thesis.title)}</h2>
      <p class="plain">${esc(thesis.plain)}</p>
      <p class="authors">${authorList(thesis.authors)}</p>
      <p class="venue">${esc(thesis.school)}. ${esc(thesis.supervisors)}.</p>
      <p class="pp-actions"><a class="nb-btn small" href="${L(thesis.caseStudy)}">Read the case study ${icon("arrow")}</a>${thesis.link ? ` <a class="nb-btn small" href="${thesis.link}" target="_blank" rel="noopener">${icon("up-right")}Read the thesis<span class="sr-only"> (opens in a new tab)</span></a>` : ""}</p>
    </div>
  </article>
  <p class="nb-fine">Want to read one in full? ${emailLink(L, { cls: "nb-textlink", html: "Email me" })} and I’ll point you to the best way to get it.</p>
</section>
<section class="nb-sec" id="next">
  <div class="nb-head"><h2>What I want to work on next</h2>${hand("still open")}</div>
  <ul class="nb-open-list">
    ${interests.map((i, n) => `<li>${mark("bx", n, "nb-box")}<span><strong>${esc(i.title)}.</strong> ${esc(i.text)}</span></li>`).join("")}
  </ul>
</section>`;

  return {
    path: "research/",
    depth: 1,
    key: "research",
    title: `Research · ${site.name}`,
    description:
      "Research by Md Firoz Wadud: a digital twin for UAV precision landing (IEEE RAST 2023), two International Astronautical Congress 2023 papers on ocean-monitoring drones and rover navigation, and a greenhouse robotics thesis.",
    main,
  };
}
