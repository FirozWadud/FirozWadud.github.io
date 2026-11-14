// Page shell (head, header, menu, footer) and the small components every page shares.
import { site, nav, signposts } from "../data/site.mjs";
import { esc, icon, linker, img, ICONS, PREVIEW } from "./html.mjs";

export const BUILD_DATE = process.env.BUILD_DATE ? new Date(process.env.BUILD_DATE) : new Date();
export const prettyDate = (d = BUILD_DATE) => d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const isoDate = (d = BUILD_DATE) => d.toISOString().slice(0, 10);

// build.mjs fills these with a content hash so a new deploy is never served from a stale cache
export const versions = { css: "", js: "" };

const FONTS = ["inter-latin-wght-normal.woff2", "fraunces-latin-opsz-normal.woff2"];

const jsonLd = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;

export const personLd = () => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url + "/",
  image: `${site.url}/assets/img/portrait-960.webp`,
  jobTitle: "M.Sc. student in autonomous systems and intelligent robotics",
  description: site.description,
  affiliation: { "@type": "CollegeOrUniversity", name: "KTH Royal Institute of Technology" },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "BRAC University" },
    { "@type": "CollegeOrUniversity", name: "Budapest University of Technology and Economics" },
  ],
  knowsAbout: ["Computer vision", "Deep learning", "Machine learning", "Robotics", "Autonomous systems", "Edge AI"],
  sameAs: [site.linkedin, site.github],
});

// An email link that is assembled in the browser, so the address is not sitting in the HTML for scrapers.
// Without JavaScript it falls back to the contact page, which spells the address out.
export const emailLink = (L, { cls = "", html, showAddress = false } = {}) =>
  `<a class="${cls}" href="${L("contact/")}" data-email data-user="${site.email.user}" data-host="${site.email.host}"${showAddress ? " data-show" : ""}>${html || "Email"}</a>`;

function header(L, key) {
  const items = nav
    .map((n) => `<li><a href="${L(n.href)}"${n.key === key ? ' aria-current="page"' : ""}>${esc(n.label)}</a></li>`)
    .join("");
  const menu = signposts
    .map(
      (s) => `<li><a href="${L(s.href)}"${s.key === key ? ' aria-current="page"' : ""}>${icon(s.icon)}<span><strong>${esc(s.title)}</strong><small>${esc(s.text)}</small></span>${icon("arrow", "go")}</a></li>`
    )
    .join("");
  return `
<a class="skip" href="#main">Skip to content</a>
<header class="site-header" data-header>
  <div class="wrap bar">
    <a class="brand" href="${L("")}" aria-label="${esc(site.name)}, home">${icon("mark", "brand-mark")}<span class="brand-name">${esc(site.name)}</span></a>
    <nav class="nav" aria-label="Main"><ul>${items}</ul></nav>
    <div class="tools">
      <a class="btn btn-sm btn-ghost cv-link" href="${L(site.cv)}" download>${icon("download")}<span>CV</span></a>
      <button class="icon-btn" type="button" data-theme-toggle aria-pressed="false" aria-label="Dark mode">${icon("moon", "i-moon")}${icon("sun", "i-sun")}</button>
      <button class="icon-btn menu-btn" type="button" data-menu-toggle aria-expanded="false" aria-controls="menu" aria-label="Menu">${icon("menu", "i-open")}${icon("close", "i-shut")}</button>
    </div>
  </div>
  <div class="menu" id="menu" data-menu hidden>
    <div class="wrap">
      <ul class="menu-list">${menu}</ul>
      <p class="menu-foot"><a class="btn btn-primary" href="${L(site.cv)}" download>${icon("download")}Download my CV</a></p>
    </div>
  </div>
</header>`;
}

function footer(L) {
  const explore = nav.map((n) => `<li><a href="${L(n.href)}">${esc(n.label)}</a></li>`).join("");
  return `
<footer class="site-footer">
  <div class="wrap footer-grid">
    <div class="footer-brand">
      <a class="brand" href="${L("")}">${icon("mark", "brand-mark")}<span class="brand-name">${esc(site.name)}</span></a>
      <p>${esc(site.headline)}.<br>${esc(site.city)}.</p>
      <p class="footer-avail"><span class="dot" aria-hidden="true"></span>${esc(site.availability.now)}. ${esc(site.availability.later)}.</p>
    </div>
    <nav aria-label="Footer"><h2 class="footer-h">Explore</h2><ul>${explore}</ul></nav>
    <div><h2 class="footer-h">Elsewhere</h2><ul>
      <li>${emailLink(L, { html: "Email" })}</li>
      <li><a href="${site.linkedin}" target="_blank" rel="noopener">LinkedIn<span class="sr-only"> (opens in a new tab)</span></a></li>
      <li><a href="${site.github}" target="_blank" rel="noopener">GitHub<span class="sr-only"> (opens in a new tab)</span></a></li>
      <li><a href="${L(site.cv)}" download>CV (PDF)</a></li>
    </ul></div>
  </div>
  <div class="wrap footer-base">
    <p>© ${BUILD_DATE.getUTCFullYear()} ${esc(site.name)}. Last updated ${prettyDate()}. Plain HTML, CSS and a little JavaScript; no trackers, no cookies.</p>
    <a class="to-top" href="#top">Back to top ${icon("arrow", "up")}</a>
  </div>
</footer>`;
}

export function shell({ depth, key, title, description, path, image = "assets/img/og-home.jpg", ld = [], main, bodyClass = "", root = false }) {
  const L = linker(depth);
  const canonical = `${site.url}/${path}`;
  const css = `${L("assets/css/site.css")}${versions.css ? "?v=" + versions.css : ""}`;
  const js = `${L("assets/js/site.js")}${versions.js ? "?v=" + versions.js : ""}`;
  const fonts = FONTS.map((f) => `<link rel="preload" href="${L("assets/fonts/" + f)}" as="font" type="font/woff2" crossorigin>`).join("\n");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${root ? '<base href="/">' : ""}
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta name="author" content="${esc(site.name)}">
<meta name="theme-color" content="#F6F2E8">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${site.url}/${image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${L("favicon.svg")}" type="image/svg+xml">
<link rel="apple-touch-icon" href="${L("apple-touch-icon.png")}">
${fonts}
<link rel="stylesheet" href="${css}">
<script>try{document.documentElement.classList.add("js");if(localStorage.getItem("fw-theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}</script>
${ld.map(jsonLd).join("\n")}
</head>
<body class="${bodyClass}" id="top">
${ICONS}
${header(L, key)}
<main id="main" tabindex="-1">
${main}
</main>
${footer(L)}
<script src="${js}" defer></script>
</body>
</html>
`;
}

// ───────────── shared components ─────────────

export const chips = (arr, cls = "") =>
  arr && arr.length ? `<ul class="chips${cls ? " " + cls : ""}">${arr.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>` : "";

export const sectionHead = ({ eyebrow, title, lead, id, level = 2, link }) => `
<header class="sec-head reveal">
  ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ""}
  <h${level}${id ? ` id="${id}"` : ""}>${title}</h${level}>
  ${lead ? `<p class="lead">${lead}</p>` : ""}
  ${link ? `<a class="more-link" href="${link.href}">${esc(link.label)}${icon("arrow")}</a>` : ""}
</header>`;

export const pageHead = ({ eyebrow, title, lead, extra = "" }) => `
<header class="page-head">
  <div class="wrap">
    ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ""}
    <h1>${title}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ""}
    ${extra}
  </div>
</header>`;

// Big case-study card. One real link (the title) stretched over the whole card.
export function caseCard(L, p, { feature = false, eager = false } = {}) {
  const sizes = feature ? "(min-width: 980px) 640px, 100vw" : "(min-width: 980px) 560px, 100vw";
  return `<article class="card case-card${feature ? " is-feature" : ""} reveal" data-filter-item data-tags="${p.tags.join(" ")}">
  <figure class="case-card-media" style="view-transition-name:img-${p.slug}">${img(L, p.card.img, { alt: p.card.alt, sizes, focus: p.card.focus, eager })}</figure>
  <div class="case-card-body">
    <p class="kicker">${esc(p.kicker)}</p>
    <h3><a class="stretched" href="${L("projects/" + p.slug + "/")}">${esc(p.title)}</a></h3>
    <p>${esc(p.summary)}</p>
    ${chips(p.chips)}
    <p class="card-cta">Read the case study ${icon("arrow")}</p>
  </div>
</article>`;
}

export function miniCard(L, p) {
  const title = p.href ? `<a class="stretched" href="${L(p.href)}">${esc(p.title)}</a>` : esc(p.title);
  return `<article class="card mini-card reveal${p.href ? " has-link" : ""}" data-filter-item data-tags="${p.tags.join(" ")}">
  <p class="kicker">${esc(p.kicker)}</p>
  <h3>${title}</h3>
  <p>${esc(p.summary)}</p>
  ${chips(p.chips)}
  <p class="mini-role">${esc(p.role)}${p.href ? ` ${icon("arrow")}` : ""}</p>
</article>`;
}

export const filterBar = ({ label, items, target, noun = "items" }) => `
<div class="filterbar js-only" role="group" aria-label="${esc(label)}" data-filter-bar data-filter-target="${target}" data-noun="${esc(noun)}">
  ${items.map((f, i) => `<button type="button" class="chip-btn" data-filter="${f.key}" aria-pressed="${i === 0 ? "true" : "false"}">${esc(f.label)}</button>`).join("")}
  <p class="filter-count" data-filter-count role="status" aria-live="polite"></p>
</div>`;
