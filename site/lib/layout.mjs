// Page shell: head, the name at the top, the index tabs on the right edge, the footer.
// There is no logo. The name, set in type with a marker swipe behind it, is the mark.
import { site, nav } from "../data/site.mjs";
import { esc, icon, linker } from "./html.mjs";
import { ICONS } from "./icons.mjs";

export const BUILD_DATE = process.env.BUILD_DATE ? new Date(process.env.BUILD_DATE) : new Date();
export const prettyDate = (d = BUILD_DATE) => d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const isoDate = (d = BUILD_DATE) => d.toISOString().slice(0, 10);

// build.mjs fills these with a content hash so a new deploy is never served from a stale cache
export const versions = { css: "", js: "" };

export const FONTS = ["bricolage-grotesque-latin-standard-normal.woff2", "dekko-latin-400-normal.woff2"];
export const PAPER = { light: "#F6F7F3", dark: "#151A21" };

const jsonLd = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;

export const personLd = () => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url + "/",
  image: `${site.url}/assets/img/portrait-960.webp`,
  jobTitle: "AI and robotics student",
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

function header(L) {
  return `
<a class="skip" href="#main">Skip to content</a>
<header class="nb-top">
  <a class="nb-brand" href="${L("")}" aria-label="${esc(site.name)}, home"><span class="nb-name">Firoz Wadud</span></a>
  <div class="nb-actions">
    <a class="nb-btn cv" href="${L(site.cv)}" download>${icon("download")}<span>CV</span></a>
    <button class="nb-btn nb-theme" type="button" data-theme-toggle aria-pressed="false" aria-label="Dark mode">${icon("contrast")}</button>
  </div>
</header>`;
}

function tabs(L, key) {
  return `<nav class="nb-tabs" aria-label="Main">${nav
    .map((n) => `<a class="nb-tab${n.key === key ? " on" : ""}" href="${L(n.href)}"${n.key === key ? ' aria-current="page"' : ""}>${esc(n.label)}</a>`)
    .join("")}</nav>`;
}

// big: the "Say hello" block that closes the home page; otherwise a slim version
function footer(L, big) {
  const links = `
    ${big ? emailLink(L, { cls: "nb-btn primary", showAddress: true, html: `${icon("mail")}<span data-addr>Email me</span>` }) : emailLink(L, { cls: "nb-textlink", html: "Email" })}
    ${big ? `<a class="nb-btn" href="${L(site.cv)}" download>${icon("download")}Download CV</a>` : `<a class="nb-textlink" href="${L(site.cv)}" download>CV</a>`}
    <a class="${big ? "nb-btn" : "nb-textlink"}" href="${site.github}" target="_blank" rel="noopener">GitHub<span class="sr-only"> (opens in a new tab)</span></a>
    <a class="${big ? "nb-btn" : "nb-textlink"}" href="${site.linkedin}" target="_blank" rel="noopener">LinkedIn<span class="sr-only"> (opens in a new tab)</span></a>`;
  return big
    ? `
<footer class="nb-foot big" id="hello">
  <h2>Say hello</h2>
  <p class="nb-lead">Email is the quickest way. My CV has the details a page can’t hold.</p>
  <div class="row">${links}</div>
  <small>Last updated ${prettyDate()}. Plain HTML, no trackers, no cookies.</small>
</footer>`
    : `
<footer class="nb-foot">
  <div class="links">${links}</div>
  <small>Md Firoz Wadud, ${esc(site.city)}. Last updated ${prettyDate()}. Plain HTML, no trackers, no cookies.</small>
</footer>`;
}

export function shell({ depth, key, title, description, path, image = "assets/img/og-home.jpg", ld = [], main, root = false, big = false, bodyClass = "" }) {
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
<meta name="theme-color" content="${PAPER.light}">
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
<script>try{document.documentElement.classList.add("js");if(localStorage.getItem("fw-theme")==="dark"){document.documentElement.dataset.theme="dark";document.querySelector('meta[name=theme-color]').content="${PAPER.dark}"}}catch(e){}</script>
${ld.map(jsonLd).join("\n")}
</head>
<body class="nb ${bodyClass}" id="top">
${ICONS}
<div class="nb-page">
${header(L)}
<div class="nb-body">
${tabs(L, key)}
<main class="nb-main" id="main" tabindex="-1">
${main}
</main>
</div>
${footer(L, big)}
</div>
<script src="${js}" defer></script>
</body>
</html>
`;
}
