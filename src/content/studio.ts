/**
 * Sarper Studios — the publisher. The domain root `/` is its page, and every
 * product owns one top-level path under it (`/momentback/`,
 * `/vergi-hesabim/`, `/999kb/`, `/jutsu/`). When the studio moves to its own
 * domain, the paths move with it unchanged.
 *
 * 999KB and Jutsu copy is sourced from their working trees:
 * - 999KB: Mobile-Portfolio/apps/Games999KB — README.md (V2: 100 games, 12
 *   languages, one-time paid download, no ads, no in-app purchases, no account,
 *   no network permission), AndroidManifest.xml (VIBRATE is the only
 *   permission) and res/xml backup rules (only kb999_prefs.xml is backed up).
 * - Jutsu: Mobile-Portfolio/apps/NarutoJutsu — README.md, AndroidManifest.xml
 *   (CAMERA, RECORD_AUDIO for AudioPlaybackCapture only, media-projection
 *   foreground service), pubspec.yaml (hand_landmarker, ML Kit face detection
 *   and selfie segmentation, google_mobile_ads) and RELEASE_CHECKLIST.md.
 *   The public name is "Jutsu": the store name is not final, and the
 *   franchise name stays off this page.
 * When either app changes what it collects, this file changes with it.
 *
 * MERGEKIN: Echo Defense has its own sub-brand surface at /mergekin/ (copy in
 * src/content/mergekin.ts); this list only carries its index row and its mark,
 * the game's launcher icon (runelegion art_source/brand/icon_v5.png).
 */

export const studio = {
  name: "Sarper Studios",
  email: "support@sarperstudios.com",
  location: "Türkiye",
} as const;

export type AppStatus = "soon" | "preview";

export interface StudioApp {
  id: string;
  name: string;
  href: string;
  /** Absent while the app has only a placeholder page. */
  privacyHref?: string;
  /** One line, English, for the studio index. */
  line: string;
  kind: string;
  status: string;
  /** Mark shown in the index: an image path. */
  mark: string;
}

/** Every product the studio publishes, in the order the index lists them. */
export const studioApps: StudioApp[] = [
  {
    id: "momentback",
    name: "MomentBack",
    href: "/momentback/",
    privacyHref: "/momentback/privacy/",
    line: "A replay camera that keeps the last moments, so you save what already happened.",
    kind: "Camera · Android",
    status: "On Google Play",
    mark: "/momentback/mark.svg",
  },
  {
    id: "vergi-hesabim",
    name: "Vergi Hesabım",
    href: "/vergi-hesabim/",
    privacyHref: "/vergi-hesabim/privacy/",
    line: "Salary, VAT, vehicle tax and title-deed fees for Türkiye, worked out on your phone.",
    kind: "Finance · Android · Turkish",
    status: "On Google Play",
    mark: "/vergi-hesabim/icon-64.png",
  },
  {
    id: "999kb",
    name: "999KB",
    href: "/999kb/",
    privacyHref: "/999kb/privacy/",
    line: "One hundred games in an app smaller than one megabyte. Offline, no ads.",
    kind: "Games · Android",
    status: "On Google Play",
    mark: "/999kb/icon-192.png",
  },
  {
    id: "jutsu",
    name: "Jutsu",
    href: "/jutsu/",
    privacyHref: "/jutsu/privacy/",
    line: "Make hand signs at the camera and watch the effect fire on screen.",
    kind: "Entertainment · Android",
    status: "On Google Play",
    mark: "/jutsu/icon-64.png",
  },
  {
    id: "mergekin",
    name: "Mergekin: Rune Legion",
    href: "/mergekin/",
    privacyHref: "/mergekin/privacy/",
    line: "Place heroes, merge them stronger and hold the road across sixteen hand-built battlefields.",
    kind: "Games · Android",
    status: "On Google Play",
    mark: "/mergekin/icon-192.png",
  },
  {
    id: "zihinbaz",
    name: "Zihinbaz",
    href: "/zihinbaz/",
    privacyHref: "/zihinbaz/privacy/",
    line: "A Turkish pop-culture character guessing game. Think of someone; Puhu finds them.",
    kind: "Games · Android · Turkish",
    status: "In development",
    mark: "/zihinbaz/icon-192.png",
  },
];

export type AppLocale = "en" | "tr";

export interface PolicySection {
  id: string;
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface GlanceRow {
  what: string;
  where: string;
  /** True when the information never leaves the device. */
  local: boolean;
}

export interface AppCopy {
  htmlLang: string;
  ogLocale: string;
  skip: string;
  nav: { features: string; privacy: string; contact: string; studio: string };
  languageSwitch: { label: string; href: string; hreflang: string; lang: string };
  home: {
    title: string;
    description: string;
    heading: string;
    lede: string;
    status: string;
    factsHeading: string;
    facts: { label: string; value: string }[];
    featuresHeading: string;
    features: { heading: string; body: string }[];
    privacyHeading: string;
    privacyBody: string[];
    privacyLink: string;
    developerHeading: string;
    developer: { publisher: string; platform: string; platformValue: string; contact: string; privacy: string };
  };
  privacy: {
    title: string;
    description: string;
    heading: string;
    effectiveLabel: string;
    effectiveDate: string;
    effectiveDateIso: string;
    intro: string;
    glanceHeading: string;
    glance: GlanceRow[];
    tocHeading: string;
    sections: PolicySection[];
    footnote: string;
  };
  footer: { line: string; studioLink: string; rights: string };
}

export interface AppPage {
  id: "999kb" | "jutsu";
  name: string;
  /** `/999kb/` style base; Turkish lives under `${base}tr/`. */
  base: string;
  icon: string;
  ogImage?: { src: string; width: number; height: number; alt: string };
  themeColor: string;
  copy: Record<AppLocale, AppCopy>;
}

export const appPath = (app: AppPage, locale: AppLocale, page: "home" | "privacy") =>
  `${app.base}${locale === "tr" ? "tr/" : ""}${page === "privacy" ? "privacy/" : ""}`;

/* ------------------------------------------------------------------ 999KB */

const kb999: AppPage = {
  id: "999kb",
  name: "999KB",
  base: "/999kb/",
  icon: "/999kb/icon-192.png",
  ogImage: { src: "/999kb/og.jpg", width: 1024, height: 500, alt: "999KB: 100 games in one Android app" },
  themeColor: "#0A0C1E",
  copy: {
    en: {
      htmlLang: "en",
      ogLocale: "en_US",
      skip: "Skip to main content",
      nav: { features: "Games", privacy: "Privacy", contact: "Support", studio: "Sarper Studios" },
      languageSwitch: { label: "Türkçe", href: "/999kb/tr/", hreflang: "tr", lang: "tr" },
      home: {
        title: "999KB: 100 Games in 1, under one megabyte | Sarper Studios",
        description:
          "999KB is an Android collection of 100 offline mini games in an app smaller than one megabyte. No ads, no in-app purchases, no account, no internet permission.",
        heading: "One hundred games. Under one megabyte.",
        lede:
          "100 mini games for Android, drawn entirely in code. No image files, no sound files, no downloads after install. The whole app is smaller than one photo on your phone.",
        status: "On Google Play",
        factsHeading: "At a glance",
        facts: [
          { label: "Games", value: "100" },
          { label: "Install size", value: "< 1 MB" },
          { label: "Languages", value: "12" },
          { label: "Ads", value: "None" },
          { label: "Internet", value: "Not used" },
        ],
        featuresHeading: "What is inside",
        features: [
          {
            heading: "Find, favourite, continue",
            body:
              "Discover, a full list with search and category filters, favourites, recently played, and continue where you left off in games that support saving.",
          },
          {
            heading: "Twelve languages",
            body:
              "English, Turkish, Spanish, Portuguese, German, French, Russian, Indonesian, Japanese, Korean, Hindi and Arabic, with right-to-left menus in Arabic. Every language works offline.",
          },
          {
            heading: "Paid once, nothing after",
            body:
              "A one-time paid download. No ads, no in-app purchases, no account and no network permission: the app cannot connect to the internet.",
          },
        ],
        privacyHeading: "Your games stay on your phone.",
        privacyBody: [
          "999KB does not ask for internet access, so it cannot send anything anywhere. High scores, saves, favourites and your language and sound settings are stored on the device.",
          "If Android backup is turned on, Android may include that one settings file in your Google account backup, so your progress survives a phone change.",
        ],
        privacyLink: "Read the full privacy policy",
        developerHeading: "Developer",
        developer: {
          publisher: "Publisher",
          platform: "Platform",
          platformValue: "Android 5.0 or newer · on Google Play",
          contact: "Support",
          privacy: "Privacy",
        },
      },
      privacy: {
        title: "Privacy Policy — 999KB | Sarper Studios",
        description:
          "Privacy policy for the 999KB Android app: no internet permission, no ads, no account; game progress stays on the device.",
        heading: "Privacy Policy",
        effectiveLabel: "Effective",
        effectiveDate: "9 November 2026",
        effectiveDateIso: "2026-11-09",
        intro:
          "This policy explains how 999KB, an Android app published by Sarper Studios, handles information. The short version: the app has no internet permission, shows no ads, has no account and collects nothing about you.",
        glanceHeading: "At a glance: where is your information?",
        glance: [
          { what: "High scores, saves and favourites", where: "On your phone", local: true },
          { what: "Language and sound settings", where: "On your phone", local: true },
          { what: "Android backup of that settings file", where: "Your Google account, if backup is on", local: false },
          { what: "Purchase and download", where: "Google Play", local: false },
          { what: "Ads, analytics, tracking", where: "None", local: true },
        ],
        tocHeading: "Contents",
        sections: [
          {
            id: "collect",
            heading: "What we collect",
            paragraphs: [
              "Nothing. Sarper Studios does not receive any information from 999KB. The app does not request the Android internet permission, so it has no way to send data to us or to anyone else.",
              "The app contains no advertising SDK, no analytics, no crash reporting service and no account system.",
            ],
          },
          {
            id: "device",
            heading: "What stays on your device",
            paragraphs: [
              "To make the games work, the app stores the following in a single private settings file on your phone:",
            ],
            list: [
              "high scores and saved games in the games that support continuing",
              "your favourites and recently played games",
              "your language, sound and vibration preferences",
            ],
          },
          {
            id: "backup",
            heading: "Android backup",
            paragraphs: [
              "If you have turned on Android backup, Android can copy that one settings file to your Google account and restore it on a new phone. This is done by Android under your Google account settings, not by Sarper Studios, and we cannot see the backup. You can turn backup off in your phone's settings.",
            ],
          },
          {
            id: "permissions",
            heading: "Permissions",
            paragraphs: [
              "The only permission the app uses is vibration, for haptic feedback during play. It does not use the camera, microphone, location, contacts or storage.",
            ],
          },
          {
            id: "play",
            heading: "Google Play",
            paragraphs: [
              "999KB is sold as a one-time paid download through Google Play. Payment and download are handled by Google under Google's own privacy policy; Sarper Studios does not receive your payment details.",
            ],
          },
          {
            id: "delete",
            heading: "Deleting your data",
            paragraphs: [
              "Uninstalling the app, or clearing its storage in Android settings, deletes everything it stored on your phone. A copy in your Android backup is managed from your Google account.",
            ],
          },
          {
            id: "children",
            heading: "Children",
            paragraphs: [
              "Because the app collects no personal information from anyone, it collects none from children either.",
            ],
          },
          {
            id: "changes",
            heading: "Changes to this policy",
            paragraphs: [
              "If the app ever starts handling information differently, this page will be updated before that version is released, and the effective date above will change.",
            ],
          },
          {
            id: "contact",
            heading: "Contact",
            paragraphs: ["Questions about this policy can be sent to Sarper Studios:"],
          },
        ],
        footnote: "This policy applies to 999KB for Android, package com.kb999.game.",
      },
      footer: {
        line: "One hundred offline games in under one megabyte.",
        studioLink: "More from Sarper Studios",
        rights: "© 2026 Sarper Studios",
      },
    },
    tr: {
      htmlLang: "tr",
      ogLocale: "tr_TR",
      skip: "İçeriğe geç",
      nav: { features: "Oyunlar", privacy: "Gizlilik", contact: "Destek", studio: "Sarper Studios" },
      languageSwitch: { label: "English", href: "/999kb/", hreflang: "en", lang: "en" },
      home: {
        title: "999KB: Bir uygulamada 100 oyun, 1 MB altında | Sarper Studios",
        description:
          "999KB, bir megabayttan küçük bir uygulamada 100 çevrimdışı mini oyun sunan Android koleksiyonudur. Reklam, uygulama içi satın alma, hesap ve internet izni yok.",
        heading: "Yüz oyun. Bir megabaytın altında.",
        lede:
          "Android için 100 mini oyun, tamamı kodla çizilmiş. Resim dosyası yok, ses dosyası yok, kurulumdan sonra indirme yok. Uygulamanın tamamı telefonundaki tek bir fotoğraftan küçük.",
        status: "Google Play'de",
        factsHeading: "Bir bakışta",
        facts: [
          { label: "Oyun", value: "100" },
          { label: "Kurulum boyutu", value: "< 1 MB" },
          { label: "Dil", value: "12" },
          { label: "Reklam", value: "Yok" },
          { label: "İnternet", value: "Kullanılmaz" },
        ],
        featuresHeading: "İçinde ne var",
        features: [
          {
            heading: "Bul, favorile, devam et",
            body:
              "Keşfet, arama ve kategori filtreli tüm oyunlar listesi, favoriler, son oynananlar ve kayıt destekleyen oyunlarda kaldığın yerden devam.",
          },
          {
            heading: "On iki dil",
            body:
              "İngilizce, Türkçe, İspanyolca, Portekizce, Almanca, Fransızca, Rusça, Endonezce, Japonca, Korece, Hintçe ve Arapça; Arapçada menüler sağdan sola. Tüm diller internetsiz çalışır.",
          },
          {
            heading: "Bir kez öde, sonrası yok",
            body:
              "Tek seferlik ücretli indirme. Reklam, uygulama içi satın alma, hesap ve ağ izni yok: uygulama internete bağlanamaz.",
          },
        ],
        privacyHeading: "Oyunların telefonunda kalır.",
        privacyBody: [
          "999KB internet izni istemez; bu yüzden hiçbir yere bir şey gönderemez. Rekorlar, kayıtlar, favoriler, dil ve ses ayarların cihazda saklanır.",
          "Android yedeklemesi açıksa Android bu tek ayar dosyasını Google hesabındaki yedeğe ekleyebilir; böylece telefon değiştirince ilerlemen kaybolmaz.",
        ],
        privacyLink: "Gizlilik politikasının tamamını okuyun",
        developerHeading: "Geliştirici",
        developer: {
          publisher: "Yayıncı",
          platform: "Platform",
          platformValue: "Android 5.0 veya üzeri · Google Play'de",
          contact: "Destek",
          privacy: "Gizlilik",
        },
      },
      privacy: {
        title: "Gizlilik Politikası — 999KB | Sarper Studios",
        description:
          "999KB Android uygulamasının gizlilik politikası: internet izni, reklam ve hesap yok; oyun ilerlemesi cihazda kalır.",
        heading: "Gizlilik Politikası",
        effectiveLabel: "Yürürlük tarihi",
        effectiveDate: "9 Kasım 2026",
        effectiveDateIso: "2026-11-09",
        intro:
          "Bu politika, Sarper Studios tarafından yayımlanan 999KB Android uygulamasının bilgileri nasıl ele aldığını açıklar. Kısaca: uygulamanın internet izni yoktur, reklam göstermez, hesap istemez ve sizinle ilgili hiçbir bilgi toplamaz.",
        glanceHeading: "Bir bakışta: bilgileriniz nerede?",
        glance: [
          { what: "Rekorlar, kayıtlar ve favoriler", where: "Telefonunuzda", local: true },
          { what: "Dil ve ses ayarları", where: "Telefonunuzda", local: true },
          { what: "Bu ayar dosyasının Android yedeği", where: "Yedekleme açıksa Google hesabınız", local: false },
          { what: "Satın alma ve indirme", where: "Google Play", local: false },
          { what: "Reklam, analiz, takip", where: "Yok", local: true },
        ],
        tocHeading: "İçindekiler",
        sections: [
          {
            id: "toplanan",
            heading: "Ne topluyoruz",
            paragraphs: [
              "Hiçbir şey. Sarper Studios, 999KB'den hiçbir bilgi almaz. Uygulama Android internet iznini istemez; bu nedenle bize veya başka birine veri gönderemez.",
              "Uygulamada reklam SDK'sı, analiz aracı, çökme raporlama servisi veya hesap sistemi yoktur.",
            ],
          },
          {
            id: "cihazda",
            heading: "Cihazınızda kalanlar",
            paragraphs: ["Oyunların çalışması için uygulama telefonunuzdaki tek bir özel ayar dosyasında şunları saklar:"],
            list: [
              "rekorlar ve devam etmeyi destekleyen oyunlardaki kayıtlar",
              "favorileriniz ve son oynadığınız oyunlar",
              "dil, ses ve titreşim tercihleriniz",
            ],
          },
          {
            id: "yedek",
            heading: "Android yedeklemesi",
            paragraphs: [
              "Android yedeklemesini açtıysanız Android bu tek ayar dosyasını Google hesabınıza kopyalayabilir ve yeni telefonda geri yükleyebilir. Bunu Sarper Studios değil, Google hesap ayarlarınıza göre Android yapar; yedeği göremeyiz. Yedeklemeyi telefon ayarlarından kapatabilirsiniz.",
            ],
          },
          {
            id: "izinler",
            heading: "İzinler",
            paragraphs: [
              "Uygulamanın kullandığı tek izin, oyun sırasında dokunsal geri bildirim için titreşimdir. Kamera, mikrofon, konum, rehber veya depolama kullanılmaz.",
            ],
          },
          {
            id: "play",
            heading: "Google Play",
            paragraphs: [
              "999KB, Google Play üzerinden tek seferlik ücretli indirme olarak satılır. Ödeme ve indirme Google tarafından, Google'ın kendi gizlilik politikasına göre yürütülür; Sarper Studios ödeme bilgilerinizi almaz.",
            ],
          },
          {
            id: "silme",
            heading: "Verilerinizi silmek",
            paragraphs: [
              "Uygulamayı kaldırmak veya Android ayarlarından depolamasını temizlemek, telefonunuzda sakladığı her şeyi siler. Android yedeğindeki kopya Google hesabınızdan yönetilir.",
            ],
          },
          {
            id: "cocuklar",
            heading: "Çocuklar",
            paragraphs: ["Uygulama kimseden kişisel bilgi toplamadığı için çocuklardan da toplamaz."],
          },
          {
            id: "degisiklik",
            heading: "Bu politikadaki değişiklikler",
            paragraphs: [
              "Uygulama bilgileri farklı ele almaya başlarsa bu sayfa o sürüm yayımlanmadan önce güncellenir ve yukarıdaki yürürlük tarihi değişir.",
            ],
          },
          {
            id: "iletisim",
            heading: "İletişim",
            paragraphs: ["Bu politikayla ilgili sorularınızı Sarper Studios'a gönderebilirsiniz:"],
          },
        ],
        footnote: "Bu politika, Android için 999KB uygulamasına (paket com.kb999.game) uygulanır.",
      },
      footer: {
        line: "Bir megabaytın altında yüz çevrimdışı oyun.",
        studioLink: "Sarper Studios'un diğer uygulamaları",
        rights: "© 2026 Sarper Studios",
      },
    },
  },
};

/* ------------------------------------------------------------------ Jutsu */

const jutsu: AppPage = {
  id: "jutsu",
  name: "Jutsu",
  base: "/jutsu/",
  icon: "/jutsu/icon-64.png",
  themeColor: "#0E0F13",
  copy: {
    en: {
      htmlLang: "en",
      ogLocale: "en_US",
      skip: "Skip to main content",
      nav: { features: "Features", privacy: "Privacy", contact: "Contact", studio: "Sarper Studios" },
      languageSwitch: { label: "Türkçe", href: "/jutsu/tr/", hreflang: "tr", lang: "tr" },
      home: {
        title: "Jutsu — hand signs in, effects out | Sarper Studios",
        description:
          "Jutsu is an Android app that recognises hand signs through the camera in real time and fires animated effects on screen. Camera images are processed on the device.",
        heading: "Make the hand signs. The camera does the rest.",
        lede:
          "Jutsu watches your hands through the front camera, recognises a sequence of hand signs in real time, and fires an animated effect on screen when the sequence is complete. Recognition runs on your phone.",
        status: "On Google Play.",
        factsHeading: "At a glance",
        facts: [
          { label: "Techniques", value: "12" },
          { label: "Live effects", value: "11" },
          { label: "Recognition", value: "On device" },
          { label: "Price", value: "Free, with ads" },
        ],
        featuresHeading: "How it works",
        features: [
          {
            heading: "Sequences, not single poses",
            body:
              "Each technique is a short sequence of finger signs. The app tracks your hand landmarks frame by frame and follows the sequence step by step, so a technique fires only when the whole sequence is made.",
          },
          {
            heading: "Effects drawn live",
            body:
              "Fire, water, lightning, clones and more are drawn procedurally over the camera image as particles and light, reacting to where your hands and face are.",
          },
          {
            heading: "Record a clip",
            body:
              "Record a short clip of a technique, with the app's own sound, and save it to your gallery or share it. Recording only starts when you tap record and allow it.",
          },
          {
            heading: "Free, ad-supported",
            body:
              "The app is free and shows Google AdMob ads. Techniques are used within a daily allowance, and an optional rewarded ad gives you more.",
          },
        ],
        privacyHeading: "The camera image stays on your phone.",
        privacyBody: [
          "Hand, face and body recognition run on the device. Camera frames are not uploaded, stored or sent to Sarper Studios. Clips you record are saved to your phone and leave it only if you share them.",
          "Ads are provided by Google AdMob, which may use your device's advertising ID. No camera image or clip is ever part of an ad request.",
        ],
        privacyLink: "Read the full privacy policy",
        developerHeading: "Developer",
        developer: {
          publisher: "Publisher",
          platform: "Platform",
          platformValue: "Android · on Google Play",
          contact: "Contact",
          privacy: "Privacy",
        },
      },
      privacy: {
        title: "Privacy Policy — Ninja Jutsu | Sarper Studios",
        description: "Privacy policy for the Ninja Jutsu Android app: on-device camera recognition, clips on your phone, usage analytics, ads, purchases and the Google Play Data safety summary.",
        heading: "Privacy Policy",
        effectiveLabel: "Effective",
        effectiveDate: "15 December 2026",
        effectiveDateIso: "2026-12-15",
        intro: "This policy explains how Ninja Jutsu: Anime Effects (“Jutsu”), an Android app published by Sarper Studios, handles information. The app uses your camera to recognise hand signs, and that recognition happens on your phone. There is no account and no sign-in. Some technical and usage data is processed by Google services built into the app, as described below.",
        glanceHeading: "At a glance: where is your information?",
        glance: [
          { what: "Camera image and hand, face, body recognition", where: "On your phone, not stored", local: true },
          { what: "Recorded clips", where: "On your phone, until you share them", local: true },
          { what: "Settings, daily allowance and usage counters", where: "On your phone", local: true },
          { what: "Usage analytics (version 2.0 and later)", where: "Google Analytics for Firebase · random installation ID", local: false },
          { what: "Recognition diagnostics", where: "Google ML Kit · technical data, no images", local: false },
          { what: "Ads, when they are shown", where: "Google AdMob · advertising ID, IP address", local: false },
          { what: "PRO purchase", where: "Google Play", local: false },
          { what: "Camera images or clips sent to us", where: "None", local: true },
        ],
        tocHeading: "Contents",
        sections: [
          {
            id: "camera",
            heading: "Camera",
            paragraphs: [
              "Jutsu needs the camera to see your hands. Each camera frame is analysed on your phone to find hand landmarks and, for some effects, the position of your face, your body and its outline. This uses models that run on the device: MediaPipe for hands, and Google ML Kit for face detection, pose detection and selfie segmentation.",
              "Camera frames and the hand, face and body points found in them are not uploaded and are not sent to Sarper Studios, Google or anyone else. They are discarded once the effect has been drawn, unless you are recording a clip. The app does not identify who you are from your face.",
            ],
          },
          {
            id: "clips",
            heading: "Recording clips",
            paragraphs: [
              "When you record a clip, the app saves its own camera picture and effects as a video on your phone, with the app's own sound effects and music. It does not record the microphone and has no microphone permission.",
              "A new clip is kept in the app's temporary storage, where older clips are cleared automatically. It is added to your gallery only when you tap save, and it leaves your phone only if you choose to share it, through the app you pick in the share sheet.",
            ],
          },
          {
            id: "device",
            heading: "What stays on your device",
            paragraphs: [
              "The app keeps the following on your phone so it works the way you left it. If Android backup is turned on, your phone may include these settings in the backup of your own Google account.",
            ],
            list: [
              "your settings, language and whether you have completed the introduction",
              "your sound, music, vibration and effect preferences",
              "your daily technique allowance and whether PRO is unlocked",
              "counters such as how many techniques you have completed, used to decide when to ask for a review",
            ],
          },
          {
            id: "analytics",
            heading: "Usage analytics",
            paragraphs: [
              "From version 2.0, the app uses Google Analytics for Firebase to understand which features are used and where things go wrong. It collects:",
            ],
            list: [
              "app activity: opening the app, sessions, the techniques you select and play, guides opened, whether the camera permission was granted, recording, saving or starting to share a clip, use of the daily allowance, rewarded ads and the review card",
              "purchases: opening the PRO screen, starting, completing, cancelling or restoring a purchase, with product and price information, and whether you use the free or PRO version",
              "technical data: device model, Android version, app version, language, and an approximate location such as country or city, derived from the IP address",
              "a random ID created for this installation; it is not your name, email or phone number",
            ],
          },
          {
            id: "analytics-limits",
            heading: "Limits on analytics",
            paragraphs: [
              "Analytics never receives camera images, clips, or hand, face or body points. Advertising storage and ad personalisation are switched off in Analytics.",
              "Event data linked to an installation ID is kept for no more than 14 months. Reports that only contain totals may be kept longer. The app does not currently have a switch for turning analytics off; uninstalling the app stops it.",
            ],
          },
          {
            id: "diagnostics",
            heading: "Recognition diagnostics",
            paragraphs: [
              "Google ML Kit recognises faces and bodies on your phone, but it sends Google technical data about how it is running: device and app information, an installation ID, speed measurements, image format and size, and error codes. Google uses this for diagnostics and usage analytics. The images themselves and the recognition results are not sent.",
            ],
          },
          {
            id: "ads",
            heading: "Advertising",
            paragraphs: [
              "The free version can offer rewarded ads from Google AdMob, which you choose to watch for extra uses. Ads are not active in every version of the app; when they are switched off, the ad service is not started and no ad is requested.",
              "When ads are active, the Google Mobile Ads SDK collects and shares with Google your IP address (which can be used to estimate your general location), advertising ID and other device identifiers, interactions with the app and ads, and diagnostic data such as crash and performance information. This is used for advertising, analytics and fraud prevention, and may be used to personalise ads.",
              "No camera image, recognition result or recorded clip is ever part of an ad request. You can reset or delete your advertising ID, or opt out of ad personalisation, in your phone's Google or Privacy settings.",
            ],
          },
          {
            id: "purchases",
            heading: "PRO purchase and reviews",
            paragraphs: [
              "PRO is a one-time purchase handled by Google Play. Google processes your payment; Sarper Studios never sees your card or bank details. The app only receives the purchase result so that it can unlock or restore PRO.",
              "If you rate or review the app, you do it on Google Play under Google's terms. The app does not know whether you left a review or what you wrote.",
            ],
          },
          {
            id: "data-safety",
            heading: "Google Play Data safety summary",
            paragraphs: [
              "This is how the sections above map to the data types on Google Play. “Shared” applies to ads; Google processes analytics and recognition diagnostics on our behalf. All of this data is encrypted in transit.",
            ],
            list: [
              "Approximate location (from the IP address): collected for analytics and ads; shared when ads are active",
              "App interactions: collected for analytics and ads; shared when ads are active",
              "Purchase history: collected for analytics; not shared",
              "Crash logs: collected and shared only when ads are active",
              "Diagnostics: collected for analytics and ads; shared when ads are active",
              "Device or other IDs (installation ID, advertising ID): collected for analytics, ads and fraud prevention; shared when ads are active",
              "Photos and videos, audio, name, email, contacts, precise location: not collected",
            ],
          },
          {
            id: "google",
            heading: "How Google handles this data",
            paragraphs: [
              "Google processes the data above on its own servers, which may be outside your country, under the Google Privacy Policy at policies.google.com/privacy. How Google uses data from apps is explained at policies.google.com/technologies/partner-sites.",
            ],
          },
          {
            id: "share",
            heading: "What we do not do",
            paragraphs: [
              "Sarper Studios does not run its own servers for this app, does not collect your camera images or clips, does not create an account for you and does not sell your information.",
            ],
          },
          {
            id: "delete",
            heading: "Deleting your data",
            paragraphs: [
              "Uninstalling the app, or clearing its storage in Android settings, deletes its settings, allowance, counters, installation ID and any clips still in its temporary storage. Clips you saved to your gallery stay there until you delete them, like any other video.",
              "Analytics data already collected is not linked to your name or email and is deleted when the period above ends. You can write to us with any question or request about your data, including your rights under the laws of your country.",
            ],
          },
          {
            id: "children",
            heading: "Children",
            paragraphs: [
              "Jutsu is not directed at children under 13. If you believe a child has used the app in a way that concerns you, contact us at the address below.",
            ],
          },
          {
            id: "changes",
            heading: "Changes to this policy",
            paragraphs: [
              "If the app starts handling information differently, this page will be updated before that version is released, and the effective date above will change.",
            ],
          },
          {
            id: "contact",
            heading: "Contact",
            paragraphs: [
              "Questions about this policy can be sent to Sarper Studios:",
            ],
          },
        ],
        footnote: "This policy applies to the Ninja Jutsu: Anime Effects app for Android published by Sarper Studios.",
      },
      footer: {
        line: "Hand signs at the camera, effects on the screen.",
        studioLink: "More from Sarper Studios",
        rights: "© 2026 Sarper Studios",
      },
    },
    tr: {
      htmlLang: "tr",
      ogLocale: "tr_TR",
      skip: "İçeriğe geç",
      nav: { features: "Özellikler", privacy: "Gizlilik", contact: "İletişim", studio: "Sarper Studios" },
      languageSwitch: { label: "English", href: "/jutsu/", hreflang: "en", lang: "en" },
      home: {
        title: "Jutsu — el işaretini yap, efekti izle | Sarper Studios",
        description:
          "Jutsu, kamerayla el işaretlerini gerçek zamanlı tanıyıp ekranda animasyonlu efektler tetikleyen bir Android uygulamasıdır. Kamera görüntüsü cihazda işlenir.",
        heading: "El işaretlerini yap. Gerisini kamera halleder.",
        lede:
          "Jutsu, ön kamerayla ellerini izler, el işaretlerinden oluşan bir diziyi gerçek zamanlı tanır ve dizi tamamlanınca ekranda animasyonlu bir efekt tetikler. Tanıma telefonunda yapılır.",
        status: "Google Play'de.",
        factsHeading: "Bir bakışta",
        facts: [
          { label: "Teknik", value: "12" },
          { label: "Canlı efekt", value: "11" },
          { label: "Tanıma", value: "Cihazda" },
          { label: "Fiyat", value: "Ücretsiz, reklamlı" },
        ],
        featuresHeading: "Nasıl çalışır",
        features: [
          {
            heading: "Tek poz değil, dizi",
            body:
              "Her teknik kısa bir parmak işaretleri dizisidir. Uygulama el noktalarını kare kare izler ve diziyi adım adım takip eder; teknik yalnızca dizinin tamamı yapıldığında tetiklenir.",
          },
          {
            heading: "Canlı çizilen efektler",
            body:
              "Ateş, su, yıldırım, klonlar ve daha fazlası, kamera görüntüsünün üzerine parçacık ve ışık olarak anlık çizilir; ellerinin ve yüzünün konumuna tepki verir.",
          },
          {
            heading: "Klip kaydet",
            body:
              "Bir tekniğin kısa klibini uygulamanın kendi sesiyle kaydet, galerine kaydet ya da paylaş. Kayıt yalnızca sen kayda basıp izin verdiğinde başlar.",
          },
          {
            heading: "Ücretsiz, reklamlı",
            body:
              "Uygulama ücretsizdir ve Google AdMob reklamları gösterir. Teknikler günlük hak içinde kullanılır; isteğe bağlı ödüllü reklam ek hak verir.",
          },
        ],
        privacyHeading: "Kamera görüntüsü telefonunda kalır.",
        privacyBody: [
          "El, yüz ve beden tanıma cihazda çalışır. Kamera kareleri yüklenmez, saklanmaz ve Sarper Studios'a gönderilmez. Kaydettiğin klipler telefonuna kaydedilir ve yalnızca sen paylaşırsan çıkar.",
          "Reklamlar Google AdMob tarafından sunulur ve cihazının reklam kimliğini kullanabilir. Hiçbir kamera görüntüsü veya klip reklam isteğine eklenmez.",
        ],
        privacyLink: "Gizlilik politikasının tamamını okuyun",
        developerHeading: "Geliştirici",
        developer: {
          publisher: "Yayıncı",
          platform: "Platform",
          platformValue: "Android · Google Play'de",
          contact: "İletişim",
          privacy: "Gizlilik",
        },
      },
      privacy: {
        title: "Gizlilik Politikası — Ninja Jutsu | Sarper Studios",
        description: "Ninja Jutsu Android uygulamasının gizlilik politikası: cihazda kamera tanıma, telefondaki klipler, kullanım analitiği, reklamlar, satın alma ve Google Play Veri güvenliği özeti.",
        heading: "Gizlilik Politikası",
        effectiveLabel: "Yürürlük tarihi",
        effectiveDate: "15 Aralık 2026",
        effectiveDateIso: "2026-12-15",
        intro: "Bu politika, Sarper Studios tarafından yayımlanan Ninja Jutsu: Anime Effects (“Jutsu”) Android uygulamasının bilgileri nasıl ele aldığını açıklar. Uygulama el işaretlerini tanımak için kameranızı kullanır ve bu tanıma telefonunuzda yapılır. Hesap veya giriş yoktur. Bazı teknik veriler ve kullanım verileri, aşağıda anlatıldığı gibi uygulamadaki Google hizmetleri tarafından işlenir.",
        glanceHeading: "Bir bakışta: bilgileriniz nerede?",
        glance: [
          { what: "Kamera görüntüsü ve el, yüz, beden tanıma", where: "Telefonunuzda, saklanmaz", local: true },
          { what: "Kaydedilen klipler", where: "Siz paylaşana kadar telefonunuzda", local: true },
          { what: "Ayarlar, günlük hak ve kullanım sayaçları", where: "Telefonunuzda", local: true },
          { what: "Kullanım analitiği (2.0 ve sonrası)", where: "Google Analytics for Firebase · rastgele kurulum kimliği", local: false },
          { what: "Tanıma tanılama verileri", where: "Google ML Kit · teknik veri, görüntü yok", local: false },
          { what: "Gösterildiğinde reklamlar", where: "Google AdMob · reklam kimliği, IP adresi", local: false },
          { what: "PRO satın alma", where: "Google Play", local: false },
          { what: "Bize gönderilen kamera görüntüsü veya klip", where: "Yok", local: true },
        ],
        tocHeading: "İçindekiler",
        sections: [
          {
            id: "kamera",
            heading: "Kamera",
            paragraphs: [
              "Jutsu'nun ellerinizi görmesi için kamera gerekir. Her kamera karesi telefonunuzda analiz edilir: el noktaları ve bazı efektler için yüzünüzün, bedeninizin ve beden hattınızın konumu bulunur. Bunun için cihazda çalışan modeller kullanılır: eller için MediaPipe; yüz algılama, poz algılama ve selfie segmentasyonu için Google ML Kit.",
              "Kamera kareleri ve bunlarda bulunan el, yüz ve beden noktaları yüklenmez; Sarper Studios'a, Google'a veya başka birine gönderilmez. Klip kaydetmiyorsanız efekt çizildikten sonra silinir. Uygulama yüzünüzden kim olduğunuzu belirlemez.",
            ],
          },
          {
            id: "klipler",
            heading: "Klip kaydı",
            paragraphs: [
              "Klip kaydettiğinizde uygulama kendi kamera görüntüsünü ve efektlerini, kendi ses efektleri ve müziğiyle birlikte telefonunuzda videoya dönüştürür. Mikrofonu kaydetmez ve mikrofon izni yoktur.",
              "Yeni klip, eski kliplerin otomatik temizlendiği geçici uygulama alanında tutulur. Galerinize yalnızca kaydet düğmesine bastığınızda eklenir. Telefonunuzdan yalnızca siz paylaşmayı seçerseniz, paylaşım menüsünde seçtiğiniz uygulama üzerinden çıkar.",
            ],
          },
          {
            id: "cihazda",
            heading: "Cihazınızda kalanlar",
            paragraphs: [
              "Uygulama, bıraktığınız gibi çalışması için şunları telefonunuzda tutar. Android yedekleme açıksa telefonunuz bu ayarları kendi Google hesabınızın yedeğine ekleyebilir.",
            ],
            list: [
              "ayarlarınız, diliniz ve tanıtımı tamamlayıp tamamlamadığınız",
              "ses, müzik, titreşim ve efekt tercihleriniz",
              "günlük teknik hakkınız ve PRO'nun açık olup olmadığı",
              "ne zaman değerlendirme isteneceğine karar vermek için tamamladığınız teknik sayısı gibi sayaçlar",
            ],
          },
          {
            id: "analitik",
            heading: "Kullanım analitiği",
            paragraphs: [
              "Uygulama 2.0 sürümünden itibaren hangi özelliklerin kullanıldığını ve nerede sorun çıktığını anlamak için Google Analytics for Firebase kullanır. Toplanan veriler:",
            ],
            list: [
              "uygulama etkinliği: uygulamanın açılması, oturumlar, seçtiğiniz ve oynattığınız teknikler, açılan rehberler, kamera izninin verilip verilmediği, klip kaydetme veya paylaşmayı başlatma, günlük hak kullanımı, ödüllü reklamlar ve değerlendirme kartı",
              "satın alma: PRO ekranının açılması, satın almanın başlatılması, tamamlanması, iptali veya geri yüklenmesi, ürün ve fiyat bilgisi, ücretsiz ya da PRO sürümü kullandığınız",
              "teknik veriler: cihaz modeli, Android sürümü, uygulama sürümü, dil ve IP adresinden türetilen ülke veya şehir gibi yaklaşık konum",
              "bu kurulum için oluşturulan rastgele bir kimlik; adınız, e-postanız veya telefon numaranız değildir",
            ],
          },
          {
            id: "analitik-sinirlari",
            heading: "Analitiğin sınırları",
            paragraphs: [
              "Kamera görüntüleri, klipler ve el, yüz veya beden noktaları analitiğe hiçbir zaman gönderilmez. Analitikte reklam depolaması ve reklam kişiselleştirme kapalıdır.",
              "Kurulum kimliğine bağlı olay verileri en fazla 14 ay saklanır. Yalnızca toplam sayıları içeren raporlar daha uzun tutulabilir. Uygulamada şu anda analitiği kapatan bir ayar yoktur; uygulamayı kaldırmak toplamayı durdurur.",
            ],
          },
          {
            id: "tanilama",
            heading: "Tanıma tanılama verileri",
            paragraphs: [
              "Google ML Kit yüz ve beden tanımayı telefonunuzda yapar, ancak nasıl çalıştığına dair teknik verileri Google'a gönderir: cihaz ve uygulama bilgisi, kurulum kimliği, hız ölçümleri, görüntü biçimi ve boyutu, hata kodları. Google bunları tanılama ve kullanım analizi için kullanır. Görüntülerin kendisi ve tanıma sonuçları gönderilmez.",
            ],
          },
          {
            id: "reklam",
            heading: "Reklam",
            paragraphs: [
              "Ücretsiz sürüm, ek kullanım hakkı için izlemeyi sizin seçtiğiniz Google AdMob ödüllü reklamları sunabilir. Reklamlar uygulamanın her sürümünde etkin değildir; kapalıyken reklam hizmeti başlatılmaz ve reklam istenmez.",
              "Reklamlar etkinken Google Mobile Ads SDK'sı IP adresinizi (genel konumunuzu tahmin etmek için kullanılabilir), reklam kimliğinizi ve diğer cihaz kimliklerini, uygulama ve reklam etkileşimlerinizi, çökme ve performans gibi tanılama verilerini toplar ve Google ile paylaşır. Bunlar reklam, analiz ve sahtekârlığı önleme amacıyla kullanılır; reklamları kişiselleştirmek için de kullanılabilir.",
              "Hiçbir kamera görüntüsü, tanıma sonucu veya kaydedilen klip reklam isteğine eklenmez. Reklam kimliğinizi telefonunuzun Google veya Gizlilik ayarlarından sıfırlayabilir, silebilir ya da reklam kişiselleştirmesini kapatabilirsiniz.",
            ],
          },
          {
            id: "satin-alma",
            heading: "PRO satın alma ve değerlendirme",
            paragraphs: [
              "PRO, Google Play üzerinden yapılan tek seferlik bir satın almadır. Ödemenizi Google işler; Sarper Studios kart veya banka bilgilerinizi görmez. Uygulama yalnızca PRO'yu açmak veya geri yüklemek için satın alma sonucunu alır.",
              "Uygulamaya puan veya yorum verirseniz bunu Google Play'de, Google'ın koşullarıyla yaparsınız. Uygulama yorum yapıp yapmadığınızı veya ne yazdığınızı bilmez.",
            ],
          },
          {
            id: "veri-guvenligi",
            heading: "Google Play Veri güvenliği özeti",
            paragraphs: [
              "Yukarıdaki bölümlerin Google Play'deki veri türlerine karşılığı budur. “Paylaşılır” ifadesi reklamlar için geçerlidir; analitik ve tanıma tanılama verilerini Google bizim adımıza işler. Bu verilerin tamamı aktarım sırasında şifrelenir.",
            ],
            list: [
              "Yaklaşık konum (IP adresinden): analiz ve reklam için toplanır; reklamlar etkinken paylaşılır",
              "Uygulama etkileşimleri: analiz ve reklam için toplanır; reklamlar etkinken paylaşılır",
              "Satın alma geçmişi: analiz için toplanır; paylaşılmaz",
              "Kilitlenme günlükleri: yalnızca reklamlar etkinken toplanır ve paylaşılır",
              "Tanılama: analiz ve reklam için toplanır; reklamlar etkinken paylaşılır",
              "Cihaz kimliği veya diğer kimlikler (kurulum kimliği, reklam kimliği): analiz, reklam ve sahtekârlığı önleme için toplanır; reklamlar etkinken paylaşılır",
              "Fotoğraf ve video, ses, ad, e-posta, kişiler, kesin konum: toplanmaz",
            ],
          },
          {
            id: "google",
            heading: "Google bu verileri nasıl işler",
            paragraphs: [
              "Google yukarıdaki verileri, ülkenizin dışında da bulunabilen kendi sunucularında, policies.google.com/privacy adresindeki Google Gizlilik Politikası'na göre işler. Google'ın uygulamalardan gelen verileri nasıl kullandığı policies.google.com/technologies/partner-sites adresinde açıklanır.",
            ],
          },
          {
            id: "yapmadiklarimiz",
            heading: "Yapmadıklarımız",
            paragraphs: [
              "Sarper Studios bu uygulama için kendi sunucusunu çalıştırmaz, kamera görüntülerinizi veya kliplerinizi toplamaz, sizin için hesap açmaz ve bilgilerinizi satmaz.",
            ],
          },
          {
            id: "silme",
            heading: "Verilerinizi silmek",
            paragraphs: [
              "Uygulamayı kaldırmak veya Android ayarlarından depolamasını temizlemek ayarları, günlük hakkı, sayaçları, kurulum kimliğini ve geçici alandaki klipleri siler. Galerinize kaydettiğiniz klipler, diğer videolar gibi siz silene kadar orada kalır.",
              "Daha önce toplanmış analitik verileri adınıza veya e-postanıza bağlı değildir ve yukarıdaki süre dolduğunda silinir. Verilerinizle ilgili her soru ve talep için, ülkenizin yasalarından doğan haklarınız dahil, bize yazabilirsiniz.",
            ],
          },
          {
            id: "cocuklar",
            heading: "Çocuklar",
            paragraphs: [
              "Jutsu 13 yaşın altındaki çocuklara yönelik değildir. Bir çocuğun uygulamayı sizi endişelendiren bir şekilde kullandığını düşünüyorsanız aşağıdaki adresten bize ulaşın.",
            ],
          },
          {
            id: "degisiklik",
            heading: "Bu politikadaki değişiklikler",
            paragraphs: [
              "Uygulama bilgileri farklı ele almaya başlarsa bu sayfa o sürüm yayımlanmadan önce güncellenir ve yukarıdaki yürürlük tarihi değişir.",
            ],
          },
          {
            id: "iletisim",
            heading: "İletişim",
            paragraphs: [
              "Bu politikayla ilgili sorularınızı Sarper Studios'a gönderebilirsiniz:",
            ],
          },
        ],
        footnote: "Bu politika, Sarper Studios tarafından yayımlanan Android için Ninja Jutsu: Anime Effects uygulamasına uygulanır.",
      },
      footer: {
        line: "Kameraya el işareti, ekrana efekt.",
        studioLink: "Sarper Studios'un diğer uygulamaları",
        rights: "© 2026 Sarper Studios",
      },
    },
  },
};

export const appPages = { "999kb": kb999, jutsu } as const;
