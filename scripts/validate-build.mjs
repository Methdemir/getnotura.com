import { access, readFile, readdir } from "node:fs/promises";
import { constants } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const siteOrigin = "https://sarperstudios.com";
const locales = JSON.parse(await readFile(path.join(root, "src/i18n/locales.json"), "utf8"));
const routes = JSON.parse(await readFile(path.join(root, "src/i18n/routes.json"), "utf8"));
const published = locales.filter((locale) => locale.publicationStatus === "published");
const reservedPrefixes = new Set(
  locales.filter((locale) => locale.publicationStatus === "reserved").map((locale) => locale.urlPrefix),
);

const exists = async (filePath) => {
  try {
    await access(filePath, constants.F_OK);
    return true;
  } catch {
    return false;
  }
};

const pageFile = (urlPath) =>
  urlPath === "/"
    ? path.join(dist, "index.html")
    : path.join(dist, ...urlPath.split("/").filter(Boolean), "index.html");
const absolute = (urlPath) => new URL(urlPath, siteOrigin).href;
const getAttribute = (tag, name) => tag.match(new RegExp(`${name}="([^"]+)"`, "i"))?.[1];
const linkTags = (html, rel) =>
  [...html.matchAll(/<link\b[^>]*>/gi)]
    .map((match) => match[0])
    .filter((tag) => getAttribute(tag, "rel") === rel);

const publishedDestinations = ["home", "product", "howItWorks", "features", "privacy", "terms"];
const metaTitleKeys = {
  home: "metaHomeTitle",
  product: "metaProductTitle",
  howItWorks: "metaHowTitle",
  features: "metaFeaturesTitle",
  privacy: "metaPrivacyTitle",
  terms: "metaTermsTitle",
};
const noturaBase = "/notura";
const legacyPath = (locale, destination) => {
  const suffix = routes[destination].path;
  return suffix ? `/${locale.urlPrefix}/${suffix}/` : `/${locale.urlPrefix}/`;
};
const destinationPath = (locale, destination) => `${noturaBase}${legacyPath(locale, destination)}`;
const dictionaries = new Map(
  await Promise.all(
    published.map(async (locale) => [
      locale.id,
      JSON.parse(
        await readFile(path.join(root, "src/i18n/translations", locale.translationFile), "utf8"),
      ),
    ]),
  ),
);
// Notura no longer belongs to this site: there are no localized Notura pages to expect.
const expectedPages = [];
const pageRecords = [];

for (const expected of expectedPages) {
  const file = pageFile(expected.path);
  if (!(await exists(file))) {
    throw new Error(`Missing generated page: ${expected.path}`);
  }

  const html = await readFile(file, "utf8");
  const htmlLang = html.match(/<html\b[^>]*lang="([^"]+)"/i)?.[1];
  if (htmlLang !== expected.lang) {
    throw new Error(`Incorrect HTML lang for ${expected.path}: ${htmlLang ?? "missing"}`);
  }

  const title = html
    .match(/<title>([^<]+)<\/title>/i)?.[1]
    ?.replaceAll("&#39;", "'")
    .replaceAll("&amp;", "&");
  if (title !== expected.title) {
    throw new Error(`Incorrect localized title for ${expected.path}: ${title ?? "missing"}`);
  }

  const canonicals = linkTags(html, "canonical");
  if (canonicals.length !== 1) {
    throw new Error(`${expected.path} must contain exactly one canonical link.`);
  }

  const canonical = getAttribute(canonicals[0], "href");
  if (canonical !== absolute(expected.path)) {
    throw new Error(`Incorrect self-canonical for ${expected.path}: ${canonical}`);
  }

  const alternates = new Map(
    linkTags(html, "alternate").map((tag) => [
      getAttribute(tag, "hreflang"),
      getAttribute(tag, "href"),
    ]),
  );
  const expectedAlternates = new Map(
    published.map((locale) => [
      locale.hreflang,
      absolute(destinationPath(locale, expected.destination)),
    ]),
  );
  if (expected.destination === "home") {
    expectedAlternates.set("x-default", absolute(`${noturaBase}/`));
  }

  if (alternates.size !== expectedAlternates.size) {
    throw new Error(`Incomplete hreflang set for ${expected.path}.`);
  }

  for (const [hreflang, href] of expectedAlternates) {
    if (alternates.get(hreflang) !== href) {
      throw new Error(`Invalid ${hreflang} alternate on ${expected.path}.`);
    }
  }

  if (alternates.get(expected.selfHreflang) !== canonical) {
    throw new Error(`Missing self hreflang on ${expected.path}.`);
  }

  pageRecords.push({ ...expected, html, canonical, alternates });
}

const canonicalToPage = new Map();
for (const page of pageRecords) {
  if (canonicalToPage.has(page.canonical)) {
    throw new Error(`Duplicate canonical: ${page.canonical}`);
  }
  canonicalToPage.set(page.canonical, page);
}

for (const source of pageRecords) {
  for (const [targetHreflang, targetCanonical] of source.alternates) {
    const target = canonicalToPage.get(targetCanonical);
    if (!target) {
      throw new Error(`Unknown hreflang target ${targetCanonical} on ${source.path}.`);
    }

    if (target.alternates.get(source.selfHreflang) !== source.canonical) {
      throw new Error(
        `Non-reciprocal hreflang: ${source.path} -> ${targetHreflang} ${target.path}.`,
      );
    }
  }
}

for (const reservedPrefix of reservedPrefixes) {
  if (await exists(path.join(dist, reservedPrefix))) {
    throw new Error(`Reserved locale was accidentally published: /${reservedPrefix}/`);
  }
}

const cname = (await readFile(path.join(dist, "CNAME"), "utf8")).trim();
if (cname !== "getnotura.com") {
  throw new Error(`Invalid built CNAME: ${cname}`);
}

const notFoundPath = path.join(dist, "404.html");
if (!(await exists(notFoundPath))) {
  throw new Error("Missing generated 404.html.");
}
const notFoundHtml = await readFile(notFoundPath, "utf8");
if (!/<meta\b[^>]*name="robots"[^>]*content="noindex,follow"/i.test(notFoundHtml)) {
  throw new Error("404.html must be noindex,follow.");
}

const walk = async (directory) => {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) =>
      entry.isDirectory() ? walk(path.join(directory, entry.name)) : path.join(directory, entry.name),
    ),
  );
  return nested.flat();
};
const files = await walk(dist);
const isTracker = (file) => file.startsWith(path.join(dist, "takip") + path.sep);
const scriptFiles = files.filter((file) => file.endsWith(".js") && !isTracker(file));
if (scriptFiles.length) {
  throw new Error(`W1 client JavaScript budget exceeded: ${scriptFiles.join(", ")}`);
}

const inspectableFiles = files.filter((file) => /\.(?:html|css)$/i.test(file) && !isTracker(file));
const inspectableText = (
  await Promise.all(inspectableFiles.map((file) => readFile(file, "utf8")))
).join("\n");
const jsonLdBlocks = [...inspectableText.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
for (const [, json] of jsonLdBlocks) JSON.parse(json);
const clientText = inspectableText.replace(
  /<script\s+type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi,
  "",
);
const bannedOutput = [
  /<script\b/i,
  /google-analytics/i,
  /googletagmanager/i,
  /facebook\.com\/tr/i,
  /connect\.facebook\.net/i,
  /fonts\.googleapis\.com/i,
  /fonts\.gstatic\.com/i,
];
for (const pattern of bannedOutput) {
  if (pattern.test(clientText)) {
    throw new Error(`Forbidden client output matched ${pattern}.`);
  }
}

/**
 * Store URLs are banned for exactly as long as nothing is published.
 *
 * The rule used to be absolute, which meant release day would have required
 * editing this validator as well as the store config — two edits in two places,
 * one of them easy to forget. Now the single source of truth is
 * `src/config/store-availability.ts`: a store hostname may appear in the output
 * only once a channel there is genuinely marked available. A half-finished flip,
 * where a badge links out but the config still says nothing is published, still
 * fails the build.
 */
const storeConfig = await readFile(path.join(root, "src/config/store-availability.ts"), "utf8");
const declaresAvailableChannel = /state:\s*"available"/.test(storeConfig);
const storeHosts = [/play\.google\.com/i, /apps\.apple\.com/i];
// MomentBack has its own verified live Play listing and release lifecycle;
// Notura's shared store channel remains unavailable until its separate launch.
const textWithoutVerifiedMomentBackListing = inspectableText.replace(
  /https:\/\/play\.google\.com\/store\/apps\/details\?id=com\.sarperstudios\.momentback/gi,
  "",
);
for (const pattern of storeHosts) {
  if (pattern.test(textWithoutVerifiedMomentBackListing) && !declaresAvailableChannel) {
    throw new Error(
      `Output contains ${pattern} but no channel in store-availability.ts is marked available.`,
    );
  }
}

if (/href="(?:https:\/\/sarperstudios\.com)?\/pt\/"/i.test(inspectableText)) {
  throw new Error("European Portuguese was substituted for Brazilian Portuguese.");
}

for (const file of files.filter((candidate) => candidate.endsWith(".html"))) {
  const html = await readFile(file, "utf8");
  for (const match of html.matchAll(/<a\b[^>]*href="([^"]+)"/gi)) {
    const href = match[1];
    if (href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
      continue;
    }

    const url = new URL(href, siteOrigin);
    if (url.origin !== siteOrigin) {
      continue;
    }

    const targetPath = decodeURIComponent(url.pathname);
    const targetFile = targetPath.endsWith("/")
      ? pageFile(targetPath)
      : path.join(dist, ...targetPath.split("/").filter(Boolean));
    if (!(await exists(targetFile))) {
      throw new Error(`Broken internal link ${href} in ${path.relative(dist, file)}.`);
    }
  }
}

/**
 * The sitemap must describe pages that exist, and must describe all of them.
 * A sitemap is the one artefact nobody looks at until a crawler does, so it is
 * checked here rather than trusted.
 */
const sitemapPath = path.join(dist, "sitemap.xml");
if (!(await exists(sitemapPath))) {
  throw new Error("Missing generated sitemap.xml.");
}
const sitemapXml = await readFile(sitemapPath, "utf8");
const sitemapLocs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const sitemapPaths = new Set(sitemapLocs.map((loc) => new URL(loc).pathname));

for (const loc of sitemapLocs) {
  const url = new URL(loc);
  if (url.origin !== siteOrigin) {
    throw new Error(`Sitemap entry is off-origin: ${loc}`);
  }
  if (!(await exists(pageFile(url.pathname)))) {
    throw new Error(`Sitemap lists a page that was not built: ${loc}`);
  }
}
for (const page of pageRecords) {
  if (!sitemapPaths.has(page.path)) {
    throw new Error(`Canonical page missing from sitemap: ${page.path}`);
  }
}

const robotsPath = path.join(dist, "robots.txt");
if (!(await exists(robotsPath))) {
  throw new Error("Missing generated robots.txt.");
}
const robotsTxt = await readFile(robotsPath, "utf8");
if (!robotsTxt.includes(`Sitemap: ${siteOrigin}/sitemap.xml`)) {
  throw new Error("robots.txt does not point at the sitemap.");
}
if (/^\s*Disallow:\s*\/\s*$/m.test(robotsTxt)) {
  throw new Error("robots.txt blocks the whole site; indexing is decided by the robots meta tag.");
}

/**
 * Vergi Hesabım is a Turkish-only product surface outside the Notura locale
 * matrix, so it is checked on its own: each page exists, is Turkish, carries
 * exactly one self-canonical and no hreflang set, and is indexable so store and
 * ad-network reviewers can read the privacy policy.
 */
const vergiPages = ["/vergi-hesabim/", "/vergi-hesabim/privacy/"];
for (const vergiPath of vergiPages) {
  const file = pageFile(vergiPath);
  if (!(await exists(file))) {
    throw new Error(`Missing generated page: ${vergiPath}`);
  }
  const html = await readFile(file, "utf8");
  if (html.match(/<html\b[^>]*lang="([^"]+)"/i)?.[1] !== "tr") {
    throw new Error(`${vergiPath} must be lang="tr".`);
  }
  const canonicals = linkTags(html, "canonical");
  if (canonicals.length !== 1 || getAttribute(canonicals[0], "href") !== absolute(vergiPath)) {
    throw new Error(`${vergiPath} must carry exactly one self-canonical.`);
  }
  if (linkTags(html, "alternate").length) {
    throw new Error(`${vergiPath} is Turkish-only and must not declare hreflang alternates.`);
  }
  if (!/<meta\b[^>]*name="robots"[^>]*content="index,follow"/i.test(html)) {
    throw new Error(`${vergiPath} must be index,follow.`);
  }
  if ((html.match(/<h1\b/gi) ?? []).length !== 1) {
    throw new Error(`${vergiPath} must contain exactly one h1.`);
  }
}

/**
 * Zihinbaz is a Turkish-only product surface (like Vergi Hesabım): product page
 * and privacy policy, each lang="tr", self-canonical, no hreflang, indexable,
 * one h1, and listed in sitemap.xml.
 */
const zihinbazPages = ["/zihinbaz/", "/zihinbaz/privacy/"];
for (const zihinbazPath of zihinbazPages) {
  const file = pageFile(zihinbazPath);
  if (!(await exists(file))) {
    throw new Error(`Missing generated page: ${zihinbazPath}`);
  }
  const html = await readFile(file, "utf8");
  if (html.match(/<html\b[^>]*lang="([^"]+)"/i)?.[1] !== "tr") {
    throw new Error(`${zihinbazPath} must be lang="tr".`);
  }
  const canonicals = linkTags(html, "canonical");
  if (canonicals.length !== 1 || getAttribute(canonicals[0], "href") !== absolute(zihinbazPath)) {
    throw new Error(`${zihinbazPath} must carry exactly one self-canonical.`);
  }
  if (linkTags(html, "alternate").length) {
    throw new Error(`${zihinbazPath} is Turkish-only and must not declare hreflang alternates.`);
  }
  if (!/<meta\b[^>]*name="robots"[^>]*content="index,follow"/i.test(html)) {
    throw new Error(`${zihinbazPath} must be index,follow.`);
  }
  if ((html.match(/<h1\b/gi) ?? []).length !== 1) {
    throw new Error(`${zihinbazPath} must contain exactly one h1.`);
  }
  if (!sitemapPaths.has(zihinbazPath)) {
    throw new Error(`Zihinbaz page missing from sitemap: ${zihinbazPath}`);
  }
}

/** Notura left this site: no page, no redirect page, no sitemap entry under any former address. */
for (const retired of ["/notura/", "/notura/en/", "/notura/tr/privacy/", "/en/", "/tr/", "/en/privacy/", "/de/terms/"]) {
  if (await exists(pageFile(retired))) throw new Error(`Retired Notura page remains: ${retired}`);
  if (sitemapPaths.has(retired)) throw new Error(`Retired Notura path remains in sitemap: ${retired}`);
}

/**
 * The domain root is the Sarper Studios page, and 999KB Arcade and Jutsu are
 * English + Turkish product surfaces with reciprocal hreflang. All are public
 * so store and ad-network reviewers can read them.
 */
const singlePage = async (pagePath, lang) => {
  const file = pageFile(pagePath);
  if (!(await exists(file))) {
    throw new Error(`Missing generated page: ${pagePath}`);
  }
  const html = await readFile(file, "utf8");
  if (html.match(/<html\b[^>]*lang="([^"]+)"/i)?.[1] !== lang) {
    throw new Error(`${pagePath} must be lang="${lang}".`);
  }
  const canonicals = linkTags(html, "canonical");
  if (canonicals.length !== 1 || getAttribute(canonicals[0], "href") !== absolute(pagePath)) {
    throw new Error(`${pagePath} must carry exactly one self-canonical.`);
  }
  if (!/<meta\b[^>]*name="robots"[^>]*content="index,follow"/i.test(html)) {
    throw new Error(`${pagePath} must be index,follow.`);
  }
  if ((html.match(/<h1\b/gi) ?? []).length !== 1) {
    throw new Error(`${pagePath} must contain exactly one h1.`);
  }
  return html;
};

const studioHtml = await singlePage("/", "en");
if (linkTags(studioHtml, "alternate").length) {
  throw new Error("The studio root is English-only and must not declare hreflang alternates.");
}

const appBases = ["/999kb/", "/jutsu/"];
for (const base of appBases) {
  for (const suffix of ["", "privacy/"]) {
    const en = `${base}${suffix}`;
    const tr = `${base}tr/${suffix}`;
    const expected = new Map([
      ["en", absolute(en)],
      ["tr", absolute(tr)],
      ["x-default", absolute(en)],
    ]);
    for (const [pagePath, lang] of [
      [en, "en"],
      [tr, "tr"],
    ]) {
      const html = await singlePage(pagePath, lang);
      const alternates = new Map(
        linkTags(html, "alternate").map((tag) => [getAttribute(tag, "hreflang"), getAttribute(tag, "href")]),
      );
      if (alternates.size !== expected.size) {
        throw new Error(`Incomplete hreflang set for ${pagePath}.`);
      }
      for (const [hreflang, href] of expected) {
        if (alternates.get(hreflang) !== href) {
          throw new Error(`Invalid ${hreflang} alternate on ${pagePath}.`);
        }
      }
      if (!sitemapPaths.has(pagePath)) {
        throw new Error(`Product page missing from sitemap: ${pagePath}`);
      }
    }
  }
}
if (!sitemapPaths.has("/")) {
  throw new Error("The studio root is missing from the sitemap.");
}

/**
 * MERGEKIN: Echo Defense — an English product page (no alternates) and one
 * privacy policy in English and Turkish at /mergekin/privacy/ and
 * /mergekin/gizlilik/, with reciprocal hreflang. All carry a share image, and
 * the policy pages must render the source text from docs/mergekin/.
 */
const mergekinHome = await singlePage("/mergekin/", "en");
if (linkTags(mergekinHome, "alternate").length) {
  throw new Error("/mergekin/ is English-only and must not declare hreflang alternates.");
}
const mergekinExpected = new Map([
  ["en", absolute("/mergekin/privacy/")],
  ["tr", absolute("/mergekin/gizlilik/")],
  ["x-default", absolute("/mergekin/privacy/")],
]);
for (const [pagePath, lang] of [
  ["/mergekin/", "en"],
  ["/mergekin/privacy/", "en"],
  ["/mergekin/gizlilik/", "tr"],
]) {
  const html = await singlePage(pagePath, lang);
  if (!/<meta\b[^>]*property="og:image"[^>]*content="https:\/\/sarperstudios\.com\/mergekin\/og\.jpg"/i.test(html)) {
    throw new Error(`${pagePath} must carry the MERGEKIN og:image.`);
  }
  if (!sitemapPaths.has(pagePath)) {
    throw new Error(`MERGEKIN page missing from sitemap: ${pagePath}`);
  }
  if (pagePath === "/mergekin/") continue;
  const alternates = new Map(
    linkTags(html, "alternate").map((tag) => [getAttribute(tag, "hreflang"), getAttribute(tag, "href")]),
  );
  if (alternates.size !== mergekinExpected.size) {
    throw new Error(`Incomplete hreflang set for ${pagePath}.`);
  }
  for (const [hreflang, href] of mergekinExpected) {
    if (alternates.get(hreflang) !== href) {
      throw new Error(`Invalid ${hreflang} alternate on ${pagePath}.`);
    }
  }
}

/**
 * The policy text is owned by docs/mergekin/PRIVACY_CONTENT.md. Every
 * paragraph, heading and table cell of the English and Turkish blocks must
 * appear, unchanged, in the visible text of its page; the "Notes for Claude"
 * section must not.
 */
const decodeEntities = (text) =>
  text
    .replaceAll("&#39;", "'")
    .replaceAll("&quot;", '"')
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&nbsp;", " ")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replaceAll("&amp;", "&");
const visibleText = (html) =>
  decodeEntities(
    html
      .replace(/<head>[\s\S]*?<\/head>/i, " ")
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<\/(p|h[1-6]|li|th|td|tr|div|section|header|footer|nav|time)>/gi, " ")
      .replace(/<[^>]+>/g, ""),
  )
    .replace(/\s+/g, " ")
    .trim();
const privacySource = (await readFile(path.join(root, "docs/mergekin/PRIVACY_CONTENT.md"), "utf8")).replace(
  /\r\n/g,
  "\n",
);
const policyBlock = (title) => {
  const start = privacySource.indexOf(`\n## ${title}\n`);
  if (start < 0) throw new Error(`PRIVACY_CONTENT.md has no "## ${title}" block.`);
  const rest = privacySource.slice(start + title.length + 5);
  const end = rest.search(/\n---\n|\n## /);
  return end < 0 ? rest : rest.slice(0, end);
};
for (const [pagePath, title, footnoteLabel] of [
  ["/mergekin/privacy/", "English", "Footnote:"],
  ["/mergekin/gizlilik/", "Türkçe", "Dipnot:"],
]) {
  const pageText = visibleText(await readFile(pageFile(pagePath), "utf8"));
  const expectedPieces = [];
  for (const chunk of policyBlock(title).split(/\n\s*\n/)) {
    const lines = chunk.split("\n").map((line) => line.trim()).filter(Boolean);
    if (!lines.length) continue;
    if (lines[0].startsWith("|")) {
      for (const row of lines.filter((line) => !/^\|[-|\s]+\|$/.test(line))) {
        expectedPieces.push(...row.replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim()));
      }
      continue;
    }
    let text = lines.join(" ");
    if (text.startsWith("### ")) {
      text = text.slice(4);
      if (text === "Intro" || text === "Giriş") continue;
    }
    if (text.startsWith(footnoteLabel)) text = text.slice(footnoteLabel.length).trim();
    expectedPieces.push(text);
  }
  if (expectedPieces.length < 20) {
    throw new Error(`PRIVACY_CONTENT.md (${title}) parsed into too few pieces: ${expectedPieces.length}.`);
  }
  for (const piece of expectedPieces) {
    if (!pageText.includes(piece)) {
      throw new Error(`${pagePath} does not render this policy text verbatim: "${piece.slice(0, 90)}…"`);
    }
  }
  if (/Notes for Claude|UMP privacy options|Track both in the/.test(pageText)) {
    throw new Error(`${pagePath} renders the internal notes from PRIVACY_CONTENT.md.`);
  }
}

/**
 * app-ads.txt is read by ad networks at the domain root. The AdMob line must
 * appear exactly once; other sellers' lines are allowed alongside it.
 */
const appAdsPath = path.join(dist, "app-ads.txt");
if (!(await exists(appAdsPath))) {
  throw new Error("Missing app-ads.txt at the site root.");
}
const admobLine = "google.com, pub-8687761371122116, DIRECT, f08c47fec0942fa0";
const appAdsLines = (await readFile(appAdsPath, "utf8")).split(/\r?\n/).map((line) => line.trim());
if (appAdsLines.filter((line) => line === admobLine).length !== 1) {
  throw new Error("app-ads.txt must contain the AdMob publisher line exactly once.");
}
if (/^\s*Disallow:\s*\/app-ads\.txt/im.test(robotsTxt)) {
  throw new Error("robots.txt must not block app-ads.txt.");
}

console.log(
  `Build validation passed for ${expectedPages.length} canonical pages, localized titles, 404, CNAME, ` +
    `reciprocal hreflang, internal links, ${sitemapLocs.length} sitemap entries, robots.txt, ` +
    `no unpublished store URLs, zero client JavaScript, no Notura content, the studio root, ` +
    `the Vergi Hesabım, 999KB Arcade, Jutsu and MERGEKIN pages (with the verbatim MERGEKIN policy text) and app-ads.txt.`,
);

// The unlisted tracker may use JavaScript only within its own PWA scope.
const trackerHtml = await readFile(pageFile("/takip/"), "utf8");
if (!trackerHtml.includes('content="noindex,nofollow,noarchive"')) throw new Error("Tracker must be noindex.");
if (sitemapPaths.has("/takip/")) throw new Error("Tracker must not appear in sitemap.");
for (const file of files.filter(f=>f.endsWith(".html")&&!isTracker(f))) {
  if (/href=["'][^"']*\/takip(?:\/|["'])/.test(await readFile(file,"utf8"))) throw new Error("Public page links to tracker.");
}
const trackerScripts = files.filter(f=>f.endsWith(".js")&&isTracker(f));
if (trackerScripts.length !== 2 || trackerScripts.some(f=>!["install.js","sw.js"].includes(path.basename(f)))) throw new Error("Unexpected tracker scripts.");
console.log("Unlisted tracker: no public links, no sitemap entry, noindex, scoped PWA scripts verified.");
