// Small helpers shared by every page template.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
export const SITE_DIR = path.resolve(here, "..");
export const ROOT = path.resolve(SITE_DIR, "..");
// --preview writes links that end in index.html, so the site also works on hosts that do not serve folder indexes
export const PREVIEW = process.argv.includes("--preview");
export const images = JSON.parse(fs.readFileSync(path.join(SITE_DIR, "data/images.generated.json"), "utf8"));

export const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const ext = '<span class="sr-only"> (opens in a new tab)</span>';
// **bold**, *italic*, [label](https://link)
export const inline = (s) =>
  esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, `<a href="$2" target="_blank" rel="noopener">$1${ext}</a>`);

// Link builder for a page that sits `depth` folders below the site root
export function linker(depth) {
  return (p = "") => {
    if (/^(https?:|mailto:|#)/.test(p)) return p;
    const [file, hash] = p.split("#");
    let out = "../".repeat(depth) + file;
    if (PREVIEW && (file === "" || file.endsWith("/"))) out += "index.html";
    if (out === "") out = "./";
    return out + (hash ? "#" + hash : "");
  };
}

export function img(L, name, { alt = "", sizes = "100vw", cls = "", eager = false, focus = "" } = {}) {
  const m = images[name];
  if (!m) throw new Error(`Unknown image "${name}". Put it in site/img-src/ and run npm run images.`);
  const src = (w) => L(`assets/img/${name}-${w}.webp`);
  const srcset = m.widths.map((w) => `${src(w)} ${w}w`).join(", ");
  const mid = m.widths.includes(960) ? 960 : m.widths[m.widths.length - 1];
  const style = `background:${m.avg}${focus ? `;object-position:${focus}` : ""}`;
  return `<img${cls ? ` class="${cls}"` : ""} src="${src(mid)}" srcset="${srcset}" sizes="${sizes}" width="${m.w}" height="${m.h}" alt="${esc(alt)}" ${
    eager ? 'fetchpriority="high"' : 'loading="lazy"'
  } decoding="async" style="${style}">`;
}

export const imgLarge = (L, name) => {
  const m = images[name];
  const w = m.widths.includes(1600) ? 1600 : m.widths[m.widths.length - 1];
  return L(`assets/img/${name}-${w}.webp`);
};

export const icon = (name, cls = "") =>
  `<svg class="ico${cls ? " " + cls : ""}" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;

export const mailto = (site) => `mailto:${site.email.user}@${site.email.host}`;
export const emailText = (site) => `${site.email.user}@${site.email.host}`;

export { ICONS } from "./icons.mjs";
