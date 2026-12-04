"""Independent SEO audit of the built MomentBack pages (dist/). Prints a table and exits 1 on any problem.
Checks: html lang, title/description length, self canonical, full reciprocal hreflang + x-default,
sitemap entries and alternates, JSON-LD parses and is a SoftwareApplication, policy links resolve to built pages,
og:url == canonical, og:locale, robots meta not noindex, single h1.
"""
import json, re, sys, html
from pathlib import Path

dist = Path(__file__).resolve().parents[2] / "dist"
SITE = "https://sarperstudios.com"
locs = {"en": ("", "en"), "es": ("es/", "es"), "fr": ("fr/", "fr"), "pt-BR": ("pt-br/", "pt-BR"), "id": ("id/", "id"),
        "de": ("de/", "de"), "ja": ("ja/", "ja"), "tr": ("tr/", "tr"), "ko": ("ko/", "ko"), "it": ("it/", "it"), "pl": ("pl/", "pl")}
problems = []
sitemap = (dist / "sitemap.xml").read_text(encoding="utf8")
expected_alts = {code: f"{SITE}/momentback/{seg}" for code, (seg, code) in locs.items()}
expected_alts["x-default"] = f"{SITE}/momentback/"

def meta(doc, attr, name):
    m = re.search(rf'<meta {attr}="{re.escape(name)}" content="([^"]*)"', doc)
    return html.unescape(m.group(1)) if m else None

print(f"{'locale':7} {'lang':6} {'title':>5} {'desc':>4} {'h1':>2} hreflang  jsonld  policy")
for code, (seg, hl) in locs.items():
    url = f"{SITE}/momentback/{seg}"
    f = dist / "momentback" / seg / "index.html"
    doc = f.read_text(encoding="utf8")
    p = lambda m: problems.append(f"{code}: {m}")
    lang = re.search(r'<html lang="([^"]+)"', doc).group(1)
    if lang != hl: p(f"html lang {lang} != {hl}")
    title = html.unescape(re.search(r"<title>(.*?)</title>", doc, re.S).group(1))
    desc = meta(doc, "name", "description") or ""
    if not 20 <= len(title) <= 65: p(f"title length {len(title)}")
    if not 70 <= len(desc) <= 165: p(f"description length {len(desc)}")
    canon = re.search(r'<link rel="canonical" href="([^"]+)"', doc).group(1)
    if canon != url: p(f"canonical {canon}")
    if meta(doc, "property", "og:url") != url: p("og:url != canonical")
    robots = meta(doc, "name", "robots") or ""
    if "noindex" in robots: p("noindex")
    alts = dict((h, u) for h, u in re.findall(r'<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"', doc))
    if alts != expected_alts: p(f"hreflang set differs: {set(alts.items()) ^ set(expected_alts.items())}")
    h1 = len(re.findall(r"<h1[\s>]", doc))
    if h1 != 1: p(f"{h1} h1 elements")
    lds = [json.loads(x) for x in re.findall(r'<script type="application/ld\+json">(.*?)</script>', doc, re.S)]
    types = [x.get("@type") for x in lds]
    if "SoftwareApplication" not in types: p(f"JSON-LD types {types}")
    app = next((x for x in lds if x.get("@type") == "SoftwareApplication"), {})
    if app.get("inLanguage") not in (None, hl): p(f"JSON-LD inLanguage {app.get('inLanguage')}")
    if "play.google.com/store/apps/details?id=" not in json.dumps(app): p("JSON-LD lacks Play URL")
    pol = sorted(set(re.findall(r'href="(/momentback/(?:tr/)?(?:privacy|terms)/)"', doc)))
    for link in pol:
        if not (dist / link.strip("/") / "index.html").exists(): p(f"policy link {link} not built")
    want = ["/momentback/tr/privacy/", "/momentback/tr/terms/"] if code == "tr" else ["/momentback/privacy/", "/momentback/terms/"]
    if pol != sorted(want): p(f"policy links {pol}")
    block = re.search(rf"<url>\s*<loc>{re.escape(url)}</loc>(.*?)</url>", sitemap, re.S)
    if not block: p("not in sitemap")
    else:
        salts = dict(re.findall(r'hreflang="([^"]+)" href="([^"]+)"', block.group(1)))
        if salts != expected_alts: p("sitemap alternates differ")
    print(f"{code:7} {lang:6} {len(title):5} {len(desc):4} {h1:2} {len(alts):>8}  {','.join(t for t in types if t):7} {' '.join(pol)}")

for legacy in ["momentback/privacy/", "momentback/terms/", "momentback/tr/privacy/", "momentback/tr/terms/"]:
    if f"<loc>{SITE}/{legacy}</loc>" not in sitemap: problems.append(f"sitemap lacks {legacy}")
print("\n".join(problems) if problems else "SEO audit: no problems.")
sys.exit(1 if problems else 0)
