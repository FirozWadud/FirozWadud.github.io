import { site, mentoring, workshops, awards, languages, sketches, renders } from "../data/site.mjs";
import { linker, icon, esc } from "../lib/html.mjs";
import { personLd } from "../lib/layout.mjs";
import { hand, tick, arrow, print, printLink } from "../lib/parts.mjs";

export default function about() {
  const L = linker(1);
  const so = site.portrait;

  const main = `
<section class="nb-pagehead">
  <h1>Hello, I’m Firoz</h1>
  ${hand("robots, pencils, Blender and a guitar")}
</section>
<section class="nb-about">
  <div class="story">
    <p>I’m from Bangladesh. I studied computer science at BRAC University in Dhaka and learned most of my engineering in student robotics teams: rovers and rescue robots, taken to competitions in the USA, India and Poland. I like the stage where a messy real-world problem meets a practical fix.</p>
    <p>Now I’m on an EIT Digital M.Sc. in Autonomous Systems and Intelligent Robotics, a year in Budapest and a year at KTH in Stockholm. I’m looking for a thesis internship in spring 2027, part-time work now, and a PhD from autumn 2027.</p>
    <ul class="nb-quick">
      <li><span class="hand">based in</span> ${esc(site.city)}</li>
      <li><span class="hand">languages</span> ${languages.map((l) => `${esc(l.name)} (${esc(l.level)})`).join(", ")}</li>
    </ul>
    <p class="nb-cta"><a class="nb-btn primary" href="${L("contact/")}">Say hello</a><a class="nb-btn" href="${L(site.cv)}" download>${icon("download")}Download CV</a></p>
  </div>
  <div class="about-fig">
    ${print(L, so.img, { alt: so.alt, shape: "portrait", focus: so.focus, sizes: "(min-width: 900px) 360px, 300px", eager: true })}
  </div>
</section>
<section class="nb-sec" id="teaching">
  <div class="nb-head"><h2>Passing it on</h2>${hand("teaching, mentoring, advising")}</div>
  <ul class="nb-ruled">
    ${mentoring
      .map(
        (m) => `<li><span class="hand r-when">${esc(m.role)}, ${esc(m.since)}</span><span class="r-body"><strong>${m.link ? `<a href="${L(m.link)}">${esc(m.name)}</a>` : esc(m.name)}:</strong> ${esc(m.text)}</span></li>`
      )
      .join("")}
  </ul>
  <details class="nb-fold slim">
    <summary><span class="fold-title">Workshops and talks</span><span class="fold-plus" aria-hidden="true"></span></summary>
    <div class="nb-prose"><ul class="nb-ruled">
      ${workshops.map((w) => `<li><span class="hand r-when">${esc(w.year)}</span><span class="r-body"><strong>${esc(w.title)}.</strong> ${esc(w.where)}</span></li>`).join("")}
    </ul></div>
  </details>
</section>
<section class="nb-sec" id="recognition">
  <div class="nb-head"><h2>Results along the way</h2></div>
  <ul class="nb-awards">
    ${awards.map((a, i) => `<li>${tick(i)}<span><strong>${esc(a.year)}</strong> ${esc(a.text)}</span></li>`).join("")}
  </ul>
</section>
<section class="nb-sec" id="away">
  <div class="nb-head"><h2>Away from the screen</h2>${hand("I draw in pencil, play guitar and garden")}</div>
  <ul class="nb-wall" data-gallery>
    ${sketches
      .map(
        (s) =>
          `<li${s.wide ? ' class="wide"' : ""}>${printLink(L, s.img, { alt: s.alt, caption: s.caption, shape: "nat", handCaption: true, sizes: s.wide ? "(min-width: 900px) 720px, 90vw" : "(min-width: 900px) 340px, 80vw" })}</li>`
      )
      .join("")}
  </ul>
</section>
<section class="nb-sec" id="blender">
  <div class="nb-head"><h2>Back on the screen</h2>${hand("3D for fun, in Blender")}</div>
  <ul class="nb-wall renders" data-gallery>
    ${renders
      .map(
        (r) =>
          `<li${r.wide ? ' class="wide"' : ""}>${printLink(L, r.img, { alt: r.alt, caption: r.caption, shape: "nat", handCaption: true, sizes: r.wide ? "(min-width: 900px) 720px, 90vw" : "(min-width: 900px) 340px, 80vw" })}</li>`
      )
      .join("")}
  </ul>
</section>`;

  return {
    path: "about/",
    depth: 1,
    key: "about",
    title: `About · ${site.name}`,
    description:
      "About Md Firoz Wadud: from robotics teams in Dhaka to an EIT Digital M.Sc. in Budapest and Stockholm. Teaching, mentoring, awards, and the pencil drawings, Blender renders, guitar and garden outside work.",
    ld: [personLd()],
    main,
  };
}
