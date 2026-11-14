import { site, mentoring, workshops, awards, languages, sketches } from "../data/site.mjs";
import { linker, img, imgLarge, icon, esc } from "../lib/html.mjs";
import { pageHead, personLd, emailLink } from "../lib/layout.mjs";

export default function about() {
  const L = linker(1);
  const so = site.portrait;

  const main = `
${pageHead({
  eyebrow: "About",
  title: "Hello, I’m Firoz",
  lead: "I like problems that sit between code and hardware: a camera, a model, a motor, and a deadline.",
})}
<section class="section">
  <div class="wrap about-grid">
    <figure class="about-portrait reveal">
      <div class="arch">${img(L, so.img, { alt: so.alt, sizes: "(min-width: 900px) 400px, 70vw", focus: so.focus })}</div>
    </figure>
    <div class="story">
      <p>I come from Bangladesh and studied computer science at BRAC University in Dhaka. Most of what I know about engineering I learned outside the classroom, in student robotics teams. We built rovers and rescue robots with limited resources and took them to competitions in the USA, India and Poland.</p>
      <p>Those years taught me to enjoy the stage where a messy real-world problem meets a practical solution: a model that is too slow for the board, a part that arrives late, a deadline that does not move. I like being the person who works out the next step.</p>
      <p>Today I am doing an EIT Digital M.Sc. in Autonomous Systems and Intelligent Robotics, with the first year in Budapest and the second at KTH in Stockholm. I am looking for a thesis internship for spring 2027, part-time work in the meantime, and PhD positions from autumn 2027, in computer vision, deep learning and autonomous systems.</p>
      <ul class="quick">
        <li>${icon("pin")}<span>${esc(site.city)}</span></li>
        <li>${icon("book")}<span>${languages.map((l) => `${esc(l.name)} (${esc(l.level)})`).join(", ")}</span></li>
      </ul>
      <p class="cta">
        <a class="btn btn-primary" href="${L("contact/")}">${icon("send")}Get in touch</a>
        <a class="btn" href="${L(site.cv)}" download>${icon("download")}Download CV</a>
      </p>
    </div>
  </div>
</section>
<section class="section tinted" id="teaching">
  <div class="wrap">
    <header class="sec-head reveal">
      <p class="eyebrow">Teaching and mentoring</p>
      <h2>Passing it on</h2>
      <p class="lead">Since 2022 I have mentored and advised student teams, and taught robotics to school students.</p>
    </header>
    <ul class="mentor-grid">
      ${mentoring
        .map(
          (m) => `<li class="card reveal"><p class="kicker">${esc(m.role)} · ${esc(m.since)}</p><h3>${m.link ? `<a class="stretched" href="${L(m.link)}">${esc(m.name)}</a>` : esc(m.name)}</h3><p>${esc(m.text)}</p></li>`
        )
        .join("")}
    </ul>
    <h3 class="sub-title">Workshops and talks</h3>
    <ul class="year-list reveal">
      ${workshops.map((w) => `<li><span class="yl-year">${esc(w.year)}</span><span><strong>${esc(w.title)}</strong><br><small>${esc(w.where)}</small></span></li>`).join("")}
    </ul>
  </div>
</section>
<section class="section" id="recognition">
  <div class="wrap">
    <header class="sec-head reveal">
      <p class="eyebrow">Recognition</p>
      <h2>Results along the way</h2>
    </header>
    <ul class="year-list reveal">
      ${awards.map((a) => `<li><span class="yl-year">${esc(a.year)}</span><span>${esc(a.text)}</span></li>`).join("")}
    </ul>
  </div>
</section>
<section class="section tinted" id="away">
  <div class="wrap">
    <header class="sec-head reveal">
      <p class="eyebrow">Away from the screen</p>
      <h2>Sketches, guitar and a garden</h2>
      <p class="lead">I draw in pencil, mostly studies in perspective, and sometimes in colour. I also play guitar and garden. These are my sketches; tap one to see it larger.</p>
    </header>
    <ul class="sketch-grid" data-gallery>
      ${sketches
        .map(
          (s) => `<li class="reveal"><figure><a class="lb" href="${imgLarge(L, s.img)}" data-caption="${esc(s.caption)}" data-alt="${esc(s.alt)}">${img(L, s.img, { alt: s.alt, sizes: "(min-width: 900px) 360px, 50vw" })}</a><figcaption>${esc(s.caption)}</figcaption></figure></li>`
        )
        .join("")}
    </ul>
  </div>
</section>`;

  return {
    path: "about/",
    depth: 1,
    key: "about",
    title: `About · ${site.name}`,
    description:
      "About Md Firoz Wadud: from robotics teams in Dhaka to an EIT Digital M.Sc. in Budapest and Stockholm. Teaching, mentoring, awards, and the sketches, guitar and garden away from the screen.",
    ld: [personLd()],
    main,
  };
}
