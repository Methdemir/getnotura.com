/**
 * MomentBack Web 2.0 ("Before the Moment") — the localized home page.
 *
 * The home page ships in all 11 app languages. Privacy and terms stay in
 * English and Turkish (src/content/momentback.ts) until reviewed legal
 * translations exist; other locales link to the English policy.
 *
 * Copy lives in ./momentback-web2/<locale>.json, one file per language with
 * the same shape as en.json. App UI words (SAVE, STOP, READY, CLIP) follow the
 * app's own translations (docs/momentback-web2/app-glossary.json).
 */
import en from "./momentback-web2/en.json";
import tr from "./momentback-web2/tr.json";
import es from "./momentback-web2/es.json";
import fr from "./momentback-web2/fr.json";
import ptBR from "./momentback-web2/pt-BR.json";
import id from "./momentback-web2/id.json";
import de from "./momentback-web2/de.json";
import ja from "./momentback-web2/ja.json";
import ko from "./momentback-web2/ko.json";
import it from "./momentback-web2/it.json";
import pl from "./momentback-web2/pl.json";

export type Web2Copy = typeof en;

/** Order follows the app's language picker: English first, then by reach. */
export const web2Locales = ["en", "es", "fr", "pt-BR", "id", "de", "ja", "tr", "ko", "it", "pl"] as const;
export type Web2Locale = (typeof web2Locales)[number];

export interface Web2LocaleMeta {
  /** URL segment under /momentback/ ("" for English). */
  segment: string;
  htmlLang: string;
  hreflang: string;
  ogLocale: string;
  nativeName: string;
  /** Which policy language to link to: only en and tr have reviewed policies. */
  policyLocale: "en" | "tr";
}

export const web2LocaleMeta: Record<Web2Locale, Web2LocaleMeta> = {
  en: { segment: "", htmlLang: "en", hreflang: "en", ogLocale: "en_US", nativeName: "English", policyLocale: "en" },
  es: { segment: "es", htmlLang: "es", hreflang: "es", ogLocale: "es_ES", nativeName: "Español", policyLocale: "en" },
  fr: { segment: "fr", htmlLang: "fr", hreflang: "fr", ogLocale: "fr_FR", nativeName: "Français", policyLocale: "en" },
  "pt-BR": { segment: "pt-br", htmlLang: "pt-BR", hreflang: "pt-BR", ogLocale: "pt_BR", nativeName: "Português (Brasil)", policyLocale: "en" },
  id: { segment: "id", htmlLang: "id", hreflang: "id", ogLocale: "id_ID", nativeName: "Bahasa Indonesia", policyLocale: "en" },
  de: { segment: "de", htmlLang: "de", hreflang: "de", ogLocale: "de_DE", nativeName: "Deutsch", policyLocale: "en" },
  ja: { segment: "ja", htmlLang: "ja", hreflang: "ja", ogLocale: "ja_JP", nativeName: "日本語", policyLocale: "en" },
  tr: { segment: "tr", htmlLang: "tr", hreflang: "tr", ogLocale: "tr_TR", nativeName: "Türkçe", policyLocale: "tr" },
  ko: { segment: "ko", htmlLang: "ko", hreflang: "ko", ogLocale: "ko_KR", nativeName: "한국어", policyLocale: "en" },
  it: { segment: "it", htmlLang: "it", hreflang: "it", ogLocale: "it_IT", nativeName: "Italiano", policyLocale: "en" },
  pl: { segment: "pl", htmlLang: "pl", hreflang: "pl", ogLocale: "pl_PL", nativeName: "Polski", policyLocale: "en" },
};

const copies: Record<Web2Locale, Web2Copy> = { en, es, fr, "pt-BR": ptBR, id, de, ja, tr, ko, it, pl };

export const getWeb2Copy = (locale: Web2Locale): Web2Copy => copies[locale];

export const web2HomePath = (locale: Web2Locale): string => {
  const segment = web2LocaleMeta[locale].segment;
  return segment ? `/momentback/${segment}/` : "/momentback/";
};

/** Reciprocal hreflang set for the home page in every locale, plus x-default (English). */
export const web2Alternates = (): { hreflang: string; href: string }[] => [
  ...web2Locales.map((locale) => ({ hreflang: web2LocaleMeta[locale].hreflang, href: web2HomePath(locale) })),
  { hreflang: "x-default", href: web2HomePath("en") },
];

export const web2PolicyPath = (locale: Web2Locale, page: "privacy" | "terms"): string =>
  web2LocaleMeta[locale].policyLocale === "tr" ? `/momentback/tr/${page}/` : `/momentback/${page}/`;

/** Demo strings handed to /momentback/replay.js through a data attribute (no inline script). */
export const web2DemoStrings = (copy: Web2Copy) => ({ ...copy.demo, playLabel: copy.flow.realPlay, pauseLabel: copy.flow.realPause });
