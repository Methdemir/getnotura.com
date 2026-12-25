"""Builds the images of the Notura pages (public/notura/) and its studio card.

Usage: python scripts/build-notura-assets.py <app-repo> <renders-dir>

<app-repo>    the Notura app's working tree (read only): brand marks, fonts and
              the Explore meal pictures.
<renders-dir> screens drawn by the app's own code with sample data, 1080 px wide,
              as `<screen>-<locale>.png`, and pool.json; docs/notura/render/README.md
              says how to make them.

Needs Pillow, fontTools, brotli, OpenCV and rembg (with the u2net model).
Plates are cut out of the meal pictures: round ones by their fitted circle,
the others by segmentation. Nothing is painted into a picture or a screen.
"""
import json
import sys
from pathlib import Path

from fontTools import subset
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public/notura"
APP, RENDERS = Path(sys.argv[1]), Path(sys.argv[2])
PHOTOS = APP / "assets/meal_photos"
BRAND = APP / "assets/branding/notura"
LOCALES = ["tr", "en", "de", "es", "fr", "it", "pt-br"]

# Six light dishes of the reader's own kitchen, in the order of a day: the visitor is likely to be losing weight,
# so nothing fried or greasy belongs here.
TABLE = {
    "tr": ["hafifkahvalti", "ezogelin_corbasi", "hafiftavukcoban", "hafifbaliksalata", "mercimek_koftesi", "asure"],
    "en": ["overnight_oats", "lightlentilsoupsalad", "lightturkeywrap", "lightchickenbroccoli", "lightcodspinach", "greekyogurthoneysnack"],
    "de": ["muesli", "chickennoodlesoupbread", "leichthaehnchenkartoffel", "leichtgulasch", "lightcodspinach", "leichtquarkbeeren"],
    "es": ["ligerotostadahuevo", "lightlentilsoupsalad", "lighttunabeans", "ligeropescadoverduras", "lightchickenbroccoli", "yogurtberriessnack"],
    "fr": ["legerfromageblanc", "lightlentilsoupsalad", "legerpouletharicots", "legercabillaudaubergine", "lighttunabeans", "orangewalnutssnack"],
    "it": ["leggeroyogurtfette", "pasta_e_fagioli", "insalata_di_riso", "leggeropollomelanzane", "minestrone_di_verdure", "applealmondssnack"],
    "pt-br": ["leveovosbanana", "levecanja", "levefrangofeijao", "lightcodspinach", "feijao_preto", "vitamina_de_banana"],
}
# Plates of the hero. A circle is (centre x, centre y, radius) on the picture at 1080 x 720; None is segmented.
PLATES = {
    "hafiftavukcoban": (448, 343, 342), "hafifbaliksalata": (457, 345, 320), "ezogelin_corbasi": (349, 339, 300),
    "granolayogurtberries": None, "lightchickenbroccoli": (529, 351, 341), "lightlentilsoupsalad": (642, 322, 311),
    "muesli": None, "leichthaehnchenkartoffel": (535, 354, 349), "chickennoodlesoupbread": (669, 346, 312),
    "lighttunabeans": (550, 352, 342), "ligeropescadoverduras": (532, 360, 351),
    "legerfromageblanc": (546, 345, 314), "legerpouletharicots": (540, 351, 347), "legercabillaudaubergine": (531, 357, 349),
    "leggeroyogurtfette": (643, 346, 285), "leggeropollomelanzane": None, "minestrone_di_verdure": (591, 345, 340),
    "feijao_preto": (715, 339, 310), "levefrangofeijao": (534, 349, 346), "levecanja": (642, 327, 286),
}


def save(image: Image.Image, target: Path, quality: int, webp: bool = False) -> None:
    target.parent.mkdir(parents=True, exist_ok=True)
    image.save(target.with_suffix(".avif"), quality=quality, speed=6)
    if webp:
        image.save(target.with_suffix(".webp"), quality=quality + 20, method=6)


def fit(image: Image.Image, width: int) -> Image.Image:
    return image.resize((width, round(image.height * width / image.width)), Image.LANCZOS)


def brand() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for name, source in (("lockup", "notura_lockup_primary"), ("lockup-light", "notura_lockup_reverse")):
        mark = Image.open(BRAND / f"lockup/{source}.png").convert("RGBA")
        fit(mark.crop(mark.getbbox()), 480).save(OUT / f"{name}.webp", quality=90, method=6)
    icon = Image.open(BRAND / "app_icon/notura_app_icon_master.png").convert("RGB")
    icon.resize((192, 192), Image.LANCZOS).save(OUT / "icon-192.png", optimize=True)
    icon.resize((64, 64), Image.LANCZOS).save(OUT / "icon-64.png", optimize=True)


def fonts() -> None:
    target = OUT / "fonts"
    target.mkdir(parents=True, exist_ok=True)
    for weight in ("Regular", "SemiBold", "ExtraBold"):
        options = subset.Options(flavor="woff2", layout_features=["*"])
        font = subset.load_font(APP / f"assets/fonts/plus_jakarta_sans/PlusJakartaSans-{weight}.ttf", options)
        cutter = subset.Subsetter(options)
        cutter.populate(unicodes=[*range(0x20, 0x7F), *range(0xA0, 0x180), 0x2013, 0x2014, 0x2018, 0x2019, 0x201A, 0x201C, 0x201D, 0x201E, 0x2026, 0x202F, 0x2039, 0x203A, 0x20BA, 0x2192, 0x2248])
        cutter.subset(font)
        subset.save_font(font, target / f"jakarta-{weight}.woff2", options)
    (target / "OFL.txt").write_bytes((ROOT / "public/studio/fonts/OFL.txt").read_bytes())


def screens() -> None:
    for locale in LOCALES:
        for name in ("today", "explore", "progress"):
            shot = Image.open(RENDERS / f"{name}-{locale}.png").convert("RGB")
            save(fit(shot, 720), OUT / f"screens/{name}-{locale}-720", 58, webp=True)
            save(fit(shot, 400), OUT / f"screens/{name}-{locale}-400", 58)
        account = Image.open(RENDERS / f"account-{locale}.png").convert("RGB")
        save(fit(account.crop((0, 0, 1080, 1320)), 720), OUT / f"screens/account-{locale}-720", 60, webp=True)
    # The studio card uses its own canvas (640 x 1387).
    for locale in ("en", "tr"):
        for name in ("today", "explore", "progress"):
            shot = fit(Image.open(RENDERS / f"{name}-{locale}.png").convert("RGB"), 640)
            tall = Image.new("RGB", (640, 1387), shot.getpixel((2, shot.height - 2)))
            tall.paste(shot.getpixel((2, 2)), (0, 0, 640, 58))  # room for the frame's camera hole
            tall.paste(shot, (0, 58))
            shot = tall
            for width in (320, 640):
                sized = shot if width == 640 else fit(shot, width)
                suffix = "" if name == "today" else f"-{name}"
                base = ROOT / f"public/studio/screens/notura{suffix}-{locale}-{width}"
                sized.save(base.with_suffix(".webp"), quality=80, method=6)
                sized.save(base.with_suffix(".avif"), quality=58, speed=4)


def dishes() -> None:
    for photo in sorted({p for row in TABLE.values() for p in row}):
        picture = Image.open(PHOTOS / f"{photo}.webp").convert("RGB")
        save(picture, OUT / f"dishes/{photo}-720", 52, webp=True)
        save(fit(picture, 420), OUT / f"dishes/{photo}-420", 52)


def plates() -> None:
    from rembg import new_session, remove

    session = new_session("u2net")
    for photo, circle in PLATES.items():
        picture = Image.open(PHOTOS / f"{photo}.webp").convert("RGB").resize((1080, 720), Image.LANCZOS)
        if circle:
            x, y, r = circle[0], circle[1], circle[2] - 3
            alpha = Image.new("L", (4320, 2880))
            ImageDraw.Draw(alpha).ellipse([4 * (x - r), 4 * (y - r), 4 * (x + r), 4 * (y + r)], fill=255)
            alpha = alpha.resize((1080, 720), Image.LANCZOS)
        else:
            alpha = remove(picture, session=session, only_mask=True).filter(ImageFilter.MinFilter(3))
        cut = picture.convert("RGBA")
        cut.putalpha(alpha)
        # A hint of haze left by the segmentation would show on the dark cloth.
        cut = cut.crop(alpha.point(lambda v: 255 if v > 24 else 0).getbbox())
        cut.thumbnail((560, 560), Image.LANCZOS)
        save(cut, OUT / f"plates/{photo}", 60, webp=True)


def share() -> None:
    """The share image: the lockup over the green cloth with three plates."""
    canvas = Image.new("RGB", (1200, 630), "#1E4A2E")
    for photo, size, place in (("legerpouletharicots", 400, (850, -70)), ("granolayogurtberries", 330, (700, 290)), ("hafifbaliksalata", 420, (980, 260))):
        plate = Image.open(OUT / f"plates/{photo}.webp").convert("RGBA")
        plate.thumbnail((size, size), Image.LANCZOS)
        shadow = Image.new("RGBA", canvas.size)
        shadow.paste((8, 26, 14, 170), (place[0] + 6, place[1] + 16), plate.getchannel("A"))
        canvas.paste(shadow.convert("RGB"), (0, 0), shadow.filter(ImageFilter.GaussianBlur(14)).getchannel("A"))
        canvas.paste(plate, place, plate)
    mark = Image.open(OUT / "lockup-light.webp").convert("RGBA")
    canvas.paste(mark, (90, (630 - mark.height) // 2), mark)
    canvas.save(OUT / "og.jpg", quality=86, optimize=True, progressive=True)


def table_data() -> None:
    """Names, calories and protein as the app itself resolves them (pool.json of the render step)."""
    pool = {meal["photo"]: meal for meal in json.loads((RENDERS / "pool.json").read_text(encoding="utf-8"))}
    data = {
        locale: [
            {"photo": photo, "name": pool[photo]["names"][locale.split("-")[0]], "kcal": pool[photo]["kcal"], "protein": pool[photo]["p"]}
            for photo in row
        ]
        for locale, row in TABLE.items()
    }
    (ROOT / "src/content/notura/dishes.json").write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    (ROOT / "src/content/notura").mkdir(parents=True, exist_ok=True)
    for step in (brand, fonts, screens, dishes, plates, share, table_data):
        step()
        print(step.__name__, "ok")
