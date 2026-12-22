#!/usr/bin/env python3
"""Replace live SVG text in product wordmarks with vector outlines.

Live text is drawn in whatever font a device has, so the same wordmark looks
different everywhere and can pass the edge of its canvas. This tool converts
each <text> element to one <path> and changes nothing else. Files that are
already outlined are left alone.

Build-time only. Requires fonttools and uharfbuzz. Fonts are found by exact
SHA-256 below /usr/share/fonts, or below folders listed in WORDMARK_FONTS
(separated by ":"). Font files are not stored in this repository.

Usage: python3 scripts/outline_wordmarks.py            all product wordmarks
       python3 scripts/outline_wordmarks.py FILE...    selected files
"""
import hashlib
import os
import re
import sys
from functools import lru_cache
from pathlib import Path

PRODUCTS = Path(__file__).resolve().parents[1] / "products"
NAMES = ("logo.svg", "logo-dark.svg", "gc-ui-logo.svg", "gc-ui-logo-dark.svg", "tv-banner.svg")
# The faces Chromium on Linux draws for the weights used in the original sources.
FONTS = {
    ("Inter", "750"): ("Inter-Bold.ttf", "288316099b1e0a47a4716d159098005eef7c0066921f34e3200393dbdb01947f"),
    ("Inter", "700"): ("Inter-Bold.ttf", "288316099b1e0a47a4716d159098005eef7c0066921f34e3200393dbdb01947f"),
    ("Inter", "650"): ("Inter-Bold.ttf", "288316099b1e0a47a4716d159098005eef7c0066921f34e3200393dbdb01947f"),
    ("DejaVu Sans", "bold"): ("DejaVuSans-Bold.ttf", "5c1247acef7f2b8522a31742c76d6adcb5569bacc0be7ceaa4dc39dd252ce895"),
    ("DejaVu Sans", "normal"): ("DejaVuSans.ttf", "ae7b7855e115a5966d8b1b3f80f254ccc117ec86f9965e202ee2940453837280"),
}
TEXT = re.compile(r"<text ([^>]*)>([^<]+)</text>")


def number(value):
    return f"{value:.2f}".rstrip("0").rstrip(".") or "0"


@lru_cache(maxsize=None)
def font_file(name, digest):
    for root in os.environ.get("WORDMARK_FONTS", "/usr/share/fonts").split(":"):
        for path in sorted(Path(root).rglob(name)):
            if hashlib.sha256(path.read_bytes()).hexdigest() == digest:
                return path
    raise SystemExit(f"Font not found with the expected SHA-256: {name}")


def outline_text(svg, spacing=None):
    """Return svg with every <text> outlined. spacing maps an original letter-spacing to a new one."""
    import uharfbuzz as hb
    from fontTools.pens.svgPathPen import SVGPathPen
    from fontTools.pens.transformPen import TransformPen
    from fontTools.ttLib import TTFont

    def convert(match):
        attributes = dict(re.findall(r'([\w-]+)="([^"]*)"', match[1]))
        unknown = set(attributes) - {"x", "y", "fill", "font-family", "font-weight", "font-size", "letter-spacing"}
        if unknown:
            raise SystemExit(f"Unsupported text attributes: {sorted(unknown)}")
        first = attributes["font-family"].split(",")[0].strip()
        family = "DejaVu Sans" if first == "DejaVu Sans" else "Inter"
        path = font_file(*FONTS[family, attributes.get("font-weight", "normal")])
        font = TTFont(path)
        glyphs, order = font.getGlyphSet(), font.getGlyphOrder()
        scale = float(attributes["font-size"]) / font["head"].unitsPerEm
        gap = attributes.get("letter-spacing", "0")
        gap = float((spacing or {}).get(gap, gap))
        buffer = hb.Buffer()
        buffer.add_str(match[2])
        buffer.guess_segment_properties()
        # Letter-spaced text keeps kerning but drops ligatures, as browsers do.
        hb.shape(hb.Font(hb.Face(path.read_bytes())), buffer,
                 {"kern": True, "liga": False, "clig": False, "calt": False} if gap else {"kern": True})
        pen, x, y = SVGPathPen(glyphs, ntos=number), float(attributes["x"]), float(attributes["y"])
        for info, position in zip(buffer.glyph_infos, buffer.glyph_positions):
            glyphs[order[info.codepoint]].draw(
                TransformPen(pen, (scale, 0, 0, -scale, x + position.x_offset * scale, y)))
            x += position.x_advance * scale + gap
        return f'<path fill="{attributes["fill"]}" d="{pen.getCommands()}"/>'

    return TEXT.sub(convert, svg)


def outline_file(path):
    path = Path(path)
    svg = path.read_text()
    if "<text" not in svg:
        return False
    path.write_text(outline_text(svg))
    print("OUTLINED", path)
    return True


if __name__ == "__main__":
    for file in sys.argv[1:] or [p for name in NAMES for p in sorted(PRODUCTS.glob("*/" + name))]:
        outline_file(file)
