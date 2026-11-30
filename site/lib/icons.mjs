import { tickSvg, arrowSvg, crossSvg, boxSvg } from "./art.mjs";

// One inline SVG sprite for the whole site: a few stroke icons (Feather, MIT licence) and the GitHub mark (Octicons, MIT).
// There is no logo on purpose. The name, set in type, is the mark.
// Style (stroke width, caps) is set once in CSS on .ico. The "pencil" filter gives the map outlines a slightly unsteady hand.

// the pen-drawn marks (ticks, arrows, a cross, boxes) are drawn once here and reused with <use>, so a page with thirty ticks stays light
const paths = (svg) => [...svg.matchAll(/<path [^>]*\/>/g)].map((m) => m[0]).join("");
const sym = (id, vb, svg) => `<symbol id="${id}" viewBox="${vb}">${paths(svg)}</symbol>`;
export const MARK_VIEW = { tk: "0 0 36 34", ar: "0 0 60 40", xx: "0 0 30 30", bx: "0 0 34 34" };
const marks = [
  ...[0, 1, 2, 3].map((i) => sym("tk" + i, MARK_VIEW.tk, tickSvg(i + 1))),
  ...[0, 1].map((i) => sym("ar" + i, MARK_VIEW.ar, arrowSvg(i + 1))),
  sym("xx0", MARK_VIEW.xx, crossSvg(1)),
  ...[0, 1, 2].map((i) => sym("bx" + i, MARK_VIEW.bx, boxSvg(i + 1))),
].join("\n");

export const ICONS = `<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false"><defs>
<filter id="pencil" x="-1%" y="-1%" width="102%" height="102%"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="11" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.4"/></filter>
${marks}
<symbol id="i-contrast" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/></symbol>
<symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
<symbol id="i-arrow-left" viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></symbol>
<symbol id="i-up-right" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></symbol>
<symbol id="i-download" viewBox="0 0 24 24"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></symbol>
<symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></symbol>
<symbol id="i-copy" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path d="m20 6-11 11-5-5"/></symbol>
<symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol>
<symbol id="i-linkedin" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V17M8 7.3v.1M12 17v-3.8a2.2 2.2 0 0 1 4.4 0V17M12 10.5V17"/></symbol>
<symbol id="i-github" viewBox="0 0 16 16"><path fill="currentColor" stroke="none" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></symbol>
</defs></svg>`;
