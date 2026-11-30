import { site, signposts, highlights, sketches } from "../data/site.mjs";
import { projects } from "../data/projects.mjs";
import { papers, thesis } from "../data/research.mjs";
import { linker, icon, esc } from "../lib/html.mjs";
import { personLd, prettyDate } from "../lib/layout.mjs";
import { worldMap, mapBlock } from "../lib/map.mjs";
import { tick, arrow, hand, print, chips, mark, drawing } from "../lib/parts.mjs";
import { entry, moreStrip } from "./work.mjs";

export default function home() {
  const L = linker(0);
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);
  const map = worldMap();

  const hero = `
<section class="nb-hero" id="start">
  <div>
    <p class="hand nb-stamp">last updated ${prettyDate()}</p>
    <h1><span>Hi, I’m Firoz.</span> <span>I build things that</span> <span>see, move and learn.</span></h1>
    <p class="nb-lead">AI and robotics student at KTH in Stockholm. I learn by building: rescue robots for an international final, a tomato-picking robot for my thesis, and AI that fits on a CubeSat.</p>
    <div class="nb-open">
      <p class="hand">looking for</p>
      <ul>
        <li>${mark("bx", 0, "nb-box")}<span><strong>Now:</strong> a thesis internship (spring 2027) and part-time work</span></li>
        <li>${mark("bx", 1, "nb-box")}<span><strong>Next:</strong> a PhD from autumn 2027</span></li>
      </ul>
    </div>
    <p class="nb-cta"><a class="nb-btn primary" href="${L("projects/")}">See my work ${icon("arrow")}</a><a class="nb-btn" href="${L(site.cv)}" download>${icon("download")}Download CV</a></p>
  </div>
  <div class="nb-hero-fig">
    ${print(L, site.portrait.img, { alt: site.portrait.alt, shape: "portrait", focus: site.portrait.focus, sizes: "(min-width: 1100px) 380px, 300px", eager: true, cls: "portrait-print" })}
    <p class="nb-fig-note">${arrow(0)}<span class="hand">hello, that’s me</span></p>
  </div>
</section>
<figure class="nb-rover" aria-label="A hand-drawn rover with notes">
  ${drawing("rover")}
</figure>`;

  const contents = `
<section class="nb-sec" id="where">
  <div class="nb-head"><h2>Where to find what</h2>${hand("six places, one click each")}</div>
  <ul class="nb-toc">
    ${signposts.map((s) => `<li><a href="${L(s.href)}"><span class="nm">${esc(s.title)}</span><span class="dots" aria-hidden="true"></span><span class="ds">${esc(s.text)}</span></a></li>`).join("")}
  </ul>
  <div class="nb-done">
    ${hand("done so far")}
    <ul>
      ${highlights.map((h, i) => `<li><a href="${L(h.href)}">${tick(i)}<span class="t"><strong>${esc(h.big)}:</strong> ${esc(h.small)}</span></a></li>`).join("")}
    </ul>
  </div>
</section>`;

  const work = `
<section class="nb-sec" id="work">
  <div class="nb-head"><h2>Two case studies</h2>${hand("the problem, what I built, what I learned")}</div>
  <ul class="nb-entries">${featured.map((p, i) => entry(L, p, { n: i })).join("")}</ul>
  ${moreStrip(L, more)}
</section>`;

  const ledgerRow = (p, i) => `<li><a href="${L(p.href)}">${p.doodle}<span class="hand yr">${p.year}</span><span class="lg-body"><strong>${esc(p.title)}</strong><span class="v">${esc(p.short)}</span></span></a></li>`;
  const research = `
<section class="nb-sec" id="research">
  <div class="nb-head"><h2>Papers and a thesis</h2><a class="nb-textlink" href="${L("research/")}">Read the summaries</a></div>
  <ol class="nb-ledger">
    ${[
      ...papers.map((p) => ({ year: p.year, title: p.title, short: p.short, href: "research/#paper-" + p.id, doodle: drawing(p.doodle) })),
      { year: 2022, title: thesis.title, short: thesis.short, href: "research/#thesis", doodle: drawing(thesis.doodle) },
    ].map(ledgerRow).join("")}
  </ol>
</section>`;

  const journey = `
<section class="nb-sec" id="journey">
  <div class="nb-head"><h2>Where I’ve been</h2>${hand("Dhaka to Stockholm, with a few stops")}</div>
  <a class="nb-map-link" href="${L("journey/")}" aria-label="Open the journey page: map and timeline">${mapBlock(map, "world")}</a>
  <p class="nb-more-cta"><a class="nb-btn" href="${L("journey/")}">Open the map and timeline</a></p>
</section>`;

  const about = `
<section class="nb-sec" id="about">
  <div class="nb-head"><h2>Away from the screen</h2>${hand("pencil, guitar, a garden")}</div>
  <ul class="nb-sketches">
    ${sketches
      .slice(0, 3)
      .map((s) => `<li>${print(L, s.img, { alt: s.alt, shape: "nat", sizes: "(min-width: 900px) 340px, 80vw", caption: s.caption, handCaption: true })}</li>`)
      .join("")}
  </ul>
  <p class="nb-more-cta"><a class="nb-btn" href="${L("about/")}">More about me</a></p>
</section>`;

  return {
    path: "",
    depth: 0,
    key: "home",
    big: true,
    title: `${site.name}: AI and robotics, computer vision and autonomous systems`,
    description: site.description,
    ld: [personLd()],
    main: [hero, contents, work, research, journey, about].join("\n"),
  };
}
