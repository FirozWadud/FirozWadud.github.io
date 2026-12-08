// Build-time maps: country shapes become SVG paths here, so the browser needs no map library.
// Pins are returned as percentages, to be laid over the SVG as real HTML buttons (bigger tap targets, proper semantics).
import fs from "node:fs";
import path from "node:path";
import { geoNaturalEarth1, geoConicConformal, geoPath, geoGraticule } from "d3-geo";
import { feature, mesh, merge } from "topojson-client";
import { presimplify, simplify, quantile } from "topojson-simplify";
import { SITE_DIR, esc } from "./html.mjs";
import { places, visitedCountries, mapLabels, shortName } from "../data/site.mjs";

const read = (f) => JSON.parse(fs.readFileSync(path.join(SITE_DIR, "node_modules/world-atlas", f), "utf8"));
const topo110 = read("countries-110m.json");
// The 50 m data is detailed (and heavy). Keep the most significant points only; at this size nobody can tell.
const topo50 = (() => {
  const t = presimplify(read("countries-50m.json"));
  return simplify(t, quantile(t, Number(process.env.MAP_KEEP ?? 0.2)));
})();

const r1 = (n) => Math.round(n * 10) / 10;
const DIGITS = Number(process.env.MAP_DIGITS ?? 0);
const PREC = Number(process.env.MAP_PREC ?? 2);
const home = places.find((p) => p.key === "dhaka");

function make({ topo, projection, box, pins, arcs = false, borderLines = false, label }) {
  const [[x0, y0], [x1, y1]] = box;
  const W = x1 - x0, H = y1 - y0;
  const gp = geoPath(projection).digits(DIGITS);
  const geoms = topo.objects.countries.geometries.filter((g) => g.properties.name !== "Antarctica");
  const isVisited = (g) => visitedCountries.includes(g.properties.name);
  // everything I have not visited is one merged shape (no inner borders, so far fewer points)
  const land = gp(merge(topo, geoms.filter((g) => !isVisited(g))));
  const visited = geoms
    .filter(isVisited)
    .map((g) => [g, gp(feature(topo, g))])
    .filter(([, d]) => d) // countries outside this view have no path
    .map(([g, d]) => `<path d="${d}"><title>${g.properties.name}</title></path>`)
    .join("");
  const borders = borderLines ? gp(mesh(topo, topo.objects.countries, (a, b) => a !== b)) : "";

  const pos = (p) => projection([p.lon, p.lat]);
  let arcPaths = "";
  if (arcs) {
    const a = pos(home);
    arcPaths = pins
      .filter((p) => p.key !== home.key && !p.pinless)
      .map((p) => {
        const b = pos(p);
        const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
        const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
        const lift = Math.min(d * 0.28, 120);
        return `<path d="M${r1(a[0])} ${r1(a[1])}Q${r1(mx)} ${r1(my - lift)} ${r1(b[0])} ${r1(b[1])}"/>`;
      })
      .join("");
  }

  const svg = `<svg class="map-svg" viewBox="${r1(x0)} ${r1(y0)} ${r1(W)} ${r1(H)}" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid meet">
<g filter="url(#pencil)"><path class="map-land" d="${land}"/><g class="map-visited">${visited}</g>${borderLines ? `<path class="map-borders" d="${borders}"/>` : ""}${arcs ? `<g class="map-arcs">${arcPaths}</g>` : ""}</g></svg>`;

  const placed = pins
    .map((p) => {
      const [x, y] = pos(p);
      return { ...p, left: r1(((x - x0) / W) * 100), top: r1(((y - y0) / H) * 100) };
    })
    // pinless places (the same spot as another) are listed but not drawn
    .filter((p) => !p.pinless);
  return { svg, ratio: `${r1(W)} / ${r1(H)}`, pins: placed };
}

let _world, _europe;
export const worldMap = () => (_world ||= buildWorld());
export const europeMap = () => (_europe ||= buildEurope());

function buildWorld() {
  const projection = geoNaturalEarth1().precision(PREC).fitWidth(1000, { type: "Sphere" });
  const top = projection([0, 84])[1];
  const bottom = projection([0, -56])[1];
  return make({
    topo: topo110,
    projection,
    box: [[0, top], [1000, bottom]],
    pins: places.filter((p) => !p.europeOnly), // places in the crowded Europe cluster that only the Europe map pins
    arcs: true,
    label: "World map with the places I have studied, built and competed in marked by pins",
  });
}

const EU = [[-11, 34], [40, 66]];
function buildEurope() {
  const outline = geoGraticule().extent(EU).outline();
  const projection = geoConicConformal().parallels([40, 60]).rotate([-15, 0]).center([0, 50]).precision(PREC).fitWidth(1000, outline);
  const [[bx0, by0], [bx1, by1]] = geoPath(projection).bounds(outline);
  projection.clipExtent([[bx0, by0], [bx1, by1]]);
  const inside = (p) => p.lon > EU[0][0] && p.lon < EU[1][0] && p.lat > EU[0][1] && p.lat < EU[1][1];
  return make({
    topo: topo50,
    projection,
    box: [[bx0, by0], [bx1, by1]],
    borderLines: true,
    pins: places.filter(inside),
    label: "Map of Europe with Poznań, Budapest, Bari, Ankara and Stockholm marked by pins",
  });
}

// The map as the page shows it: the pencil outline, red-circle pins and handwritten labels.
// buttons: true makes each pin a real button (journey page); false keeps the pins as decoration (home page, where the whole map is one link).
export function mapBlock(m, view, { buttons = false } = {}) {
  const labels = mapLabels[view] || {};
  const pins = m.pins
    .map((p, i) => {
      const at = `left:${p.left}%;top:${p.top}%;--i:${i}`;
      return buttons
        ? `<button type="button" class="nb-pin" data-place="${p.key}" style="${at}" aria-label="${esc(p.name)}, ${esc(p.country)}"></button>`
        : `<span class="nb-pin" style="${at}" aria-hidden="true"></span>`;
    })
    .join("");
  const names = m.pins
    .map((p, i) => {
      const [dx, dy, side] = labels[p.key] || [12, -6, "l"];
      const tx = side === "r" ? `calc(${dx}px - 100%)` : `${dx}px`;
      return `<span class="nb-plabel" data-for="${p.key}" aria-hidden="true" style="left:${p.left}%;top:${p.top}%;--i:${i};transform:translate(${tx},${dy}px)">${esc(shortName(p))}</span>`;
    })
    .join("");
  return `<div class="nb-map" style="aspect-ratio:${m.ratio}">${m.svg}${pins}${names}</div>`;
}
