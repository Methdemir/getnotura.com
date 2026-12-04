"""One-off: apply the verified language fixes from the Gemini review (docs/momentback-web2/audit-gemini.log).
Each edit names locale + key path + exact old text, so nothing else can change."""
import json, re, sys
from pathlib import Path
d = Path(__file__).resolve().parents[2] / "src/content/momentback-web2"
data = {}
def load(l):
    if l not in data: data[l] = json.loads((d / f"{l}.json").read_text(encoding="utf8"))
    return data[l]
def node(l, path):
    keys = [int(k) if k.isdigit() else k for k in path.replace("]", "").replace("[", ".").split(".")]
    obj = load(l)
    for k in keys[:-1]: obj = obj[k]
    return obj, keys[-1]
def setv(l, path, old, new):
    obj, k = node(l, path)
    if obj[k] != old: sys.exit(f"{l} {path} changed: {obj[k]!r}")
    obj[k] = new; print(f"{l:6} {path}")
def sub(l, path, old, new):
    obj, k = node(l, path)
    if old not in obj[k]: sys.exit(f"{l} {path}: {old!r} not found in {obj[k]!r}")
    obj[k] = obj[k].replace(old, new); print(f"{l:6} {path}")
def walk(obj, fn):
    if isinstance(obj, dict): return {k: walk(v, fn) for k, v in obj.items()}
    if isinstance(obj, list): return [walk(v, fn) for v in obj]
    return fn(obj) if isinstance(obj, str) else obj

# German
sub("de", "faq.items[4].a", "solange die Aufnahme scharfgestellt ist", "solange die Kamera aufnahmebereit ist")
sub("de", "privacy.items[0].title", "bis du SPEICHERN tippst", "bis du auf SPEICHERN tippst")
sub("de", "miller.body", "Der Barsch von Daniels Leben springt", "Der Barsch seines Lebens springt für Daniel")
sub("de", "flow.realBody", "mit einem früheren Build der App", "mit einer früheren Version der App")
setv("de", "footer.terms", "Bedingungen", "Nutzungsbedingungen")
sub("de", "privacy.items[1].title", "keine Analyse.", "kein Tracking.")
# Italian
setv("it", "flow.realEyebrow", "Registrazione schermo senza tagli", "Registrazione schermo senza modifiche")
sub("it", "flow.intro", "nessuna timeline da tagliare", "nessuna linea temporale da tagliare")
sub("it", "flow.realBody", "su una build precedente dell’app", "su una versione precedente dell’app")
sub("it", "how.h2", "stava già conservando.", "lo stava già conservando.")
it_fix = [("il clip più recente", "la clip più recente"), ("del clip più recente", "della clip più recente"), ("del tuo clip", "della tua clip"),
          ("un clip lascia il telefono solo quando lo condividi", "una clip lascia il telefono solo quando la condividi"),
          ("clip salvato", "clip salvata"), ("un clip di", "una clip di"), ("il clip", "la clip"), ("Il clip", "La clip"), ("un clip", "una clip"), ("del clip", "della clip")]
def it_gender(s):
    for a, b in it_fix: s = s.replace(a, b)
    return s
data["it"] = walk(load("it"), it_gender); print("it     clip → feminine (app glossary: la clip)")
# Polish
sub("pl", "meta.description", "naciśnij ZAPISZ już po chwili. Za darmo; Pro to zakup raz.", "naciśnij ZAPISZ już po fakcie. Za darmo; Pro to jednorazowy zakup.")
sub("pl", "faq.items[4].a", "gdy nagrywanie jest uzbrojone, a telefon może się nagrzewać. Zatrzymaj je,", "gdy kamera jest gotowa do zapisu, a telefon może się nagrzewać. Zatrzymaj nagrywanie,")
sub("pl", "flow.steps[2].body", "widoczny w Klipy", "widoczny w sekcji Klipy")
sub("pl", "flow.realAria", "pojawia się w Klipy", "pojawia się w sekcji Klipy")
sub("pl", "demo.finishHas", "na które zareagowałeś, jest w środku", "na które udało się zareagować, jest w środku")
setv("pl", "moments.items[3].body", "Spławik zniknął pod wodą, gdy nalewałeś kawę.", "Spławik zniknął pod wodą podczas nalewania kawy.")
# Indonesian
setv("id", "flow.steps[2].title", "Simpanan", "Tersimpan")
sub("id", "meta.description", "agar Anda bisa SIMPAN setelah", "agar Anda bisa mengetuk SIMPAN setelah")
sub("id", "moments.items[1].body", "juga cuma sekali", "juga hanya sekali")
setv("id", "privacy.h2", "Ketentuan kecil, ditulis besar.", "Tulisan kecil, kami tulis besar.")
# Korean
setv("ko", "moments.items[2].title", "결승골", "그 골")
sub("ko", "demo.finishHas", "다이빙 장면", "물속으로 뛰어든 장면")
sub("ko", "demo.finishNot", "다이빙 장면", "물속으로 뛰어든 장면")
sub("ko", "miller.body", "Daniel의", "다니엘의"); sub("ko", "miller.body", "Ben은", "벤은")
# Japanese
sub("ja", "miller.body", "Daniel にとって", "ダニエルにとって"); sub("ja", "miller.body", "Ben が", "ベンが")
setv("ja", "moments.items[3].body", "コーヒーを注いでいた、まさにその瞬間にウキが沈んだ。", "コーヒーを注いでいた、まさにその瞬間にウキが沈みました。")
data["ja"] = walk(load("ja"), lambda s: s.replace(" · ", "・")); print("ja     ' · ' → '・'")
# French
setv("fr", "spec[0].value", "15 s et 30 s gratuits · 60 s et 120 s avec Pro", "15 s et 30 s gratuites · 60 s et 120 s avec Pro")
sub("fr", "flow.realAria", "ENREGISTRER est touché", "appui sur ENREGISTRER")
setv("fr", "hero.subB", "Touchez ENREGISTRER quand quelque chose arrive", "Appuyez sur ENREGISTRER quand quelque chose arrive")
sub("fr", "demo.idle", "tant que vous ne touchez pas ENREGISTRER", "tant que vous n’appuyez pas sur ENREGISTRER")
sub("fr", "flow.intro", "pas de timeline à couper", "pas de chronologie à découper")
sub("fr", "privacy.items[1].title", "aucune analyse.", "aucun suivi.")
# Portuguese (Brazil)
sub("pt-BR", "demo.savedAfter", "ficam guardados e a gravação", "são mantidos e a gravação")
sub("pt-BR", "privacy.items[1].title", "sem análises.", "sem rastreamento.")
# Spanish
sub("es", "miller.body", "hay un móvil en un trípode", "hay un teléfono en un trípode")
sub("es", "how.h2", "ya estaba reteniendo.", "ya lo estaba reteniendo.")
# Turkish
sub("tr", "flow.steps[1].body", "Yuvarlak düğme DURDUR’dur.", "Yuvarlak düğme ise DURDUR.")
sub("tr", "flow.realBody", "yalnızca kırpıldı.", "yalnızca başı ve sonu kısaltıldı, ekrana göre kırpıldı.")
data["tr"] = walk(load("tr"), lambda s: s.replace("yalı çapkını", "yalıçapkını").replace("Yalı çapkını", "Yalıçapkını")); print("tr     yalı çapkını → yalıçapkını (TDK)")
# Quoted app banner: full stop outside the closing quote (es, fr, pt-BR, id, it, pl)
for l in ["es", "fr", "pt-BR", "id", "it", "pl"]:
    obj, k = node(l, "flow.steps[1].body")
    new = re.sub(r"\.(\s?)([»”])", r"\1\2.", obj[k], count=1)
    if new != obj[k]: obj[k] = new; print(f"{l:6} flow.steps[1].body (quote punctuation)")
for l, obj in data.items():
    (d / f"{l}.json").write_text(json.dumps(obj, ensure_ascii=False, indent=2) + "\n", encoding="utf8")
