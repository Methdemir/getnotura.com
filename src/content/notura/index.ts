/**
 * Notura (`/notura/`): product page, privacy policy, terms and account
 * deletion in the app's seven languages.
 *
 * The paths are fixed: `lib/core/config/legal_links.dart` in the app opens
 * `/notura/{locale}/privacy/` and `/notura/{locale}/terms/`, and Google Play
 * and the Google sign-in screen point at the others.
 *
 * Every claim is written against the app and its server functions; the source
 * of each one is listed in docs/notura/SITE_V1_RAPOR.md. When the app changes
 * what it collects, the copy changes in all seven files.
 */
import { studio } from "../studio";
import dishes from "./dishes.json";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { it } from "./it";
import { ptBr } from "./pt-br";
import { tr } from "./tr";
import type { NoturaCopy } from "./types";

export type * from "./types";

export const notura = {
  name: "Notura",
  publisher: studio.name,
  /** The studio's one support address. */
  email: studio.email,
  ogImage: "/notura/og.jpg",
} as const;

export const noturaLocales = ["tr", "en", "de", "es", "fr", "it", "pt-br"] as const;
export type NoturaLocale = (typeof noturaLocales)[number];
export type NoturaPage = "home" | "privacy" | "terms" | "delete";

export const noturaCopy: Record<NoturaLocale, NoturaCopy> = { tr, en, de, es, fr, it, "pt-br": ptBr };

export const noturaMeta: Record<NoturaLocale, { lang: string; ogLocale: string; name: string }> = {
  tr: { lang: "tr", ogLocale: "tr_TR", name: "Türkçe" },
  en: { lang: "en", ogLocale: "en_US", name: "English" },
  de: { lang: "de", ogLocale: "de_DE", name: "Deutsch" },
  es: { lang: "es", ogLocale: "es_ES", name: "Español" },
  fr: { lang: "fr", ogLocale: "fr_FR", name: "Français" },
  it: { lang: "it", ogLocale: "it_IT", name: "Italiano" },
  "pt-br": { lang: "pt-BR", ogLocale: "pt_BR", name: "Português (Brasil)" },
};

/**
 * The English product page, and x-default of the product pages. `/notura/en/` still answers with the same
 * page for whoever types it, but its canonical, the language links and the sitemap all say `/notura/`.
 */
export const noturaRoot = "/notura/";

const segments: Record<NoturaPage, string> = { home: "", privacy: "privacy/", terms: "terms/", delete: "delete-account/" };
export const noturaPages = Object.keys(segments) as NoturaPage[];

export const noturaPath = (locale: NoturaLocale, page: NoturaPage = "home") =>
  locale === "en" && page === "home" ? noturaRoot : `${noturaRoot}${locale}/${segments[page]}`;

export const noturaAlternates = (page: NoturaPage) => [
  ...noturaLocales.map((locale) => ({ hreflang: noturaMeta[locale].lang, href: noturaPath(locale, page) })),
  { hreflang: "x-default", href: noturaPath("en", page) },
];

export const noturaStaticPaths = () => noturaLocales.map((locale) => ({ params: { locale }, props: { locale } }));

/** Targets of `[text](key)` in the copy, besides the Notura pages themselves. */
export const noturaLinks: Record<string, string> = {
  supabase: "https://supabase.com/privacy",
  openai: "https://openai.com/policies/privacy-policy/",
  openaiData: "https://developers.openai.com/api/docs/guides/your-data",
  google: "https://policies.google.com/privacy",
  mlkit: "https://developers.google.com/ml-kit/android-data-disclosure",
  openFoodFacts: "https://world.openfoodfacts.org/privacy",
};

export interface Dish {
  photo: string;
  name: string;
  kcal: number;
  protein: number;
}
export const noturaTable: Record<NoturaLocale, Dish[]> = dishes;

/** The three plates on the cloth of each product page, from public/notura/plates/. Light meals only. */
export const noturaPlates: Record<NoturaLocale, [string, string, string]> = {
  tr: ["hafiftavukcoban", "hafifbaliksalata", "ezogelin_corbasi"],
  en: ["granolayogurtberries", "lightchickenbroccoli", "lightlentilsoupsalad"],
  de: ["muesli", "leichthaehnchenkartoffel", "chickennoodlesoupbread"],
  es: ["lighttunabeans", "ligeropescadoverduras", "lightlentilsoupsalad"],
  fr: ["legerfromageblanc", "legerpouletharicots", "legercabillaudaubergine"],
  it: ["leggeroyogurtfette", "leggeropollomelanzane", "minestrone_di_verdure"],
  "pt-br": ["feijao_preto", "levefrangofeijao", "levecanja"],
};
