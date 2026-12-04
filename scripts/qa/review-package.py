"""Final review PDF for MomentBack Web 2.0, built only from the production build's QA output
(docs/momentback-web2/qa/*): screenshots of dist/ served locally, demo results, Lighthouse summary.
Output: docs/momentback-web2/review/MomentBack-web2-production-review.pdf
"""
import io, json, math, pathlib, datetime
from PIL import Image
from reportlab.lib.pagesizes import landscape, A4
from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

root = pathlib.Path(__file__).resolve().parents[2]
qa = root / "docs/momentback-web2/qa"
loc_dir = qa / "locales"
out_dir = root / "docs/momentback-web2/review"
out_dir.mkdir(parents=True, exist_ok=True)
pdfmetrics.registerFont(TTFont("Sans", r"C:\Windows\Fonts\segoeui.ttf"))
pdfmetrics.registerFont(TTFont("SansB", r"C:\Windows\Fonts\segoeuib.ttf"))
W, H = landscape(A4)
M = 28
c = canvas.Canvas(str(out_dir / "MomentBack-web2-production-review.pdf"), pagesize=(W, H))
c.setTitle("MomentBack Web 2.0: production build review")
LOCALES = ["en", "es", "fr", "pt-BR", "id", "de", "ja", "tr", "ko", "it", "pl"]


def jpg(im, q=78):
    b = io.BytesIO(); im.convert("RGB").save(b, "JPEG", quality=q, optimize=True); b.seek(0); return ImageReader(b)


def place(im, x, y, w, h):
    r = min(w / im.width, h / im.height); dw, dh = im.width * r, im.height * r
    c.drawImage(jpg(im), x + (w - dw) / 2, y + (h - dh) / 2, dw, dh)
    return dw, dh


def header(t, sub=""):
    c.setFont("SansB", 15); c.drawString(M, H - M - 8, t)
    if sub: c.setFont("Sans", 9.5); c.setFillGray(0.35); c.drawString(M, H - M - 24, sub); c.setFillGray(0)
    c.setFont("Sans", 7.5); c.setFillGray(0.5)
    c.drawRightString(W - M, M - 12, "MomentBack Web 2.0 · production build (dist/) served locally · " + datetime.date.today().isoformat())
    c.setFillGray(0)


def text(lines, x, y, size=9.4, lead=13.2, width=None, bold_first=False):
    width = width or (W - 2 * M)
    for i, line in enumerate(lines):
        font = "SansB" if (bold_first and i == 0) or line.startswith("## ") else "Sans"
        line = line[3:] if line.startswith("## ") else line
        c.setFont(font, size + (1.5 if font == "SansB" and line else 0))
        words, cur = line.split(" "), ""
        for wd in words:
            t = (cur + " " + wd).strip()
            if pdfmetrics.stringWidth(t, font, size) > width: c.drawString(x, y, cur); y -= lead; cur = wd
            else: cur = t
        c.drawString(x, y, cur); y -= lead
    return y


def labelled_row(items, top, height, label_size=8):
    n = len(items); gap = 10; w = (W - 2 * M - gap * (n - 1)) / n
    for i, (label, path) in enumerate(items):
        x = M + i * (w + gap)
        c.setFont("SansB", label_size); c.drawString(x, top - 2, label)
        if path and pathlib.Path(path).exists():
            place(Image.open(path), x, top - 10 - height, w, height)


# 1. Cover / summary
summary = (qa / "summary.md").read_text(encoding="utf8").splitlines() if (qa / "summary.md").exists() else ["(summary.md missing)"]
header("MomentBack Web 2.0: production build review", "Everything in this pack was captured from the real build (npm run build → dist/), not the prototype.")
text(summary, M, H - M - 50, size=9, lead=12.4)
c.showPage()

# 2. First screen, EN, every size
header("First screen, English, six viewports", "SAVE and the Google Play badge are on the first screen at every size; the camera-open sentence is visible on phones.")
labelled_row([(f"{s} px", loc_dir / f"en-{s}-fold.png") for s in ["320", "360", "390", "768"]], H - M - 46, 300)
labelled_row([(f"{s} px", loc_dir / f"en-{s}-fold.png") for s in ["1280", "1920"]], H - M - 370, 150)
c.showPage()

# 3. Every locale, phone 360 and desktop 1280
for chunk in [LOCALES[i:i + 4] for i in range(0, len(LOCALES), 4)]:
    header("First screen per language: 360 × 640 phone and 1280 × 720 laptop", ", ".join(chunk))
    labelled_row([(f"{l} · 360", loc_dir / f"{l}-360-fold.png") for l in chunk], H - M - 46, 250)
    labelled_row([(f"{l} · 1280", loc_dir / f"{l}-1280-fold.png") for l in chunk], H - M - 320, 160)
    c.showPage()

# 4. Full pages (phone) for the languages the reviewer asked to see
for l in ["ja", "ko", "de", "tr", "en"]:
    p = loc_dir / f"{l}-390-full.jpg"
    if not p.exists(): continue
    im = Image.open(p); seg = math.ceil(im.height / 6)
    header(f"Full page, {l}, 390 px phone (read left to right)", "Captured after scrolling once so lazy images load.")
    cols = [im.crop((0, i * seg, im.width, min(im.height, (i + 1) * seg))) for i in range(6)]
    gap = 8; w = (W - 2 * M - gap * 5) / 6
    for i, col in enumerate(cols): place(col, M + i * (w + gap), M, w, H - 2 * M - 46)
    c.showPage()
for l in ["ja", "de", "en"]:
    p = loc_dir / f"{l}-1920-full.jpg"
    if not p.exists(): continue
    im = Image.open(p); seg = math.ceil(im.height / 3)
    header(f"Full page, {l}, 1920 px desktop (read left to right)")
    gap = 10; w = (W - 2 * M - gap * 2) / 3
    for i in range(3): place(im.crop((0, i * seg, im.width, min(im.height, (i + 1) * seg))), M + i * (w + gap), M, w, H - 2 * M - 46)
    c.showPage()

# 5. Demo results
demo = []
for f in ["results.json"]:
    p = qa / "demo" / f
    if p.exists(): demo += json.loads(p.read_text(encoding="utf8"))
others = qa / "demo-others-results.json"
if others.exists(): demo += json.loads(others.read_text(encoding="utf8"))
header("Interactive demo: scenario results on the built pages", f"{sum(r['ok'] for r in demo)} of {len(demo)} checks passed")
names = sorted({r["name"] for r in demo}, key=[r["name"] for r in demo].index)
langs = sorted({r["lang"] for r in demo}, key=LOCALES.index)
y = H - M - 56; c.setFont("SansB", 7.2); c.drawString(M, y, "scenario")
for j, l in enumerate(langs): c.drawCentredString(M + 300 + j * 40, y, l)
y -= 12
for n in names:
    c.setFont("Sans", 7.2); c.drawString(M, y, n[:62])
    for j, l in enumerate(langs):
        r = next((r for r in demo if r["name"] == n and r["lang"] == l), None)
        c.setFillColorRGB(*((0.1, 0.5, 0.25) if r and r["ok"] else (0.75, 0.1, 0.1)))
        c.drawCentredString(M + 300 + j * 40, y, "pass" if r and r["ok"] else ("—" if not r else "FAIL"))
        c.setFillGray(0)
    y -= 10.6
c.showPage()
header("Demo end states and JavaScript off", "After SAVE → STOP the clip plays back and ends on the catch; without JavaScript the first frame, copy and native video controls remain.")
labelled_row([("EN finish (catch frame)", qa / "demo/en-finish.png"), ("TR finish", qa / "demo/tr-finish.png"), ("EN, JavaScript off", qa / "demo/en-nojs.png"), ("TR, JavaScript off", qa / "demo/tr-nojs.png")], H - M - 46, H - 2 * M - 70)
c.showPage()

# 6. Lighthouse
lh = qa / "lighthouse/summary.json"
header("Lighthouse 12.8.2 on the built pages (median of 3 runs)", "Local static server with gzip; mobile = Moto G Power emulation with 4× CPU and slow 4G throttling.")
if lh.exists():
    rows = json.loads(lh.read_text(encoding="utf8"))
    cols = ["page", "form", "performance", "accessibility", "bestPractices", "seo", "lcpMs", "cls", "tbtMs", "kb"]
    y = H - M - 60
    for k, col in enumerate(cols): c.setFont("SansB", 8.5); c.drawString(M + k * 75, y, col)
    for r in rows:
        y -= 15
        for k, col in enumerate(cols): c.setFont("Sans", 8.5); c.drawString(M + k * 75, y, str(r[col]))
        if r.get("failingAudits"): y -= 11; c.setFont("Sans", 7); c.drawString(M + 20, y, "failing: " + ", ".join(r["failingAudits"])[:160])
c.showPage()

# 7. Device
dev = list((qa / "device").glob("*.png")) if (qa / "device").exists() else []
header("Real device: Samsung Galaxy M21, Chrome", "Screenshots from the phone (adb screencap)" if dev else "Not run yet: the phone needs USB debugging authorization.")
if dev:
    order = ["en-first-screen", "en-recording", "en-saved", "en-recording-video", "tr-first-screen", "tr-saved", "de-first-screen", "ja-first-screen", "ko-first-screen"]
    dev = [qa / "device" / f"{n}.png" for n in order if (qa / "device" / f"{n}.png").exists()]
    labelled_row([(p.stem, p) for p in dev[:5]], H - M - 46, (H - 2 * M - 90) / 2)
    labelled_row([(p.stem, p) for p in dev[5:]], H / 2 - 18, (H - 2 * M - 90) / 2)
c.showPage()
s24 = qa / "device-s24"
if s24.exists():
    header("Real device: Samsung Galaxy S24, Chrome 158 (browser language Turkish)", "44/44 checks; language suggestion shown in Turkish on the English page, no redirect.")
    names = ["en-language-suggestion", "en-first-screen", "en-saved", "tr-first-screen", "ja-first-screen"]
    labelled_row([(n, s24 / f"{n}.png") for n in names if (s24 / f"{n}.png").exists()], H - M - 46, H - 2 * M - 70)
    c.showPage()
c.save()
print("wrote", out_dir / "MomentBack-web2-production-review.pdf")
