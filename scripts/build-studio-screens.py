"""Builds the phone screens on the studio home page (public/studio/screens/).

Every source shows the real app: device captures; for Ninja Jutsu a frame from its
effect renderer; for 999KB and Mergekin the screen area of the store image. The device status and
navigation bars are cropped off and each capture is placed on one 9:19.5
canvas; the strip behind the phone's camera hole is the capture's own top edge,
stretched and blurred. Nothing is drawn over the app.

Usage: python scripts/build-studio-screens.py [output-dir]
New app: add its capture here, then its record in src/content/studio-catalog.ts.
"""
import sys
from pathlib import Path
from PIL import Image, ImageFilter

APPS = Path("D:/Projects/Mobile-Portfolio/apps")
ZIHINBAZ = Path.home() / "Desktop/Zihinbaz-Play-Paket/screenshots/ham"
JUTSU = Path("D:/Projects/NJ-Faz7/shots")
MOMENTBACK = APPS / "ReplayCamera/marketing/growth-phase-02"
MERGEKIN = APPS / "runelegion-wt/admob-v1-release/docs/store/screenshots"
KB999 = APPS / "Games999KB/playstore_release/02_screenshots"

VERGI = APPS / "VergiHesabi-wt/aso-faz3-20261219/kaynak"

W, H = 640, 1387  # 9:19.5
STRIP = 58  # safe area behind the camera hole
WIDTHS = (320, 640)

# name: (source, crop box in source pixels, needs a safe-area strip)
SCREENS = {
    # The app's own effect renderer over a camera frame; the sides are cropped to fill the screen.
    "jutsu": (JUTSU / "fx_rasengan/rasengan_3200.png", (90, 0, 976, 1920), False),
    "jutsu-list-en": (JUTSU / "ui/catalog_en.png", (0, 700, 1080, 2920), True),
    "jutsu-list-tr": (JUTSU / "ui/catalog_tr.png", (0, 700, 1080, 2920), True),
    "jutsu-clip-en": (JUTSU / "ui/clip_en.png", (0, 640, 1080, 2322), True),
    "jutsu-clip-tr": (JUTSU / "ui/clip_tr.png", (0, 640, 1080, 2322), True),
    "momentback-en": (MOMENTBACK / "d/capture/screens/save-full.png", (0, 0, 1080, 2340), False),
    "momentback-ready-en": (MOMENTBACK / "d/capture/screens/hold-full.png", (0, 0, 1080, 2340), False),
    "momentback-clips-en": (MOMENTBACK / "assets/screens/03-clips-en-900.webp", (0, 0, 900, 1778), True),
    "momentback-tr": (MOMENTBACK / "assets/screens/01-camera-tr-900.webp", (0, 0, 900, 1778), True),
    "momentback-saved-tr": (MOMENTBACK / "assets/screens/02-saving-tr-900.webp", (0, 0, 900, 1778), True),
    "momentback-clips-tr": (MOMENTBACK / "assets/screens/03-clips-tr-900.webp", (0, 0, 900, 1778), True),
    "vergi-hesabim": (VERGI / "01-araclar.png", (0, 0, 1080, 2104), True),
    "vergi-hesabim-rent": (VERGI / "02-kira.png", (0, 0, 1080, 2340), True),
    "vergi-hesabim-vat": (VERGI / "06-takip.png", (0, 0, 1080, 2104), True),
    # The 999KB and Mergekin captures survive only inside their store frames: the box is the screen itself.
    "999kb-en": (KB999 / "en-US/01_menu.png", (146, 556, 934, 1920), True),
    "999kb-penalty-en": (KB999 / "en-US/04_penalty.png", (146, 556, 934, 1920), True),
    "999kb-ludo-en": (KB999 / "en-US/08_ludo.png", (146, 556, 934, 1920), True),
    "999kb-tr": (KB999 / "tr-TR/01_menu.png", (146, 556, 934, 1920), True),
    "999kb-penalty-tr": (KB999 / "tr-TR/04_penalty.png", (146, 556, 934, 1920), True),
    "999kb-ludo-tr": (KB999 / "tr-TR/05_ludo.png", (146, 556, 934, 1920), True),
    "mergekin-en": (MERGEKIN / "en/01.png", (180, 442, 900, 1866), True),
    "mergekin-marsh-en": (MERGEKIN / "en/05.png", (180, 442, 900, 1866), True),
    "mergekin-heroes-en": (MERGEKIN / "en/04.png", (180, 442, 900, 1866), True),
    "mergekin-tr": (MERGEKIN / "tr/01.png", (180, 442, 900, 1866), True),
    "mergekin-marsh-tr": (MERGEKIN / "tr/05.png", (180, 442, 900, 1866), True),
    "mergekin-heroes-tr": (MERGEKIN / "tr/04.png", (180, 442, 900, 1866), True),
    # Frames with a real person's portrait (guess result, album) are left out on purpose.
    "zihinbaz": (ZIHINBAZ / "02-soru-ekrani.png", (0, 88, 1080, 2200), True),
    "zihinbaz-home": (ZIHINBAZ / "01-ana-ekran.png", (0, 88, 1080, 2200), True),
}


def compose(source: Path, box, strip: bool) -> Image.Image:
    shot = Image.open(source).convert("RGB").crop(box)
    shot = shot.resize((W, round(shot.height * W / shot.width)), Image.LANCZOS)
    top = STRIP if strip else 0
    canvas = Image.new("RGB", (W, H), shot.getpixel((W // 2, shot.height - 3)))
    if strip:
        edge = shot.crop((0, 0, W, 4)).resize((W, STRIP + 4), Image.BICUBIC)
        canvas.paste(edge.filter(ImageFilter.GaussianBlur(6)), (0, 0))
    canvas.paste(shot, (0, top))
    return canvas


def main() -> None:
    root = Path(__file__).resolve().parent.parent
    out = Path(sys.argv[1]) if len(sys.argv) > 1 else root / "public/studio/screens"
    out.mkdir(parents=True, exist_ok=True)
    for name, spec in SCREENS.items():
        image = compose(*spec)
        for width in WIDTHS:
            sized = image if width == W else image.resize((width, round(H * width / W)), Image.LANCZOS)
            sized.save(out / f"{name}-{width}.webp", quality=80, method=6)
            sized.save(out / f"{name}-{width}.avif", quality=58, speed=4)
        print(name, *(f"{(out / f'{name}-{w}.avif').stat().st_size // 1024}K" for w in WIDTHS))


if __name__ == "__main__":
    main()
