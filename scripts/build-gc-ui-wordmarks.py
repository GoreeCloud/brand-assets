#!/usr/bin/env python3
"""Rebuild the GoreeCloud UI wordmarks with outlined lettering.

Reads the founder-approved sources in products/gc-ui/candidates/ and replaces
only their two <text> elements with vector paths, so the wordmark no longer
depends on installed fonts. The symbol, canvas, colors, sizes and baselines are
copied unchanged. Subtitle letter spacing is 6 instead of 8: at 8 the last
letter passes the 710-unit canvas in Inter and most other system fonts.

Build-time only. Requires fonttools and uharfbuzz, and a folder holding
Inter-Bold.ttf (SIL Open Font License 1.1). The font file is not stored in this
repository.

Usage: python3 scripts/build-gc-ui-wordmarks.py /path/to/inter
"""
import hashlib
import re
import sys
from pathlib import Path

import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[1] / "products/gc-ui"
FONTS = Path(sys.argv[1])
# Chromium on Linux draws both approved weights, 750 and 700, with Inter Bold.
FONT = ("Inter-Bold.ttf", "288316099b1e0a47a4716d159098005eef7c0066921f34e3200393dbdb01947f")
SPACING = {"-3": -3.0, "8": 6.0}
TEXT = re.compile(
    r'<text x="(\d+)" y="(\d+)" font-family="[^"]+" font-weight="(\d+)" '
    r'font-size="(\d+)" letter-spacing="(-?\d+)" fill="(#[0-9A-F]{6})">([^<]+)</text>')


def number(value):
    return f"{value:.2f}".rstrip("0").rstrip(".") or "0"


def outline(match):
    x, y, _weight, size, spacing, fill, text = match.groups()
    name, digest = FONT
    data = (FONTS / name).read_bytes()
    if hashlib.sha256(data).hexdigest() != digest:
        raise SystemExit(f"Unexpected font file: {name}")
    font = TTFont(FONTS / name)
    glyphs, order = font.getGlyphSet(), font.getGlyphOrder()
    scale = int(size) / font["head"].unitsPerEm
    # Letter-spaced text keeps kerning but drops ligatures, as browsers do.
    buffer = hb.Buffer()
    buffer.add_str(text)
    buffer.guess_segment_properties()
    hb.shape(hb.Font(hb.Face(data)), buffer, {"kern": True, "liga": False, "clig": False, "calt": False})
    pen, cursor = SVGPathPen(glyphs, ntos=number), float(x)
    for info, position in zip(buffer.glyph_infos, buffer.glyph_positions):
        glyphs[order[info.codepoint]].draw(
            TransformPen(pen, (scale, 0, 0, -scale, cursor + position.x_offset * scale, float(y))))
        cursor += position.x_advance * scale + SPACING[spacing]
    return f'<path fill="{fill}" d="{pen.getCommands()}"/>'


for source, target in (("aperture-logo.svg", "gc-ui-logo.svg"),
                       ("aperture-logo-dark.svg", "gc-ui-logo-dark.svg")):
    svg, count = TEXT.subn(outline, (ROOT / "candidates" / source).read_text())
    if count != 2:
        raise SystemExit(f"Expected two text elements in {source}, found {count}")
    (ROOT / target).write_text(svg)
    print("GENERATED", target, hashlib.sha256(svg.encode()).hexdigest())
