import { site, places, visitedCountries, justTravelling } from "../data/site.mjs";
import { kinds, timeline } from "../data/journey.mjs";
import { linker, icon, esc } from "../lib/html.mjs";
import { hand, print, drawing } from "../lib/parts.mjs";
import { worldMap, europeMap, mapBlock } from "../lib/map.mjs";

export default function journey() {
  const L = linker(1);
  const world = worldMap();
  const europe = europeMap();

  const card = (p) => `
<article class="nb-place" id="place-${p.key}" data-place-card="${p.key}" tabindex="-1">
  ${p.photo ? print(L, p.photo.img, { alt: p.photo.alt, focus: p.photo.focus, sizes: "(min-width: 900px) 380px, 100vw" }) : ""}
  <div class="pl-body">
    <p class="hand">${esc(p.country)}${p.when ? `, ${esc(p.when)}` : ""}</p>
    <h3>${esc(p.name)}</h3>
    <p>${esc(p.text)}</p>
    ${p.links?.length ? `<p class="pl-links">${p.links.map((l) => `<a class="nb-textlink" href="${L(l.href)}">${esc(l.label)}</a>`).join("")}</p>` : ""}
  </div>
</article>`;

  const pic = (p) =>
    p.art
      ? `<figure class="tl-pic tl-doodle">${drawing(p.art)}<figcaption class="hand">${esc(p.caption)}</figcaption></figure>`
      : `<div class="tl-pic">${print(L, p.img, { alt: p.alt, shape: "nat", focus: p.focus, sizes: "(min-width: 1100px) 250px, 300px", caption: p.caption, handCaption: true })}</div>`;

  const tl = timeline
    .map(
      (y) => `<li class="tl-year${y.upcoming ? " is-next" : ""}${y.pic ? " has-pic" : ""}" id="y${y.year}">
    <p class="hand yr">${y.year}${y.upcoming ? "<small>next</small>" : ""}</p>
    <ul class="tl-items">
      ${y.items
        .map(
          (it) => `<li class="tl-item kind-${it.kind}">
        <p class="tl-kind hand">${esc(kinds[it.kind].toLowerCase())}${it.place ? `, ${esc(it.place)}` : ""}</p>
        <h3>${it.href ? `<a href="${L(it.href)}">${esc(it.title)}</a>` : esc(it.title)}</h3>
        ${it.text ? `<p>${esc(it.text)}</p>` : ""}
      </li>`
        )
        .join("")}
    </ul>
    ${y.pic ? pic(y.pic) : ""}
  </li>`
    )
    .join("");

  const main = `
<section class="nb-pagehead">
  <h1>Where I’ve been</h1>
  ${hand(`${visitedCountries.length} countries, home included`)}
</section>
<section class="nb-journey" id="map" data-map>
  <div class="map-top">
    <div class="nb-seg js-only" role="group" aria-label="Map view">
      <button type="button" data-map-view="world" aria-pressed="true">World</button>
      <button type="button" data-map-view="europe" aria-pressed="false">Europe</button>
    </div>
    <p class="nb-legend"><span class="sw" aria-hidden="true"></span>countries I’ve been to <span class="js-only">(pick a pin)</span></p>
  </div>
  <div class="map-views">
    <div data-view="world">${mapBlock(world, "world", { buttons: true })}</div>
    <div data-view="europe" hidden>${mapBlock(europe, "europe", { buttons: true })}</div>
  </div>
  <p class="hand nb-also">${justTravelling.join(" and ")} were just for travelling, so they are tinted but have no pin.</p>
  <ul class="nb-placetabs js-only" aria-label="Places">
    ${places.map((p) => `<li><button type="button" data-place="${p.key}" aria-pressed="false">${esc(p.key === "kyutech" ? "Fukuoka" : p.name)}</button></li>`).join("")}
  </ul>
  <div class="place-cards">${places.map(card).join("\n")}</div>
</section>
<section class="nb-sec" id="timeline">
  <div class="nb-head"><h2>2017 to 2027</h2>${hand("year by year, in the margin")}</div>
  <ol class="nb-timeline">${tl}</ol>
</section>`;

  return {
    path: "journey/",
    depth: 1,
    key: "journey",
    title: `Journey · ${site.name}`,
    description:
      "Where Md Firoz Wadud has studied, built and competed: Dhaka, Utah, Chennai, Poznań, Virginia, Budapest, Bari, Ankara, Stockholm and Fukuoka, on a map with a timeline from 2017 to 2027.",
    main,
  };
}
