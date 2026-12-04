"""Re-pin the EN and TR MomentBack home pages in studio-baseline-hashes.json from the current dist/ build.
Run only after a deliberate, reviewed change to those pages (same practice as the other pinned pages)."""
import hashlib, json, datetime
from pathlib import Path
root = Path(__file__).resolve().parents[2]
p = root / "docs/seo-domain-split/studio-baseline-hashes.json"
d = json.loads(p.read_text(encoding="utf8"))
pages = ["momentback/index.html", "momentback/tr/index.html"]
for rel in pages:
    d["hashes"][rel] = hashlib.sha256((root / "dist" / rel).read_bytes()).hexdigest()
d.pop("momentBackWeb2Update", None)
d["momentBackWeb2Pin"] = {
    "date": datetime.date.today().isoformat(),
    "pages": pages,
    "note": "MomentBack Web 2.0 (Concept D) home pages re-pinned after the redesign. validate-build.mjs also checks all 11 locale homes semantically (copy, app button words, demo controls, no-JS fallback, brand mark, policy links, Play listing).",
}
p.write_text(json.dumps(d, indent=2, ensure_ascii=False) + "\n", encoding="utf8")
print("pinned", {k: d["hashes"][k][:12] for k in pages})
