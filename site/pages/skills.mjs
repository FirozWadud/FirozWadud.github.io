import { site, skills, languages, schools, themes, courses } from "../data/site.mjs";
import { projects } from "../data/projects.mjs";
import { linker, icon, esc } from "../lib/html.mjs";
import { pageHead, chips, filterBar } from "../lib/layout.mjs";

export default function skillsPage() {
  const L = linker(1);
  const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));

  const skillCard = (s) => `
<article class="card skill reveal" id="skill-${s.key}">
  <h3>${esc(s.title)}</h3>
  <p>${esc(s.blurb)}</p>
  ${chips(s.items)}
  ${
    s.usedIn.length
      ? `<p class="used">Used in: ${s.usedIn.map((slug) => `<a href="${L("projects/" + slug + "/")}">${esc(bySlug[slug].title)}</a>`).join(", ")}</p>`
      : ""
  }
</article>`;

  const themeLabel = Object.fromEntries(themes.map((t) => [t.key, t.label]));
  const courseItem = (c) => `<li class="course${c.now ? " is-now" : ""}" data-filter-item data-tags="${c.themes.join(" ")}">
    <span class="course-title">${c.link ? `<a href="${L(c.link)}">${esc(c.title)}</a>` : esc(c.title)}</span>
    ${c.detail ? `<span class="course-detail">${esc(c.detail)}</span>` : ""}
    ${c.now ? '<span class="badge">This year</span>' : ""}
  </li>`;
  const schoolCol = (key) => {
    const s = schools[key];
    return `<section class="school reveal" data-filter-section aria-labelledby="school-${key}">
    <header><p class="school-place">${esc(s.place)}</p><h3 id="school-${key}">${esc(s.name)}</h3><p class="school-span">${esc(s.span)}</p><p class="school-note">${esc(s.note)}</p></header>
    <ul class="course-list">${courses.filter((c) => c.school === key).map(courseItem).join("")}</ul>
  </section>`;
  };

  const main = `
${pageHead({
  eyebrow: "Skills",
  title: "What I know, and where I’ve used it",
  lead: "Tools and methods, each linked to the projects where I used them. Further down, my coursework shows the foundation underneath.",
})}
<section class="section">
  <div class="wrap">
    <div class="skill-grid">${skills.map(skillCard).join("\n")}</div>
    <p class="langs reveal"><strong>Languages</strong>${languages.map((l) => `<span>${esc(l.name)}, ${esc(l.level)}</span>`).join("")}</p>
  </div>
</section>
<section class="section tinted" id="courses">
  <div class="wrap">
    <header class="sec-head reveal">
      <p class="eyebrow">Coursework</p>
      <h2>The foundation, at a glance</h2>
      <p class="lead">A selection from three universities, oldest first. Pick a theme to see what belongs to it.</p>
    </header>
    ${filterBar({ label: "Filter courses by theme", items: [{ key: "all", label: "All" }, ...themes], target: "#course-grid", noun: "courses" })}
    <div class="school-grid" id="course-grid">
      ${["BRAC", "BME", "KTH"].map(schoolCol).join("\n")}
    </div>
    <p class="fine">A selection, not the full transcript.</p>
  </div>
</section>`;

  return {
    path: "skills/",
    depth: 1,
    key: "skills",
    title: `Skills · ${site.name}`,
    description:
      "Skills of Md Firoz Wadud: computer vision, machine and deep learning, robotics and autonomy, edge AI and IoT, with the projects that prove them and a coursework overview from BRAC, BME and KTH.",
    main,
  };
}
