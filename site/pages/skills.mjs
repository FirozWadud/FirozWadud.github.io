import { site, skills, matrixCols, programming, languages, schools, courses } from "../data/site.mjs";
import { linker, esc } from "../lib/html.mjs";
import { hand, tick, chips } from "../lib/parts.mjs";

export default function skillsPage() {
  const L = linker(1);

  // The matrix: each skill group, and the projects that show it. A tick means the project text shows it.
  const row = (s, r) => `
<li class="mx-row" id="skill-${s.key}">
  <div class="mx-name"><h3>${esc(s.title)}</h3>${chips(s.items)}</div>
  <ul class="mx-cells">
    ${matrixCols
      .map((c, i) =>
        s.usedIn.includes(c.slug)
          ? `<li class="on">${tick(r + i)}<span class="cn"><span class="sr-only">Used in </span>${esc(c.label)}</span></li>`
          : `<li><span class="sr-only">Not used in ${esc(c.label)}</span></li>`
      )
      .join("")}
  </ul>
</li>`;

  const matrix = `
<section class="nb-matrix" id="matrix">
  <div class="mx-head" aria-hidden="true"><span></span><ul>${matrixCols.map((c) => `<li class="hand">${esc(c.label)}</li>`).join("")}</ul></div>
  <ul class="mx-rows">${skills.map(row).join("")}</ul>
  <p class="mx-foot"><span class="hand">and in everything above</span> ${programming.map(esc).join(", ")}.</p>
  <p class="nb-langs">${languages.map((l) => `<span><strong>${esc(l.name)}</strong> ${esc(l.level)}</span>`).join("")}</p>
</section>`;

  const courseItem = (c) => `<li class="${c.now ? "is-now" : ""}">
    <span class="c-title">${c.link ? `<a href="${L(c.link)}">${esc(c.title)}</a>` : esc(c.title)}</span>
    ${c.detail ? `<span class="c-detail">${esc(c.detail)}</span>` : ""}
    ${c.now ? '<span class="c-now">this year</span>' : ""}
  </li>`;

  const school = (key) => {
    const s = schools[key];
    return `<details class="nb-fold"${key === "KTH" ? " open" : ""}>
    <summary><span class="fold-title">${esc(s.name)}</span><span class="fold-sub hand">${esc(s.place)}, ${esc(s.span)}</span><span class="fold-plus" aria-hidden="true"></span></summary>
    <div class="nb-prose"><p class="school-note">${esc(s.note)}</p><ul class="nb-courses">${courses.filter((c) => c.school === key).map(courseItem).join("")}</ul></div>
  </details>`;
  };

  const main = `
<section class="nb-pagehead">
  <h1>What I know, and where I used it</h1>
  ${hand("a tick means a project shows it")}
</section>
${matrix}
<section class="nb-sec" id="courses">
  <div class="nb-head"><h2>Coursework</h2>${hand("a selection, not the full transcript")}</div>
  <div class="folds">${["KTH", "BME", "BRAC"].map(school).join("\n")}</div>
</section>`;

  return {
    path: "skills/",
    depth: 1,
    key: "skills",
    title: `Skills · ${site.name}`,
    description:
      "Skills of Md Firoz Wadud: computer vision, machine and deep learning, robotics and autonomy, edge AI and IoT, with the projects that show them and a coursework overview from KTH, BME and BRAC.",
    main,
  };
}
