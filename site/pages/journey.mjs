import { site, places, visitedCountries } from "../data/site.mjs";
import { kinds, timeline } from "../data/journey.mjs";
import { linker, img, icon, esc } from "../lib/html.mjs";
import { pageHead, filterBar } from "../lib/layout.mjs";
import { worldMap, europeMap } from "../lib/map.mjs";

export default function journey() {
  const L = linker(1);
  const world = worldMap();
  const europe = europeMap();

  const pins = (m) =>
    m.pins
      .map(
        (p) => `<button type="button" class="pin js-only" data-place="${p.key}" style="left:${p.left}%;top:${p.top}%" aria-label="${esc(p.name)}, ${esc(p.country)}"><span class="pin-dot"></span><span class="pin-label">${esc(p.name)}</span></button>`
      )
      .join("");

  const card = (p) => `
<article class="place-card" id="place-${p.key}" data-place-card="${p.key}" tabindex="-1">
  ${p.photo ? `<figure>${img(L, p.photo.img, { alt: p.photo.alt, sizes: "(min-width: 980px) 420px, 100vw", focus: p.photo.focus })}</figure>` : ""}
  <div class="pc-body">
    <p class="kicker">${icon("pin")}${esc(p.country)}${p.when ? ` · ${esc(p.when)}` : ""}</p>
    <h3>${esc(p.name)}</h3>
    <p>${esc(p.text)}</p>
    ${p.links?.length ? `<p class="place-links">${p.links.map((l) => `<a href="${L(l.href)}">${esc(l.label)}${icon("arrow")}</a>`).join("")}</p>` : ""}
  </div>
</article>`;

  const tl = timeline
    .map(
      (y) => `<li class="tl-year${y.upcoming ? " is-upcoming" : ""}" id="y${y.year}" data-filter-section>
    <a class="tl-node" data-wp href="#y${y.year}"><span class="sr-only">Jump to </span>${y.year}${y.upcoming ? '<small>next</small>' : ""}</a>
    <ul class="tl-items">
      ${y.items
        .map(
          (it) => `<li class="tl-item kind-${it.kind}" data-filter-item data-tags="${it.kind}">
        <p class="tl-kind"><span class="kind-dot" aria-hidden="true"></span><span>${esc(kinds[it.kind])}${it.place ? ` · <span class="tl-place">${esc(it.place)}</span>` : ""}</span></p>
        <h4>${it.href ? `<a href="${L(it.href)}">${esc(it.title)}</a>` : esc(it.title)}</h4>
        ${it.text ? `<p>${esc(it.text)}</p>` : ""}
      </li>`
        )
        .join("")}
    </ul>
  </li>`
    )
    .join("");

  const main = `
${pageHead({
  eyebrow: "Journey",
  title: "Where I’ve been, and what I did there",
  lead: `${visitedCountries.length} countries on the map, home included. Pick a pin for the story, or scroll down for the year-by-year timeline.`,
})}
<section class="section map-ui" id="map" data-map>
  <div class="wrap">
    <div class="map-top">
      <h2 class="sec-title">The map</h2>
      <div class="seg js-only" role="group" aria-label="Map view">
        <button type="button" data-map-view="world" aria-pressed="true">World</button>
        <button type="button" data-map-view="europe" aria-pressed="false">Europe</button>
      </div>
    </div>
    <div class="map-layout">
      <div class="map-stage">
        <div class="map-view" data-view="world" style="aspect-ratio:${world.ratio}">${world.svg}${pins(world)}</div>
        <div class="map-view" data-view="europe" style="aspect-ratio:${europe.ratio}" hidden>${europe.svg}${pins(europe)}</div>
        <p class="map-legend"><span class="lg-swatch visited"></span>Countries I have been to<span class="lg-pin js-only"></span><span class="js-only">Places</span></p>
      </div>
      <div class="place-panel">
        <ul class="place-tabs js-only">
          ${places.map((p) => `<li><button type="button" data-place="${p.key}" aria-pressed="false">${esc(p.name)}</button></li>`).join("")}
        </ul>
        <div class="place-cards">${places.map(card).join("\n")}</div>
      </div>
    </div>
  </div>
</section>
<section class="section tinted" id="timeline">
  <div class="wrap">
    <header class="sec-head reveal">
      <p class="eyebrow">Timeline</p>
      <h2>2017 to 2027</h2>
      <p class="lead">Studying, building, competing, working, teaching and writing, year by year.</p>
    </header>
    ${filterBar({ label: "Filter the timeline by kind", items: [{ key: "all", label: "All" }, ...Object.entries(kinds).map(([key, label]) => ({ key, label }))], target: "#tl", noun: "entries" })}
    <ol class="timeline" id="tl" data-waypoints>
      ${tl}
      <li class="wp-rover" aria-hidden="true">${icon("rover-top", "rover")}</li>
    </ol>
  </div>
</section>`;

  return {
    path: "journey/",
    depth: 1,
    key: "journey",
    title: `Journey · ${site.name}`,
    description:
      "Where Md Firoz Wadud has studied, built and competed: Dhaka, Utah, India, Poznań, Budapest, Ankara, Stockholm and Fukuoka, on an interactive map with a timeline from 2017 to 2027.",
    main,
  };
}
