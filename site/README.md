# How this site is made, and how to change it

The pages you see at the root of this repository (`index.html`, `projects/`, `research/`, …) are **generated**.
The source is in this `site/` folder. You never edit the generated pages by hand: you change a data file,
run one command, and commit.

```
site/
  data/        ← the words and facts. This is where almost every update happens.
    site.mjs       name, headline, availability, skills, courses, places on the map, mentoring, awards, sketches, renders
    projects.mjs   every project (three have full case-study pages)
    research.mjs   papers, thesis, research interests
    journey.mjs    the year-by-year timeline
  img-src/     ← your original photos. A script turns them into small, fast WebP files.
  pages/       ← one file per page layout (rarely touched)
  lib/         ← shared pieces: header, footer, icons, maps, and the pen drawings (art.mjs, pen.mjs)
  src/         ← the stylesheet (css/) and the little bit of JavaScript (site.js)
  tools/       ← images.py (photos), social.py (share cards and icon), prepare_cv.py (public copy of the CV)
  build.mjs    ← puts it all together
assets/        ← generated: css, js, fonts, img, cv (the CV lives here: assets/cv/)
```

## One-time setup (on your own computer)

You need **Node 20+** and **Python 3** with Pillow (`pip install pillow`).

```bash
cd site
npm install
```

## The everyday loop

```bash
cd site
# 1. edit a file in data/  (or add a photo, see below)
# 2. look at it:
npm run preview        # builds, then serves http://localhost:8080
# 3. publish:
cd ..
git add -A
git commit -m "Add the CubeSat summary"
git push
```

GitHub Pages serves the `main` branch from the repository root, so a push is all it takes. The site updates
about a minute later. Nothing else runs on GitHub: no Actions, no build server.

## Common changes

**Edit any wording.** Open the file in `data/`, change the text between the quotes, save. Inline formatting
works inside most text: `**bold**`, `*italic*`, `[label](https://link)`. The site is built to say little: a line
or two per entry is plenty.

**Add a photo.**
1. Copy the picture into `site/img-src/` (JPEG or PNG, the right way up, a descriptive name such as
   `cubesat-lab.jpg`).
2. `npm run images` creates the responsive WebP files in `assets/img/`.
3. Use the file name without the extension in a data file: `{ img: "cubesat-lab", alt: "…" }`.
   Always write an `alt`: a sentence describing what is in the picture, for people who cannot see it.

Photos are shown as taped prints, with a short handwritten caption (drawings are the exception, see below).

**Add your own sketch.** Draw it on paper, photograph or scan it straight on in good light, and add it like any
other photo (steps above), then add a line to `sketches` in `data/site.mjs`. Drawings are kept quiet on purpose:
small plain thumbnails in one row, no tape, no tilt and no captions, so they do not compete with the work. Clicking
one opens it larger in the photo viewer, and the `alt` is what screen readers read. Sketches have no `wide` option or
caption. The first three sketches are the ones the Home page shows.

**Add a 3D render.** Same steps, but name the file `render-something.jpg` (the `render-` prefix makes the image
script keep a little more quality, because smooth backgrounds band otherwise) and add it to `renders` in
`data/site.mjs`. They appear under "Back on the screen" on the About page. `wide: true` works here too. Crop a
screenshot to the subject first (for example the Blender viewport without its side panels).

**Add a photo gallery to a project.** In `data/projects.mjs`, give the project a `gallery: [{ img, alt, caption }]`
list. Pictures that would sit alone on a row stretch across it automatically.

**Add a project.** Copy a small entry in `data/projects.mjs` and change it. It appears on the Work page and can
be filtered by its `tags`. To turn a small entry into a full case-study page, add the longer fields that
`mongol-tori` has (`hero`, `facts`, `outcomes`, `sections`) and set `page: true`. Sections are made of blocks:
`{ p }`, `{ ul }`, `{ cards }`, `{ stats }`, `{ table }`, `{ figure }`, `{ steps }`, `{ note }`, `{ cols }`.
The top of `projects.mjs` lists them. `featured: true` puts a project in the two big entries on the home page.

**Add a paper.** Copy an entry in `data/research.mjs` → `papers`. Keep the plain-English summary short, and give
it a `doodle` (a drawing name from `lib/art.mjs`).

**Add a timeline entry.** In `data/journey.mjs`, add `{ kind, title, text }` under the right year
(kinds: study, build, compete, work, teach, research). Keep it to a title and one short line. A year can also carry
one picture in the margin: `pic: { img, alt, caption }` for a photo, or `pic: { art, caption }` for a pen drawing.

**Add a place to the map.** In `data/site.mjs` → `places`, add a `key`, `name`, `country`, `lon`, `lat`, `when`
and `text`. If the country is new, add its name to `visitedCountries` in the same file so it is coloured in (use the Natural Earth spelling, for example "United States of America").
Add `europeOnly: true` to a place in the crowded Europe cluster to pin it on the Europe map only (it stays in the
place buttons, and picking it switches to the Europe map). A country visited only for travelling goes in
`visitedCountries` and in `justTravelling`: it is coloured in with no pin, and the Journey page says so in one line.
Pins drop in the order of `places`, so keep that list in the order the trips happened.
Where each name sits next to its pin is `mapLabels` (per view: `[dx, dy, side]`, in pixels). On a world map narrower than
about 700px the Europe names fold into one note, "Europe" (a container query in `src/css/02-components.css`), so a new
place in that cluster needs no extra rule. Check it by eye at 390, 820 and 1440 wide.

**Change availability** ("open to…"). `data/site.mjs` → `availability`. It shows in the hero, the footer and
the contact page.

**Replace the CV.** The public copy must not contain a phone number. Run
`python3 tools/prepare_cv.py path/to/your-cv.pdf`; it writes `assets/cv/Md-Firoz-Wadud-CV.pdf` without it.
Never put the original CV in this repository.

**Share cards and the home-screen icon** (the picture that appears when a link is posted). Run `npm run build`
once, then `python3 tools/social.py`. It makes one card for the home page and one per case study, and draws the
icon from `favicon.svg`. To make only the card for one new case study, give its slug:
`python3 tools/social.py fire-alerts` (then nothing else is touched). It needs `pip install playwright pillow` and Chrome. Optional: pages without a card use
the home one.

## The hand-drawn pictures

The diagrams are not images. They are drawn at build time by a small "pen" (`lib/pen.mjs`, using the
`perfect-freehand` library) that wobbles a little, so they look inked by hand and always come out the same.

* `lib/art.mjs` holds the drawings: `rover`, `autonomy`, `mission`, `pipeline`, `alerts`, `tradeoff`, `docLanding`,
  `oceanDrone`, `terrainDoodle`, `thesisDoodle`. Each is a short function with plain coordinates, so a label or a
  position can be changed by editing a number.
* To use one, give its name in the data: `doodle: "docLanding"` (research), `art: "autonomy"` (a case-study
  plate), or `pic: { art: "docLanding" }` (timeline).
* To add a new drawing, copy a small one (for example `docLanding`), change it, add it to `ARTS` at the bottom of
  `art.mjs`, and use its name.
* **Notes on photos** (rings and blue handwritten labels) are the `MARKS` list in `art.mjs`, one entry per photo
  name. A project's `hero.marks` names the entry to use.
* **Notes and parts** are what the page can animate. Wrap a label (and its arrow) in `s.note(n, () => { ... })` and
  the page writes it in, one note after another (`n` = 0, 1, 2 ...). Wrap something that should move in
  `s.part("name", () => { ... }, { cx, cy })`; `cx, cy` is the point it turns around. The home rover is one part,
  and each wheel is a part of its own.

## What must never go in this repository

The repository is public. Do **not** add transcripts, certificates, registry or credit documents, anything with a
student or ID number, your original CV, the thesis PDF (its cover lists student numbers), or copies of papers whose
publisher holds the copyright (link to the DOI or listing instead). Team members' private contact details stay out too.

## Design notes

* **Look:** a field notebook. Graph paper, blue ink, a red margin line, marker yellow, photos taped in like prints,
  and the pages as index tabs on the right edge. Bricolage Grotesque for headings and text, Dekko for the
  handwriting, both self-hosted (no font service sees your visitors). Bright by default, dark ("night paper") by
  choice; the choice is remembered on that device only.
* **No logo.** The name, set in type on a yellow marker swipe, is the mark. The tab icon is a hand-inked F.
* **Little motion.** A few small moves, always the same ones: a photo is taped down, a red tick or a blue arrow is
  drawn, a pen note is written, a map pin drops (in the order of the trips), and the home-page rover rolls in with
  its wheels turning. Each plays once, when it comes into view. They are plain CSS animations in
  `src/css/04-motion.css`; `site.js` only holds back the ones below the fold (it sets `data-wait`) and lets them go
  as they scroll into view. So without script nothing is ever hidden, nothing moves the layout (only translate,
  rotate, scale, opacity and clip-path), and nothing moves for visitors who ask their device for reduced motion.
  To add one to a new element, give it one of the existing classes (`.print`, `.note`, `.nb-tick`) rather than a
  new animation.
* **No trackers, no cookies, no analytics.** The only thing stored is the light/dark choice, on the visitor's device.
* **Email:** the address is assembled by JavaScript, so simple scrapers do not find it. The contact page lets a
  visitor tick what they are writing about and write a few lines; it then opens their own email app. Nothing is sent
  to or stored by this site.
* **Works without JavaScript:** content, links and the map's place list stay visible; only the extras (the map
  toggle, the photo viewer, the contact helper, dark mode) need it.
* **Credits:** world map from Natural Earth via `world-atlas` (public domain); Bricolage Grotesque and Dekko under the
  SIL Open Font License; `perfect-freehand` (MIT) for the pen strokes; icons drawn for this site, except the GitHub
  mark (GitHub Octicons, MIT).

## If something looks wrong

* A picture is missing → run `npm run images` again and check the file name in the data file (no extension).
* A page did not change → run `npm run build`, then hard-refresh the browser (Ctrl/Cmd + Shift + R).
* The map shows a country un-coloured → add it to `visitedCountries` in `data/site.mjs`.
