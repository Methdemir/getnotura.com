"""Subset downloaded Google Fonts sources for Jutsu Web (fonttools[woff]).
Usage: python docs/jutsu-web2/subset_fonts.py path/to/source-directory
Use the Google Fonts OFL originals named ja.ttf, ko.ttf, ar.ttf, ru.ttf
and their four OFL.txt files named <locale>-OFL.txt. See FONTS.md beside the output.
"""
import json
import shutil
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parents[2]
CONTENT = ROOT / "src/content/jutsu-web2"
OUTPUT = ROOT / "public/jutsu/w2/fonts"
SOURCES = Path(sys.argv[1])
lab = json.loads((CONTENT / "lab.json").read_text(encoding="utf-8"))

for locale in ("ja", "ko", "ar", "ru"):
    copy = json.loads((CONTENT / f"{locale}.json").read_text(encoding="utf-8"))
    snippets = [copy, lab["ui"][locale], "影 · → ↗ ‹ › ×"]
    snippets.extend((jutsu["kanji"], jutsu["howto"][locale], jutsu["coach"][locale]) for jutsu in lab["jutsus"])
    chars = set(map(ord, json.dumps(snippets, ensure_ascii=False)))
    chars.update(range(0x20, 0x100))
    if locale == "ja":
        chars.update(range(0x3000, 0x3100))
    if locale == "ar":
        chars.update(range(0x600, 0x700))
    if locale == "ru":
        chars.update(range(0x400, 0x500))

    font = TTFont(SOURCES / f"{locale}.ttf")
    axes = {"wght": (400, 750)}
    if any(axis.axisTag == "wdth" for axis in font["fvar"].axes):
        axes["wdth"] = 100
    options = subset.Options()
    if locale == "ar":
        options.layout_features = ["*"]
    if locale in ("ja", "ko"):
        options.layout_features = ["ccmp", "locl", "kern", "liga", "mark", "mkmk"]
    sub = subset.Subsetter(options=options)
    sub.populate(unicodes=chars.intersection(font.getBestCmap()))
    sub.subset(font)
    font = instantiateVariableFont(font, axes, inplace=True)
    # Use distinct family labels for the modified and localized distributions.
    for record in font["name"].names:
        if record.nameID in (1, 4, 6, 16):
            record.string = f"JutsuWeb-{locale.upper()}"
    font.flavor = "woff2"
    font.save(OUTPUT / f"noto-{locale}.woff2")
    shutil.copyfile(SOURCES / f"{locale}-OFL.txt", OUTPUT / f"noto-{locale}-OFL.txt")
