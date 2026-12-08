#!/usr/bin/env python3
"""Makes the 1200 x 630 preview cards that appear when a page is shared (assets/img/og-*.jpg)
and the home-screen icon (apple-touch-icon.png).

Run from the site folder after `npm install` and one `npm run build` (the icon is drawn from favicon.svg):
    python3 tools/social.py

Needs: pip install playwright pillow, and Chrome or Chromium. It reads the same data files as the site, so a new
case study (page: true in data/projects.mjs) gets its card automatically. Cards for pages that have none simply
fall back to og-home.jpg, so this step is optional. The cards are drawn in the notebook style of the site:
graph paper, a red margin line, the name on a yellow marker swipe and the photo as a taped print.
"""
import json, os, pathlib, re, subprocess, sys, tempfile
from playwright.sync_api import sync_playwright
from PIL import Image

SITE = pathlib.Path(__file__).resolve().parent.parent
ROOT = SITE.parent
IMG = ROOT / "assets" / "img"
FONTS = SITE / "node_modules"
BRIC = FONTS / "@fontsource-variable" / "bricolage-grotesque" / "files"
DEKKO = FONTS / "@fontsource" / "dekko" / "files"
CHROME = next((p for p in ("/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser") if os.path.exists(p)), None)

dump = subprocess.check_output(
    ["node", "--input-type=module", "-e", """
import {site} from './data/site.mjs'; import {projects} from './data/projects.mjs';
const manifest = JSON.parse((await import('node:fs')).readFileSync('data/images.generated.json','utf8'));
console.log(JSON.stringify({site, manifest, projects: projects.filter(p => p.page)}));
"""],
    cwd=SITE,
)
data = json.loads(dump)
site, manifest = data["site"], data["manifest"]


def photo(name, cap=1600):
    """largest generated width that is not bigger than cap"""
    widths = [w for w in manifest[name]["widths"] if w <= cap] or manifest[name]["widths"][:1]
    return f"file://{IMG}/{name}-{max(widths)}.webp"


CSS = f"""
@font-face{{font-family:Bricolage;src:url("file://{BRIC}/bricolage-grotesque-latin-standard-normal.woff2");font-weight:200 800;font-stretch:75% 100%;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122}}
@font-face{{font-family:Bricolage;src:url("file://{BRIC}/bricolage-grotesque-latin-ext-standard-normal.woff2");font-weight:200 800;font-stretch:75% 100%;unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1E00-1EFF}}
@font-face{{font-family:Dekko;src:url("file://{DEKKO}/dekko-latin-400-normal.woff2");font-weight:400;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122}}
@font-face{{font-family:Dekko;src:url("file://{DEKKO}/dekko-latin-ext-400-normal.woff2");font-weight:400;unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1E00-1EFF}}
*{{box-sizing:border-box;margin:0}}
html,body{{width:1200px;height:630px;overflow:hidden}}
body{{position:relative;background:#F6F7F3;color:#22262D;font:400 26px/1.4 Bricolage,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased}}
.paper{{position:absolute;inset:0;background-image:linear-gradient(#CFD8DD 1.5px,transparent 1.5px),linear-gradient(90deg,#CFD8DD 1.5px,transparent 1.5px),linear-gradient(#E2E8EB 1px,transparent 1px),linear-gradient(90deg,#E2E8EB 1px,transparent 1px);background-size:112px 112px,112px 112px,28px 28px,28px 28px;background-position:20px 14px}}
.margin{{position:absolute;left:62px;top:0;bottom:0;width:3px;background:#CF3B2E;opacity:.75}}
.name{{position:absolute;left:104px;top:50px;font:800 34px/1 Bricolage;font-stretch:90%;letter-spacing:-.012em}}
.name::before{{content:"";position:absolute;left:-10px;right:-10px;top:52%;height:46%;background:#FFE14D;transform:rotate(-1.4deg);z-index:-1}}
.name span{{position:relative}}
.copy{{position:absolute;left:104px;top:112px;bottom:96px;width:540px;display:flex;flex-direction:column;justify-content:center}}
.kicker{{font:400 31px/1.15 Dekko,cursive;color:#1C3FAE;margin-bottom:14px}}
h1{{font:800 112px/.96 Bricolage;font-stretch:88%;letter-spacing:-.02em;margin-bottom:26px}}
h1.mid{{font-size:88px}}
h1.small{{font-size:72px;line-height:1}}
h1.home{{font-size:70px;line-height:1.02}}
.lead{{font:400 29px/1.34 Bricolage;color:#4B5361}}
.url{{position:absolute;left:104px;bottom:44px;font:500 22px Bricolage;color:#4B5361}}
.print{{position:absolute;background:#fff;padding:14px;box-shadow:0 2px 0 rgba(34,38,45,.08),0 26px 40px -22px rgba(34,38,45,.6)}}
.print.land{{left:700px;top:112px;width:460px;transform:rotate(2deg)}}
.print.port{{left:760px;top:70px;width:380px;transform:rotate(-2deg)}}
.print img{{display:block;width:100%;object-fit:cover}}
.print.land img{{height:345px}}
.print.port img{{height:470px}}
.pc{{position:absolute;width:44px;height:44px;background:#2A2D34}}
.pc.tl{{top:-10px;left:-10px;clip-path:polygon(0 0,100% 0,0 100%)}}
.pc.tr{{top:-10px;right:-10px;clip-path:polygon(0 0,100% 0,100% 100%)}}
.pc.bl{{bottom:-10px;left:-10px;clip-path:polygon(0 0,0 100%,100% 100%)}}
.pc.br{{bottom:-10px;right:-10px;clip-path:polygon(100% 0,100% 100%,0 100%)}}
"""

CORNERS = '<i class="pc tl"></i><i class="pc tr"></i><i class="pc bl"></i><i class="pc br"></i>'


def card(kicker, title_html, lead, img_url, url, size="", img_pos="50% 50%", portrait=False, name_suffix=""):
    return f"""<!doctype html><meta charset="utf-8"><style>{CSS}</style>
<div class="paper"></div><div class="margin"></div>
<p class="name"><span>{site['name']}{name_suffix}</span></p>
<div class="copy"><p class="kicker">{kicker}</p><h1 class="{size}">{title_html}</h1><p class="lead">{lead}</p></div>
<div class="print {'port' if portrait else 'land'}">{CORNERS}<img src="{img_url}" style="object-position:{img_pos}"></div>
<p class="url">{url}</p>"""


def first_sentence(text, limit=105):
    s = text.split(". ")[0].rstrip(".") + "."
    return s if len(s) <= limit else s[: limit - 1].rsplit(" ", 1)[0] + "…"


cards = {
    "og-home": card(
        "AI and robotics student, KTH Stockholm",
        "I build things that see, move and learn.",
        "Computer vision, deep learning and autonomous systems.",
        photo("portrait", 960),
        "firozwadud.github.io",
        size="home",
        img_pos=site["portrait"]["focus"],
        portrait=True,
    )
}
only = set(sys.argv[1:])          # e.g. `python3 tools/social.py fire-alerts` makes just that card
if only:
    cards = {}
for p in data["projects"]:
    if only and p["slug"] not in only:
        continue
    title = p["title"]
    size = "" if len(title) <= 9 else "mid" if len(title) <= 14 else "small"
    cards[f"og-{p['slug']}"] = card(
        p["kicker"],
        title,
        p.get("ogLead") or first_sentence(p["tagline"]),
        photo(p["hero"]["img"], 1600),
        f"firozwadud.github.io/projects/{p['slug']}/",
        size=size,
        img_pos=p["hero"].get("ogFocus") or p["hero"].get("focus", "50% 50%"),
    )

# the home-screen icon: the favicon's hand-inked F, full bleed (iOS rounds the corners itself)
fav = ROOT / "favicon.svg"
if not fav.exists():
    raise SystemExit("favicon.svg is missing: run `npm run build` once first.")
svg = fav.read_text(encoding="utf-8")
svg = re.sub(r'<g class="m"[^>]*>.*?</g>', '<rect width="64" height="64" fill="#FFE14D"/>', svg, count=1, flags=re.S)
svg = svg.replace("<svg ", '<svg width="180" height="180" ', 1)

with sync_playwright() as pw, tempfile.TemporaryDirectory() as tmp:
    browser = pw.chromium.launch(executable_path=CHROME, args=["--no-sandbox", "--allow-file-access-from-files"]) if CHROME else pw.chromium.launch()
    page = browser.new_page(viewport={"width": 1200, "height": 630})
    for name, html in cards.items():
        f = pathlib.Path(tmp) / f"{name}.html"
        f.write_text(html, encoding="utf-8")
        page.goto(f"file://{f}")
        page.wait_for_load_state("networkidle")
        page.evaluate("document.fonts.ready")
        png = pathlib.Path(tmp) / f"{name}.png"
        page.screenshot(path=str(png))
        out = IMG / f"{name}.jpg"
        Image.open(png).convert("RGB").save(out, quality=88, optimize=True, progressive=True)
        print(f"{name}.jpg  {out.stat().st_size // 1024} KB")

    if only:
        browser.close()
        raise SystemExit(0)
    icon = pathlib.Path(tmp) / "icon.html"
    icon.write_text(f"<!doctype html><style>html,body{{margin:0;width:180px;height:180px;background:#FFE14D}}</style>{svg}", encoding="utf-8")
    ip = browser.new_page(viewport={"width": 180, "height": 180})
    ip.goto(f"file://{icon}")
    (SITE / "static").mkdir(exist_ok=True)
    ip.screenshot(path=str(SITE / "static" / "apple-touch-icon.png"))
    ip.screenshot(path=str(ROOT / "apple-touch-icon.png"))
    print("apple-touch-icon.png")
    browser.close()
