import { playListing } from "../config/store-availability";

/**
 * The studio catalogue: the one record of every product on the home page
 * (`/` and `/tr/`) and the 404 page. To publish a new app:
 *
 *   1. add its Play URL to `playListings` (src/config/store-availability.ts),
 *   2. add its capture to scripts/build-studio-screens.py and run it,
 *   3. add one record to `catalog` below.
 *
 * The card, filters, search, counts and structured data follow from the record.
 */

export type StudioLocale = "en" | "tr";
export type Category = "utilities" | "creativity" | "games";
export type Platform = "android" | "ios" | "web";
export type Motif = "swirl" | "rewind" | "ledger" | "pixels" | "runes" | "beams" | "rings";

type Localized<T> = Record<StudioLocale, T>;

export interface CatalogApp {
  id: string;
  name: string;
  category: Category;
  platforms: Platform[];
  /** Product page and privacy policy per language; pages without a translation repeat the only one. */
  slug: Localized<string>;
  privacy: Localized<string>;
  icon: string;
  /**
   * Captures in public/studio/screens/ (see the build script), in swipe order; the first one is the card's face.
   * One is enough. Without any, the card shows the app's icon and name.
   */
  screens?: Localized<{ file: string; alt: string }[]>;
  /** Backdrop of the card: a light and a deep tone from the app's own palette, and a line motif. */
  theme: { light: string; deep: string; motif?: Motif };
  /** An app with no store URL is shown as coming soon. */
  stores: { googlePlay?: string | undefined; appStore?: string | undefined };
  text: Localized<{ kind: string; description: string }>;
}

export const catalog: CatalogApp[] = [
  {
    id: "jutsu",
    name: "Ninja Jutsu: Anime Effects",
    category: "creativity",
    platforms: ["android"],
    slug: { en: "/jutsu/", tr: "/jutsu/tr/" },
    privacy: { en: "/jutsu/privacy/", tr: "/jutsu/tr/privacy/" },
    icon: "/jutsu/icon-192.png",
    screens: {
      en: [
        { file: "jutsu", alt: "Ninja Jutsu: a glowing blue Rasengan held in one hand on camera" },
        { file: "jutsu-list-en", alt: "Ninja Jutsu: the list of jutsus, from Goukakyū to Rasengan" },
        { file: "jutsu-clip-en", alt: "Ninja Jutsu: a finished clip with a purple skeleton effect, ready to save or share" },
      ],
      tr: [
        { file: "jutsu", alt: "Ninja Jutsu: kamerada, avuç içinde parlayan mavi Rasengan" },
        { file: "jutsu-list-tr", alt: "Ninja Jutsu: Goukakyū’dan Rasengan’a jutsu listesi" },
        { file: "jutsu-clip-tr", alt: "Ninja Jutsu: mor iskelet efektli klip, kaydetmeye ve paylaşmaya hazır" },
      ],
    },
    theme: { light: "#f8d9b4", deep: "#dc9463", motif: "swirl" },
    stores: { googlePlay: playListing("jutsu") },
    text: {
      en: { kind: "Camera effects", description: "Make a hand sign at the camera and an anime-inspired effect appears on screen." },
      tr: { kind: "Kamera efektleri", description: "El işaretini kameraya gösterin, anime esintili efekt ekranda belirsin." },
    },
  },
  {
    id: "momentback",
    name: "MomentBack",
    category: "creativity",
    platforms: ["android"],
    slug: { en: "/momentback/", tr: "/momentback/tr/" },
    privacy: { en: "/momentback/privacy/", tr: "/momentback/tr/privacy/" },
    icon: "/momentback/mark.svg",
    screens: {
      en: [
        { file: "momentback-en", alt: "MomentBack camera: a kingfisher leaving the water, with the last 30 seconds kept" },
        { file: "momentback-ready-en", alt: "MomentBack camera ready, with a kingfisher waiting on a branch" },
        { file: "momentback-clips-en", alt: "MomentBack: the list of saved clips" },
      ],
      tr: [
        { file: "momentback-tr", alt: "MomentBack kamerası: koşan bir yavru köpek, son 30 saniye kaydedilmeye hazır" },
        { file: "momentback-saved-tr", alt: "MomentBack: son 30 saniye korundu, çekim sürüyor" },
        { file: "momentback-clips-tr", alt: "MomentBack: kaydedilen klipler listesi" },
      ],
    },
    theme: { light: "#e3e8c9", deep: "#a3b385", motif: "rewind" },
    stores: { googlePlay: playListing("momentback") },
    text: {
      en: { kind: "Replay camera", description: "Leave the camera open and tap Save after it happens. The seconds before are kept too." },
      tr: { kind: "Geri kayıt kamerası", description: "Kamera açık dursun; an yaşandıktan sonra Kaydet’e basın, öncesi de klibe girsin." },
    },
  },
  {
    id: "vergi-hesabim",
    name: "Vergi Hesabım",
    category: "utilities",
    platforms: ["android"],
    slug: { en: "/vergi-hesabim/", tr: "/vergi-hesabim/" },
    privacy: { en: "/vergi-hesabim/privacy/", tr: "/vergi-hesabim/privacy/" },
    icon: "/vergi-hesabim/icon-192.png",
    screens: {
      en: [
        { file: "vergi-hesabim", alt: "Vergi Hesabım home screen in Turkish: salary, VAT, vehicle tax, title deed and rent calculators" },
        { file: "vergi-hesabim-rent", alt: "Vergi Hesabım: rental income tax result, in Turkish" },
        { file: "vergi-hesabim-vat", alt: "Vergi Hesabım: monthly VAT tracking, in Turkish" },
      ],
      tr: [
        { file: "vergi-hesabim", alt: "Vergi Hesabım ana ekranı: maaş, KDV, araç vergisi, tapu harcı ve kira geliri hesapları" },
        { file: "vergi-hesabim-rent", alt: "Vergi Hesabım: kira geliri vergisi sonucu" },
        { file: "vergi-hesabim-vat", alt: "Vergi Hesabım: aylık KDV takibi" },
      ],
    },
    theme: { light: "#d2e9ec", deep: "#82b3bf", motif: "ledger" },
    stores: { googlePlay: playListing("vergi-hesabim") },
    text: {
      en: { kind: "Finance · in Turkish", description: "Work out take-home pay, VAT, vehicle tax and title deed fees in Türkiye, offline." },
      tr: { kind: "Finans", description: "Net maaş, KDV, MTV ve tapu harcını internetsiz hesaplayın." },
    },
  },
  {
    id: "999kb",
    name: "999KB",
    category: "games",
    platforms: ["android"],
    slug: { en: "/999kb/", tr: "/999kb/tr/" },
    privacy: { en: "/999kb/privacy/", tr: "/999kb/tr/privacy/" },
    icon: "/999kb/icon-192.png",
    screens: {
      en: [
        { file: "999kb-en", alt: "999KB home screen: daily challenge and a grid of small games" },
        { file: "999kb-penalty-en", alt: "999KB: the penalty kick game" },
        { file: "999kb-ludo-en", alt: "999KB: the ludo board" },
      ],
      tr: [
        { file: "999kb-tr", alt: "999KB ana ekranı: günlük görev ve küçük oyunlardan oluşan liste" },
        { file: "999kb-penalty-tr", alt: "999KB: penaltı oyunu" },
        { file: "999kb-ludo-tr", alt: "999KB: ludo tahtası" },
      ],
    },
    theme: { light: "#fae8b0", deep: "#e2b856", motif: "pixels" },
    stores: { googlePlay: playListing("999kb") },
    text: {
      en: { kind: "Arcade", description: "100 offline games in an app smaller than 1 MB. No ads." },
      tr: { kind: "Mini oyunlar", description: "1 MB’den küçük tek uygulamada 100 oyun. Reklamsız, internetsiz." },
    },
  },
  {
    id: "mergekin",
    name: "Mergekin: Rune Legion",
    category: "games",
    platforms: ["android"],
    slug: { en: "/mergekin/", tr: "/mergekin/" },
    privacy: { en: "/mergekin/privacy/", tr: "/mergekin/gizlilik/" },
    icon: "/mergekin/icon-192.webp",
    screens: {
      en: [
        { file: "mergekin-en", alt: "Mergekin battlefield: heroes on their posts along a winding road at wave 12" },
        { file: "mergekin-marsh-en", alt: "Mergekin: a second map, a misty marsh with a wooden bridge" },
        { file: "mergekin-heroes-en", alt: "Mergekin: the hero page for Aren" },
      ],
      tr: [
        { file: "mergekin-tr", alt: "Mergekin savaş alanı: kıvrılan yol boyunca yerleşmiş kahramanlar, 12. dalga" },
        { file: "mergekin-marsh-tr", alt: "Mergekin: ahşap köprülü, sisli bataklık haritası" },
        { file: "mergekin-heroes-tr", alt: "Mergekin: Aren’in kahraman sayfası" },
      ],
    },
    theme: { light: "#d5d9ea", deep: "#8a94b8", motif: "runes" },
    stores: { googlePlay: playListing("mergekin") },
    text: {
      en: { kind: "Strategy", description: "Place heroes, merge matching ones and defend the road across 16 maps." },
      tr: { kind: "Strateji", description: "Kahramanları dizin, aynı olanları birleştirip güçlendirin, 16 haritada yolu savunun." },
    },
  },
  {
    id: "zihinbaz",
    name: "Zihinbaz",
    category: "games",
    platforms: ["android"],
    slug: { en: "/zihinbaz/", tr: "/zihinbaz/" },
    privacy: { en: "/zihinbaz/privacy/", tr: "/zihinbaz/privacy/" },
    icon: "/zihinbaz/icon-192.png",
    screens: {
      en: [
        { file: "zihinbaz", alt: "Zihinbaz question screen in Turkish: Puhu the owl asks a yes or no question" },
        { file: "zihinbaz-home", alt: "Zihinbaz start screen with Puhu the owl" },
      ],
      tr: [
        { file: "zihinbaz", alt: "Zihinbaz soru ekranı: baykuş Puhu evet-hayır sorusu soruyor" },
        { file: "zihinbaz-home", alt: "Zihinbaz açılış ekranı ve baykuş Puhu" },
      ],
    },
    theme: { light: "#ecdcf5", deep: "#b394cf", motif: "beams" },
    stores: { googlePlay: playListing("zihinbaz") },
    text: {
      en: { kind: "Guessing game · in Turkish", description: "Think of a Turkish celebrity or character. Puhu the owl guesses with yes/no questions." },
      tr: { kind: "Tahmin oyunu", description: "Aklınızdan bir ünlü ya da karakter tutun, baykuş Puhu sorularla bulsun." },
    },
  },
  {
    id: "notura",
    name: "Notura",
    category: "utilities",
    platforms: ["android"],
    slug: { en: "/notura/", tr: "/notura/tr/" },
    privacy: { en: "/notura/en/privacy/", tr: "/notura/tr/privacy/" },
    icon: "/notura/icon-192.png",
    screens: {
      en: [
        { file: "notura-en", alt: "Notura’s Today screen: calories left, protein, carbs and fat, and the day’s meals" },
        { file: "notura-explore-en", alt: "Notura’s Explore screen: a dinner idea with its photo and calories" },
        { file: "notura-progress-en", alt: "Notura’s Progress screen: calories over the last seven days" },
      ],
      tr: [
        { file: "notura-tr", alt: "Notura’nın Bugün ekranı: kalan kalori, protein, karbonhidrat, yağ ve günün öğünleri" },
        { file: "notura-explore-tr", alt: "Notura’nın Keşfet ekranı: fotoğrafı ve kalorisiyle bir akşam yemeği fikri" },
        { file: "notura-progress-tr", alt: "Notura’nın İlerleme ekranı: son yedi günün kalorileri" },
      ],
    },
    theme: { light: "#dfe9d6", deep: "#9dbd9f", motif: "rings" },
    stores: { googlePlay: playListing("notura") },
    text: {
      en: { kind: "Calorie tracker", description: "Log meals by photo, text or barcode and see estimated calories, protein, carbs and fat." },
      tr: { kind: "Kalori takibi", description: "Öğünlerinizi fotoğrafla, yazarak ya da barkodla ekleyin; kalori ve besin tahminini görün." },
    },
  },
];

export const isReleased = (app: CatalogApp) => Object.values(app.stores).some(Boolean);

/** Case, accent and dotted/dotless-i insensitive; public/studio/home.js applies the same folding to the query. */
export const foldSearch = (text: string) =>
  text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i");

export const studioPaths: Localized<string> = { en: "/", tr: "/tr/" };

export const studioAlternates = [
  { hreflang: "en", href: studioPaths.en },
  { hreflang: "tr", href: studioPaths.tr },
  { hreflang: "x-default", href: studioPaths.en },
];

export const categories: Category[] = ["utilities", "creativity", "games"];

export const platformNames: Record<Platform, string> = { android: "Android", ios: "iOS", web: "Web" };

export const studioCopy = {
  en: {
    htmlLang: "en",
    ogLocale: "en_US",
    title: "Sarper Studios — independent mobile apps",
    description: (names: string) =>
      `Sarper Studios is an independent mobile app developer in Türkiye. ${names}: product pages, privacy policies and contact.`,
    and: "and",
    skip: "Skip to apps",
    navLabel: "Main",
    languageLabel: "Language",
    nav: { apps: "Apps", studio: "Studio", contact: "Contact" },
    hero: {
      eyebrow: "Independent app studio",
      lines: ["Made to be useful.", "Built to be enjoyed."],
      intro: "Handy tools, camera apps and quick games for everyday life.",
      cta: "See our apps",
      place: "Designed and built in Türkiye.",
    },
    catalog: {
      heading: "Our apps",
      intro: "Pick one for the job, or for a break.",
      filterLabel: "Filter by category",
      all: "All",
      categories: { utilities: "Utilities", creativity: "Creativity", games: "Games" },
      search: "Find an app",
      count: { one: "app", other: "apps" },
      empty: "No apps match that search.",
      reset: "Show all apps",
      development: "Coming soon",
      details: "Details",
      privacy: "Privacy",
      detailsOf: (name: string) => `Details: ${name}`,
      privacyOf: (name: string) => `Privacy policy: ${name}`,
      storeOf: (name: string, store: string) => `${store}: ${name}`,
      screensOf: (name: string) => `Screens of ${name}`,
      previous: "Previous screen",
      next: "Next screen",
    },
    studio: {
      heading: "Simple on purpose.",
      intro: "Some of our apps help you get a job done, others fill a five-minute break. None of them does more than it needs to.",
      principles: [
        { heading: "Privacy in plain words", body: "Every app has its own privacy policy that says what data it uses and where that data goes." },
        { heading: "On your phone first", body: "Games, calculations and camera processing run on your phone whenever they can." },
        { heading: "One app, one job", body: "We don’t add features just to fill a menu or collect data." },
      ],
    },
    contact: { heading: "Get in touch.", body: "Send us a question, an idea or a problem with any of our apps." },
    footer: "Footer",
  },
  tr: {
    htmlLang: "tr",
    ogLocale: "tr_TR",
    title: "Sarper Studios | Bağımsız mobil uygulama stüdyosu",
    description: (names: string) =>
      `Sarper Studios, Türkiye’de mobil uygulama ve oyun geliştiren bağımsız bir stüdyo. ${names}: ürün sayfaları, gizlilik politikaları ve iletişim.`,
    and: "ve",
    skip: "Uygulamalara geç",
    navLabel: "Ana menü",
    languageLabel: "Dil",
    nav: { apps: "Uygulamalar", studio: "Stüdyo", contact: "İletişim" },
    hero: {
      eyebrow: "Bağımsız uygulama stüdyosu",
      lines: ["İşe yarasın.", "Keyif versin."],
      intro: "İşinizi kolaylaştıran araçlar, kamera uygulamaları ve kısa molalık oyunlar.",
      cta: "Uygulamalara göz atın",
      place: "Türkiye’de geliştiriliyor.",
    },
    catalog: {
      heading: "Uygulamalarımız",
      intro: "İster işinizi görün, ister biraz oyalanın.",
      filterLabel: "Kategoriler",
      all: "Tümü",
      categories: { utilities: "Araçlar", creativity: "Yaratıcılık", games: "Oyunlar" },
      search: "Uygulama ara",
      count: { one: "uygulama", other: "uygulama" },
      empty: "Aradığınız uygulamayı bulamadık.",
      reset: "Tüm uygulamaları göster",
      development: "Yakında",
      details: "İncele",
      privacy: "Gizlilik",
      detailsOf: (name: string) => `İncele: ${name}`,
      privacyOf: (name: string) => `Gizlilik politikası: ${name}`,
      storeOf: (name: string, store: string) => `${store}: ${name}`,
      screensOf: (name: string) => `${name} ekran görüntüleri`,
      previous: "Önceki ekran",
      next: "Sonraki ekran",
    },
    studio: {
      heading: "Az ve öz.",
      intro: "Kimiyle hesabınızı yaparsınız, kimiyle beş dakika kafa dağıtırsınız. Hiçbirinde gereksiz kalabalık yok.",
      principles: [
        { heading: "Gizlilik açık açık yazıyor", body: "Her uygulamanın kendi gizlilik politikası var. Hangi veriyi kullandığını ve verinin nereye gittiğini orada okuyabilirsiniz." },
        { heading: "Önce telefonunuzda", body: "Oyunlar, hesaplamalar ve kamera işlemleri mümkün olduğunca doğrudan telefonunuzda çalışır." },
        { heading: "Her uygulamanın tek işi var", body: "Sırf menü dolsun ya da veri toplansın diye özellik eklemiyoruz." },
      ],
    },
    contact: { heading: "Bize yazın.", body: "Uygulamalarımızla ilgili sorunuzu, önerinizi ya da yaşadığınız sorunu bu adrese yazabilirsiniz." },
    footer: "Alt menü",
  },
} as const;
