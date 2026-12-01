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

Photos are shown as taped prints, with a short handwritten caption.

**Add your own sketch or diagram.** Draw it on paper, photograph or scan it straight on in good light, and add it
like any other photo (steps above). It will sit on the page as a taped print. For `sketches` in `data/site.mjs`
that is all it takes: the About page shows three across and centres a short last row, so no layout change is needed.
Add `wide: true` to give one picture two columns (good for a landscape drawing). The first three sketches are the
ones the home page shows.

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

**Change availability** ("open to…"). `data/site.mjs` → `availability`. It shows in the hero, the footer and
the contact page.

**Replace the CV.** The public copy must not contain a phone number. Run
`python3 tools/prepare_cv.py path/to/your-cv.pdf`; it writes `assets/cv/Md-Firoz-Wadud-CV.pdf` without it.
Never put the original CV in this repository.

**Share cards and the home-screen icon** (the picture that appears when a link is posted). Run `npm run build`
once, then `python3 tools/social.py`. It makes one card for the home page and one per case study, and draws the
icon from `favicon.svg`. It needs `pip install playwright pillow` and Chrome. Optional: pages without a card use
the home one.

## The hand-drawn pictures

The diagrams are not images. They are drawn at build time by a small "pen" (`lib/pen.mjs`, using the
`perfect-freehand` library) that wobbles a little, so they look inked by hand and always come out the same.

* `lib/art.mjs` holds the drawings: `rover`, `autonomy`, `mission`, `pipeline`, `tradeoff`, `docLanding`,
  `oceanDrone`, `terrainDoodle`, `thesisDoodle`. Each is a short function with plain coordinates, so a label or a
  position can be changed by editing a number.
* To use one, give its name in the data: `doodle: "docLanding"` (research), `art: "autonomy"` (a case-study
  plate), or `pic: { art: "docLanding" }` (timeline).
* To add a new drawing, copy a small one (for example `docLanding`), change it, add it to `ARTS` at the bottom of
  `art.mjs`, and use its name.
* **Notes on photos** (rings and blue handwritten labels) are the `MARKS` list in `art.mjs`, one entry per photo
  name. A project's `hero.marks` names the entry to use.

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
* **Little motion.** The only thing that animates by itself is the handwritten notes on the home-page rover,
  which write themselves in once when you scroll to them. Everything else moves only when you click. Nothing
  moves for visitors who ask their device for reduced motion.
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
