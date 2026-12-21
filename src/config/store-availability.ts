/**
 * Sarper Studios apps that are live on Google Play, keyed by the app id used in
 * `src/content/studio.ts`. This is the only place a Play listing URL may come
 * from: `scripts/validate-build.mjs` fails the build if the output links to any
 * play.google.com URL that is not one of these. An app that is in development
 * or in review has no entry, so its pages cannot render a store link.
 */
export const playListings = {
  momentback: "https://play.google.com/store/apps/details?id=com.sarperstudios.momentback",
  "vergi-hesabim": "https://play.google.com/store/apps/details?id=com.taxai.vergi_hesabi",
  "999kb": "https://play.google.com/store/apps/details?id=com.kb999.game",
  mergekin: "https://play.google.com/store/apps/details?id=com.sarperstudios.mergekin.echodefense",
  jutsu: "https://play.google.com/store/apps/details?id=com.sarperstudios.ninjajutsu",
  zihinbaz: "https://play.google.com/store/apps/details?id=com.sarperstudios.zihinbaz",
} as const;

export type PlayListedApp = keyof typeof playListings;

export function playListing(appId: string): string | undefined {
  return (playListings as Record<string, string>)[appId];
}

export type MomentBackPlayHl =
  | "en"
  | "es"
  | "fr"
  | "pt-BR"
  | "id"
  | "de"
  | "ja"
  | "tr"
  | "ko"
  | "it"
  | "pl";

/**
 * Build a verified MomentBack Google Play URL with language (`hl`) and
 * Play Console attribution (`referrer` carrying `utm_source` + `utm_campaign`,
 * the two UTM dimensions confirmed exposed in Play Console Store listing visitors).
 */
export function momentBackPlayUrl(options: {
  source: string;
  campaign: string;
  hl?: MomentBackPlayHl;
}): string {
  const url = new URL(playListings.momentback);
  if (options.hl) url.searchParams.set("hl", options.hl);
  const referrer = `utm_source=${encodeURIComponent(options.source)}&utm_campaign=${encodeURIComponent(options.campaign)}`;
  url.searchParams.set("referrer", referrer);
  return url.toString();
}
