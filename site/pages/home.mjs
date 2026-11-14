import { site, signposts, highlights, sketches } from "../data/site.mjs";
import { projects } from "../data/projects.mjs";
import { papers, thesis } from "../data/research.mjs";
import { linker, img, icon, esc } from "../lib/html.mjs";
import { sectionHead, caseCard, personLd, emailLink } from "../lib/layout.mjs";
import { worldMap } from "../lib/map.mjs";

export default function home() {
  const L = linker(0);
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);
  const map = worldMap();
  const so = site.portrait;

  const hero = `
<section class="hero" id="start" data-rail="Start">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">Computer vision · Deep learning · Autonomous systems</p>
      <h1>Hi, I’m Firoz. I build things that <span class="hl hl-1">see</span>, <span class="hl hl-2">move</span> and <span class="hl hl-3">learn</span>.</h1>
      <p class="lead">M.Sc. student at KTH Royal Institute of Technology in Stockholm. I learned most of what I know by building: a Mars rover and rescue robots for international competitions, and a tomato-picking robot for my thesis, all on small budgets.</p>
      <ul class="avail" aria-label="Availability">
        <li><span class="dot" aria-hidden="true"></span><span><strong>Now:</strong> thesis internship (spring 2027) and part-time work</span></li>
        <li><span class="dot dot-later" aria-hidden="true"></span><span><strong>Next:</strong> PhD from autumn 2027</span></li>
      </ul>
      <p class="cta">
        <a class="btn btn-primary" href="${L("projects/")}">See my work ${icon("arrow")}</a>
        <a class="btn" href="${L(site.cv)}" download>${icon("download")}Download CV</a>
      </p>
    </div>
    <figure class="hero-portrait">
      <div class="arch">${img(L, so.img, { alt: so.alt, sizes: "(min-width: 900px) 440px, 80vw", eager: true, focus: so.focus })}</div>
      <span class="float-tag tag-a">${icon("pin")}Stockholm, Sweden</span>
      <span class="float-tag tag-b">Team lead · Mongol-Tori</span>
    </figure>
  </div>
</section>`;

  const where = `
<section class="section band" id="where" data-rail="Find">
  <div class="wrap">
    ${sectionHead({ eyebrow: "Start here", title: "Where to find what", lead: "Six places, one click each." })}
    <ul class="signposts">
      ${signposts
        .map(
          (s) => `<li class="reveal"><a class="signpost" href="${L(s.href)}">
        <span class="sp-ico">${icon(s.icon)}</span>
        <span class="sp-body"><strong>${esc(s.title)}</strong><span>${esc(s.text)}</span></span>
        ${icon("arrow", "go")}
      </a></li>`
        )
        .join("")}
    </ul>
    <ul class="highlights">
      ${highlights
        .map(
          (h) => `<li class="reveal"><a href="${L(h.href)}"><strong class="big">${esc(h.big)}</strong><span class="small">${esc(h.small)}</span></a></li>`
        )
        .join("")}
    </ul>
  </div>
</section>`;

  const work = `
<section class="section" id="work" data-rail="Work">
  <div class="wrap">
    ${sectionHead({
      eyebrow: "Selected work",
      title: "Three case studies",
      lead: "What the problem was, what I built, and what I learned.",
      link: { href: L("projects/"), label: "All work" },
    })}
    <div class="case-grid">
      ${featured.map((p, i) => caseCard(L, p, { feature: i === 0 })).join("\n")}
    </div>
    <div class="more-strip reveal">
      <h3>And smaller builds</h3>
      <ul class="pill-links">
        ${more.map((p) => `<li><a href="${L(p.href || "projects/#more")}">${esc(p.title)}</a></li>`).join("")}
      </ul>
    </div>
  </div>
</section>`;

  const research = `
<section class="section tinted" id="research" data-rail="Research">
  <div class="wrap split">
    <div>
      ${sectionHead({
        eyebrow: "Research",
        title: "Papers and a thesis",
        lead: "Three conference papers from 2023, and the B.Sc. thesis behind the greenhouse robot.",
        link: { href: L("research/"), label: "Read the summaries" },
      })}
    </div>
    <ol class="paper-list">
      ${papers
        .map(
          (p) => `<li class="reveal"><a href="${L("research/#paper-" + p.id)}"><span class="pl-year">${p.year}</span><span class="pl-body"><strong>${esc(p.title)}</strong><span>${esc(p.short)}</span></span>${icon("arrow", "go")}</a></li>`
        )
        .join("")}
      <li class="reveal"><a href="${L("research/#thesis")}"><span class="pl-year">2022</span><span class="pl-body"><strong>${esc(thesis.title)}</strong><span>${esc(thesis.short)}</span></span>${icon("arrow", "go")}</a></li>
    </ol>
  </div>
</section>`;

  const dots = map.pins.map((p) => `<span class="pin-dot" style="left:${p.left}%;top:${p.top}%"></span>`).join("");
  const journey = `
<section class="section" id="journey" data-rail="Journey">
  <div class="wrap map-teaser">
    <div class="mt-copy">
      ${sectionHead({
        eyebrow: "Journey",
        title: "Where I’ve been",
        lead: "From Dhaka to Stockholm, with stops in Utah, Poznań, Fukuoka and more. Open the map for the story behind each pin, and a timeline from 2017 to 2027.",
      })}
      <a class="btn" href="${L("journey/")}">${icon("compass")}Open the map and timeline</a>
    </div>
    <a class="map-card reveal" href="${L("journey/")}" aria-label="Open the journey page: map and timeline">
      <div class="map-box" style="aspect-ratio:${map.ratio}">${map.svg}${dots}</div>
    </a>
  </div>
</section>`;

  const about = `
<section class="section tinted" id="about" data-rail="About">
  <div class="wrap about-teaser">
    <div class="at-copy">
      ${sectionHead({
        eyebrow: "About",
        title: "Away from the screen",
        lead: "I sketch in pencil, play guitar and garden. I also teach robotics to school students, and mentor and co-advise student teams.",
      })}
      <a class="btn" href="${L("about/")}">${icon("user")}More about me</a>
    </div>
    <ul class="sketch-row">
      ${sketches
        .slice(0, 3)
        .map(
          (s) => `<li class="reveal"><figure><div class="arch arch-sm">${img(L, s.img, { alt: s.alt, sizes: "(min-width: 900px) 220px, 30vw" })}</div></figure></li>`
        )
        .join("")}
    </ul>
  </div>
</section>`;

  const contact = `
<section class="cta-band" id="contact" data-rail="Contact">
  <div class="wrap cta-inner">
    <div>
      <h2>Let’s talk.</h2>
      <p>I’m looking for a thesis internship in spring 2027, part-time work now, and PhD positions from autumn 2027 in computer vision, deep learning and autonomous systems. If that sounds like your team or lab, I’d love to hear from you.</p>
    </div>
    <p class="cta-actions">
      <a class="btn btn-light" href="${L("contact/")}">${icon("send")}Write me a letter</a>
      ${emailLink(L, { cls: "btn btn-outline-light", html: `${icon("mail")}Email` })}
    </p>
  </div>
</section>`;

  return {
    path: "",
    depth: 0,
    key: "home",
    title: `${site.name}: computer vision, deep learning and autonomous systems`,
    description: site.description,
    ld: [personLd()],
    main: [hero, where, work, research, journey, about, contact].join("\n"),
  };
}
