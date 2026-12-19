"""Create a non-production static review ZIP. Never uploads or overwrites."""
from argparse import ArgumentParser
from pathlib import Path
import re
from zipfile import ZipFile, ZIP_DEFLATED

parser = ArgumentParser()
parser.add_argument("output", type=Path)
args = parser.parse_args()
root = Path(__file__).resolve().parents[1] / "dist"
app = root / "vergi-hesabim"
files = set(app.rglob("index.html"))
files.update((app / "share").glob("*.png"))
if len(list((app / "hesaplayicilar").glob("*/index.html"))) < 15:
    raise SystemExit("Build and validate first.")
files.update((app / "assets" / "rules").glob("rules_*.json"))
files.update(app / name for name in (
    "Inter-LICENSE.txt", "MaterialIcons-LICENSE.txt", "Inter.woff2",
    "MaterialIcons.woff2", "icon-192.png", "icon-64.png", "tax-engine.js",
))
files.update(root / "fonts/plus-jakarta-sans" / name for name in (
    "OFL.txt","PlusJakartaSans-Regular.ttf","PlusJakartaSans-SemiBold.ttf",
))
files.add(root / "momentback/web2/badges/google-play-badge-tr.png")
for pattern in ("privacy.*.css", "VergiWebLayout.*.css", "vergi-search.*.js", "vergi-export.*.js",
                "GmsiForm.astro_*.js", "OtherTool.astro_*.js", "VergiCatalogFilter.astro_*.js",
                "VergiWebLayout.astro_*.js"):
    files.update((root / "_astro").glob(pattern))
headers = """/*
  X-Robots-Tag: noindex, nofollow, noarchive
  Cache-Control: private, no-store
  Referrer-Policy: no-referrer
  X-Content-Type-Options: nosniff
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Content-Security-Policy: default-src 'self'; script-src 'self'; connect-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; font-src 'self'; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'
"""
payload = {}
for path in sorted(files):
    if not path.resolve().is_relative_to(root) or not path.is_file():
        raise SystemExit("Unexpected dependency "+path.name)
    data = path.read_bytes()
    if path.suffix == ".html":
        data = data.replace(b'content="index,follow"',b'content="noindex,nofollow"')
        if not re.search(b'name="robots"[^>]*noindex',data):
            raise SystemExit("Missing noindex "+path.name)
        for dependency in re.findall(r'(?:src|href)="(/[^"#?]*)',data.decode()):
            target = root / dependency[1:]
            if target.is_dir():
                target = target / "index.html"
            if target not in files:
                raise SystemExit("Unpackaged dependency "+dependency)
    payload[path.relative_to(root).as_posix()] = data
with ZipFile(args.output,"x",compression=ZIP_DEFLATED) as archive:
    for name, data in payload.items():
        archive.writestr(name,data)
    archive.writestr("_headers",headers)
    archive.writestr("robots.txt","User-agent: *\nDisallow: /\n")
print(len(payload),"static files plus headers and robots. Restrict access at the host.")
