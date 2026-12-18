"""Jutsu Web 2.0 lab data generator.

Reads the Ninja Jutsu app sources (assets/data/jutsu_definitions.json and the
12 ARB files in lib/l10n/) and writes src/content/jutsu-web2/lab.json, so the
site shows the app's own technique list, hand-sign instructions and chips in
every app language. Nothing here is invented: re-run after the app changes.

    python docs/jutsu-web2/gen_lab_data.py <path-to-NarutoJutsu-app>
"""
import json
import pathlib
import sys

APP = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "D:/Projects/Mobile-Portfolio/apps/NarutoJutsu")
OUT = pathlib.Path(__file__).resolve().parents[2] / "src/content/jutsu-web2/lab.json"
LOCALES = ["en", "tr", "ja", "es", "pt", "fr", "de", "id", "ko", "ar", "it", "ru"]

# Site order: the 6 free techniques first, then the 14 PRO ones (app 2.0).
ORDER = [
    "katon_goukakyuu", "doton_doryuheki", "kage_bunshin", "kawarimi", "rasengan", "kamui",
    "karasu_bunshin", "katon_karyu_endan", "suiton_suiryudan", "chidori", "kuchiyose", "edo_tensei",
    "sharingan", "byakugan", "sennin_modu", "amaterasu", "shinra_tensei", "rasenshuriken", "susanoo",
    "kurama",
]

# lib/ui/theme/jutsu_style.dart (element label + colour per effect id).
STYLE = {
    "fireball": ("Katon", "#FF5A36"), "fire_dragon": ("Katon", "#FF5A36"),
    "water_dragon": ("Suiton", "#3AA0FF"), "chidori": ("Raiton", "#6FD3FF"),
    "wind_blast": ("Fūton", "#45D6A8"), "earth_wall": ("Doton", "#C08A57"),
    "clone_overlay": ("Bunshin", "#B57BFF"), "summoning": ("Kuchiyose", "#B57BFF"),
    "edo_tensei": ("Kinjutsu", "#D8362B"), "rasengan": ("Ninjutsu", "#3AA0FF"),
    "sharingan": ("Dōjutsu", "#D8362B"), "byakugan": ("Dōjutsu", "#B0A6D8"),
    "sage_mode": ("Senjutsu", "#FF9E40"), "amaterasu": ("Dōjutsu", "#9C4DCC"),
    "shinra_tensei": ("Rinnegan", "#B39DDB"), "rasenshuriken": ("Fūton", "#80DEEA"),
    "susanoo": ("Dōjutsu", "#7C4DFF"), "kamui": ("Dōjutsu", "#D8362B"),
    "kurama": ("Chakra", "#FFAE32"), "karasu": ("Bunshin", "#D8362B"), "kawarimi": ("Ninjutsu", "#C08A57"),
}
# lib/ui/jutsu/pick_sheet.dart filter groups.
FILTER = {"Katon": "filterFire", "Suiton": "filterWater", "Fūton": "filterWind", "Doton": "filterEarth",
          "Raiton": "filterLightning", "Dōjutsu": "filterEye", "Rinnegan": "filterEye"}

# lib/ui/jutsu/jutsu_detail_screen.dart _poseSpecs (hands, hold, push).
TWO_HANDS = {"cross_seal", "double_slam", "twin_palms", "wrist_grab", "palm_slam", "clap", "fists_together",
             "fists_apart", "fox_seal", "ram_seal"}
TWO_STEPS = {"double_slam", "eye_cover", "palm_push"}
HOLD_MED = {"fox_seal", "open_palm", "palm_overhead", "mouth_ring"}


def chips(pose: str, effect: str) -> list[str]:
    hands = "chipTwoHands" if pose in TWO_HANDS else "chipOneHand"
    if pose in TWO_STEPS:
        timing = "chipTwoSteps"
    elif pose == "fists_apart":
        timing = "chipHoldLong"
    elif pose in HOLD_MED:
        timing = "chipHoldMed"
    else:
        timing = "chipHoldShort"
    out = [hands, timing]
    if effect in ("rasengan", "rasenshuriken"):
        out.append("chipPushFx")
    return out


# Media per technique (files under public/jutsu/w2/). The clip is the app's own
# movement guide (assets/demo/<id>.mp4, encoded by docs/jutsu-web2/encode_clips.py).
# Texture = the app's own effect texture, used only as background atmosphere.
# Anchor = where the effect peaks in the 4:5 clip (percent), for the light behind the stage.
MEDIA = {
    "katon_goukakyuu": ("fx/goukakyuu_ball.webp", "screen", (50, 74)),
    "doton_doryuheki": ("fx/doton_wall.webp", "normal", (50, 92)),
    "kage_bunshin": ("fx/clone_smoke.webp", "screen", (50, 50)),
    "rasengan": ("fx/rasengan_orb.webp", "screen", (30, 80)),
    "katon_karyu_endan": ("fx/dragon_fire_head.webp", "screen", (45, 20)),
    "suiton_suiryudan": ("fx/dragon_water_head.webp", "screen", (60, 20)),
    "chidori": ("fx/chidori_core.webp", "screen", (45, 86)),
    "kuchiyose": ("fx/toad_b.webp", "normal", (50, 82)),
    "edo_tensei": ("fx/edo_coffin.webp", "normal", (50, 60)),
    "sharingan": (None, "screen", (50, 34)),
    "byakugan": (None, "screen", (50, 36)),
    "sennin_modu": ("fx/sage_ring.webp", "screen", (50, 34)),
    "amaterasu": ("fx/amaterasu_flames.webp", "normal", (40, 90)),
    "shinra_tensei": (None, "screen", (50, 40)),
    "rasenshuriken": (None, "screen", (80, 18)),
    "susanoo": ("fx/susanoo_skeleton.webp", "screen", (50, 40)),
    "kawarimi": (None, "screen", (50, 60)),
    "kamui": (None, "screen", (60, 34)),
    "karasu_bunshin": (None, "screen", (50, 40)),
    "kurama": (None, "screen", (50, 45)),
}

# Weekly rotation: lib/monetization/weekly_free.dart kWeeklyProRotation.
WEEKLY = ["sharingan", "chidori", "suiton_suiryudan", "susanoo", "katon_karyu_endan", "rasenshuriken",
          "amaterasu", "kuchiyose", "shinra_tensei", "byakugan", "edo_tensei", "sennin_modu",
          "karasu_bunshin", "kurama"]

UI_KEYS = ["freeBadge", "proBadge", "thisWeekBadge", "weeklyFreeChip", "howToHeading", "tryOnCamera",
           "chipOneHand", "chipTwoHands", "chipTwoSteps", "chipHoldShort", "chipHoldMed",
           "chipHoldLong", "chipPushFx", "filterAll", "filterFree", "filterFire", "filterWater", "filterWind",
           "filterEarth", "filterLightning", "filterEye", "filterSpecial", "paywallLifetimeTitle",
           "paywallLifetimeNote", "modeClip", "clipTabFull", "clipTabLoop", "onboardingPrivacy", "stepLabel"]


def main() -> None:
    defs = {d["id"]: d for d in json.loads((APP / "assets/data/jutsu_definitions.json").read_text("utf-8"))}
    arbs = {loc: json.loads((APP / f"lib/l10n/app_{loc}.arb").read_text("utf-8")) for loc in LOCALES}
    assert set(ORDER) == set(defs), "app technique list changed: update ORDER/MEDIA"
    assert set(WEEKLY) == {j for j, d in defs.items() if d["premium"]}, "weekly rotation != PRO list"
    jutsus = []
    for jid in ORDER:
        d = defs[jid]
        element, color = STYLE[d["effect"]]
        texture, blend, anchor = MEDIA[jid]
        jutsus.append({
            "id": jid,
            "name": d["name"],
            "kanji": d["kanji"],
            "premium": d["premium"],
            "element": element,
            "group": FILTER.get(element, "filterSpecial"),
            "color": color,
            "chips": chips(d["pose"], d["effect"]),
            "texture": texture,
            "blend": blend,
            "anchor": anchor,
            "howto": {loc: arbs[loc][f"howto_{jid}"].split("|") for loc in LOCALES},
            # The app's short camera hint (lib/ui/detect coach line), one line per locale.
            "coach": {loc: " ".join(arbs[loc][f"coach_{jid}"].split()) for loc in LOCALES},
        })
    ui = {loc: {k: arbs[loc].get(k, arbs["en"][k]) for k in UI_KEYS} for loc in LOCALES}
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps({"jutsus": jutsus, "weekly": WEEKLY, "ui": ui}, ensure_ascii=False, indent=1), "utf-8")
    print(f"wrote {OUT} ({len(jutsus)} techniques x {len(LOCALES)} locales)")


if __name__ == "__main__":
    main()
