#!/usr/bin/env python3
"""Rebuild the GoreeCloud UI wordmarks with outlined lettering.

Reads the founder-approved sources in products/gc-ui/candidates/ and replaces
only their two <text> elements with vector paths. The symbol, canvas, colors,
sizes and baselines are copied unchanged. Subtitle letter spacing is 6 instead
of 8: at 8 the last letter passes the 710-unit canvas in Inter and most other
system fonts. See outline_wordmarks.py for font requirements.

Usage: python3 scripts/build-gc-ui-wordmarks.py
"""
import hashlib
from pathlib import Path

from outline_wordmarks import outline_text

ROOT = Path(__file__).resolve().parents[1] / "products/gc-ui"
for source, target in (("aperture-logo.svg", "gc-ui-logo.svg"),
                       ("aperture-logo-dark.svg", "gc-ui-logo-dark.svg")):
    svg = outline_text((ROOT / "candidates" / source).read_text(), spacing={"8": "6"})
    (ROOT / target).write_text(svg)
    print("GENERATED", target, hashlib.sha256(svg.encode()).hexdigest())
