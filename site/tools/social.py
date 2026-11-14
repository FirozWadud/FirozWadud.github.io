#!/usr/bin/env python3
"""Makes the 1200 x 630 preview cards that appear when a page is shared (assets/img/og-*.jpg)
and the home-screen icon (static/apple-touch-icon.png).

Run from the site folder after `npm install`:   python3 tools/social.py
Needs: pip install playwright pillow, and Chrome or Chromium. It reads the same data files as the site, so a new
case study (page: true in data/projects.mjs) gets its card automatically. Cards for pages that have none simply
fall back to og-home.jpg, so this step is optional.
"""
import json, os, pathlib, subprocess, sys, tempfile
from playwright.sync_api import sync_playwright
from PIL import Image

SITE = pathlib.Path(__file__).resolve().parent.parent
ROOT = SITE.parent
IMG = ROOT / "assets" / "img"
FONTS = SITE / "node_modules" / "@fontsource-variable"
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
@font-face{{font-family:Inter;src:url("file://{FONTS}/inter/files/inter-latin-wght-normal.woff2");font-weight:100 900}}
@font-face{{font-family:Fraunces;src:url("file://{FONTS}/fraunces/files/fraunces-latin-opsz-normal.woff2");font-weight:100 900}}
*{{box-sizing:border-box;margin:0}}
html,body{{width:1200px;height:630px;overflow:hidden}}
body{{position:relative;background:#F7F3E9;color:#17261D;font:400 26px/1.4 Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased}}
.grid{{position:absolute;inset:0;background-image:linear-gradient(rgba(29,90,65,.075) 1px,transparent 1px),linear-gradient(90deg,rgba(29,90,65,.075) 1px,transparent 1px);background-size:60px 60px;-webkit-mask-image:radial-gradient(60% 110% at 85% 0%,#000,transparent 75%);mask-image:radial-gradient(60% 110% at 85% 0%,#000,transparent 75%)}}
.sun{{position:absolute;right:34px;top:34px;width:300px;height:300px;border-radius:50%;background:#F0B63A}}
.ring{{position:absolute;left:728px;top:86px;width:410px;height:500px;border:3px solid #1D5A41;border-radius:999px 999px 30px 30px}}
.arch{{position:absolute;left:706px;top:62px;width:410px;height:500px;border-radius:999px 999px 30px 30px;overflow:hidden;background:#E1ECDB;box-shadow:0 26px 50px -22px rgba(23,38,29,.45)}}
.arch img{{width:100%;height:100%;object-fit:cover}}
.copy{{position:absolute;left:72px;top:0;width:590px;height:630px;display:flex;flex-direction:column;justify-content:center;padding:70px 0 70px}}
.brand{{position:absolute;left:72px;top:54px;display:flex;align-items:center;gap:14px;font:600 25px Fraunces,Georgia,serif}}
.brand svg{{width:40px;height:40px}}
.eyebrow{{display:flex;align-items:center;gap:14px;font:700 16px/1.5 Inter;letter-spacing:.13em;text-transform:uppercase;color:#1D5A41;margin-bottom:22px}}
.eyebrow::before{{content:"";width:34px;height:4px;border-radius:2px;background:#F0B63A;flex:none}}
h1{{font:600 84px/1.02 Fraunces,Georgia,serif;letter-spacing:-.02em;font-variation-settings:"opsz" 144;margin-bottom:24px}}
h1.mid{{font-size:70px}}
h1.small{{font-size:58px}}
.lead{{font:400 29px/1.38 Inter;color:#364A3E}}
.hl{{background:linear-gradient(transparent 62%,var(--c) 62%);padding:0 .04em}}
.url{{position:absolute;left:72px;bottom:46px;font:500 21px Inter;color:#56695D;letter-spacing:.01em}}
"""

MARK = '<svg viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#1D5A41"/><g fill="none" stroke="#F6F2E8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" transform="translate(4 4) scale(.75)"><path d="M6 28V14a10 10 0 0 1 20 0v14M3 28h26"/><path d="M16 28V19"/><path d="M16 22c-4.5 0-7-2.2-7-6 4.2 0 7 2.2 7 6Z"/><path d="M16 19c0-3.4 2.4-6 6.5-6 0 3.6-2.4 6-6.5 6Z"/></g></svg>'


def card(eyebrow, title_html, lead, img_url, url, size="", img_pos="50% 50%", brand_suffix=""):
    return f"""<!doctype html><meta charset="utf-8"><style>{CSS}</style>
<div class="grid"></div><div class="sun"></div><div class="ring"></div>
<div class="arch"><img src="{img_url}" style="object-position:{img_pos}"></div>
<div class="brand">{MARK}<span>{site['name']}{brand_suffix}</span></div>
<div class="copy"><p class="eyebrow">{eyebrow}</p><h1 class="{size}">{title_html}</h1><p class="lead">{lead}</p></div>
<div class="url">{url}</div>"""


def first_sentence(text, limit=125):
    s = text.split(". ")[0].rstrip(".") + "."
    return s if len(s) <= limit else s[: limit - 1].rsplit(" ", 1)[0] + "…"


cards = {
    "og-home": card(
        "Computer vision · deep learning · autonomous systems",
        "Md Firoz<br>Wadud",
        'I build things that <span class="hl" style="--c:#CFE3CB">see</span>, <span class="hl" style="--c:#FBE3A6">move</span> and <span class="hl" style="--c:#F7D2C7">learn</span>.',
        photo("portrait", 960),
        "firozwadud.github.io",
        img_pos=site["portrait"]["focus"],
    )
}
for p in data["projects"]:
    title = p["title"]
    size = "" if len(title) <= 12 else "small" if len(title) > 20 else "mid"
    cards[f"og-{p['slug']}"] = card(
        p["kicker"].replace(" · ", " · "),
        title,
        first_sentence(p["tagline"]),
        photo(p["hero"]["img"], 1600),
        f"firozwadud.github.io/projects/{p['slug']}/",
        size=size,
        img_pos=p["hero"].get("ogFocus") or p["hero"].get("focus", "50% 50%"),
        brand_suffix=" · Work",
    )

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

    # home-screen icon: full-bleed square (iOS rounds the corners itself)
    icon = pathlib.Path(tmp) / "icon.html"
    icon.write_text(
        '<!doctype html><style>html,body{margin:0;width:180px;height:180px}</style><svg width="180" height="180" viewBox="0 0 32 32">'
        '<rect width="32" height="32" fill="#1D5A41"/><g fill="none" stroke="#F6F2E8" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" transform="translate(2.7 2.7) scale(.83)">'
        '<path d="M6 28V14a10 10 0 0 1 20 0v14M3 28h26"/><path d="M16 28V19"/><path d="M16 22c-4.5 0-7-2.2-7-6 4.2 0 7 2.2 7 6Z"/><path d="M16 19c0-3.4 2.4-6 6.5-6 0 3.6-2.4 6-6.5 6Z"/></g></svg>',
        encoding="utf-8",
    )
    ip = browser.new_page(viewport={"width": 180, "height": 180})
    ip.goto(f"file://{icon}")
    (SITE / "static").mkdir(exist_ok=True)
    ip.screenshot(path=str(SITE / "static" / "apple-touch-icon.png"))
    print("static/apple-touch-icon.png")
    browser.close()
