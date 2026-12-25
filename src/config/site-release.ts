/**
 * Search visibility of each product surface on sarperstudios.com. Every
 * product owns one top-level path and is public on its own schedule: flip a
 * surface to "preview" to pull its pages out of search.
 */

/**
 * MomentBack at /momentback/: product page, privacy policy and terms, in
 * English and Turkish.
 */
export const momentBackReleaseStatus = "public" as const;

export const momentBackRobotsPolicy =
  momentBackReleaseStatus === "public" ? "index,follow" : "noindex,follow";

/**
 * Vergi Hesabım at /vergi-hesabim/. Its privacy policy must be readable by
 * store and ad-network reviewers.
 */
export const vergiHesabimReleaseStatus = "public" as const;

export const vergiHesabimRobotsPolicy =
  vergiHesabimReleaseStatus === "public" ? "index,follow" : "noindex,follow";

/**
 * Sarper Studios — the publisher page at `/` and the 999KB Arcade and Jutsu
 * product pages. Their privacy policies must be readable by store and
 * ad-network reviewers.
 */
export const studioReleaseStatus = "public" as const;

export const studioRobotsPolicy =
  studioReleaseStatus === "public" ? "index,follow" : "noindex,follow";

/**
 * MERGEKIN: Echo Defense (Sarper Studios) at /mergekin/: product page plus an
 * English and a Turkish privacy policy. The game is not in the store yet, but
 * store and ad-network reviewers must be able to read the policy, so it is
 * public on its own schedule. Flip to "preview" to pull the three pages out of
 * search.
 */
export const mergekinReleaseStatus = "public" as const;

export const mergekinRobotsPolicy =
  mergekinReleaseStatus === "public" ? "index,follow" : "noindex,follow";

/**
 * Zihinbaz (Sarper Studios) at /zihinbaz/: Turkish-only character & celebrity
 * guessing game product page and privacy policy. Public on its own schedule so
 * store reviewers and players can read the policy.
 */
export const zihinbazReleaseStatus = "public" as const;

export const zihinbazRobotsPolicy =
  zihinbazReleaseStatus === "public" ? "index,follow" : "noindex,follow";

/**
 * HMM Lite at /hmm-lite/: invite-only business app. "preview" keeps its five
 * pages out of search and out of sitemap.xml. Google Play needs the privacy and
 * account deletion pages to be LIVE before the app is submitted; flip to
 * "public" when the store listing is published.
 */
export const hmmLiteReleaseStatus = "preview" as "preview" | "public";

export const hmmLiteRobotsPolicy =
  hmmLiteReleaseStatus === "public" ? "index,follow" : "noindex,follow";

/**
 * Notura (Sarper Studios) at /notura/: product page, privacy policy, terms and
 * account deletion in seven languages. The app is not in the store yet, but its
 * own links, Google Play and the Google sign-in review need these pages open.
 */
export const noturaReleaseStatus = "public" as const;

export const noturaRobotsPolicy =
  noturaReleaseStatus === "public" ? "index,follow" : "noindex,follow";
