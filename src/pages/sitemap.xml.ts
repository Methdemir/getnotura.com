import type { APIRoute } from "astro";
import { appPages, appPath, type AppLocale } from "../content/studio";
import { mergekin } from "../content/mergekin";
import { studioAlternates, studioPaths } from "../content/studio-catalog";
import { rentPaths, reviewed } from "../content/vergi-rent";
import { vhNewPaths } from "../content/vergi-tools";
import { vergiHesabim } from "../content/vergi-hesabim";
import { momentBackLocales, momentBackPath, momentBackAlternates, type MomentBackPage } from "../content/momentback";
import { noturaAlternates, noturaLocales, noturaPages, noturaPath } from "../content/notura";
import { zihinbaz } from "../content/zihinbaz";
import { hmmAlternates, hmmPaths, type HmmPage } from "../content/hmm-lite";
import { hmmLiteReleaseStatus } from "../config/site-release";
import { web2Alternates, web2HomePath, web2Locales } from "../content/momentback-web2";
import { jutsuAlternates, jutsuHomePath, jutsuLocales } from "../content/jutsu-web2";
import { jutsuListAlternates, jutsuListPath } from "../content/jutsu-list";
import { guideLocales, jutsuGuideAlternates, jutsuGuidePath, jutsuGuides, jutsuGuidesPath } from "../content/jutsu-guides";
import { editorialAlternates, editorialPages } from "../content/momentback-editorial";

/** Every public Sarper Studios page, one canonical URL each. */
const ORIGIN = "https://sarperstudios.com";

const absolute = (path: string) => new URL(path, ORIGIN).href;

const plainEntry = (path: string) => `  <url>\n    <loc>${absolute(path)}</loc>\n  </url>`;

const appLocales: AppLocale[] = ["en", "tr"];
const appEntries = Object.values(appPages).flatMap((app) =>
  (app.id === "jutsu" ? ["privacy"] as const : ["home", "privacy"] as const).flatMap((page) => {
    const alternates = [
      ...appLocales.map((locale) => ({ hreflang: locale, href: appPath(app, locale, page) })),
      { hreflang: "x-default", href: appPath(app, "en", page) },
    ]
      .map(
        (alternate) =>
          `    <xhtml:link rel="alternate" hreflang="${alternate.hreflang}" href="${absolute(alternate.href)}" />`,
      )
      .join("\n");
    return appLocales.map(
      (locale) =>
        `  <url>\n    <loc>${absolute(appPath(app, locale, page))}</loc>\n${alternates}\n  </url>`,
    );
  }),
);

const translatedEntry = (path: string, alternates: { hreflang: string; href: string }[]) => [
  "  <url>",
  "    <loc>" + absolute(path) + "</loc>",
  ...alternates.map(({ hreflang, href }) => '    <xhtml:link rel="alternate" hreflang="' + hreflang + '" href="' + absolute(href) + '" />'),
  "  </url>",
].join("\n");

const jutsuEntries = [
  ...jutsuLocales.map((locale) => translatedEntry(jutsuHomePath(locale), jutsuAlternates())),
  ...jutsuLocales.map((locale) => translatedEntry(jutsuListPath(locale), jutsuListAlternates())),
  ...guideLocales.map((locale) => translatedEntry(jutsuGuidesPath(locale), jutsuGuideAlternates())),
  ...jutsuGuides.map((guide) => translatedEntry(jutsuGuidePath(guide), jutsuGuideAlternates(guide.id))),
];

/** Notura: four pages in seven languages. The English product page is `/notura/`. */
const noturaEntries = noturaPages.flatMap((page) =>
  noturaLocales.map((locale) => translatedEntry(noturaPath(locale, page), noturaAlternates(page))),
);

/** MERGEKIN: an English product page and its policy in English and Turkish. */
const mergekinPolicyAlternates = [
  { hreflang: "en", href: mergekin.paths.privacy },
  { hreflang: "tr", href: mergekin.paths.gizlilik },
  { hreflang: "x-default", href: mergekin.paths.privacy },
]
  .map(
    (alternate) =>
      `    <xhtml:link rel="alternate" hreflang="${alternate.hreflang}" href="${absolute(alternate.href)}" />`,
  )
  .join("\n");
const mergekinEntries = [
  plainEntry(mergekin.paths.home),
  ...[mergekin.paths.privacy, mergekin.paths.gizlilik].map(
    (path) => `  <url>\n    <loc>${absolute(path)}</loc>\n${mergekinPolicyAlternates}\n  </url>`,
  ),
];

/** MomentBack home: all 11 locales with a reciprocal hreflang set (Web 2.0). */
const momentBackHomeAlternates = web2Alternates()
  .map((alternate) => `    <xhtml:link rel="alternate" hreflang="${alternate.hreflang}" href="${absolute(alternate.href)}" />`)
  .join("\n");
const momentBackHomeEntries = web2Locales.map(
  (locale) => `  <url>\n    <loc>${absolute(web2HomePath(locale))}</loc>\n${momentBackHomeAlternates}\n  </url>`,
);

/** MomentBack editorial guides and use cases: reciprocal EN + TR pairs. */
const momentBackEditorialEntries = editorialPages.map((page) => {
  const alternates = editorialAlternates(page.pairId)
    .map(
      (alternate) =>
        `    <xhtml:link rel="alternate" hreflang="${alternate.hreflang}" href="${absolute(alternate.href)}" />`,
    )
    .join("\n");
  return `  <url>\n    <loc>${absolute(page.path)}</loc>\n${alternates}\n  </url>`;
});

/** MomentBack privacy and terms: English and Turkish. */
const momentBackEntries = (["privacy", "terms"] as const).flatMap((page: MomentBackPage) => {
  const alternates = momentBackAlternates(page).map((alternate) =>
    `    <xhtml:link rel="alternate" hreflang="${alternate.hreflang}" href="${absolute(alternate.href)}" />`,
  ).join("\n");
  return momentBackLocales.map((locale) =>
    `  <url>\n    <loc>${absolute(momentBackPath(locale, page))}</loc>\n${alternates}\n  </url>`,
  );
});

/** HMM Lite: listed only once the surface is public. */
const hmmLiteEntries = hmmLiteReleaseStatus !== "public" ? [] : (Object.keys(hmmPaths) as HmmPage[]).flatMap((page) =>
  Object.values(hmmPaths[page]).map((path) =>
    page === "home" ? plainEntry(path) : translatedEntry(path, hmmAlternates(page))));

export const GET: APIRoute = () => {
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[
  ...Object.values(studioPaths).map((path) => translatedEntry(path, studioAlternates)),
  ...mergekinEntries,
  ...Object.values(zihinbaz.paths).map(plainEntry),
  ...hmmLiteEntries,
  ...momentBackHomeEntries,
  ...momentBackEditorialEntries,
  ...momentBackEntries,
  ...Object.values(vergiHesabim.paths).map(plainEntry),
  ...[...vhNewPaths,...rentPaths].map(path=>plainEntry(path).replace("</loc>","</loc>\n    <lastmod>"+reviewed+"</lastmod>")),
  ...appEntries,
  ...jutsuEntries,
  ...noturaEntries,
].join("\n")}
</urlset>
`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
