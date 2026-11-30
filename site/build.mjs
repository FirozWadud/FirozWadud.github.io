// Builds the whole site from the data files in site/data into plain HTML, CSS and JS.
//   node build.mjs                       writes into the repository root (what GitHub Pages serves)
//   node build.mjs --preview --out DIR   writes into DIR with links ending in index.html (for hosts without folder indexes)
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { SITE_DIR, ROOT, PREVIEW } from "./lib/html.mjs";
import { favicon } from "./lib/art.mjs";
import { shell, versions, isoDate } from "./lib/layout.mjs";
import { site } from "./data/site.mjs";
import home from "./pages/home.mjs";
import { workIndex, casePages } from "./pages/work.mjs";
import research from "./pages/research.mjs";
import skillsPage from "./pages/skills.mjs";
import journey from "./pages/journey.mjs";
import about from "./pages/about.mjs";
import { contact, notFound } from "./pages/contact.mjs";

const outIdx = process.argv.indexOf("--out");
const OUT = outIdx > -1 ? path.resolve(process.argv[outIdx + 1]) : ROOT;
const write = (rel, data) => {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, data);
  return file;
};
const hash = (s) => crypto.createHash("md5").update(s).digest("hex").slice(0, 8);

// 1. clear only what this script generates
for (const d of ["projects", "research", "skills", "journey", "about", "contact"]) fs.rmSync(path.join(OUT, d), { recursive: true, force: true });
for (const f of ["index.html", "404.html", "sitemap.xml", "robots.txt"]) fs.rmSync(path.join(OUT, f), { force: true });

// 2. assets that live in the repo root already (photos, CV) are copied when building elsewhere
if (OUT !== ROOT) {
  for (const d of ["assets/img", "assets/cv"]) fs.cpSync(path.join(ROOT, d), path.join(OUT, d), { recursive: true });
}

// 3. css and js
const cssDir = path.join(SITE_DIR, "src/css");
const css = fs.readdirSync(cssDir).filter((f) => f.endsWith(".css")).sort().map((f) => fs.readFileSync(path.join(cssDir, f), "utf8")).join("\n");
const js = fs.readFileSync(path.join(SITE_DIR, "src/site.js"), "utf8");
versions.css = hash(css);
versions.js = hash(js);
write("assets/css/site.css", css);
write("assets/js/site.js", js);

// 4. fonts (SIL Open Font License; both are self-hosted so no visitor data goes to a font service)
//    Bricolage Grotesque for the printed text, Dekko for the handwriting. The latin-ext files carry letters such as ń and ł (Poznań, Łódź).
fs.rmSync(path.join(OUT, "assets/fonts"), { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, "assets/fonts"), { recursive: true });
const fontFiles = [
  ["@fontsource-variable/bricolage-grotesque", "bricolage-grotesque-latin-standard-normal.woff2"],
  ["@fontsource-variable/bricolage-grotesque", "bricolage-grotesque-latin-ext-standard-normal.woff2"],
  ["@fontsource/dekko", "dekko-latin-400-normal.woff2"],
  ["@fontsource/dekko", "dekko-latin-ext-400-normal.woff2"],
];
for (const [pkg, f] of fontFiles) fs.copyFileSync(path.join(SITE_DIR, "node_modules", pkg, "files", f), path.join(OUT, "assets/fonts", f));
write("assets/fonts/LICENSE.txt", "Bricolage Grotesque (c) The Bricolage Grotesque Project Authors and Dekko (c) The Dekko Project Authors.\nBoth are licensed under the SIL Open Font License 1.1: https://openfontlicense.org\n");

// 5. static files and the favicon
write("favicon.svg", favicon());
const staticDir = path.join(SITE_DIR, "static");
if (fs.existsSync(staticDir)) for (const f of fs.readdirSync(staticDir)) fs.copyFileSync(path.join(staticDir, f), path.join(OUT, f));

// 6. pages
const pages = [home(), workIndex(), ...casePages(), research(), skillsPage(), journey(), about(), contact(), notFound()];
for (const p of pages) {
  // social image: a per-page one if it exists, otherwise the shared one
  if (p.image && !fs.existsSync(path.join(OUT, p.image))) p.image = undefined;
  const html = shell(p);
  const file = p.path === "" ? "index.html" : p.path.endsWith("/") ? p.path + "index.html" : p.path;
  write(file, html);
}

// 7. sitemap, robots, and the switch that tells GitHub Pages not to run Jekyll
const urls = pages.filter((p) => p.path !== "404.html").map((p) => `  <url><loc>${site.url}/${p.path}</loc><lastmod>${isoDate()}</lastmod></url>`).join("\n");
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
write(".nojekyll", "");

console.log(`Built ${pages.length} pages into ${OUT}${PREVIEW ? " (preview links)" : ""}. css ${(css.length / 1024).toFixed(1)} KB, js ${(js.length / 1024).toFixed(1)} KB.`);
