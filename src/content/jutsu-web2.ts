/**
 * Ninja Jutsu Web 2.0 — the product home in all 12 app languages.
 *
 * Site copy lives in ./jutsu-web2/<locale>.json (same shape as en.json).
 * Technique data and the app's own UI words (hand-sign steps, FREE/PRO,
 * chips) come from ./jutsu-web2/lab.json, generated from the app sources by
 * docs/jutsu-web2/gen_lab_data.py for all 12 app languages, so the site never
 * invents an instruction. The privacy policies stay on the studio components
 * (src/content/studio.ts) at /jutsu/privacy/ and /jutsu/tr/privacy/.
 */
import { playListings } from "../config/store-availability";
import en from "./jutsu-web2/en.json";
import tr from "./jutsu-web2/tr.json";
import ja from "./jutsu-web2/ja.json";
import es from "./jutsu-web2/es.json";
import pt from "./jutsu-web2/pt.json";
import fr from "./jutsu-web2/fr.json";
import de from "./jutsu-web2/de.json";
import id from "./jutsu-web2/id.json";
import ko from "./jutsu-web2/ko.json";
import ar from "./jutsu-web2/ar.json";
import it from "./jutsu-web2/it.json";
import ru from "./jutsu-web2/ru.json";
import lab from "./jutsu-web2/lab.json";

export type JutsuCopy = typeof en;
export type LabLocale = keyof typeof lab.ui;
export type LabJutsu = (typeof lab.jutsus)[number];

/** Localized public homes, in language-menu order. */
export const jutsuLocales = ["en", "tr", "ja", "es", "pt", "fr", "de", "id", "ko", "ar", "it", "ru"] as const;
export type JutsuLocale = (typeof jutsuLocales)[number];

export interface JutsuLocaleMeta {
  segment: string;
  htmlLang: string;
  hreflang: string;
  ogLocale: string;
  nativeName: string;
  dir: "ltr" | "rtl";
  playHl: string;
  badge: { src: string; width: number; height: number };
}

export const jutsuLocaleMeta: Record<JutsuLocale, JutsuLocaleMeta> = {
  en: { segment: "", htmlLang: "en", hreflang: "en", ogLocale: "en_US", nativeName: "English", dir: "ltr", playHl: "en", badge: { src: "/momentback/web2/badges/google-play-badge-en.png", width: 564, height: 168 } },
  tr: { segment: "tr", htmlLang: "tr", hreflang: "tr", ogLocale: "tr_TR", nativeName: "Türkçe", dir: "ltr", playHl: "tr", badge: { src: "/momentback/web2/badges/google-play-badge-tr.png", width: 646, height: 192 } },
  ja: { segment: "ja", htmlLang: "ja", hreflang: "ja", ogLocale: "ja_JP", nativeName: "日本語", dir: "ltr", playHl: "ja", badge: { src: "/momentback/web2/badges/google-play-badge-ja.png", width: 646, height: 192 } },
  es: { segment: "es", htmlLang: "es", hreflang: "es", ogLocale: "es_ES", nativeName: "Español", dir: "ltr", playHl: "es", badge: { src: "/momentback/web2/badges/google-play-badge-es.png", width: 646, height: 192 } },
  pt: { segment: "pt-br", htmlLang: "pt-BR", hreflang: "pt-BR", ogLocale: "pt_BR", nativeName: "Português (Brasil)", dir: "ltr", playHl: "pt_BR", badge: { src: "/momentback/web2/badges/google-play-badge-pt-br.png", width: 646, height: 192 } },
  fr: { segment: "fr", htmlLang: "fr", hreflang: "fr", ogLocale: "fr_FR", nativeName: "Français", dir: "ltr", playHl: "fr", badge: { src: "/momentback/web2/badges/google-play-badge-fr.png", width: 646, height: 192 } },
  de: { segment: "de", htmlLang: "de", hreflang: "de", ogLocale: "de_DE", nativeName: "Deutsch", dir: "ltr", playHl: "de", badge: { src: "/momentback/web2/badges/google-play-badge-de.png", width: 646, height: 192 } },
  id: { segment: "id", htmlLang: "id", hreflang: "id", ogLocale: "id_ID", nativeName: "Bahasa Indonesia", dir: "ltr", playHl: "id", badge: { src: "/momentback/web2/badges/google-play-badge-id.png", width: 646, height: 192 } },
  ko: { segment: "ko", htmlLang: "ko", hreflang: "ko", ogLocale: "ko_KR", nativeName: "한국어", dir: "ltr", playHl: "ko", badge: { src: "/momentback/web2/badges/google-play-badge-ko.png", width: 646, height: 192 } },
  ar: { segment: "ar", htmlLang: "ar", hreflang: "ar", ogLocale: "ar_SA", nativeName: "العربية", dir: "rtl", playHl: "ar", badge: { src: "/jutsu/w2/play/ar.png", width: 646, height: 250 } },
  it: { segment: "it", htmlLang: "it", hreflang: "it", ogLocale: "it_IT", nativeName: "Italiano", dir: "ltr", playHl: "it", badge: { src: "/momentback/web2/badges/google-play-badge-it.png", width: 646, height: 192 } },
  ru: { segment: "ru", htmlLang: "ru", hreflang: "ru", ogLocale: "ru_RU", nativeName: "Русский", dir: "ltr", playHl: "ru", badge: { src: "/jutsu/w2/play/ru.png", width: 646, height: 250 } },
};

const copies: Record<JutsuLocale, JutsuCopy> = { en, tr, ja, es, pt, fr, de, id, ko, ar, it, ru };

export const getJutsuCopy = (locale: JutsuLocale): JutsuCopy => copies[locale];
export const labData = lab;

export const jutsuHomePath = (locale: JutsuLocale): string => {
  const segment = jutsuLocaleMeta[locale].segment;
  return segment ? `/jutsu/${segment}/` : "/jutsu/";
};

export const jutsuPrivacyLocale = (locale: JutsuLocale): "en" | "tr" => locale === "tr" ? "tr" : "en";

export const jutsuPrivacyPath = (locale: JutsuLocale): string =>
  jutsuPrivacyLocale(locale) === "tr" ? "/jutsu/tr/privacy/" : "/jutsu/privacy/";

/** Reciprocal hreflang set plus x-default (English), as scripts/validate-build.mjs expects. */
export const jutsuAlternates = (): { hreflang: string; href: string }[] => [
  ...jutsuLocales.map((locale) => ({ hreflang: jutsuLocaleMeta[locale].hreflang, href: jutsuHomePath(locale) })),
  { hreflang: "x-default", href: jutsuHomePath("en") },
];

/** Google Play link with store language and Play Console attribution. */
export const jutsuPlayUrl = (locale: JutsuLocale, placement: string): string => {
  const url = new URL(playListings.jutsu);
  url.searchParams.set("hl", jutsuLocaleMeta[locale].playHl);
  url.searchParams.set("referrer", `utm_source=sarperstudios&utm_campaign=jutsu_web_${placement}_${locale}`);
  return url.toString();
};

export const jutsuContactEmail = "support@sarperstudios.com";
