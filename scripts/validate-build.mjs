import { access, readFile, readdir, stat } from "node:fs/promises";
import { constants } from "node:fs";
import { gzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const siteOrigin = "https://sarperstudios.com";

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

const cname = (await readFile(path.join(dist, "CNAME"), "utf8")).trim();
if (cname !== "sarperstudios.com") {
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
// HMM Garaj customer quote approval: unlisted, noindex, one scoped script (checked below).
const isQuote = (file) => file.startsWith(path.join(dist, "hmm", "onay") + path.sep);
// MomentBack home: one scoped demo script (the interactive replay), checked below.
const momentBackReplayScript = path.join(dist, "momentback", "replay.js");
// Ninja Jutsu home (/jutsu/ and /jutsu/tr/): one scoped script for the hold-to-cast hero and the Jutsu Lab.
const jutsuScript = path.join(dist, "jutsu", "w2", "jutsu.js");
// Studio home (/ and /tr/): one scoped script that filters the server-rendered app list.
const studioScript = path.join(dist, "studio", "home.js");
// Vergi pages use only build-generated modules and the local Dart calculation bundle.
const vergiEngine = path.join(dist, "vergi-hesabim", "tax-engine.js");
const vergiModules = [
  /^VergiWebLayout\.astro_astro_type_script_index_0_lang\.[\w-]+\.js$/,
  /^(?:ReceiptActions|OtherTool)\.astro_astro_type_script_index_0_lang\.[\w-]+\.js$/,
  /^GmsiForm\.astro_astro_type_script_index_0_lang\.[\w-]+\.js$/,
  /^VergiCatalogFilter\.astro_astro_type_script_index_0_lang\.[\w-]+\.js$/,
  /^vergi-export\.[\w-]+\.js$/,
  /^vergi-search\.[\w-]+\.js$/,
];
const isVergiModule = file => path.dirname(file) === path.join(dist, "_astro") &&
  vergiModules.some(pattern => pattern.test(path.basename(file)));
const scriptFiles = files.filter(
  (file) =>
    file.endsWith(".js") && !isTracker(file) && !isQuote(file) && file !== momentBackReplayScript && file !== jutsuScript && file !== studioScript && file !== vergiEngine && !isVergiModule(file),
);
if (scriptFiles.length) {
  throw new Error(`W1 client JavaScript budget exceeded: ${scriptFiles.join(", ")}`);
}

const inspectableFiles = files.filter((file) => /\.(?:html|css)$/i.test(file) && !isTracker(file) && !isQuote(file));
for (const file of inspectableFiles.filter(file => file.endsWith(".html"))) {
  const relative = path.relative(dist, file).split(path.sep).join("/");
  const html = await readFile(file, "utf8");
  for (const [, src] of html.matchAll(/<script type="module" src="(\/_astro\/[^"]+)"><\/script>/g)) {
    if (!isVergiModule(path.join(dist, src))) continue;
    if (!relative.startsWith("vergi-hesabim/") || relative === "vergi-hesabim/privacy/index.html") {
      throw new Error(`Vergi script escaped its page scope: ${relative}`);
    }
    if (src.includes("GmsiForm.") && relative !== "vergi-hesabim/hesaplayicilar/kira-gelir-vergisi/index.html") {
      throw new Error(`GMSİ module loaded on ${relative}`);
    }
    if (src.includes("VergiCatalogFilter.") && !["vergi-hesabim/index.html","vergi-hesabim/hesaplayicilar/index.html"].includes(relative)) {
      throw new Error(`Vergi catalog filter loaded on ${relative}`);
    }
  }
}
for (const file of files.filter(file => file === vergiEngine || isVergiModule(file))) {
  const code = await readFile(file, "utf8");
  const audited = path.basename(file).startsWith("VergiWebLayout.") && code.includes("vh.analytics.v1")
    ? code.replaceAll(/sessionStorage\.(?:getItem|setItem)\(/g, "(") : code;
  if (/localStorage|sessionStorage|indexedDB|document\.cookie|sendBeacon|XMLHttpRequest|new WebSocket|googlesyndication|google-analytics/.test(audited)) {
    throw new Error(`Unexpected storage, analytics or network API in ${file}`);
  }
}
if (gzipSync(await readFile(vergiEngine)).length > 96 * 1024) throw new Error("Vergi engine exceeds 96 KiB gzip.");
const inspectableText = (
  await Promise.all(inspectableFiles.map((file) => readFile(file, "utf8")))
).join("\n");
const jsonLdBlocks = [
  ...inspectableText.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi),
];
for (const [, json] of jsonLdBlocks) JSON.parse(json);
const momentBackReplayTag = '<script src="/momentback/replay.js" defer></script>';
const studioScriptTag = '<script src="/studio/home.js" defer></script>';
const clientText = inspectableText
  .replace(/<script type="module" src="(\/_astro\/[^"]+)"><\/script>/g,
    (tag, src) => isVergiModule(path.join(dist, src)) ? "" : tag)
  .replace(/<script\s+type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi, "")
  .replaceAll(momentBackReplayTag, "")
  .replaceAll(studioScriptTag, "")
  .replace(/<script src="\/jutsu\/w2\/jutsu\.js\?v=[a-z0-9]+" defer><\/script>/g, "");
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

// The one allowed MomentBack script is held to the page's own promise: no network, no storage, no camera,
// no trackers, no dynamic code, and a small size budget.
if (await exists(momentBackReplayScript)) {
  // The one storage use allowed: the visitor's language choice under the single key "mb-lang".
  const replaySource = (await readFile(momentBackReplayScript, "utf8"))
    .replaceAll('localStorage.getItem("mb-lang")', "").replace(/localStorage\.setItem\("mb-lang", \w+\)/g, "");
  const replayBanned = [
    ...bannedOutput.slice(1),
    /\bfetch\s*\(/, /XMLHttpRequest/, /sendBeacon/, /WebSocket/, /EventSource/, /\bimport\s*\(/, /importScripts/,
    /https?:\/\//, /localStorage/, /sessionStorage/, /indexedDB/, /document\.cookie/, /getUserMedia/, /mediaDevices/,
    /\beval\s*\(/, /new\s+Function/, /navigator\.geolocation/, /serviceWorker/,
  ];
  for (const pattern of replayBanned) {
    if (pattern.test(replaySource)) throw new Error(`momentback/replay.js matched forbidden ${pattern}.`);
  }
  if ((await stat(momentBackReplayScript)).size > 14 * 1024) throw new Error("momentback/replay.js is over its 14 KB budget.");
}

// The studio home script only shows and hides cards: no network, no storage, nothing dynamic.
{
  const studioSource = await readFile(studioScript, "utf8");
  for (const pattern of [
    ...bannedOutput.slice(1),
    /\bfetch\s*\(/, /XMLHttpRequest/, /sendBeacon/, /WebSocket/, /EventSource/, /\bimport\s*\(/, /importScripts/,
    /https?:\/\//, /localStorage/, /sessionStorage/, /indexedDB/, /document\.cookie/, /innerHTML/,
    /\beval\s*\(/, /new\s+Function/, /navigator\./, /serviceWorker/,
  ]) {
    if (pattern.test(studioSource)) throw new Error(`studio/home.js matched forbidden ${pattern}.`);
  }
  if (Buffer.byteLength(studioSource) > 5 * 1024) throw new Error("studio/home.js is over its 5 KB budget.");
  for (const file of files.filter((candidate) => candidate.endsWith(".html"))) {
    const isStudioHome = ["index.html", "tr/index.html"].includes(path.relative(dist, file).split(path.sep).join("/"));
    if ((await readFile(file, "utf8")).includes(studioScriptTag) !== isStudioHome) {
      throw new Error(`studio/home.js belongs to the studio home pages only: ${file}`);
    }
  }
}

// The Ninja Jutsu script is held to the same promise (it never touches the camera: the page shows recordings).
if (await exists(jutsuScript)) {
  const jutsuClient = await readFile(jutsuScript, "utf8");
  const jutsuSource = jutsuClient
    .replace('localStorage.getItem("nj-language")', "")
    .replace('localStorage.setItem("nj-language", lang)', "");
  const jutsuBanned = [
    ...bannedOutput.slice(1),
    /\bfetch\s*\(/, /XMLHttpRequest/, /sendBeacon/, /WebSocket/, /EventSource/, /\bimport\s*\(/, /importScripts/,
    /https?:\/\//, /localStorage/, /sessionStorage/, /indexedDB/, /document\.cookie/, /getUserMedia/, /mediaDevices/,
    /\beval\s*\(/, /new\s+Function/, /navigator\.geolocation/, /serviceWorker/,
  ];
  for (const pattern of jutsuBanned) {
    if (pattern.test(jutsuSource)) throw new Error(`jutsu/w2/jutsu.js matched forbidden ${pattern}.`);
  }
  if ((await stat(jutsuScript)).size > 18 * 1024 || gzipSync(jutsuClient).length > 5376) throw new Error("jutsu/w2/jutsu.js is over its raw or gzip budget.");
  for (const file of files.filter((candidate) => candidate.endsWith(".html"))) {
    const isJutsuHome = /^jutsu\/(?:tr\/|ja\/|es\/|pt-br\/|fr\/|de\/|id\/|ko\/|ar\/|it\/|ru\/)?index\.html$/.test(path.relative(dist, file).split(path.sep).join("/"));
    if (!isJutsuHome && (await readFile(file, "utf8")).includes("/jutsu/w2/jutsu.js")) {
      throw new Error(`Only the Ninja Jutsu home pages may load /jutsu/w2/jutsu.js: ${file}`);
    }
  }
}

/**
 * Store URLs may only point at listings that genuinely exist.
 *
 * `src/config/store-availability.ts` holds the Play listing of every published
 * Sarper Studios app (`playListings`). Any play.google.com URL in the output
 * must be one of those, so an app in development or in review cannot ship a
 * dead store link. The App Store is not used by any app yet and stays banned.
 */
const storeConfig = await readFile(path.join(root, "src/config/store-availability.ts"), "utf8");
const allowedPlayUrls = new Set(
  [...storeConfig.matchAll(/"(https:\/\/play\.google\.com\/store\/apps\/details\?id=[\w.]+)"/g)].map((m) => m[1]),
);
if (allowedPlayUrls.size === 0) {
  throw new Error("store-availability.ts declares no Play listings.");
}
const allowedPlayHl = new Set(["en", "es", "fr", "pt-BR", "pt_BR", "id", "de", "ja", "tr", "ko", "it", "pl", "ar", "ru"]);
const playUrlsInOutput = new Set(
  [...inspectableText.matchAll(/https?:\/\/play\.google\.com[^"'\s<>)]*/gi)].map((m) => m[0].replaceAll("&amp;", "&")),
);
for (const url of playUrlsInOutput) {
  if (allowedPlayUrls.has(url)) continue;
  const parsed = new URL(url);
  const basePlayUrl = `${parsed.origin}${parsed.pathname}?id=${parsed.searchParams.get("id") ?? ""}`;
  // Vergi uses only static page slugs in its Play install attribution.
  if (basePlayUrl === "https://play.google.com/store/apps/details?id=com.taxai.vergi_hesabi") {
    const keys = [...parsed.searchParams.keys()];
    const referrer = parsed.searchParams.get("referrer") ?? "";
    if (!allowedPlayUrls.has(basePlayUrl) || parsed.hash || keys.length !== 2 ||
        !keys.includes("id") || !keys.includes("referrer") ||
        !/^utm_source=vergi-hesabim-web&utm_medium=owned&utm_campaign=[a-z0-9]+(?:-[a-z0-9]+)*$/.test(referrer)) {
      throw new Error(`Invalid Vergi Google Play attribution in ${url}.`);
    }
    continue;
  }
  // MomentBack and Ninja Jutsu home pages carry store language and Play Console attribution.
  const attributedListings = [
    "https://play.google.com/store/apps/details?id=com.sarperstudios.momentback",
    "https://play.google.com/store/apps/details?id=com.sarperstudios.ninjajutsu",
  ];
  if (!attributedListings.includes(basePlayUrl)) {
    throw new Error(`Output links to ${url}, which is not a listing in store-availability.ts.`);
  }
  const extraKeys = [...parsed.searchParams.keys()].filter((k) => !["id", "hl", "referrer"].includes(k));
  if (extraKeys.length) {
    throw new Error(`Unexpected Google Play query parameter(s) ${extraKeys.join(", ")} in ${url}.`);
  }
  const hl = parsed.searchParams.get("hl");
  if (hl && !allowedPlayHl.has(hl)) {
    throw new Error(`Invalid Google Play hl parameter "${hl}" in ${url}.`);
  }
  const referrer = parsed.searchParams.get("referrer");
  if (referrer && !/^utm_source=[a-z0-9_]+&utm_campaign=[a-z0-9_]+$/i.test(referrer)) {
    throw new Error(`Invalid Google Play referrer UTM "${referrer}" in ${url}.`);
  }
}
if (/apps\.apple\.com/i.test(inspectableText)) {
  throw new Error("Output contains an App Store URL, but no app is published there.");
}

if (/href="(?:https:\/\/sarperstudios\.com)?\/pt\/"/i.test(inspectableText)) {
  throw new Error("European Portuguese was substituted for Brazilian Portuguese.");
}

const jutsuInternalLinks = new Map();
for (const file of files.filter((candidate) => candidate.endsWith(".html"))) {
  const html = await readFile(file, "utf8");
  const relative = path.relative(dist, file).split(path.sep).join("/");
  const fromJutsu = /^jutsu\/.*index\.html$/.test(relative);
  const sourcePath = fromJutsu ? "/" + relative.slice(0, -"index.html".length) : "/";
  if (fromJutsu) jutsuInternalLinks.set(sourcePath, new Set());
  for (const match of html.matchAll(/<a\b[^>]*href="([^"]+)"/gi)) {
    const href = match[1];
    if ((!fromJutsu && href.startsWith("#")) || href.startsWith("mailto:") || href.startsWith("tel:")) {
      continue;
    }

    const url = new URL(href, absolute(sourcePath));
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
    if (fromJutsu && targetPath.startsWith("/jutsu/") && targetPath.endsWith("/")) {
      jutsuInternalLinks.get(sourcePath).add(targetPath);
      if (url.hash) {
        const destination = targetPath === sourcePath ? html : await readFile(targetFile, "utf8");
        const id = decodeURIComponent(url.hash.slice(1));
        if (![...destination.matchAll(/\bid="([^"]+)"/g)].some((match) => match[1] === id)) {
          throw new Error(`Missing Jutsu fragment ${href} in ${sourcePath}.`);
        }
      }
    }
  }
}
const reachableJutsuPages = new Set();
const jutsuQueue = ["/jutsu/"];
while (jutsuQueue.length) {
  const url = jutsuQueue.pop();
  if (reachableJutsuPages.has(url)) continue;
  reachableJutsuPages.add(url);
  jutsuQueue.push(...jutsuInternalLinks.get(url));
}
if (reachableJutsuPages.size !== jutsuInternalLinks.size) {
  throw new Error("Unlinked Jutsu pages: " + [...jutsuInternalLinks.keys()].filter((url) => !reachableJutsuPages.has(url)).join(", "));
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
 * Vergi Hesabım is a Turkish-only product surface, so it is checked on its own: each page exists, is Turkish, carries
 * exactly one self-canonical and no hreflang set, and is indexable so store and
 * ad-network reviewers can read the privacy policy.
 */
const vergiPages = files.filter(f=>f.startsWith(path.join(dist,"vergi-hesabim")+path.sep) && f.endsWith("index.html"))
  .map(f=>"/"+path.relative(dist,f).replaceAll("\\","/").replace(/index\.html$/,""));
for(const required of ["/vergi-hesabim/","/vergi-hesabim/privacy/","/vergi-hesabim/hesaplayicilar/"])
  if(!vergiPages.includes(required)) throw Error("Missing "+required);
if(vergiPages.filter(p=>p.startsWith("/vergi-hesabim/hesaplayicilar/")&&p.split("/").length===5).length<13)
  throw Error("Vergi calculator route missing");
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

const zihinbazHome = await readFile(pageFile("/zihinbaz/"), "utf8");
if (!zihinbazHome.includes("id=com.sarperstudios.zihinbaz") || /Henüz mağazada değil|mağaza sayfası henüz yok/.test(zihinbazHome)) {
  throw new Error("/zihinbaz/ must link to its Google Play listing.");
}

/**
 * HMM Lite: a Turkish product page plus privacy and account deletion pages in
 * Turkish and English. Search visibility and the sitemap must agree, and Google
 * Play requires the deletion page to name the app, the developer and a contact.
 */
const hmmLitePages = [
  ["/hmm-lite/", "tr", null],
  ["/hmm-lite/privacy/", "tr", "/hmm-lite/en/privacy/"],
  ["/hmm-lite/en/privacy/", "en", "/hmm-lite/privacy/"],
  ["/hmm-lite/delete-account/", "tr", "/hmm-lite/en/delete-account/"],
  ["/hmm-lite/en/delete-account/", "en", "/hmm-lite/delete-account/"],
];
const hmmLiteStates = new Set();
for (const [pagePath, lang, pair] of hmmLitePages) {
  if (!(await exists(pageFile(pagePath)))) throw new Error(`Missing generated page: ${pagePath}`);
  const html = await readFile(pageFile(pagePath), "utf8");
  if (html.match(/<html\b[^>]*lang="([^"]+)"/i)?.[1] !== lang) throw new Error(`${pagePath} must be lang="${lang}".`);
  const canonicals = linkTags(html, "canonical");
  if (canonicals.length !== 1 || getAttribute(canonicals[0], "href") !== absolute(pagePath)) {
    throw new Error(`${pagePath} must carry exactly one self-canonical.`);
  }
  const alternates = linkTags(html, "alternate").map((tag) => getAttribute(tag, "href"));
  if (alternates.length !== (pair ? 3 : 0) || (pair && !alternates.includes(absolute(pair)))) {
    throw new Error(`${pagePath} has the wrong hreflang set.`);
  }
  if ((html.match(/<h1\b/gi) ?? []).length !== 1) throw new Error(`${pagePath} must contain exactly one h1.`);
  const indexed = /<meta\b[^>]*name="robots"[^>]*content="index,follow"/i.test(html);
  if (indexed !== sitemapPaths.has(pagePath)) throw new Error(`${pagePath}: robots meta and sitemap disagree.`);
  hmmLiteStates.add(indexed);
  for (const text of ["HMM Lite", "Sarper Studios", "support@sarperstudios.com"]) {
    if (!html.includes(text)) throw new Error(`${pagePath} must mention ${text}.`);
  }
  if (/IBAN|havale|₺|\bTL\b/.test(html)) throw new Error(`${pagePath} must not carry price or payment details.`);
}
if (hmmLiteStates.size !== 1) throw new Error("HMM Lite pages must share one release status.");
const hmmLitePreview = hmmLiteStates.has(false);
if (hmmLitePreview) {
  for (const file of files.filter((f) => f.endsWith(".html") && !path.relative(dist, f).startsWith("hmm-lite"))) {
    if (/href=["'][^"']*\/hmm-lite\//.test(await readFile(file, "utf8"))) {
      throw new Error("A public page links to HMM Lite while it is in preview.");
    }
  }
}

/** The studio site publishes no redirect rules. */
if (await exists(path.join(dist, "_redirects"))) throw new Error("_redirects must not exist: the studio site publishes no redirects.");

/**
 * The domain root is the Sarper Studios page, and 999KB Arcade and Jutsu are
 * English + Turkish product surfaces with reciprocal hreflang. All are public
 * so store and ad-network reviewers can read them.
 */
const singlePage = async (pagePath, lang, canonicalPath = pagePath) => {
  const file = pageFile(pagePath);
  if (!(await exists(file))) {
    throw new Error(`Missing generated page: ${pagePath}`);
  }
  const html = await readFile(file, "utf8");
  if (html.match(/<html\b[^>]*lang="([^"]+)"/i)?.[1] !== lang) {
    throw new Error(`${pagePath} must be lang="${lang}".`);
  }
  const canonicals = linkTags(html, "canonical");
  if (canonicals.length !== 1 || getAttribute(canonicals[0], "href") !== absolute(canonicalPath)) {
    throw new Error(`${pagePath} must carry exactly one canonical, ${canonicalPath}.`);
  }
  if (!/<meta\b[^>]*name="robots"[^>]*content="index,follow"/i.test(html)) {
    throw new Error(`${pagePath} must be index,follow.`);
  }
  if ((html.match(/<h1\b/gi) ?? []).length !== 1) {
    throw new Error(`${pagePath} must contain exactly one h1.`);
  }
  return html;
};

/**
 * The studio home is an English + Turkish pair. Every app in the catalogue has a card in the HTML itself
 * (product page, privacy policy, optimized local screens), so the list works without scripting.
 */
const studioCatalog = await readFile(path.join(root, "src/content/studio-catalog.ts"), "utf8");
const studioAppCount = (studioCatalog.match(/^    id: "/gm) ?? []).length;
const studioExpected = new Map([["en", absolute("/")], ["tr", absolute("/tr/")], ["x-default", absolute("/")]]);
for (const [pagePath, lang] of [["/", "en"], ["/tr/", "tr"]]) {
  const html = await singlePage(pagePath, lang);
  const alternates = new Map(linkTags(html, "alternate").map((tag) => [getAttribute(tag, "hreflang"), getAttribute(tag, "href")]));
  const entry = sitemapXml.split("<url>").find((part) => part.includes(`<loc>${absolute(pagePath)}</loc>`));
  if (alternates.size !== studioExpected.size || !entry) throw new Error(`Incomplete hreflang set for ${pagePath}.`);
  for (const [hreflang, href] of studioExpected) {
    if (alternates.get(hreflang) !== href || !entry.includes(`hreflang="${hreflang}" href="${href}"`)) {
      throw new Error(`Invalid ${hreflang} alternate on ${pagePath}.`);
    }
  }
  const cards = html.split(/<li class="sh-card"/).slice(1);
  if (!studioAppCount || cards.length !== studioAppCount) throw new Error(`${pagePath} must render all ${studioAppCount} catalogue apps.`);
  for (const card of cards) {
    if (!/<h3><a [^>]*href="\/[^"]+\/"/.test(card) || new Set([...card.matchAll(/href="(\/[^"]+\/)"/g)].map((m) => m[1])).size < 2) {
      throw new Error(`A card on ${pagePath} lacks its product or privacy link.`);
    }
  }
  for (const [, list] of html.matchAll(/(?:srcset|src|content)="([^"]*\/studio\/[^"]*)"/g)) {
    for (const candidate of list.split(",")) {
      const asset = new URL(candidate.trim().split(" ")[0], siteOrigin).pathname;
      if (!(await exists(path.join(dist, asset)))) throw new Error(`Missing studio asset ${asset} on ${pagePath}.`);
    }
  }
}

const appBases = ["/999kb/", "/jutsu/"];
for (const base of appBases) {
  for (const suffix of (base === "/jutsu/" ? ["privacy/"] : ["", "privacy/"])) {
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
const jutsuHomes = [
  ["", "en"], ["tr", "tr"], ["ja", "ja"], ["es", "es"], ["pt-br", "pt-BR"],
  ["fr", "fr"], ["de", "de"], ["id", "id"], ["ko", "ko"], ["ar", "ar"], ["it", "it"], ["ru", "ru"],
].map(([segment, language]) => [language, segment ? "/jutsu/" + segment + "/" : "/jutsu/"]);
const jutsuGuideGroups = [
  {
    "en": "/jutsu/guides/",
    "tr": "/jutsu/tr/rehberler/",
    "de": "/jutsu/de/guides/",
    "fr": "/jutsu/fr/guides/",
    "it": "/jutsu/it/guides/",
    "es": "/jutsu/es/guides/"
  },
  {
    "en": "/jutsu/guides/anime-camera-effects-android/",
    "tr": "/jutsu/tr/rehberler/android-anime-kamera-efekti/"
  },
  {
    "en": "/jutsu/guides/record-share-anime-effect-clips/",
    "tr": "/jutsu/tr/rehberler/anime-efektli-klip-kaydetme-paylasma/"
  },
  {
    "en": "/jutsu/guides/shadow-clone-camera-effect/",
    "tr": "/jutsu/tr/rehberler/golge-klon-kamera-efekti/",
    "de": "/jutsu/de/guides/schattendoppelgaenger/",
    "fr": "/jutsu/fr/guides/clones-ombre/",
    "it": "/jutsu/it/guides/cloni-ombra/",
    "es": "/jutsu/es/guides/clones-de-sombra/"
  },
  {
    "en": "/jutsu/guides/rasengan-camera-effect/",
    "tr": "/jutsu/tr/rehberler/rasengan-nasil-yapilir/",
    "de": "/jutsu/de/guides/rasengan-kamera/",
    "fr": "/jutsu/fr/guides/rasengan-camera/",
    "it": "/jutsu/it/guides/rasengan-fotocamera/",
    "es": "/jutsu/es/guides/rasengan-camara/"
  },
  {
    "en": "/jutsu/guides/jutsu-hand-signs/",
    "tr": "/jutsu/tr/rehberler/naruto-el-isaretleri/",
    "de": "/jutsu/de/guides/jutsu-handzeichen/",
    "fr": "/jutsu/fr/guides/signes-de-mains-jutsu/",
    "it": "/jutsu/it/guides/sigilli-jutsu/",
    "es": "/jutsu/es/guides/sellos-jutsu/"
  },
  {
    "en": "/jutsu/guides/sharingan-camera-effect/"
  },
  {
    "en": "/jutsu/guides/chidori-camera-effect/"
  }
];
for (const group of [jutsuHomes, ...jutsuGuideGroups.map((g) => Object.entries(g))]) {
  const expected = [...group, ["x-default", group[0][1]]];
  for (const [language, pagePath] of group) {
    const html = await singlePage(pagePath, language);
    const alternateTags = linkTags(html, "alternate");
    const sitemapEntry = sitemapXml.split("<url>").find((entry) => entry.includes("<loc>" + absolute(pagePath) + "</loc>"));
    if (alternateTags.length !== expected.length || !sitemapEntry) throw new Error("Incomplete Jutsu alternates: " + pagePath);
    for (const [tagLang, target] of expected) {
      if (!alternateTags.some((tag) => getAttribute(tag, "hreflang") === tagLang && getAttribute(tag, "href") === absolute(target))
        || !sitemapEntry.includes('hreflang="' + tagLang + '" href="' + absolute(target) + '"')) {
        throw new Error("Invalid Jutsu alternate " + tagLang + ": " + pagePath);
      }
    }
    if (group === jutsuHomes) {
      if (!/<html[^>]*dir="(?:ltr|rtl)"/.test(html) || (language === "ar") !== /<html[^>]*dir="rtl"/.test(html)) throw new Error("Invalid Jutsu direction: " + pagePath);
      if ((html.match(/<article[^>]*data-card=/g) ?? []).length !== 20) throw new Error("Missing Jutsu Lab cards: " + pagePath);
      if (!html.includes('"MobileApplication"') || !html.includes("hl=" + language.replace("-", "_"))) throw new Error("Missing Jutsu app metadata: " + pagePath);
    } else if (html.includes("/jutsu/w2/jutsu.js") || !html.includes('"BreadcrumbList"') ||
      (!Object.values(jutsuGuideGroups[0]).includes(pagePath) && !html.includes('"Article"'))) {
      throw new Error("Invalid Jutsu guide markup: " + pagePath);
    }
  }
}
const jutsuLists = jutsuHomes.map(([language, homePath]) => [language, homePath + "naruto-jutsu-list/"]);
for (const [language, pagePath] of jutsuLists) {
  const html = await singlePage(pagePath, language);
  const entry = sitemapXml.split("<url>").find((part) => part.includes("<loc>" + absolute(pagePath) + "</loc>"));
  const tags = linkTags(html, "alternate");
  const expected = [...jutsuLists, ["x-default", jutsuLists[0][1]]];
  if (!entry || tags.length !== expected.length) throw new Error("Incomplete jutsu list alternates: " + pagePath);
  for (const [tagLang, target] of expected) {
    if (!tags.some((tag) => getAttribute(tag, "hreflang") === tagLang && getAttribute(tag, "href") === absolute(target))
      || !entry.includes('hreflang="' + tagLang + '" href="' + absolute(target) + '"')) throw new Error("Invalid jutsu list alternate " + tagLang + ": " + pagePath);
  }
  if ((html.match(/<img src="\/jutsu\/w2\/clip\//g) ?? []).length !== 20 || !/<p class="note"/.test(html)) throw new Error("Jutsu list needs all 20 jutsu and the independence note: " + pagePath);
  if (/<script\b(?![^>]*ld\+json)/.test(html)) throw new Error("Jutsu list must stay without client JavaScript: " + pagePath);
}
console.log("Jutsu list: " + jutsuLists.length + " languages, 20 jutsu each, alternates, sitemap and independence note verified.");
// Pages that name the series must say the app is independent of it.
for (const file of files.filter((f) => f.endsWith("index.html"))) {
  const html = await readFile(file, "utf8");
  if (/<h1[^>]*>[^<]*Naruto/.test(html) && !/<p class="note"[^>]*>[^<]*Naruto/.test(html)) throw new Error("Missing independence note: " + file);
}
const jutsuMediaDir = path.join(dist, "jutsu", "w2");
for (const relative of await walk(jutsuMediaDir)) {
  if (relative.endsWith(".mp4") && (await stat(relative)).size > 1100 * 1024) throw new Error("Jutsu video over 1100 KiB: " + relative);
  if (/noto-.*\.woff2$/.test(relative) && (await stat(relative)).size > 170 * 1024) throw new Error("Jutsu locale font over 170 KiB: " + relative);
}
console.log("Jutsu: 12 product homes and 30 guide pages, complete reciprocal HTML/sitemap alternates, static Lab cards and media budgets verified.");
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
  `Build validation passed for the studio pages, 404, CNAME, ` +
    `reciprocal hreflang, internal links, ${sitemapLocs.length} sitemap entries, robots.txt, ` +
    `only published Play listings, scoped client JavaScript, no redirect rules, the studio root, ` +
    `the Vergi Hesabım, 999KB Arcade, Jutsu and MERGEKIN pages (with the verbatim MERGEKIN policy text) and app-ads.txt.`,
);

// The unlisted tracker may use JavaScript only within its own PWA scope.
const trackerHtml = await readFile(pageFile("/takip/"), "utf8");
if (!trackerHtml.includes('content="noindex,nofollow,noarchive"')) throw new Error("Tracker must be noindex.");
if (sitemapPaths.has("/takip/")) throw new Error("Tracker must not appear in sitemap.");
for (const file of files.filter(f=>f.endsWith(".html")&&!isTracker(f)&&!isQuote(f))) {
  if (/href=["'][^"']*\/takip(?:\/|["'])/.test(await readFile(file,"utf8"))) throw new Error("Public page links to tracker.");
}
const trackerScripts = files.filter(f=>f.endsWith(".js")&&isTracker(f));
if (trackerScripts.length !== 2 || trackerScripts.some(f=>!["install.js","sw.js"].includes(path.basename(f)))) throw new Error("Unexpected tracker scripts.");
console.log("Unlisted tracker: no public links, no sitemap entry, noindex, scoped PWA scripts verified.");

// HMM Garaj quote approval page: same unlisted rules, one script, strict CSP, no public links.
const quoteHtml = await readFile(pageFile("/hmm/onay/"), "utf8");
if (!quoteHtml.includes('content="noindex,nofollow,noarchive"')) throw new Error("Quote page must be noindex.");
if (!/script-src 'self';/.test(quoteHtml) || /unsafe-inline'; connect/.test(quoteHtml)) throw new Error("Quote page CSP must forbid inline script.");
if (/<script\b(?![^>]*\bsrc="\/hmm\/onay\/onay\.js")/i.test(quoteHtml)) throw new Error("Quote page may only load its own script.");
if ([...sitemapPaths].some((p) => p.startsWith("/hmm/"))) throw new Error("Quote page must not appear in sitemap.");
for (const file of files.filter((f) => f.endsWith(".html") && !isQuote(f))) {
  if (/href=["'][^"']*\/hmm\/onay/.test(await readFile(file, "utf8"))) throw new Error("Public page links to quote page.");
}
const quoteFiles = files.filter(isQuote).map((f) => path.basename(f)).sort();
if (quoteFiles.join(",") !== "index.html,onay.js") throw new Error(`Unexpected quote page files: ${quoteFiles}`);
console.log("HMM quote page: unlisted, noindex, strict CSP, single scoped script verified.");

// Every public HTML page is a self-canonical, crawlable document represented in the sitemap.
// The one exception: /notura/en/ is the page at /notura/ under a second address (checked with Notura below).
const noturaTwin = "/notura/en/";
const canonicalSet = new Set();
for (const file of files.filter((f) => f.endsWith(".html") && !isTracker(f) && !isQuote(f) && f !== notFoundPath)) {
  const html = await readFile(file, "utf8");
  const relative = path.relative(dist, file).replaceAll(path.sep, "/");
  const urlPath = "/" + relative.replace(/index\.html$/, "");
  if(relative==="vergi-hesabim/assets/measurement.html"){
    if(!html.includes('content="noindex,nofollow"') || /<script|src=|href=/i.test(html) || sitemapPaths.has(urlPath))
      throw Error("Measurement frame must be blank and not indexed");
    continue;
  }
  if (urlPath === noturaTwin) continue;
  const canonical = linkTags(html, "canonical");
  if (canonical.length !== 1 || getAttribute(canonical[0], "href") !== absolute(urlPath)) throw new Error(`Incorrect canonical: ${urlPath}`);
  if (canonicalSet.has(absolute(urlPath))) throw new Error(`Duplicate canonical: ${urlPath}`);
  if (hmmLitePreview && hmmLitePages.some(([pagePath]) => pagePath === urlPath)) continue; // checked above
  canonicalSet.add(absolute(urlPath));
  if (!sitemapPaths.has(urlPath)) throw new Error(`Public HTML missing from sitemap: ${urlPath}`);
  if (!/<meta\b[^>]*name="robots"[^>]*content="index,follow"/i.test(html)) throw new Error(`Public page is not indexable: ${urlPath}`);
  if (/http-equiv="refresh"/i.test(html)) throw new Error(`Unexpected HTML redirect: ${urlPath}`);
  const alternates = linkTags(html, "alternate");
  for (const alternate of alternates) {
    const targetUrl = getAttribute(alternate, "href");
    const target = new URL(targetUrl);
    if (target.origin !== siteOrigin || !(await exists(pageFile(target.pathname)))) throw new Error(`Broken alternate: ${targetUrl}`);
    const targetHtml = await readFile(pageFile(target.pathname), "utf8");
    const reciprocal = linkTags(targetHtml, "alternate").some((tag) => getAttribute(tag, "href") === absolute(urlPath));
    if (!reciprocal) throw new Error(`Nonreciprocal alternate from ${urlPath} to ${target.pathname}`);
  }
}
if (canonicalSet.size !== sitemapPaths.size || sitemapPaths.size !== sitemapLocs.length) throw new Error("Sitemap must list each public canonical exactly once.");
/**
 * MomentBack Web 2.0: the home page in 11 locales, each lang-correct, self-canonical, indexable, one h1,
 * a complete reciprocal hreflang set (11 + x-default), listed in the sitemap, a share image, valid JSON-LD,
 * and the only page family allowed to load /momentback/replay.js.
 */
const momentBackGlossary = JSON.parse(await readFile(path.join(root, "docs/momentback-web2/app-glossary.json"), "utf8"));
const momentBackCopy = Object.fromEntries(
  await Promise.all(["en", "es", "fr", "pt-BR", "id", "de", "ja", "tr", "ko", "it", "pl"].map(async (lang) => [
    lang, JSON.parse(await readFile(path.join(root, `src/content/momentback-web2/${lang}.json`), "utf8")),
  ])),
);
const momentBackHomes = [
  ["/momentback/", "en"], ["/momentback/es/", "es"], ["/momentback/fr/", "fr"], ["/momentback/pt-br/", "pt-BR"],
  ["/momentback/id/", "id"], ["/momentback/de/", "de"], ["/momentback/ja/", "ja"], ["/momentback/tr/", "tr"],
  ["/momentback/ko/", "ko"], ["/momentback/it/", "it"], ["/momentback/pl/", "pl"],
];
const momentBackHomeExpected = new Map([
  ...momentBackHomes.map(([homePath, lang]) => [lang, absolute(homePath)]),
  ["x-default", absolute("/momentback/")],
]);
for (const [homePath, lang] of momentBackHomes) {
  const html = await singlePage(homePath, lang);
  const alternates = new Map(linkTags(html, "alternate").map((tag) => [getAttribute(tag, "hreflang"), getAttribute(tag, "href")]));
  if (alternates.size !== momentBackHomeExpected.size) throw new Error(`Incomplete hreflang set for ${homePath}.`);
  for (const [hreflang, href] of momentBackHomeExpected) {
    if (alternates.get(hreflang) !== href) throw new Error(`Invalid ${hreflang} alternate on ${homePath}.`);
  }
  if (!sitemapPaths.has(homePath)) throw new Error(`MomentBack home missing from sitemap: ${homePath}`);
  if (!/<meta\b[^>]*property="og:image"[^>]*content="https:\/\/sarperstudios\.com\/momentback\/web2\/og-image\.jpg"/i.test(html)) {
    throw new Error(`${homePath} must carry the MomentBack share image.`);
  }
  if (!html.includes(momentBackReplayTag)) throw new Error(`${homePath} must load the replay demo script.`);
  if (!/"@type":"SoftwareApplication"/.test(html)) throw new Error(`${homePath} must carry SoftwareApplication JSON-LD.`);
  checkMomentBackHomeContent(homePath, lang, html);
}

/**
 * Content regression checks for the Web 2.0 home pages (replacing the old byte-for-byte page hashes as the
 * semantic layer; EN and TR are additionally hash-pinned in studio-baseline-hashes.json).
 * The page must say what the copy file says, use the app's own button words, keep the demo controls,
 * the no-JS fallback, the real brand mark, the policy links and the one store listing.
 */
function checkMomentBackHomeContent(homePath, lang, html) {
  const fail = (msg) => { throw new Error(`MomentBack ${homePath}: ${msg}`); };
  const copy = momentBackCopy[lang];
  const app = momentBackGlossary[lang === "pt-BR" ? "pt_BR" : lang];
  if (!copy || !app) fail("missing copy or glossary entry");
  const text = (fragment) => fragment.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/­/g, "").replace(/\s+/g, " ").trim();
  const byId = (id) => { const m = html.match(new RegExp(`<([a-z0-9]+)\\b[^>]*\\bid="${id}"[^>]*>([\\s\\S]*?)</\\1>`, "i")); return m ? { tag: m[0], inner: m[2] } : null; };
  const h1 = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  if (!h1 || !text(h1[1]).includes(copy.hero.h1) || !text(h1[1]).includes(copy.hero.h1Em)) fail("h1 differs from the copy file");
  for (const id of ["scene", "bsave", "bstop", "again", "restart", "status", "strip", "hud", "ruler", "win", "recw", "recvid", "playrec"]) {
    if (!new RegExp(`\\bid="${id}"`).test(html)) fail(`demo element #${id} is missing`);
  }
  if (text(byId("bsave")?.inner ?? "") !== app.actionSave) fail(`SAVE button must read the app word "${app.actionSave}"`);
  if (text(byId("bstop")?.inner ?? "") !== app.actionStop) fail(`STOP button must read the app word "${app.actionStop}"`);
  if (!/\bid="status"[^>]*aria-live="polite"|aria-live="polite"[^>]*\bid="status"/.test(html)) fail("demo status must be an aria-live region");
  const msgs = html.match(/\bdata-msgs="([^"]*)"/);
  if (!msgs) fail("scene has no data-msgs");
  const parsedMsgs = JSON.parse(msgs[1].replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&"));
  for (const key of ["holding", "ready", "clip", "playback", "saved", "savedEarly", "savedAfter", "stopped", "finishHas", "finishNot", "passed", "idle", "reduced", "playLabel", "pauseLabel"]) {
    if (!parsedMsgs[key]) fail(`demo message "${key}" is missing`);
  }
  const subShort = html.match(/<p class="sub-short">([\s\S]*?)<\/p>/);
  if (!subShort || text(subShort[1]) !== copy.hero.subShort) fail("the compact camera-open sentence is missing");
  if (!/<img\b[^>]*data-f="1"[^>]*\bsrc="\/momentback\/web2\/kf\//.test(html)) fail("first scene frame must have a real src for the no-JS fallback");
  if (!/<video\b[^>]*\bid="recvid"[^>]*\bcontrols\b/.test(html)) fail("the real recording must keep native controls for visitors without JavaScript");
  if (/class="watch"[^>]*>\s*<i\b/.test(html)) fail("the Miller trailer note must not look like a play button");
  const publishedEditorialPaths = new Set([
    "/momentback/guides/save-last-30-seconds-android/",
    "/momentback/tr/rehberler/son-30-saniyeyi-kaydetme/",
    "/momentback/uses/fishing/",
    "/momentback/tr/kullanim/balikcilik/",
    "/momentback/uses/pets/",
    "/momentback/tr/kullanim/evcil-hayvanlar/",
  ]);
  for (const m of html.matchAll(/href="([^"]*\/(?:guides?|uses?|rehberler?|kullanim)\/[^"]*)"/gi)) {
    if (!publishedEditorialPaths.has(m[1])) fail(`unpublished editorial link must not be shown: ${m[1]}`);
  }
  if (!html.includes('<link rel="icon" type="image/svg+xml" href="/momentback/mark.svg">')) fail("favicon must be the MomentBack mark");
  if (!/<a class="brand"[^>]*>\s*<svg[^>]*>[\s\S]*?M6\.6 5\.566A8\.4 8\.4 0 1 0 17\.4 5\.566/.test(html)) fail("header must use the real app mark geometry");
  const policy = lang === "tr" ? "/momentback/tr/" : "/momentback/";
  for (const page of ["privacy", "terms"]) {
    if (!html.includes(`href="${policy}${page}/"`)) fail(`missing ${page} link to ${policy}${page}/`);
  }
  if (!html.includes('href="mailto:support@sarperstudios.com"')) fail("missing support address");
  // Language suggestion: hidden without JavaScript, kept out of search snippets, offers every locale's real home URL.
  const lsug = html.match(/<aside class="lsug" id="lsug"([^>]*)>/);
  if (!lsug || !/\shidden(\s|=|$)/.test(lsug[1]) || !/data-nosnippet/.test(lsug[1])) fail("language suggestion must be hidden by default and data-nosnippet");
  if (!new RegExp(`data-current="${lang}"`).test(lsug[1])) fail("language suggestion has the wrong current locale");
  const suggest = JSON.parse((lsug[1].match(/data-suggest="([^"]*)"/) || [, "{}"])[1].replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&"));
  for (const [code, home] of momentBackHomes.map(([h, l]) => [l, h])) {
    const entry = suggest[code];
    if (!entry || entry.href !== home || !entry.text || !entry.go || !entry.close) fail(`language suggestion entry for ${code} is missing or points elsewhere`);
  }
  if (/http-equiv="refresh"/i.test(html)) fail("no redirects on MomentBack home pages");
  const play = [...html.matchAll(/href="(https:\/\/play\.google\.com\/[^"]+)"/g)].map((m) => m[1].replaceAll("&amp;", "&"));
  const expectedCampaign = `web_home_${lang === "pt-BR" ? "pt_br" : lang}`;
  const expectedPlay = `https://play.google.com/store/apps/details?id=com.sarperstudios.momentback&hl=${lang}&referrer=${encodeURIComponent(`utm_source=sarperstudios&utm_campaign=${expectedCampaign}`)}`;
  if (play.length < 2 || play.some((url) => url !== expectedPlay)) fail(`Play links must match ${expectedPlay}`);
  const expectedBadge = `/momentback/web2/badges/google-play-badge-${lang.toLowerCase()}.png`;
  if (!html.includes(`src="${expectedBadge}"`)) fail(`localized Play badge ${expectedBadge} is missing`);
}
/**
 * MomentBack Editorial: 8 EN/TR guides and use-case pages, each zero-JS, self-canonical,
 * reciprocal EN/TR + x-default hreflang, listed in sitemap, Article + BreadcrumbList JSON-LD,
 * localized Play badge, and verified UTM Play URL.
 */
const editorialPairs = [
  ["/momentback/guides/replay-cam-app-android/", "/momentback/tr/rehberler/replay-kamera-uygulamasi/", "web_guide_replaycam"],
  ["/momentback/guides/save-last-30-seconds-android/", "/momentback/tr/rehberler/son-30-saniyeyi-kaydetme/", "web_guide_save30s"],
  ["/momentback/uses/fishing/", "/momentback/tr/kullanim/balikcilik/", "web_use_fishing"],
  ["/momentback/uses/pets/", "/momentback/tr/kullanim/evcil-hayvanlar/", "web_use_pets"],
];
for (const [enPath, trPath, campaignBase] of editorialPairs) {
  const expectedAlts = new Map([
    ["en", absolute(enPath)],
    ["tr", absolute(trPath)],
    ["x-default", absolute(enPath)],
  ]);
  for (const [pagePath, lang] of [[enPath, "en"], [trPath, "tr"]]) {
    const html = await singlePage(pagePath, lang);
    const alts = new Map(linkTags(html, "alternate").map((tag) => [getAttribute(tag, "hreflang"), getAttribute(tag, "href")]));
    if (alts.size !== expectedAlts.size) throw new Error(`Incomplete hreflang set for ${pagePath}.`);
    for (const [hl, href] of expectedAlts) {
      if (alts.get(hl) !== href) throw new Error(`Invalid ${hl} alternate on ${pagePath}.`);
    }
    if (!sitemapPaths.has(pagePath)) throw new Error(`Editorial page missing from sitemap: ${pagePath}`);
    if (!/"@type":"Article"/.test(html) || !/"@type":"BreadcrumbList"/.test(html)) {
      throw new Error(`${pagePath} must carry Article and BreadcrumbList JSON-LD.`);
    }
    if (html.includes("/momentback/replay.js")) throw new Error(`Editorial page must stay zero-JS: ${pagePath}`);
    const wantPlay = `https://play.google.com/store/apps/details?id=com.sarperstudios.momentback&hl=${lang}&referrer=${encodeURIComponent(`utm_source=sarperstudios&utm_campaign=${campaignBase}_${lang}`)}`;
    const playLinks = [...html.matchAll(/href="(https:\/\/play\.google\.com\/[^"]+)"/g)].map((m) => m[1].replaceAll("&amp;", "&"));
    if (playLinks.length < 2 || playLinks.some((u) => u !== wantPlay)) {
      throw new Error(`${pagePath} Play links must match ${wantPlay}`);
    }
    const wantBadge = `/momentback/web2/badges/google-play-badge-${lang}.png`;
    if (!html.includes(`src="${wantBadge}"`)) throw new Error(`${pagePath} missing localized badge ${wantBadge}`);
  }
}
console.log("MomentBack Editorial: 8 EN/TR pages verified (zero-JS, reciprocal hreflang, sitemap, Article/BreadcrumbList JSON-LD, badges & UTM Play links).");
if (!(await exists(path.join(dist, "momentback", "web2", "og-image.jpg")))) throw new Error("Missing MomentBack share image.");
for (const file of files.filter((f) => f.endsWith(".html"))) {
  const relativePath = "/" + path.relative(dist, file).replaceAll(path.sep, "/").replace(/index\.html$/, "");
  const isMomentBackHome = momentBackHomes.some(([homePath]) => homePath === relativePath);
  if (!isMomentBackHome && (await readFile(file, "utf8")).includes("/momentback/replay.js")) {
    throw new Error(`Only MomentBack home pages may load replay.js: ${relativePath}`);
  }
}
console.log(`MomentBack Web 2.0: ${momentBackHomes.length} localized home pages, reciprocal hreflang, sitemap, share image, JSON-LD and the scoped replay script verified.`);

/**
 * Notura: four pages in the app's seven languages. The English product page is /notura/ (x-default); /notura/en/
 * answers with the same page, points its canonical there and stays out of the sitemap. The app opens the policy
 * and the terms at these exact addresses (`legal_links.dart`), Google Play the deletion page. The pages run no
 * script, link to no store until the app is listed, and version 1 has no community, friends or feed to promise.
 */
const noturaSegments = [["tr", "tr"], ["en", "en"], ["de", "de"], ["es", "es"], ["fr", "fr"], ["it", "it"], ["pt-br", "pt-BR"]];
const noturaListed = /^\s*notura:\s*"/m.test(storeConfig);
const noturaSocial = /community|topluluk|gemeinschaft|comuni(?:dad|tà)|communauté|arkadaş|\bfriends?\b|\bfreund|\bamig[oa]|\bamis?\b|\bamic[io]|follower|takipçi|news ?feed/i;
const noturaBuilt = files.filter((f) => f.startsWith(path.join(dist, "notura") + path.sep) && f.endsWith(".html"));
if (noturaBuilt.length !== 1 + noturaSegments.length * 4) throw new Error(`Notura must have 29 pages, found ${noturaBuilt.length}.`);
for (const page of ["", "privacy/", "terms/", "delete-account/"]) {
  const family = noturaSegments.map(([segment, lang]) => [lang, segment === "en" && !page ? "/notura/" : `/notura/${segment}/${page}`]);
  const expected = new Map([...family, ["x-default", new Map(family).get("en")]]);
  for (const [lang, pagePath] of page ? family : [["en", noturaTwin], ...family]) {
    const canonicalPath = pagePath === noturaTwin ? "/notura/" : pagePath;
    const html = await singlePage(pagePath, lang, canonicalPath);
    const fail = (message) => { throw new Error(`Notura ${pagePath}: ${message}`); };
    const alternates = new Map(linkTags(html, "alternate").map((tag) => [getAttribute(tag, "hreflang"), getAttribute(tag, "href")]));
    if (sitemapPaths.has(noturaTwin)) fail(`the sitemap lists ${noturaTwin}`);
    const entry = sitemapXml.split("<url>").find((part) => part.includes(`<loc>${absolute(canonicalPath)}</loc>`));
    if (alternates.size !== expected.size || !entry) fail("incomplete hreflang set or sitemap entry");
    for (const [hreflang, target] of expected) {
      if (alternates.get(hreflang) !== absolute(target) || !entry.includes(`hreflang="${hreflang}" href="${absolute(target)}"`)) fail(`invalid ${hreflang} alternate`);
    }
    if (/<script\b(?![^>]*ld\+json)/i.test(html)) fail("must stay without client JavaScript");
    const own = pagePath === "/notura/" ? "/notura/en/" : pagePath.slice(0, pagePath.length - page.length);
    for (const link of [`${own}privacy/`, `${own}terms/`, `${own}delete-account/`, "mailto:support@sarperstudios.com"]) {
      if (!html.includes(`href="${link}"`)) fail(`missing link to ${link}`);
    }
    if (html.includes(`href="${noturaTwin}"`)) fail(`links to ${noturaTwin} instead of /notura/`);
    if (!noturaListed && /play\.google\.com/i.test(html)) fail("links to Google Play before the app is listed");
    const text = html.replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ");
    const social = text.match(noturaSocial);
    if (social) fail(`mentions "${social[0]}", which version 1 does not have`);
    if (page === "delete-account/" && !/<ol class="nt-steps">/.test(html)) fail("the in-app steps are missing");
    for (const [, list] of html.matchAll(/(?:srcset|src)="([^"]*\/notura\/[^"]*)"/g)) {
      for (const candidate of list.split(",")) {
        const asset = candidate.trim().split(" ")[0];
        if (!(await exists(path.join(dist, asset)))) fail(`missing asset ${asset}`);
      }
    }
  }
}
console.log("Notura: 29 pages in 7 languages, reciprocal alternates, sitemap, policy links, no scripts, no store link, no community wording.");

const baseline = JSON.parse(await readFile(path.join(root, "docs/seo-domain-split/studio-baseline-hashes.json"), "utf8"));
for (const [relative, hash] of Object.entries(baseline.hashes)) {
  // Web 2.0 redesigns the product home; the mobile policy and other product hashes still gate the build.
  if (relative === "vergi-hesabim/index.html") continue;
  const built = await readFile(path.join(dist, relative));
  // The privacy copy is locked. Includes the 2.0.2 ad disclosure and effective date.
  const expected = relative === "vergi-hesabim/privacy/index.html"
    ? "3ac46c52c1f959f424caea80cead5c1c8353b64363c56eaba50e398179400986"
    : (baseline.allowedLinkMigrationHashes?.[relative] ?? hash);
  const actual = createHash("sha256").update(built).digest("hex");
  if (actual !== expected) throw new Error(`Preserved product/tracker content changed: ${relative}`);
}
console.log(`All ${canonicalSet.size} public canonical pages, reciprocal alternates and ${Object.keys(baseline.hashes).length - 1} pinned product/tracker/ad-file hashes verified.`);
