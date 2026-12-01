#!/usr/bin/env python3
"""Turn every picture in site/img-src/ into responsive WebP files.

    python3 tools/images.py            # from the site/ folder (npm run images)

Output
    ../assets/img/<name>-<width>.webp   (480, 960 and 1600 px wide, never upscaled)
    data/images.generated.json          (sizes and a tiny average colour for each picture)

Put a new picture in img-src/ (JPEG or PNG, already rotated the right way up),
use its file name without the extension in the data files, then run this script.
"""
import json
import sys
from pathlib import Path

from PIL import Image, ImageOps

HERE = Path(__file__).resolve().parent.parent          # site/
SRC = HERE / "img-src"
OUT = HERE.parent / "assets" / "img"                   # repo root /assets/img
MANIFEST = HERE / "data" / "images.generated.json"
WIDTHS = [480, 960, 1600]
QUALITY = {"portrait": 84}
DEFAULT_QUALITY = 78
RENDER_QUALITY = 84      # 3D renders have smooth gradients that band at lower quality (names starting "render-")


def average_colour(im: Image.Image) -> str:
    tiny = im.convert("RGB").resize((1, 1), Image.BOX)
    r, g, b = tiny.getpixel((0, 0))
    return f"#{r:02x}{g:02x}{b:02x}"


def main() -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    manifest = {}
    files = sorted(p for p in SRC.iterdir() if p.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp"})
    if not files:
        print("No pictures found in", SRC)
        return 1
    wanted = set()
    for path in files:
        name = path.stem
        im = ImageOps.exif_transpose(Image.open(path))
        has_alpha = im.mode in ("RGBA", "LA", "P") and "transparency" in im.info or im.mode == "RGBA"
        im = im.convert("RGBA" if has_alpha else "RGB")
        w, h = im.size
        sizes = [x for x in WIDTHS if x < w]
        if w not in sizes and (not sizes or w - sizes[-1] > 120):
            sizes.append(w)           # keep the full-size picture as the largest step
        sizes = sorted(set(sizes))
        for width in sizes:
            target = OUT / f"{name}-{width}.webp"
            wanted.add(target.name)
            if target.exists() and target.stat().st_mtime >= path.stat().st_mtime:
                continue
            copy = im if width == w else im.resize((width, round(h * width / w)), Image.LANCZOS)
            quality = QUALITY.get(name, RENDER_QUALITY if name.startswith("render-") else DEFAULT_QUALITY)
            copy.save(target, "WEBP", quality=quality, method=6)
        manifest[name] = {"w": w, "h": h, "widths": sizes, "avg": average_colour(im)}
        print(f"{name:26s} {w}x{h}  ->  {', '.join(str(s) for s in sizes)}")
    # remove files that no longer belong to any picture
    for stale in OUT.glob("*.webp"):
        if stale.name not in wanted and not stale.name.startswith("og-"):
            stale.unlink()
    MANIFEST.write_text(json.dumps(manifest, indent=1, sort_keys=True) + "\n")
    print(f"\n{len(manifest)} pictures, {len(wanted)} files written to {OUT}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
