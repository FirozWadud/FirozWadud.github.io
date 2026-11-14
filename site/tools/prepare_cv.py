#!/usr/bin/env python3
"""Make the public copy of the CV: removes the phone number and personal metadata.

    python3 tools/prepare_cv.py path/to/your-cv.pdf

Writes ../assets/cv/Md-Firoz-Wadud-CV.pdf. Keep the original (with the phone number)
out of this repository: the repository is public.
"""
import re
import sys
from pathlib import Path

import pymupdf

OUT = Path(__file__).resolve().parent.parent.parent / "assets" / "cv" / "Md-Firoz-Wadud-CV.pdf"
PHONE = re.compile(r"\+\d[\d ()-]{7,}\d")


def main(src: str) -> int:
    doc = pymupdf.open(src)
    found = 0
    for page in doc:
        text = page.get_text()
        words = page.get_text("words")
        for m in set(PHONE.findall(text)):
            for rect in page.search_for(m):
                page.add_redact_annot(rect, fill=(1, 1, 1))
                found += 1
                # also remove the "·" separator that sits just before the number on the same line
                dots = [w for w in words if w[4] == "·" and abs(w[1] - rect.y0) < 4 and w[2] <= rect.x0 + 1]
                if dots:
                    d = max(dots, key=lambda w: w[2])
                    page.add_redact_annot(pymupdf.Rect(d[0] - 1, d[1], d[2] + 1, d[3]), fill=(1, 1, 1))
        page.apply_redactions()
    doc.set_metadata({"title": "Md Firoz Wadud - CV", "author": "Md Firoz Wadud", "subject": "", "keywords": "",
                      "creator": "", "producer": "", "creationDate": "", "modDate": ""})
    OUT.parent.mkdir(parents=True, exist_ok=True)
    doc.save(OUT, garbage=4, deflate=True, clean=True)
    check = "".join(p.get_text() for p in pymupdf.open(OUT))
    leftover = PHONE.findall(check)
    print(f"removed {found} phone number(s); leftover: {leftover or 'none'}; wrote {OUT}")
    return 1 if leftover else 0


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    sys.exit(main(sys.argv[1]))
