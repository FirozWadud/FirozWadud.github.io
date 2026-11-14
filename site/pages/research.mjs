import { site } from "../data/site.mjs";
import { papers, thesis, interests, me } from "../data/research.mjs";
import { linker, icon, esc } from "../lib/html.mjs";
import { pageHead, chips, emailLink } from "../lib/layout.mjs";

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
  const authorList = (arr) =>
    arr.map((a) => (norm(a) === norm(me) ? `<strong class="me">${esc(a)}</strong>` : esc(a))).join(", ");

  const paperCard = (p) => `
<article class="card paper reveal" id="paper-${p.id}">
  <div class="paper-meta">
    <p class="kicker">${esc(p.publisher)} · ${p.year}</p>
    <h3>${esc(p.title)}</h3>
    <p class="authors">${authorList(p.authors)}</p>
    <p class="venue">${esc(p.venue)}<br><span>${esc(p.place)}${p.code ? ` · ${esc(p.code)}` : ""}</span></p>
  </div>
  <div class="paper-body">
    <p class="plain"><span class="plain-tag">In plain English</span>${esc(p.plain)}</p>
    ${chips(p.keywords)}
    <p class="paper-actions">
      ${p.link ? `<a class="btn btn-sm" href="${p.link.href}" target="_blank" rel="noopener">${icon("up-right")}${p.doi ? "Open the paper (DOI)" : "Open the listing"}<span class="sr-only"> (opens in a new tab)</span></a>` : ""}
      <button class="btn btn-sm btn-ghost" type="button" data-copy-text="${esc(citation(p))}">${icon("copy")}<span>Copy citation</span></button>
    </p>
  </div>
</article>`;

  const main = `
${pageHead({
  eyebrow: "Research",
  title: "Papers, a thesis, and what I want to work on",
  lead: "Three conference papers from 2023 and my B.Sc. thesis. Each has a plain-English summary first, because the abstract is for specialists and this page is for everyone.",
})}
<section class="section">
  <div class="wrap">
    <h2 class="sec-title">Conference papers</h2>
    <div class="paper-grid">${papers.map(paperCard).join("\n")}</div>
    <p class="fine reveal">Want to read one in full? ${emailLink(L, { cls: "text-link", html: "Email me" })} and I’ll point you to the best way to get it.</p>
  </div>
</section>
<section class="section tinted" id="thesis">
  <div class="wrap thesis reveal">
    <div>
      <p class="eyebrow">B.Sc. thesis · ${esc(thesis.date)}</p>
      <h2>${esc(thesis.title)}</h2>
      <p class="authors">${authorList(thesis.authors)}</p>
      <p class="venue">${esc(thesis.school)}<br><span>${esc(thesis.supervisors)}</span></p>
    </div>
    <div class="thesis-side">
      <p>${esc(thesis.plain)}</p>
      <a class="btn" href="${L(thesis.caseStudy)}">Read the case study ${icon("arrow")}</a>
    </div>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <h2 class="sec-title">Where I want to take it</h2>
    <p class="lead narrow">The questions I would like to work on next, in a PhD or a research-minded team.</p>
    <ul class="interest-grid">
      ${interests.map((i) => `<li class="card reveal"><h3>${esc(i.title)}</h3><p>${esc(i.text)}</p></li>`).join("")}
    </ul>
  </div>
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
