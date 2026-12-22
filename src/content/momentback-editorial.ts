/**
 * MomentBack Organic Growth — Wave 1 Editorial Content (8 pages: 4 EN + 4 TR).
 *
 * Honesty & technical accuracy rules (aligned with ASO v3 & ReplayCamera source):
 * - Camera must be open/armed before the moment; footage prior to arming cannot be recovered.
 * - SAVE keeps the chosen pre-roll (15s/30s free; 60s/120s one-time Pro) counted back from the
 *   instant SAVE is tapped, and recording continues until STOP.
 * - Camera-screen STOP finishes one MP4 in Movies/MomentBack and starts a fresh rolling buffer.
 * - Notification STOP turns capture completely off (reopen MomentBack to arm again).
 * - Notification QUICK SAVE saves while using another app or with the screen locked.
 * - No fabricated battery minutes/percentages, no fake stats/reviews, no brand affiliation with GoPro/NVIDIA.
 * - Generated illustrations and Miller Moments frames are explicitly labeled.
 */

export type EditorialLocale = "en" | "tr";
export type EditorialPairId = "replay-cam" | "save-last-30s" | "fishing" | "pets";
export type EditorialSlug =
  | "replay-cam-en"
  | "replay-cam-tr"
  | "save-last-30s-en"
  | "save-last-30s-tr"
  | "fishing-en"
  | "fishing-tr"
  | "pets-en"
  | "pets-tr";

export interface EditorialBullet {
  lead: string;
  body: string;
}

export interface EditorialDiagram {
  aria: string;
  kicker: string;
  sub: string;
  tDiscarded: string;
  tOverwritten: string;
  tHeld: string;
  tMomentInside: string;
  tMoment: string;
  tAfterSave: string;
  tKeepsRolling: string;
  btnSave: string;
  btnStop: string;
  tFresh: string;
  tBuffer: string;
  tOutput: string;
  caption: string;
}

export interface EditorialSection {
  id: string;
  tocLabel: string;
  heading: string;
  paragraphs: string[];
  bullets?: EditorialBullet[];
  steps?: EditorialBullet[];
  diagram?: EditorialDiagram;
  table?: { headers: string[]; rows: string[][] };
  showScreens?: {
    provenance: string;
    items: { file: "hold" | "save" | "keep"; title: string; body: string; alt: string }[];
  };
  showRealVideo?: {
    eyebrow: string;
    heading: string;
    body: string;
    aria: string;
  };
  millerStory?: {
    aria: string;
    tag: string;
    heading: string;
    body: string;
    disclaimer: string;
    missAlt: string;
    catchAlt: string;
  };
  callout?: {
    title: string;
    paragraphs?: string[];
    bullets?: EditorialBullet[];
  };
  references?: {
    title: string;
    items: { label: string; url: string; note: string }[];
  };
}

export interface EditorialPage {
  slug: EditorialSlug;
  pairId: EditorialPairId;
  locale: EditorialLocale;
  category: "guide" | "use";
  path: string;
  campaignKey: string;
  publishedDate: string;
  publishedLabel: string;
  title: string;
  description: string;
  ogImage: string;
  ogAlt: string;
  eyebrow: string;
  h1: string;
  lede: string;
  intro: string;
  metaLine: string;
  cardTitle: string;
  cardSummary: string;
  breadcrumbs: { label: string; href: string }[];
  heroVisual: {
    src: string;
    srcset?: string;
    width: number;
    height: number;
    alt: string;
    caption: string;
  };
  factsAria: string;
  facts: { label: string; value: string }[];
  sections: EditorialSection[];
  faqEyebrow: string;
  faqHeading: string;
  faq: { q: string; a: string }[];
}

const W = "/momentback/web2";

export const editorialPages: EditorialPage[] = [
  /* =========================================================================
   * 1A. GUIDE — EN: How to Save the Last 30 Seconds of Video on Android
   * ========================================================================= */
  {
    slug: "save-last-30s-en",
    pairId: "save-last-30s",
    locale: "en",
    category: "guide",
    path: "/momentback/guides/save-last-30-seconds-android/",
    campaignKey: "web_guide_save30s_en",
    publishedDate: "2026-12-04",
    publishedLabel: "4 Dec 2026",
    title: "How to Save the Last 30 Seconds of Video on Android",
    description:
      "How pre-record and instant replay cameras save the last 30 seconds on Android after a moment happens, how rolling buffers work, and what their limits are.",
    ogImage: `${W}/og-save30s.jpg`,
    ogAlt: "Guide: How to save the last 30 seconds of video on Android with MomentBack",
    eyebrow: "Android Replay Guide",
    h1: "How to save the last 30 seconds of video on Android",
    lede: "Why normal cameras miss sudden moments, how a rolling video buffer solves it, and the honest trade-offs to know first.",
    intro:
      "Most unpredictable moments finish before you can unlock your phone and tap record. On Android, a rolling-buffer replay camera keeps a temporary window of recent footage while the camera is armed, so tapping SAVE after something happens keeps the seconds leading up to it—without filling your Gallery with hours of empty video.",
    metaLine: "Android 10+ · No account or cloud",
    cardTitle: "How to Save the Last 30 Seconds of Video on Android",
    cardSummary:
      "Compare standard cameras, dashcam workarounds, GoPro HindSight, and Android rolling-buffer replay apps.",
    breadcrumbs: [
      { label: "MomentBack", href: "/momentback/" },
      { label: "Last 30s Guide", href: "/momentback/guides/save-last-30-seconds-android/" },
    ],
    heroVisual: {
      src: `${W}/kf/k4-1536.webp`,
      srcset: `${W}/kf/k4-800.webp 800w, ${W}/kf/k4-1536.webp 1536w`,
      width: 1536,
      height: 1024,
      alt: "Illustrated kingfisher lifting off a river with a fish, representing a split-second moment captured by a rolling video buffer.",
      caption: "Generated illustration used in the MomentBack website demo—not footage from the app.",
    },
    factsAria: "Quick technical summary",
    facts: [
      { label: "Requirement", value: "Camera must be armed before the moment" },
      { label: "Free replay window", value: "15 s and 30 s (720p30 / 1080p30)" },
      { label: "One-time Pro", value: "60 s and 120 s · 1080p60 / 4K30*" },
      { label: "Storage & Privacy", value: "On-device MP4 · 0 ads, 0 uploads" },
    ],
    sections: [
      {
        id: "how-it-works",
        tocLabel: "How a rolling video buffer works",
        heading: "How a rolling video buffer saves what already happened",
        paragraphs: [
          "No camera app can travel back in time before it was opened. Instead, an instant replay camera works like a continuous short-term loop inside the app’s private storage. Once you open the camera and arm capture, it holds only the last 15 or 30 seconds (or 60 to 120 seconds with Pro) and continuously replaces older frames as new ones arrive.",
          "Because older footage is overwritten automatically, nothing touches your phone’s Gallery until you decide a moment is worth keeping. When something happens, you tap SAVE. MomentBack counts your chosen replay window back from the exact instant you tapped SAVE, seals those preceding seconds into the start of your clip, and keeps recording forward until you tap STOP.",
        ],
        diagram: {
          aria: "Rolling video buffer timeline showing overwritten footage, the held 30-second window containing the moment, tapping SAVE, recording until STOP, and a single MP4 output.",
          kicker: "Rolling buffer timeline",
          sub: "Counted back from SAVE · One continuous MP4",
          tDiscarded: "Older seconds",
          tOverwritten: "Overwritten",
          tHeld: "HELD WINDOW (e.g. 30s)",
          tMomentInside: "Moment happens here",
          tMoment: "Moment",
          tAfterSave: "AFTER SAVE",
          tKeepsRolling: "Recording continues",
          btnSave: "SAVE",
          btnStop: "STOP",
          tFresh: "FRESH",
          tBuffer: "buffer",
          tOutput: "Saved output: one MP4 in Movies/MomentBack",
          caption:
            "For a full 30-second pre-roll, capture must have been armed for at least 30 seconds before you tap SAVE. Anything before capture started cannot be recovered.",
        },
      },
      {
        id: "options",
        tocLabel: "Comparing Android options",
        heading: "Four ways people try to save past moments (and where each fits)",
        paragraphs: [
          "If you have ever used PC GPU replay tools such as NVIDIA ShadowPlay or an action camera with GoPro HindSight, you already know the functional idea: keep a rolling buffer and save retroactively. On an Android phone, there are four practical options, each designed for a different job.",
        ],
        table: {
          headers: ["Approach", "How it works", "Strengths", "Key trade-offs"],
          rows: [
            [
              "Standard Android camera",
              "Starts recording only after you press the shutter button.",
              "Built in; zero extra battery while idle.",
              "Always misses the opening seconds of sudden events, or forces long empty recordings.",
            ],
            [
              "Dashcam loop app",
              "Writes continuous multi-minute driving chunks and locks segments on impact.",
              "Purpose-built for windshields and driving loops.",
              "Cluttered for handheld use; often manages large multi-minute files rather than quick 15–30 s clips.",
            ],
            [
              "Action camera (e.g., GoPro HindSight)",
              "Dedicated rugged camera with a built-in pre-record buffer.",
              "Waterproof hardware and mounts built for extreme conditions.",
              "Requires carrying and charging separate hardware. (Functional comparison only; MomentBack is independent and unaffiliated.)",
            ],
            [
              "Dedicated Android replay camera (MomentBack)",
              "Holds a temporary rolling 15–30 s buffer free (60–120 s Pro) in private phone storage; writes a permanent MP4 only on SAVE.",
              "Uses the phone you already carry; no ads, no account, no cloud upload; quick notification controls.",
              "Camera and encoder stay active while armed, which uses battery and may warm the phone.",
            ],
          ],
        },
        references: {
          title: "Official documentation referenced",
          items: [
            {
              label: "GoPro Support — HindSight Information",
              url: "https://community.gopro.com/s/article/HindSight-Information",
              note: "Official GoPro documentation on pre-record video buffering (independent comparison; no affiliation).",
            },
            {
              label: "NVIDIA App — ShadowPlay & Instant Replay",
              url: "https://www.nvidia.com/en-us/software/nvidia-app/",
              note: "Official NVIDIA page for PC GPU Instant Replay recording (independent comparison; no affiliation).",
            },
          ],
        },
      },
      {
        id: "step-by-step",
        tocLabel: "Step-by-step on Android",
        heading: "Step-by-step: saving the last 30 seconds with MomentBack",
        paragraphs: [
          "Once MomentBack is installed on Android 10 or later, the workflow follows four simple steps with no editor or timeline scrubbing:",
        ],
        steps: [
          {
            lead: "Open MomentBack before the action begins.",
            body: "Choose 15 s or 30 s (free) or 60 s / 120 s (Pro), plus 720p30 or 1080p30 (or 1080p60 / 4K30 on compatible cameras with Pro). Wait until the camera shows READY and your temporary rolling buffer fills.",
          },
          {
            lead: "Watch normally while temporary buffering stays armed.",
            body: "Use front or rear camera, tap to focus, or pinch to zoom. Audio recording is optional—when Record audio is off, the microphone is never opened. Once armed from the camera screen, temporary buffering continues in private app storage even if you switch apps or lock the screen; no permanent MP4 is written yet.",
          },
          {
            lead: "Tap SAVE right after the moment happens.",
            body: "MomentBack seals the preceding seconds counted back from your tap into a permanent MP4 clip and continues recording forward so the aftermath is not cut off. If your screen is locked or you are in another app, tap QUICK SAVE in the capture notification.",
          },
          {
            lead: "Tap STOP when the moment is over.",
            body: "Tapping STOP on the camera screen finishes the permanent MP4 in Movies/MomentBack and immediately starts a fresh temporary rolling buffer. Tapping STOP in the notification turns capture completely off—it will not restart until you open the app again.",
          },
        ],
        showScreens: {
          provenance:
            "Interface captured from MomentBack on a Samsung Galaxy M21. The illustrated kingfisher scene is placed in the viewfinder and newest clip thumbnail; the Hold screen shows Pro replay lengths.",
          items: [
            {
              file: "hold",
              title: "1. Hold",
              body: "READY · 30s holds the rolling window privately. Nothing enters your Gallery.",
              alt: "MomentBack Hold screen showing READY 30s, replay length selector, and orange SAVE button.",
            },
            {
              file: "save",
              title: "2. Save",
              body: "Last 30 seconds kept; recording continues until you tap the camera STOP button.",
              alt: "MomentBack Save screen after tapping SAVE showing CLIP timer and round STOP button.",
            },
            {
              file: "keep",
              title: "3. Keep",
              body: "One complete MP4 saved to Movies/MomentBack, ready to play, share, or delete.",
              alt: "MomentBack Clips sheet displaying the newly saved MP4 clip with share and delete actions.",
            },
          ],
        },
        showRealVideo: {
          eyebrow: "Unedited screen recording",
          heading: "Real device flow, start to finish",
          body: "Captured on 17 November 2026 on an earlier build of MomentBack: the buffer fills, SAVE keeps the last 15 seconds, recording continues, STOP writes a 0:19 MP4, and the clip plays back from Clips. Trimmed and cropped to the screen only.",
          aria: "Unedited screen recording of MomentBack showing buffer fill, SAVE, continued recording, STOP, and clip playback.",
        },
      },
      {
        id: "limits",
        tocLabel: "Honest limits & trade-offs",
        heading: "Honest limits to know before you install",
        paragraphs: [
          "A rolling video buffer is genuinely useful when you understand how Android cameras work—and frustrating if you expect magic. Keep these technical limits in mind:",
        ],
        callout: {
          title: "What a pre-record camera can and cannot do",
          bullets: [
            {
              lead: "Cannot recover before arming:",
              body: "If you open MomentBack after the moment already happened, that footage is gone. For a full 30-second pre-roll, capture must have been armed for at least 30 seconds.",
            },
            {
              lead: "Battery and phone warmth:",
              body: "Keeping the camera sensor and hardware video encoder running consumes battery and may warm your phone. Stop capture from the notification when you are finished.",
            },
            {
              lead: "Camera STOP vs. Notification STOP:",
              body: "Camera-screen STOP ends the saved clip and keeps buffering for the next moment. Notification STOP shuts capture down completely.",
            },
            {
              lead: "Device hardware determines video modes:",
              body: "1080p60 and 4K30 (Pro) appear only when your phone’s camera and hardware encoder support them. MomentBack captures portrait phone video and is not a screen recorder, dashcam, or slow-motion editor.",
            },
          ],
        },
      },
      {
        id: "free-vs-pro",
        tocLabel: "Free vs. Pro",
        heading: "What is free—and what one-time Pro unlocks",
        paragraphs: [
          "MomentBack is free to download with no ads, no account, no cloud server, and no in-app analytics. Free includes 15- and 30-second replays at 720p30 or 1080p30, front and rear cameras, optional audio, and notification QUICK SAVE / STOP.",
          "MomentBack Pro is an optional one-time purchase (no subscription) handled by Google Play. It unlocks 60- and 120-second replay windows plus 1080p60 and 4K30 on compatible cameras. Google Play displays the local price for your country before purchase.",
        ],
      },
    ],
    faqEyebrow: "Common questions",
    faqHeading: "Straight answers",
    faq: [
      {
        q: "Can MomentBack save the last 30 seconds if the app was closed?",
        a: "No. MomentBack can only keep footage captured after you opened the app and armed the camera. Once armed, temporary buffering in private storage can continue while you switch apps or lock the screen—without writing a permanent MP4 until you tap SAVE or QUICK SAVE—until you tap STOP in the notification.",
      },
      {
        q: "Will a rolling video buffer fill up my Android storage?",
        a: "No. While armed, temporary seconds stay in the app’s private storage and overwrite themselves continuously. A permanent MP4 is written to Movies/MomentBack only when you tap SAVE.",
      },
      {
        q: "Does MomentBack work like GoPro HindSight or NVIDIA ShadowPlay?",
        a: "Functionally, yes—the core idea of a rolling pre-record buffer is similar. However, ShadowPlay records PC screens and GoPro HindSight runs on dedicated action-camera hardware, whereas MomentBack is an independent Android camera app built for phone cameras (with no affiliation to GoPro or NVIDIA).",
      },
      {
        q: "What is the difference between STOP on the camera screen and STOP in the notification?",
        a: "STOP on the camera screen finishes the clip you just saved and immediately starts a new rolling buffer. STOP in the Android notification turns capture completely off so your camera and encoder stop using battery.",
      },
      {
        q: "Does MomentBack upload videos or require sign-in?",
        a: "Never. There is no account, no ad SDK, no in-app analytics, and no server upload. Everything is processed on your device; only optional Pro purchase and restoration use Google Play.",
      },
    ],
  },

  /* =========================================================================
   * 1B. GUIDE — TR: Android'de Olay Yaşandıktan Sonra Son 30 Saniye Nasıl Kaydedilir?
   * ========================================================================= */
  {
    slug: "save-last-30s-tr",
    pairId: "save-last-30s",
    locale: "tr",
    category: "guide",
    path: "/momentback/tr/rehberler/son-30-saniyeyi-kaydetme/",
    campaignKey: "web_guide_save30s_tr",
    publishedDate: "2026-12-04",
    publishedLabel: "4 Aralık 2026",
    title: "Android’de Olaydan Sonra Son 30 Saniye Nasıl Kaydedilir?",
    description:
      "Android’de geri kayıt (video ön kayıt) kamerası ile olay yaşandıktan sonra son 30 saniyeyi kaydetme rehberi: tampon bellek mantığı, adımlar ve gerçek sınırlar.",
    ogImage: `${W}/og-save30s.jpg`,
    ogAlt: "Rehber: Android'de olay yaşandıktan sonra son 30 saniye nasıl kaydedilir?",
    eyebrow: "Android Geri Kayıt Rehberi",
    h1: "Android’de olay yaşandıktan sonra son 30 saniye nasıl kaydedilir?",
    lede: "Standart kameraların beklenmedik anları neden kaçırdığı, döngüsel video tamponunun nasıl çalıştığı ve bilmeniz gereken gerçek sınırlar.",
    intro:
      "Beklenmedik anların çoğu siz telefonun kilidini açıp kayda basana kadar biter. Android’de geri kayıt (video ön kayıt) kamerası, kamera hazırken son saniyeleri geçici tamponda tutar; böylece bir şey olduktan sonra KAYDET’e bastığınızda galeriyi saatlerce boş videoyla doldurmadan o anın öncesini saklayabilirsiniz.",
    metaLine: "Android 10+ · Hesap ve bulut yok",
    cardTitle: "Android’de Olaydan Sonra Son 30 Saniye Nasıl Kaydedilir?",
    cardSummary:
      "Standart kamera, araç kamerası, GoPro HindSight ve Android geri kayıt kamerasının dürüst karşılaştırması.",
    breadcrumbs: [
      { label: "MomentBack", href: "/momentback/tr/" },
      { label: "Son 30 sn Rehberi", href: "/momentback/tr/rehberler/son-30-saniyeyi-kaydetme/" },
    ],
    heroVisual: {
      src: `${W}/kf/k4-1536.webp`,
      srcset: `${W}/kf/k4-800.webp 800w, ${W}/kf/k4-1536.webp 1536w`,
      width: 1536,
      height: 1024,
      alt: "Nehirden balıkla havalanan yalıçapkını illüstrasyonu; döngüsel tampon bellek ile yakalanan ani bir anı temsil eder.",
      caption: "MomentBack web sitesi demosunda kullanılan üretilmiş çizim; uygulamayla çekilmiş görüntü değildir.",
    },
    factsAria: "Kısa teknik özet",
    facts: [
      { label: "Temel koşul", value: "Kamera olaydan önce açık ve hazır olmalı" },
      { label: "Ücretsiz süre", value: "15 sn ve 30 sn (720p30 / 1080p30)" },
      { label: "Tek seferlik Pro", value: "60 sn ve 120 sn · 1080p60 / 4K30*" },
      { label: "Depolama ve gizlilik", value: "Cihaz içi MP4 · 0 reklam, 0 bulut" },
    ],
    sections: [
      {
        id: "nasil-calisir",
        tocLabel: "Video tampon belleği nasıl çalışır?",
        heading: "Döngüsel video tamponu geçmiş saniyeleri nasıl saklar?",
        paragraphs: [
          "Hiçbir kamera uygulaması açılmadan önceki bir görüntüyü geri getiremez. Geri kayıt kamerası bunun yerine uygulamanın özel depolama alanında dönen kısa bir geçici tampon tutar. Kamerayı açıp çekimi hazır hâle getirdiğinizde yalnızca seçtiğiniz son 15 veya 30 saniyeyi (Pro ile 60 veya 120 saniyeyi) bellekte tutar ve eski karelerin üzerine sürekli yenilerini yazar.",
          "Eski görüntüler otomatik olarak yenilendiği için siz saklamaya karar verene kadar telefonun Galerisine tek bir dosya bile yazılmaz. Önemli bir an yaşandığında KAYDET’e basarsınız: MomentBack, KAYDET’e bastığınız andan geriye doğru seçtiğiniz süreyi klibin başına alır ve siz DURDUR’a basana kadar çekimi sürdürür.",
        ],
        diagram: {
          aria: "Üzerine yazılan eski saniyeleri, tutulan 30 saniyelik tamponu, KAYDET ve DURDUR noktalarını ve Movies/MomentBack klasörüne yazılan tek MP4 çıktısını gösteren şema.",
          kicker: "Döngüsel tampon zaman çizgisi",
          sub: "KAYDET anından geriye sayılır · Tek MP4 dosya",
          tDiscarded: "Eski saniyeler",
          tOverwritten: "Üzerine yazılır",
          tHeld: "TUTULAN TAMPON (örn. 30 sn)",
          tMomentInside: "An burada yaşanır",
          tMoment: "O an",
          tAfterSave: "KAYDET SONRASI",
          tKeepsRolling: "Çekim sürer",
          btnSave: "KAYDET",
          btnStop: "DURDUR",
          tFresh: "YENİ",
          tBuffer: "tampon",
          tOutput: "Kayıt çıktısı: Movies/MomentBack içinde tek MP4",
          caption:
            "Tam 30 saniyelik ön kayıt için kameranın KAYDET’e basmadan önce en az 30 saniye hazır kalmış olması gerekir. Çekim başlamadan önceki görüntüler kurtarılamaz.",
        },
      },
      {
        id: "secenekler",
        tocLabel: "Android seçeneklerinin kıyası",
        heading: "Geçmiş anları kaydetmek için kullanılan 4 yöntem ve farkları",
        paragraphs: [
          "Bilgisayarda NVIDIA ShadowPlay veya aksiyon kamerasında GoPro HindSight kullandıysanız mantık tanıdıktır: tampon sürekli döner, kayıt kararı olaydan sonra verilir. Android telefonda pratikte karşınıza çıkan 4 yaklaşım şunlardır:",
        ],
        table: {
          headers: ["Yaklaşım", "Nasıl çalışır?", "Güçlü yanı", "Temel kısıtlar"],
          rows: [
            [
              "Standart Android kamera",
              "Kayıt yalnızca deklanşöre bastıktan sonra başlar.",
              "Yerleşik; beklerken ek pil tüketmez.",
              "Beklenmedik olayların başını kaçırır ya da uzun boş kayıtlar biriktirir.",
            ],
            [
              "Araç kamerası (dashcam) uygulaması",
              "Sürüş için dakikalık döngüler yazar, sarsıntıda dosyayı kilitler.",
              "Araç ön camında sürekli sürüş kaydı için tasarlanmıştır.",
              "Elde günlük kullanım için hantal; kısa 15–30 sn klipler yerine büyük parçalar yönetir.",
            ],
            [
              "Aksiyon kamerası (ör. GoPro HindSight)",
              "Ön kayıt tamponuna sahip ayrı donanım kamerası.",
              "Suya ve darbelere dayanıklı özel donanım.",
              "Ayrı cihaz taşıma ve şarj gerektirir. (Yalnız işlevsel kıyaslamadır; marka bağı yoktur.)",
            ],
            [
              "Özel Android geri kayıt kamerası (MomentBack)",
              "Ücretsiz 15–30 sn (Pro 60–120 sn) geçici tamponu özel alanda tutar; yalnız KAYDET ile kalıcı MP4 yazar.",
              "Zaten cebinizdeki telefonu kullanır; reklamsız, hesapsız, bulutsuz ve bildirimden Hızlı Kaydet’li.",
              "Çekim hazırken kamera ve kodlayıcı çalıştığı için pil tüketir ve telefonu ısıtabilir.",
            ],
          ],
        },
        references: {
          title: "Resmî kaynak bağlantıları",
          items: [
            {
              label: "GoPro Destek — HindSight Bilgileri",
              url: "https://community.gopro.com/s/article/HindSight-Information",
              note: "GoPro’nun ön kayıt tamponu resmî dokümantasyonu (yalnızca işlevsel kıyaslama; marka bağı yoktur).",
            },
            {
              label: "NVIDIA App — ShadowPlay ve Instant Replay",
              url: "https://www.nvidia.com/en-us/software/nvidia-app/",
              note: "PC GPU anlık tekrar kaydı için resmî NVIDIA sayfası (yalnızca işlevsel kıyaslama; marka bağı yoktur).",
            },
          ],
        },
      },
      {
        id: "adim-adim",
        tocLabel: "Adım adım kullanım",
        heading: "MomentBack ile son 30 saniyeyi kaydetme adımları",
        paragraphs: [
          "Android 10 ve üzeri bir telefonda kurulum sonrası akış dört basit adımda tamamlanır; video düzenleyici veya zaman çizelgesi kesme işi yoktur:",
        ],
        steps: [
          {
            lead: "Olay başlamadan önce MomentBack’i açın.",
            body: "Ücretsiz 15 sn veya 30 sn (Pro ile 60 sn / 120 sn) geri kayıt süresini ve 720p30 ya da 1080p30 (Pro ve uyumlu kameralarda 1080p60 / 4K30) modunu seçin. Kamera HAZIR durumuna gelip geçici tampon bellek dolana kadar bekleyin.",
          },
          {
            lead: "Geçici tampon hazırken anı normal izleyin.",
            body: "Ön/arka kamera seçebilir, dokunarak odaklayabilir ve iki parmakla yakınlaştırabilirsiniz. Ses kaydı isteğe bağlıdır; kapalıyken mikrofon hiç açılmaz. Görünür kamera ekranından başlatıldıktan sonra başka uygulamaya geçseniz veya ekranı kilitleseniz de geçici tampon bellekte ön kayıt sürer; siz KAYDET’e basana kadar kalıcı MP4 dosyası yazılmaz.",
          },
          {
            lead: "Olay yaşandığında KAYDET’e basın.",
            body: "MomentBack bastığınız andan geriye doğru seçtiğiniz geçici tamponu kalıcı MP4 klibinin başına alır ve devamını kaydetmeyi sürdürür. Ekran kilitliyse veya başka uygulamadaysanız bildirimdeki HIZLI KAYDET düğmesini kullanabilirsiniz.",
          },
          {
            lead: "Yeterli olunca DURDUR’a basın.",
            body: "Kamera ekranındaki DURDUR düğmesi kalıcı MP4 klibini Movies/MomentBack klasörüne tamamlar ve hemen yeni bir geçici tampon başlatır. Bildirimdeki DURDUR ise çekimi tamamen kapatır; kendiliğinden yeniden başlamaz.",
          },
        ],
        showScreens: {
          provenance:
            "Arayüz Galaxy M21 üzerindeki MomentBack’ten alındı (İngilizce arayüz; uygulamada 11 dil desteklenir). Vizörde ve en yeni klip kapağında çizim yalıçapkını sahnesi yer alır; Tut ekranında Pro süreleri görünür.",
          items: [
            {
              file: "hold",
              title: "1. Tut",
              body: "HAZIR · 30 sn tamponu telefonda tutar. Galerinize henüz hiçbir şey yazılmaz.",
              alt: "MomentBack Tut ekranı: READY 30s göstergesi, süre seçiciler ve turuncu SAVE düğmesi.",
            },
            {
              file: "save",
              title: "2. Kaydet",
              body: "Son 30 saniye korunur; kamera ekranındaki DURDUR’a basana kadar çekim sürer.",
              alt: "MomentBack Kaydet ekranı: KLİP sayacı ve yuvarlak DURDUR düğmesi.",
            },
            {
              file: "keep",
              title: "3. Sakla",
              body: "Movies/MomentBack içinde tek MP4; Klipler ekranından izleyin, paylaşın ya da silin.",
              alt: "MomentBack Klipler ekranı: kaydedilmiş MP4 klip ve paylaş/sil düğmeleri.",
            },
          ],
        },
        showRealVideo: {
          eyebrow: "Düzenlenmemiş ekran kaydı",
          heading: "Gerçek cihaz akışı, baştan sona",
          body: "17 Kasım 2026’da uygulamanın daha eski bir sürümünde kaydedildi: tampon dolar, KAYDET son 15 saniyeyi saklar, kayıt sürer, DURDUR 0:19’luk klibi kaydeder ve klip Klipler’den oynatılır. Yalnız başı/sonu kısaltıldı ve ekrana kırpıldı.",
          aria: "MomentBack gerçek ekran kaydı: tampon dolumu, KAYDET, devam eden çekim, DURDUR ve klibin oynatılması.",
        },
      },
      {
        id: "sinirlar",
        tocLabel: "Dürüst sınırlar ve gerçekler",
        heading: "Kurmadan önce bilmeniz gereken dürüst sınırlar",
        paragraphs: [
          "Geri kayıt kamerası doğru beklentiyle kullanıldığında çok etkilidir. Aşağıdaki teknik gerçekleri baştan bilmek hayal kırıklığını önler:",
        ],
        callout: {
          title: "Geri kayıt kamerasının sınırları",
          bullets: [
            {
              lead: "Başlangıç öncesi kurtarılamaz:",
              body: "Uygulamayı olay olduktan sonra açarsanız o an kurtarılamaz. Tam 30 saniye için kamera en az 30 saniyedir hazır olmalıdır.",
            },
            {
              lead: "Pil ve ısınma gerçeği:",
              body: "Çekim hazırken kamera sensörü ve donanım video kodlayıcısı sürekli çalışır; bu durum pil tüketir ve telefonun ısınmasına yol açabilir. İşiniz bitince bildirimden durdurun.",
            },
            {
              lead: "Kamera DURDUR ile Bildirim DURDUR farkı:",
              body: "Kamera ekranındaki DURDUR klibi bitirip yeni tampon başlatır. Bildirimdeki DURDUR çekimi tamamen kapatır; tekrar başlatmak için uygulamayı açmanız gerekir.",
            },
            {
              lead: "Cihaz uyumluluğu ve kapsam:",
              body: "1080p60 ve 4K30 (Pro) yalnızca bunu destekleyen telefon kameralarında görünür. MomentBack dikey telefon kamerası uygulamasıdır; ekran kaydedici, araç kamerası veya ağır çekim düzenleyici değildir.",
            },
          ],
        },
      },
      {
        id: "ucretsiz-pro",
        tocLabel: "Ücretsiz ve Pro farkı",
        heading: "Ücretsiz neler var, tek seferlik Pro neleri açar?",
        paragraphs: [
          "MomentBack’i ücretsiz indirip reklamsız, hesapsız ve uygulama içi analiz olmadan kullanabilirsiniz. Ücretsiz sürümde 15 ve 30 saniye geri kayıt, 720p30 ve 1080p30 video, ön/arka kamera, isteğe bağlı ses ve bildirimden Hızlı Kaydet / Durdur yer alır.",
          "MomentBack Pro abonelik içermeyen, isteğe bağlı tek seferlik satın almadır. 60 ve 120 saniye geri kayıt ile uyumlu kameralarda 1080p60 ve 4K30’u açar. Ülkenize ait güncel fiyat satın alma öncesinde Google Play tarafından gösterilir.",
        ],
      },
    ],
    faqEyebrow: "Sık sorulanlar",
    faqHeading: "Açık cevaplar",
    faq: [
      {
        q: "Uygulama kapalıyken yaşanan bir anın son 30 saniyesini kurtarabilir mi?",
        a: "Hayır. MomentBack yalnızca kamera uygulamasını açıp çekimi hazır hâle getirdikten sonraki görüntüleri geçici tamponda tutabilir. Çekim başlatıldıktan sonra başka uygulamaya geçseniz veya ekranı kilitleseniz de bildirimden DURDUR diyene kadar geçici tampon çalışmaya devam eder; kalıcı MP4 dosyası ise yalnız KAYDET veya HIZLI KAYDET’e bastığınızda yazılır.",
      },
      {
        q: "Sürekli tampon tutması telefonun hafızasını doldurur mu?",
        a: "Hayır. Geçici saniyeler uygulamanın özel depolama alanında kalır ve sürekli üzerine yazılır. Galeriye (Movies/MomentBack) kalıcı dosya yalnızca siz KAYDET’e bastığınızda yazılır.",
      },
      {
        q: "GoPro HindSight veya NVIDIA ShadowPlay ile aynı mantık mı?",
        a: "İşlevsel mantık benzerdir: tampon sürekli döner, kayıt kararı olaydan sonra verilir. ShadowPlay bilgisayar ekranını, GoPro HindSight ise aksiyon kamerasını kaydeder; MomentBack ise Android telefon kamerası için geliştirilmiş bağımsız bir uygulamadır (GoPro veya NVIDIA ile bağlantısı yoktur).",
      },
      {
        q: "Kamera ekranındaki DURDUR ile bildirimdeki DURDUR arasındaki fark nedir?",
        a: "Kamera ekranındaki DURDUR kaydettiğiniz klibi tamamlar ve hemen yeni bir geri kayıt tamponu başlatır. Bildirimdeki DURDUR ise kamerayı ve çekimi tamamen kapatır.",
      },
      {
        q: "Videolarım bir sunucuya yükleniyor mu?",
        a: "Hayır. Hesap, reklam, uygulama içi analiz veya bulut yüklemesi yoktur. Tüm işlem telefonunuzda gerçekleşir; yalnızca isteğe bağlı Pro satın alma ve geri yükleme Google Play üzerinden yürütülür.",
      },
    ],
  },

  /* =========================================================================
   * 2A. USE CASE — EN: Fishing Replay Camera for Android
   * ========================================================================= */
  {
    slug: "fishing-en",
    pairId: "fishing",
    locale: "en",
    category: "use",
    path: "/momentback/uses/fishing/",
    campaignKey: "web_use_fishing_en",
    publishedDate: "2026-12-04",
    publishedLabel: "4 Dec 2026",
    title: "Fishing Replay Camera for Android — Save the Strike After",
    description:
      "Capture a fish strike on Android without recording hours of empty water. Keep a 30s rolling buffer free (120s with one-time Pro) and tap SAVE after the bite.",
    ogImage: `${W}/og-fishing.jpg`,
    ogAlt: "Fishing Replay Camera for Android — MomentBack",
    eyebrow: "Use Case · Fishing",
    h1: "Fishing replay camera for Android: save the strike after it happens",
    lede: "Hours of quiet water. Four seconds when the float goes under. Keep the phone armed, and save only the catch.",
    intro:
      "Anyone who has tried to film fishing with a phone knows the problem: leave the camera recording all morning and you end up with gigabytes of empty ripples; leave it off and the fish jumps while you are pouring coffee. MomentBack holds a rolling video buffer on Android so you can tap SAVE after the bite and keep the strike, the fight, and the landing in one clip.",
    metaLine: "Android 10+ · Free 15s & 30s · One-time Pro 60s & 120s",
    cardTitle: "Fishing Replay Camera for Android",
    cardSummary:
      "How to capture the strike and landing from a dock, bank, or boat without filming hours of empty water.",
    breadcrumbs: [
      { label: "MomentBack", href: "/momentback/" },
      { label: "Fishing", href: "/momentback/uses/fishing/" },
    ],
    heroVisual: {
      src: `${W}/moments/sc5-1100.webp`,
      width: 1100,
      height: 733,
      alt: "Generated illustration of a bent fishing rod in a dock holder with water rings where a fish just struck at sunrise.",
      caption: "Generated illustration representing a dockside strike—not footage recorded with the app.",
    },
    factsAria: "Fishing setup summary",
    facts: [
      { label: "No wasted storage", value: "Only taps on SAVE write an MP4" },
      { label: "Free replay", value: "15 s or 30 s before your tap" },
      { label: "Longer fights (Pro)", value: "60 s or 120 s one-time upgrade" },
      { label: "Offline ready", value: "Works with zero signal or account" },
    ],
    sections: [
      {
        id: "why-fishing-clips-fail",
        tocLabel: "Why normal recording fails on the water",
        heading: "Why standard phone video misses the bite",
        paragraphs: [
          "The strike is the best part of a fishing clip—and the hardest part to time. By the time your rod bends and you reach for the phone, the surface explosion is already over. Recording continuously for two hours is just as painful: storage fills up, you have to scrub through endless still water later, and finding the actual 20-second catch becomes a chore.",
          "A rolling video buffer changes the order of events. While MomentBack is open and armed on a small dock tripod, clamp, or bank mount, it continuously holds the last 30 seconds (free) or up to 120 seconds (Pro) in private temporary storage—writing no permanent file to your Gallery. Calm minutes simply overwrite themselves. When the fish hits, tap SAVE as soon as possible—before your chosen replay window expires—so the strike stays inside the clip while permanent MP4 recording continues through the fight.",
        ],
      },
      {
        id: "dock-setup",
        tocLabel: "Practical shoreline & dock workflow",
        heading: "A practical dock, bank, or boat setup with Android",
        paragraphs: [
          "Because MomentBack runs completely offline with no account or cloud upload, it works at remote lakes and rivers where cell reception disappears. Here is a realistic field workflow:",
        ],
        steps: [
          {
            lead: "Mount the phone and arm capture before the action.",
            body: "Aim your Android phone (portrait orientation) at the water, rod tip, and landing zone. Open MomentBack and wait until READY appears—remember, temporary buffering starts only after arming, and footage before that cannot be recovered.",
          },
          {
            lead: "Pick a replay window—and press SAVE as soon as possible after the bite.",
            body: "30 seconds (free) covers quick surface hits when you or a partner can tap SAVE promptly. One-time Pro unlocks 60- and 120-second buffers for extra breathing room. Because older seconds are overwritten continuously, always tap SAVE before your chosen window elapses—during a long fight that exceeds your selected buffer length, the initial strike will roll out of the buffer and be lost if you wait too long.",
          },
          {
            lead: "Let the permanent MP4 keep recording through the landing.",
            body: "Tapping SAVE seals the preceding window counted back from your tap into a permanent MP4 clip and keeps recording forward while you net, hold up, or release the fish. You can also tap QUICK SAVE from the notification without unlocking into the full app.",
          },
          {
            lead: "Know your two STOP buttons.",
            body: "Tap STOP on the camera screen to finish the permanent MP4 in Movies/MomentBack and automatically arm a fresh temporary buffer for the next cast. When you pack up your gear, tap STOP in the notification to turn capture completely off.",
          },
        ],
        callout: {
          title: "Field notes: battery, sun, and heat",
          bullets: [
            {
              lead: "Keep the phone shaded when possible:",
              body: "Because the camera sensor and encoder run continuously while armed, direct sun plus active video encoding can warm your phone faster. Using 720p30 or 1080p30 and keeping the phone out of direct midday glare helps.",
            },
            {
              lead: "Locking the screen:",
              body: "Once capture is started from the visible camera screen, temporary buffering continues in private storage if you lock the screen—still writing no permanent MP4 until you tap SAVE or QUICK SAVE—while camera and encoder remain active. Stop capture in the notification during long breaks.",
            },
            {
              lead: "Optional audio:",
              body: "Turn Record audio off if strong wind noise ruins your clips—with sound off, the microphone is never opened.",
            },
          ],
        },
      },
      {
        id: "hindsight-comparison",
        tocLabel: "Compared to action-camera pre-record",
        heading: "Using your Android phone vs. an action camera with HindSight",
        paragraphs: [
          "Anglers often look up GoPro HindSight when searching for a way to film strikes retroactively. Dedicated action cameras remain the right tool when you need waterproof submersion, chest rigs, or rugged kayak mounts. MomentBack is not affiliated with GoPro and does not replace waterproof hardware.",
          "Where an Android replay camera fits is everyday bank, pier, and casual boat fishing: you already have a sharp camera in your pocket, you do not want to buy or charge extra gear, and you want quick MP4 clips ready to share right from Movies/MomentBack—with no subscription and no ads.",
        ],
        references: {
          title: "Official documentation referenced",
          items: [
            {
              label: "GoPro Support — HindSight Information",
              url: "https://community.gopro.com/s/article/HindSight-Information",
              note: "Official GoPro pre-record buffer guide (independent functional comparison; no affiliation).",
            },
          ],
        },
      },
      {
        id: "miller-story",
        tocLabel: "The Miller Moments: Episode 1",
        heading: "The story behind the dock: The Fish Story",
        paragraphs: [
          "This exact fishing problem inspired our animated comedy short series, The Miller Moments. In Episode 1, Daniel hooks the bass of his life—and Ben enthusiastically films his own shoes instead of the water.",
        ],
        millerStory: {
          aria: "The Miller Moments Episode 1 animated comedy preview frames",
          tag: "The Miller Moments · Episode 1 · Fictional animated comedy",
          heading: "“I got your shoes.”",
          body: "Episode 1 (“The Fish Story”) follows Daniel and Ben on two Saturdays at the dock—first missing the big bass completely, then returning with a phone on a tripod and MomentBack armed.",
          disclaimer:
            "Animated comedy with fictional characters (includes AI-assisted 3D animation). Story layer only—not technical product footage.",
          missAlt:
            "Animated still from The Miller Moments Episode 1: Ben accidentally pointing the camera at his shoes while a bass leaps behind Daniel.",
          catchAlt:
            "Animated still from The Miller Moments Episode 1: Daniel landing a bass on the dock while a phone on a tripod captures the scene.",
        },
      },
      {
        id: "real-app",
        tocLabel: "Real app screens",
        heading: "How MomentBack actually looks on Android",
        paragraphs: [
          "Unlike fictional story frames, below are the real MomentBack screens showing Hold, Save, and Keep:",
        ],
        showScreens: {
          provenance:
            "Interface captured from MomentBack on a Samsung Galaxy M21. Illustrated scene placed inside the viewfinder and newest clip thumbnail; Pro replay lengths shown on the Hold screen.",
          items: [
            {
              file: "hold",
              title: "Hold",
              body: "Armed and waiting by the water. Older seconds overwrite privately.",
              alt: "MomentBack Hold screen showing READY 30s and orange SAVE button.",
            },
            {
              file: "save",
              title: "Save",
              body: "Tap after the strike. The buffer is sealed and recording continues.",
              alt: "MomentBack Save screen showing active CLIP counter and STOP button.",
            },
            {
              file: "keep",
              title: "Keep",
              body: "One MP4 clip in Movies/MomentBack—play, share, or delete.",
              alt: "MomentBack Clips sheet listing the saved MP4 video.",
            },
          ],
        },
      },
    ],
    faqEyebrow: "Fishing FAQ",
    faqHeading: "Questions anglers ask",
    faq: [
      {
        q: "Does MomentBack work at remote lakes with no mobile data?",
        a: "Yes. Capture, buffering, and saving work completely offline with no account or cloud upload. Internet is needed only if you choose to buy or restore Pro through Google Play.",
      },
      {
        q: "Is 30 seconds enough to land a fish and press SAVE?",
        a: "Always tap SAVE as soon as possible after the strike—before your chosen replay window expires. Free 30-second replays work well when you or a friend tap SAVE promptly after the bite, because permanent MP4 recording then keeps running through the whole fight until STOP. One-time Pro unlocks 60- and 120-second buffers for extra margin, but if a long fight exceeds your chosen window before you tap SAVE, the initial strike will already have been overwritten.",
      },
      {
        q: "Will MomentBack save the strike if I forgot to open the app?",
        a: "No. Capture must be started before the strike happens, and the buffer only holds footage from after the camera was armed.",
      },
      {
        q: "How do I stop battery drain while changing spots?",
        a: "Tap STOP in the MomentBack notification. That shuts capture completely off (unlike camera-screen STOP, which starts a fresh buffer). Reopen MomentBack when you are ready at the next spot.",
      },
    ],
  },

  /* =========================================================================
   * 2B. USE CASE — TR: Balıkçılık İçin Geri Kayıt Kamerası
   * ========================================================================= */
  {
    slug: "fishing-tr",
    pairId: "fishing",
    locale: "tr",
    category: "use",
    path: "/momentback/tr/kullanim/balikcilik/",
    campaignKey: "web_use_fishing_tr",
    publishedDate: "2026-12-04",
    publishedLabel: "4 Aralık 2026",
    title: "Balıkçılık İçin Geri Kayıt Kamerası — Vuruş Anını Kaçırma",
    description:
      "Saatlerce boş suyu kaydetmeden balığın vurduğu anı Android telefonla yakalayın. Ücretsiz 30 sn (Pro ile 120 sn) geri kayıt tamponu; olaydan sonra KAYDET’e basın.",
    ogImage: `${W}/og-fishing.jpg`,
    ogAlt: "Balıkçılık için Android geri kayıt kamerası — MomentBack",
    eyebrow: "Kullanım Senaryosu · Balıkçılık",
    h1: "Balıkçılık için geri kayıt kamerası: vuruş anını olduktan sonra kaydedin",
    lede: "Saatlerce sakin su. Mantarın battığı o dört saniye. Telefon hazır beklesin, siz yalnız balığı yakaladığınız anı saklayın.",
    intro:
      "Kıyıdan veya iskeleden balık çekmeye çalışan herkes aynı ikilemi bilir: kamerayı bütün sabah açık bırakırsanız telefon gigabaytlarca boş suyla dolar; kapalı tutarsanız balık tam siz kahve koyarken vurur. MomentBack, Android’de döngüsel video tamponu tutarak vuruş yaşandıktan sonra KAYDET’e basıp o anı tek klipte saklamanızı sağlar.",
    metaLine: "Android 10+ · 15 ve 30 sn ücretsiz · Pro tek seferlik 60/120 sn",
    cardTitle: "Balıkçılık İçin Geri Kayıt Kamerası",
    cardSummary:
      "GoPro olmadan ve saatlerce boş su kaydetmeden vuruş ve kepçe anını Android ile yakalama rehberi.",
    breadcrumbs: [
      { label: "MomentBack", href: "/momentback/tr/" },
      { label: "Balıkçılık", href: "/momentback/tr/kullanim/balikcilik/" },
    ],
    heroVisual: {
      src: `${W}/moments/sc5-1100.webp`,
      width: 1100,
      height: 733,
      alt: "Gün doğumunda iskele tutucusunda bükülmüş olta ve balığın vurduğu yerde yayılan su halkalarını gösteren çizim.",
      caption: "İskelede vuruş anını betimleyen üretilmiş çizim; uygulamayla çekilmiş görüntü değildir.",
    },
    factsAria: "Balıkçılık kurulum özeti",
    facts: [
      { label: "Boş kayıt yok", value: "Yalnız KAYDET dediğiniz an MP4 yazılır" },
      { label: "Ücretsiz tampon", value: "Dokunuştan önceki 15 veya 30 saniye" },
      { label: "Uzun mücadele (Pro)", value: "Tek seferlik Pro ile 60 veya 120 sn" },
      { label: "Çevrimdışı", value: "İnternet ve hesap olmadan çalışır" },
    ],
    sections: [
      {
        id: "neden-kacar",
        tocLabel: "Balık vuruşu neden hep kaçar?",
        heading: "Standart telefon kamerası balık vuruşunu neden yakalayamaz?",
        paragraphs: [
          "Balıkçılık videosunun en heyecanlı saniyeleri oltanın büküldüğü ve balığın suyu yardığı ilk andır. Ama o an yaşanırken telefonun kilidini açıp kayda basmaya çalışmak neredeyse imkânsızdır. Saatlerce kesintisiz kayıt almak ise depolamayı doldurur ve akşam saatlerce boş su içinden o 20 saniyeyi aramanıza yol açar.",
          "Döngüsel geri kayıt bu sırayı tersine çevirir. Küçük bir tripod veya kıyı tutucusunda açık bekleyen MomentBack, son 30 saniyeyi (Pro ile 120 saniyeye kadar) uygulamanın özel geçici alanında sürekli yeniler; siz KAYDET’e basana kadar galeriye kalıcı dosya yazmaz. Sakin dakikalar kendi üzerine yazılır. Balık vurduğunda seçtiğiniz tampon süresi dolmadan mümkün olan en kısa sürede KAYDET’e basın; böylece ilk vuruş tamponda korunurken kalıcı MP4 kaydı mücadele boyunca devam eder.",
        ],
      },
      {
        id: "saha-kurulumu",
        tocLabel: "İskele ve kıyı kurulumu",
        heading: "İskele, kıyı veya teknede pratik Android akışı",
        paragraphs: [
          "MomentBack hesap veya bulut bağlantısı olmadan tamamen çevrimdışı çalıştığı için şebekenin çekmediği göl ve dere kenarlarında da aynı şekilde çalışır:",
        ],
        steps: [
          {
            lead: "Telefonu sabitleyip av başlamadan kamerayı hazır edin.",
            body: "Android telefonunuzu (dikey konumda) suya ve olta ucuna çevirin. MomentBack’i açıp HAZIR yazısını görün—unutmayın, geçici tampon bellek ancak kamera başlatıldıktan sonra dolmaya başlar; öncesi kurtarılamaz.",
          },
          {
            lead: "Tampon süresini seçin ve vuruş sonrası mümkün olan en kısa sürede KAYDET’e basın.",
            body: "Ücretsiz 30 saniye hızlı vuruşlarda veya yanınızda biri varken uygundur; tek seferlik Pro ise 60 ve 120 saniyelik tamponlarla daha fazla hareket payı sunar. Ancak eski saniyeler sürekli üzerine yazıldığı için seçtiğiniz tampon süresi dolmadan KAYDET’e basmanız gerekir—tampon süresini aşan uzun mücadelelerde geç kalınırsa ilk vuruş anı tamponun dışına çıkıp kaybolabilir.",
          },
          {
            lead: "Kalıcı MP4 kaydının kepçe ve salma anına kadar sürmesine izin verin.",
            body: "KAYDET’e bastığınız andan geriye doğru geçici tampon kalıcı MP4 klibinin başına eklenir ve çekim sürer; böylece balığı sudan çıkarışınız veya geri salışınız kesilmeden aynı klipte kalır. Ekran kilitliyse bildirimdeki HIZLI KAYDET düğmesi de kullanılabilir.",
          },
          {
            lead: "İki farklı DURDUR düğmesini bilin.",
            body: "Kamera ekranındaki DURDUR kalıcı MP4 klibini Movies/MomentBack’e tamamlayıp sıradaki atış için yeni geçici tampon başlatır. Avı bitirirken veya mola verirken bildirimdeki DURDUR ile çekimi tamamen kapatın.",
          },
        ],
        callout: {
          title: "Saha notları: pil, güneş ve ısınma",
          bullets: [
            {
              lead: "Telefonu mümkünse gölgede tutun:",
              body: "Çekim hazırken kamera sensörü ve video kodlayıcı aktif çalıştığı için doğrudan güneş altında telefon daha çabuk ısınabilir. 720p30 veya 1080p30 seçmek ve telefonu direkt güneşten korumak yardımcı olur.",
            },
            {
              lead: "Ekranı kilitleme:",
              body: "Çekim görünür kamera ekranından başlatıldıktan sonra ekranı kilitleseniz bile geçici tampon bellekte ön kayıt sürer—siz KAYDET veya HIZLI KAYDET’e basana kadar kalıcı MP4 dosyası yazılmaz—ancak kamera ve kodlayıcı aktif kalır. Uzun aralarda bildirimden durdurun.",
            },
            {
              lead: "Rüzgârlı havada isteğe bağlı ses:",
              body: "Sesi kaydet seçeneğini kapatırsanız mikrofon hiç açılmaz.",
            },
          ],
        },
      },
      {
        id: "hindsight-farki",
        tocLabel: "GoPro HindSight ile işlevsel fark",
        heading: "Android telefon kamerası vs. GoPro HindSight",
        paragraphs: [
          "Balıkçılar olaydan önceki saniyeleri yakalamak için sıkça GoPro HindSight özelliğini araştırır. Suya girme, kano veya sert hava koşullarında su geçirmez aksiyon kamerası donanımı hâlâ doğru araçtır. MomentBack’in GoPro ile hiçbir bağlantısı yoktur ve su geçirmez donanımın yerini tutmaz.",
          "MomentBack’in çözdüğü yer günlük kıyı ve iskele avlarıdır: ek bir kamera satın almadan veya taşımadan, cebinizdeki Android telefonla boş su kaydetmeden vuruş anlarını reklamsız ve aboneliksiz olarak doğrudan MP4 şeklinde saklamak.",
        ],
        references: {
          title: "Resmî kaynak bağlantısı",
          items: [
            {
              label: "GoPro Destek — HindSight Bilgileri",
              url: "https://community.gopro.com/s/article/HindSight-Information",
              note: "GoPro ön kayıt tamponu resmî dokümantasyonu (yalnızca işlevsel kıyaslama; marka bağı yoktur).",
            },
          ],
        },
      },
      {
        id: "miller-hikayesi",
        tocLabel: "The Miller Moments: 1. Bölüm",
        heading: "İskeledeki hikâye: Balık Hikâyesi (1. Bölüm)",
        paragraphs: [
          "Tam olarak bu balıkçılık derdi, animasyon komedi kısa dizimiz The Miller Moments’a ilham verdi. 1. bölümde Daniel hayatının levreğini yakalar; Ben ise heyecandan su yerine kendi ayakkabılarını çeker.",
        ],
        millerStory: {
          aria: "The Miller Moments 1. Bölüm animasyon komedi ön izleme kareleri",
          tag: "The Miller Moments · 1. Bölüm · Kurgusal animasyon komedi",
          heading: "“Ayakkabılarını çektim.”",
          body: "1. Bölüm (“Balık Hikâyesi”), Daniel ve Ben’in iskeledeki iki cumartesisini anlatır: ilk hafta büyük levreği tamamen kaçırırlar, ertesi hafta iskelede tripod üstünde MomentBack vardır.",
          disclaimer:
            "Kurgusal karakterlerle hazırlanmış animasyon komedidir (yapay zekâ destekli 3D animasyon içerir). Yalnızca hikâye katmanıdır; teknik ürün kanıtı değildir.",
          missAlt:
            "The Miller Moments 1. Bölüm karesi: Arka planda büyük balık sıçrarken Ben’in yanlışlıkla kendi ayakkabılarını çektiği sahne.",
          catchAlt:
            "The Miller Moments 1. Bölüm karesi: Daniel’in iskelede levreği kepçeyle yakaladığı ve tripod üzerindeki telefonun kayıtta olduğu sahne.",
        },
      },
      {
        id: "gercek-ekranlar",
        tocLabel: "Gerçek uygulama ekranları",
        heading: "MomentBack’in Android’deki gerçek akışı",
        paragraphs: [
          "Kurgusal animasyon karelerinden ayrı olarak, uygulamanın gerçek Tut / Kaydet / Sakla ekranları aşağıdadır:",
        ],
        showScreens: {
          provenance:
            "Arayüz Galaxy M21 üzerindeki MomentBack’ten alındı (ekran görüntülerinde İngilizce arayüz görülür; uygulama 11 dilde çalışır). Vizörde çizim sahne, Tut ekranında Pro süreleri gösterilmektedir.",
          items: [
            {
              file: "hold",
              title: "Tut",
              body: "Su kenarında hazır bekler. Eski saniyeler özel alanda üzerine yazılır.",
              alt: "MomentBack Tut ekranı: READY 30s ve turuncu SAVE düğmesi.",
            },
            {
              file: "save",
              title: "Kaydet",
              body: "Vuruş sonrası basın. Tampon korunur ve çekim sürer.",
              alt: "MomentBack Kaydet ekranı: aktif klip sayacı ve DURDUR düğmesi.",
            },
            {
              file: "keep",
              title: "Sakla",
              body: "Movies/MomentBack içinde tek MP4 klip—izleyin, paylaşın ya da silin.",
              alt: "MomentBack Klipler ekranı: kaydedilmiş video listesi.",
            },
          ],
        },
      },
    ],
    faqEyebrow: "Balıkçılık SSS",
    faqHeading: "Balıkçıların sık sorduğu sorular",
    faq: [
      {
        q: "İnternetin çekmediği göl veya dere kenarında çalışır mı?",
        a: "Evet. Çekim, geri kayıt tamponu ve kaydetme tamamen çevrimdışı çalışır; hesap veya bulut gerekmez. İnternet yalnızca isteğe bağlı Pro satın alma veya geri yükleme sırasında Google Play için kullanılır.",
      },
      {
        q: "Balığı kepçeye alıp KAYDET’e basmak için 30 saniye yeterli olur mu?",
        a: "Seçtiğiniz tampon süresi dolmadan mümkün olan en kısa sürede KAYDET’e basmanız gerekir. Vuruş sonrası 30 saniye içinde KAYDET’e basıldığında ücretsiz sürümde ilk vuruş klibe alınır ve kalıcı MP4 kaydı tüm mücadele boyunca DURDUR’a kadar devam eder. Tek seferlik Pro 60 ve 120 saniyelik tamponla ek süre tanır; ancak tampon süresini aşan uzun mücadelelerde KAYDET’e geç basılırsa ilk vuruş anı tamponun dışına çıkıp kaybolabilir.",
      },
      {
        q: "Uygulamayı açmayı unuttuysam vuruşu sonradan kurtarabilir miyim?",
        a: "Hayır. Kamera olaydan önce açılıp hazır hâle getirilmiş olmalıdır; tampon yalnızca çekim başlatıldıktan sonraki görüntüyü tutar.",
      },
      {
        q: "Mera değiştirirken pil tüketimini nasıl durdururum?",
        a: "Bildirim çubuğundaki MomentBack bildiriminden DURDUR’a basın. Bu işlem çekimi tamamen kapatır (kamera ekranındaki DURDUR ise yeni tampon başlatır). Yeni merada uygulamayı tekrar açmanız yeterlidir.",
      },
    ],
  },

  /* =========================================================================
   * 3A. USE CASE — EN: Capture Unexpected Pet Moments on Android
   * ========================================================================= */
  {
    slug: "pets-en",
    pairId: "pets",
    locale: "en",
    category: "use",
    path: "/momentback/uses/pets/",
    campaignKey: "web_use_pets_en",
    publishedDate: "2026-12-04",
    publishedLabel: "4 Dec 2026",
    title: "Capture Unexpected Pet Moments on Android — Last 30 Seconds",
    description:
      "Stop missing your dog or cat’s funniest moments. MomentBack keeps a private 30-second rolling video buffer on Android so you can tap SAVE after it happens.",
    ogImage: `${W}/og-pets.jpg`,
    ogAlt: "Capture unexpected pet moments on Android with MomentBack",
    eyebrow: "Use Case · Pets",
    h1: "Capture unexpected pet moments on Android—after they happen",
    lede: "The jump, the zoomies, the guilty look. Pets never wait for you to press record.",
    intro:
      "Every pet owner has the same camera roll: twenty blurry videos of a dog staring blankly because it stopped doing the funny thing the exact second you hit record. MomentBack is a private Android replay camera that holds the last 30 seconds while armed—so you tap SAVE after the leap and keep the whole moment without storing hours of nothing.",
    metaLine: "Android 10+ · Free 15s & 30s · 0 ads, 0 cloud uploads",
    cardTitle: "Capture Unexpected Pet Moments on Android",
    cardSummary:
      "How to catch your cat’s leap or dog’s funniest reactions without filling your Gallery with blank clips.",
    breadcrumbs: [
      { label: "MomentBack", href: "/momentback/" },
      { label: "Pets", href: "/momentback/uses/pets/" },
    ],
    heroVisual: {
      src: `${W}/moments/sc2-800.webp`,
      width: 800,
      height: 533,
      alt: "Generated illustration of a ginger cat leaping from a sunlit windowsill as a plant pot tips over.",
      caption: "Generated illustration representing a split-second pet moment—not footage recorded with the app.",
    },
    factsAria: "Pet filming summary",
    facts: [
      { label: "Gallery stays clean", value: "Nothing saved until you tap SAVE" },
      { label: "Free replay", value: "15 s and 30 s · 720p30 / 1080p30" },
      { label: "Optional audio", value: "Turn off sound—mic never opens" },
      { label: "Home privacy", value: "100% on-device · no cloud or account" },
    ],
    sections: [
      {
        id: "the-pet-camera-problem",
        tocLabel: "Why pets always beat the shutter",
        heading: "Why your dog or cat stops the second you press record",
        paragraphs: [
          "Pets react instantly to attention. The moment you sit up, unlock your phone, and point a normal camera, the head-tilt ends, the cat jumps down, or the puppy drops the toy. Even if you keep filming nonstop during playtime, you end up deleting dozens of five-minute videos just to save one 12-second burst.",
          "With MomentBack armed on the coffee table, sofa arm, or backyard tripod while you play, the camera quietly holds the last 15 or 30 seconds in temporary private storage. If nothing happens for twenty minutes, zero files appear in your Gallery. The second your cat leaps or your dog finally catches the ball, you tap SAVE—and the clip already starts before the jump.",
        ],
      },
      {
        id: "pet-workflow",
        tocLabel: "Simple indoor & yard workflow",
        heading: "How to catch pet moments indoors or in the yard",
        paragraphs: [
          "MomentBack is designed around quick everyday sessions with zero editing required afterward:",
        ],
        steps: [
          {
            lead: "Prop your phone and open MomentBack before playtime.",
            body: "Choose 15 s or 30 s free (or 60 s / 120 s with one-time Pro) and wait for READY so the temporary buffer fills. Tap to focus on the rug, windowsill, or yard patch where your pet plays, or pinch to zoom.",
          },
          {
            lead: "Decide whether you want room sound.",
            body: "Keep audio on for barks and purrs, or switch Record audio off if a TV or family conversation is running in the background—when audio is off, the microphone is never opened.",
          },
          {
            lead: "Tap SAVE right after the funny moment.",
            body: "The preceding seconds counted back from your tap are sealed into a permanent MP4 clip automatically, and recording keeps going so you also capture the aftermath (the landing, the proud trot, or the guilty stare).",
          },
          {
            lead: "Tap camera STOP for the next moment—or notification STOP when done.",
            body: "STOP on the camera screen finishes the permanent MP4 in Movies/MomentBack and arms a fresh temporary rolling buffer right away. When playtime ends, tap STOP in the notification so the camera turns completely off.",
          },
        ],
        showScreens: {
          provenance:
            "Interface captured from MomentBack on a Samsung Galaxy M21. Illustrated scene placed in the viewfinder and newest clip thumbnail; Pro replay lengths shown on the Hold screen.",
          items: [
            {
              file: "hold",
              title: "Hold",
              body: "Armed while your pet plays. Nothing piles up in your Gallery.",
              alt: "MomentBack Hold screen showing READY 30s and orange SAVE button.",
            },
            {
              file: "save",
              title: "Save",
              body: "Tap after the leap. The previous 30 seconds stay, and recording keeps rolling.",
              alt: "MomentBack Save screen after tapping SAVE showing CLIP timer and STOP button.",
            },
            {
              file: "keep",
              title: "Keep",
              body: "One MP4 in Movies/MomentBack, ready to share with family or friends.",
              alt: "MomentBack Clips sheet showing the saved clip with play, share, and delete buttons.",
            },
          ],
        },
      },
      {
        id: "privacy-at-home",
        tocLabel: "Privacy inside your home",
        heading: "Built for living rooms: no cloud, no account, no ads",
        paragraphs: [
          "Filming pets usually happens inside your home—where family conversations, kids, and private rooms are in frame. That is why MomentBack keeps everything strictly on your phone. Held buffer seconds live only in the app’s private storage, overwrite themselves continuously, and are discarded when capture stops.",
          "There is no sign-in, no MomentBack server, no ad SDK, and no in-app analytics. Saved clips are written locally to Movies/MomentBack and leave your phone only when you explicitly share them.",
        ],
        callout: {
          title: "Honest expectations for pet owners",
          bullets: [
            {
              lead: "The camera must already be armed:",
              body: "MomentBack cannot save something that happened while your phone was sitting closed in your pocket. Open and arm the app before playtime starts.",
            },
            {
              lead: "Battery and warmth during long sessions:",
              body: "Because the camera and video encoder stay active while armed, continuous use draws battery and can warm the device. Use notification STOP once playtime is over.",
            },
            {
              lead: "Smoother motion on compatible phones (Pro):",
              body: "Free supports 720p30 and 1080p30. Optional one-time Pro unlocks 1080p60 and 4K30 on cameras that support them, plus 60- and 120-second buffers—with no subscription.",
            },
          ],
        },
      },
    ],
    faqEyebrow: "Pet camera FAQ",
    faqHeading: "Quick answers",
    faq: [
      {
        q: "Does MomentBack record my living room continuously to my Gallery?",
        a: "No. Temporary buffer footage stays private inside the app and is overwritten every few seconds. Only the clips you intentionally trigger with SAVE are written to Movies/MomentBack.",
      },
      {
        q: "Can I use it with the front camera for pet selfies or training?",
        a: "Yes. Both front and rear cameras are supported, along with tap-to-focus and pinch-to-zoom.",
      },
      {
        q: "What if I am using another app while my phone is propped up?",
        a: "Once capture is armed from the visible camera screen, temporary buffering continues in private storage if you switch apps or lock the screen—no permanent MP4 is written until you trigger QUICK SAVE right from the capture notification.",
      },
      {
        q: "Is there a subscription to save pet videos?",
        a: "No. 15- and 30-second replays at 720p30 and 1080p30 are free with no ads. MomentBack Pro (60 s / 120 s, 1080p60 / 4K30 on compatible devices) is an optional one-time purchase.",
      },
    ],
  },

  /* =========================================================================
   * 3B. USE CASE — TR: Evcil Hayvanların Beklenmedik Anlarını Yakalama
   * ========================================================================= */
  {
    slug: "pets-tr",
    pairId: "pets",
    locale: "tr",
    category: "use",
    path: "/momentback/tr/kullanim/evcil-hayvanlar/",
    campaignKey: "web_use_pets_tr",
    publishedDate: "2026-12-04",
    publishedLabel: "4 Aralık 2026",
    title: "Evcil Hayvanların Beklenmedik Anlarını Yakalama — Android",
    description:
      "Kedi veya köpeğinizin komik anlarını kaçırmayın. MomentBack Android’de son 30 saniyeyi özel tamponda tutar; an yaşandıktan sonra KAYDET’e basarsınız.",
    ogImage: `${W}/og-pets.jpg`,
    ogAlt: "Evcil hayvanların beklenmedik anlarını yakalamak için Android kamera — MomentBack",
    eyebrow: "Kullanım Senaryosu · Evcil Hayvanlar",
    h1: "Evcil hayvanların beklenmedik anlarını yakalayın—olduktan sonra",
    lede: "Sıçrayış, ani koşu, suçlu bakış. Kediler ve köpekler sizin kayda basmanızı beklemez.",
    intro:
      "Her evcil hayvan sahibinin galerisinde aynı yarım kalmış videolar vardır: tam kayda bastığınız saniyede durup kameraya boş boş bakan bir köpek ya da sıçradıktan hemen sonra kadrajdan çıkan bir kedi. MomentBack, kamera hazırken son 30 saniyeyi cihazda geçici olarak tutar; böylece galeriyi boş videolarla doldurmadan an yaşandıktan sonra KAYDET’e basabilirsiniz.",
    metaLine: "Android 10+ · 15 ve 30 sn ücretsiz · 0 reklam, 0 bulut",
    cardTitle: "Evcil Hayvanların Beklenmedik Anlarını Yakalama",
    cardSummary:
      "Kedi ve köpeğinizin komik tepkilerini galeriyi boş kayıtlarla doldurmadan, reklamsız ve cihaz içi yakalayın.",
    breadcrumbs: [
      { label: "MomentBack", href: "/momentback/tr/" },
      { label: "Evcil Hayvanlar", href: "/momentback/tr/kullanim/evcil-hayvanlar/" },
    ],
    heroVisual: {
      src: `${W}/moments/sc2-800.webp`,
      width: 800,
      height: 533,
      alt: "Güneşli pencere pervazından sıçrayan sarı kedi ve devrilmek üzere olan saksıyı gösteren çizim.",
      caption: "Anlık bir evcil hayvan hareketini betimleyen üretilmiş çizim; uygulamayla çekilmiş görüntü değildir.",
    },
    factsAria: "Evcil hayvan çekim özeti",
    facts: [
      { label: "Temiz galeri", value: "KAYDET’e basana kadar dosya yazılmaz" },
      { label: "Ücretsiz süre", value: "15 sn ve 30 sn · 720p30 / 1080p30" },
      { label: "İsteğe bağlı ses", value: "Ses kapalıysa mikrofon hiç açılmaz" },
      { label: "Ev içi gizlilik", value: "Tamamen cihaz içi · bulut ve hesap yok" },
    ],
    sections: [
      {
        id: "neden-dururlar",
        tocLabel: "Kamerayı görünce neden dururlar?",
        heading: "Kayda bastığınız saniye neden o komik hareket biter?",
        paragraphs: [
          "Kediler ve köpekler sizin ani hareketlerinize anında tepki verir. Telefonu kapıp kilidi açtığınız ve kamerayı doğrulttuğunuz anda oyun kesilir. Oyun boyunca kesintisiz video çekmek ise saatler sonunda onlarca boş beş dakikalık videoyu tek tek ayıklamak demektir.",
          "MomentBack’i oyun sırasında sehpaya, koltuk kenarına veya küçük bir tutucuya koyup hazır beklettiğinizde uygulama son 15 ya da 30 saniyeyi kendi özel geçici belleğinde sürekli yeniler. Yirmi dakika boyunca ilginç bir şey olmazsa galerinizde tek bir dosya bile birikmez. Kedi sıçradığı veya köpeğiniz topu havada kaptığı anda KAYDET’e basarsınız—klip zıplayıştan önce başlamış olur.",
        ],
      },
      {
        id: "ev-bahce-akisi",
        tocLabel: "Ev ve bahçe çekim akışı",
        heading: "Evde veya bahçede anları kaçırmadan çekim akışı",
        paragraphs: [
          "Sonrasında kurgu veya kesme gerektirmeden, doğrudan paylaşmaya hazır tek MP4 klip elde edersiniz:",
        ],
        steps: [
          {
            lead: "Oyun başlamadan telefonu yerleştirip MomentBack’i açın.",
            body: "Ücretsiz 15 sn veya 30 sn (tek seferlik Pro ile 60 sn / 120 sn) seçip geçici tamponun HAZIR olmasını bekleyin. Dokunarak odaklayın, gerekirse iki parmakla yakınlaştırın.",
          },
          {
            lead: "Ortam sesine siz karar verin.",
            body: "Oyun seslerini almak için sesi açık bırakabilir; arka planda televizyon veya sohbet varsa Sesi kaydet’i kapatabilirsiniz—kapalıyken mikrofon hiç kullanılmaz.",
          },
          {
            lead: "Komik an yaşanınca KAYDET’e basın.",
            body: "Bastığınız andan geriye doğru geçici tampon kalıcı MP4 klibinin başına alınır ve kayıt sürmeye devam eder; böylece iniş anı veya şaşkın bakış da klipte eksiksiz kalır.",
          },
          {
            lead: "Sıradaki an için kamera DURDUR, oyun bitince bildirim DURDUR.",
            body: "Kamera ekranındaki DURDUR kalıcı MP4 klibini Movies/MomentBack’e tamamlar ve hemen yeni bir geçici tampon başlatır. Oyun bittiğinde pil harcamaması için bildirimdeki DURDUR ile çekimi tamamen kapatın.",
          },
        ],
        showScreens: {
          provenance:
            "Arayüz Galaxy M21 üzerindeki MomentBack’ten alındı (ekran görüntülerinde İngilizce arayüz görülür; uygulama 11 dilde çalışır). Vizörde çizim sahne, Tut ekranında Pro süreleri görünür.",
          items: [
            {
              file: "hold",
              title: "Tut",
              body: "Evcil hayvanınız oynarken hazır bekler; galeriniz dolmaz.",
              alt: "MomentBack Tut ekranı: READY 30s ve turuncu SAVE düğmesi.",
            },
            {
              file: "save",
              title: "Kaydet",
              body: "Sıçrayıştan sonra basın; önceki 30 saniye korunur ve kayıt sürer.",
              alt: "MomentBack Kaydet ekranı: aktif klip sayacı ve DURDUR düğmesi.",
            },
            {
              file: "keep",
              title: "Sakla",
              body: "Movies/MomentBack içinde tek MP4; hemen izleyin, paylaşın ya da silin.",
              alt: "MomentBack Klipler ekranı: kaydedilen klip listesi.",
            },
          ],
        },
      },
      {
        id: "ev-ici-gizlilik",
        tocLabel: "Ev içi gizlilik ve sınırlar",
        heading: "Evinizin içi için tasarlandı: bulut yok, hesap yok, reklam yok",
        paragraphs: [
          "Evcil hayvan videoları çoğunlukla salonunuzda, ailenizin ve özel yaşam alanınızın içinde çekilir. Bu yüzden MomentBack hiçbir görüntüyü sunucuya yüklemez. Tutulan geçici saniyeler yalnızca uygulamanın özel alanında kalır, sürekli üzerine yazılır ve çekim durdurulunca silinir.",
          "Hesap oluşturma, reklam ağı veya uygulama içi analiz yoktur. Kaydettiğiniz klipler yerel olarak Movies/MomentBack klasörüne yazılır ve yalnızca siz paylaştığınızda telefondan çıkar.",
        ],
        callout: {
          title: "Dürüst beklenti notları",
          bullets: [
            {
              lead: "Kamera önceden hazır olmalıdır:",
              body: "Telefon cebinizde kapalıyken yaşanan bir anı sonradan kurtaramaz. Oyun başlamadan uygulamayı açıp çekimi başlatmalısınız.",
            },
            {
              lead: "Uzun seanslarda pil ve ısınma:",
              body: "Kamera ve video kodlayıcı aktif kaldığı için pil tüketir ve cihazı ısıtabilir. Oyun bitince bildirimdeki DURDUR ile çekimi tamamen kapatın.",
            },
            {
              lead: "Uyumlu telefonlarda akıcı çekim (Pro):",
              body: "Ücretsiz sürüm 720p30 ve 1080p30 sunar. Aboneliksiz tek seferlik Pro, destekleyen kameralarda 1080p60 ve 4K30 ile 60/120 sn tampon sürelerini açar.",
            },
          ],
        },
      },
    ],
    faqEyebrow: "Evcil hayvan çekimi SSS",
    faqHeading: "Kısa cevaplar",
    faq: [
      {
        q: "Salonumu sürekli galeriye mi kaydediyor?",
        a: "Hayır. Geçici tampon yalnızca uygulamanın özel alanında tutulur ve sürekli üzerine yazılır. Galerinize (Movies/MomentBack) yalnız siz KAYDET’e bastığınızda tek bir MP4 yazılır.",
      },
      {
        q: "Ön kamerayla da kullanabilir miyim?",
        a: "Evet. Ön ve arka kamera, dokunarak odaklama ve iki parmakla yakınlaştırma desteklenir.",
      },
      {
        q: "Telefon sabit dururken başka uygulamaya geçsem kayıt kesilir mi?",
        a: "Görünür kamera ekranından başlatıldıktan sonra başka uygulamaya geçseniz veya ekranı kilitleseniz de geçici tampon bellekte ön kayıt devam eder; bildirimdeki HIZLI KAYDET’e basana kadar kalıcı MP4 dosyası yazılmaz.",
      },
      {
        q: "Evcil hayvan videoları kaydetmek için abonelik gerekiyor mu?",
        a: "Hayır. 15 ve 30 saniyelik geri kayıtlar 720p30 ve 1080p30 kalitesinde reklamsız ve ücretsizdir. MomentBack Pro isteğe bağlı tek seferlik satın almadır.",
      },
    ],
  },
  /* =========================================================================
   * 4A. GUIDE — EN: Replay cam app for Android
   * ========================================================================= */
  {
    slug: "replay-cam-en",
    pairId: "replay-cam",
    locale: "en",
    category: "guide",
    path: "/momentback/guides/replay-cam-app-android/",
    campaignKey: "web_guide_replaycam_en",
    publishedDate: "2026-12-21",
    publishedLabel: "21 Dec 2026",
    title: "Instant Replay Camera App for Android: Types and Setup",
    description:
      "An instant replay camera app keeps the latest seconds while its camera is open, so you can save a moment right after it. Compare three types and set one up.",
    ogImage: `${W}/og-image.jpg`,
    ogAlt: "MomentBack, a replay cam app for Android",
    eyebrow: "Android Replay Guide",
    h1: "Instant Replay Camera App for Android",
    lede: "It can save what just happened, but only if the camera was already open. Here is how the three kinds of replay cam differ and how to get your phone ready.",
    intro:
      "Open the app before the action and leave the phone pointing at it. While the camera runs, it keeps the last few seconds of video. When something good happens, you tap once and those seconds are saved. If no camera was running, no app can bring the moment back.",
    metaLine: "Android 10+ · No account or cloud",
    cardTitle: "Instant Replay Camera App for Android",
    cardSummary: "Three kinds of replay camera, what each one saves, and how to set up your phone before the action.",
    breadcrumbs: [
      { label: "MomentBack", href: "/momentback/" },
      { label: "Replay Cam Guide", href: "/momentback/guides/replay-cam-app-android/" },
    ],
    heroVisual: {
      src: `${W}/moments/sc3-800.webp`,
      width: 800,
      height: 533,
      alt: "Illustration of a child kicking a football in a garden, the kind of moment a replay camera keeps.",
      caption: "Generated illustration used on the MomentBack website, not footage from the app.",
    },
    factsAria: "Quick technical summary",
    facts: [
      { label: "What it keeps", value: "The last 15 or 30 s, free" },
      { label: "Longer replays", value: "60 and 120 s with one-time Pro" },
      { label: "You need to", value: "Open the camera before the moment" },
      { label: "Where clips go", value: "One MP4 on your phone, no upload" },
    ],
    sections: [
      {
        id: "types",
        tocLabel: "Three kinds of replay cam",
        heading: "Three apps called “replay cam”, three different jobs",
        paragraphs: ["Before you install anything, check which of these you are looking at. The names overlap, the results do not."],
        table: {
          headers: ["Type", "What it does", "Pick it when"],
          rows: [
            ["Retroactive replay camera", "Holds the last seconds in a loop and saves them when you tap afterwards.", "You never know when the good part will happen: kids, pets, casual matches, fishing."],
            ["Delayed playback camera", "Shows the picture again a few seconds later on the same screen. Some of these apps can record as well.", "You are practising a swing or a jump and want to watch yourself right after."],
            ["Dashcam app", "Records long driving loops and protects a file after an impact.", "The phone is mounted on a car windscreen."],
          ],
        },
      },
      {
        id: "setup",
        tocLabel: "Two-minute setup",
        heading: "Set up your phone as a replay cam",
        paragraphs: ["MomentBack is the first type, a retroactive replay camera. This is the whole routine:"],
        steps: [
          { lead: "Put the phone where the action will be.", body: "Lean it on something steady or use a small tripod, upright, with a little more space around the scene than you think you need. MomentBack records in portrait." },
          { lead: "Open MomentBack and pick a replay length.", body: "30 seconds suits most situations. 15 seconds is enough when you will tap straight away." },
          { lead: "Wait for READY.", body: "From here the last seconds are always held in the app’s private storage and older ones are overwritten. Nothing reaches your gallery yet." },
          { lead: "Tap SAVE after it happens.", body: "The seconds before your tap become the start of the clip and recording goes on. Tap STOP when the moment is over." },
        ],
        showScreens: {
          provenance: "Interface captured from MomentBack on a Samsung Galaxy M21. The illustrated kingfisher scene is placed in the viewfinder and newest clip thumbnail; the first screen also shows Pro replay lengths.",
          items: [
            { file: "hold", title: "1. Ready", body: "The last 30 seconds are being held.", alt: "MomentBack replay camera showing READY 30s and the SAVE button." },
            { file: "save", title: "2. Saved", body: "The seconds before the tap are kept while recording continues.", alt: "MomentBack after tapping SAVE, with the clip timer running." },
            { file: "keep", title: "3. In your clips", body: "One MP4, ready to play or share.", alt: "MomentBack clips list with a newly saved replay." },
          ],
        },
      },
      {
        id: "sports",
        tocLabel: "Using it for sport and family",
        heading: "What works in practice",
        paragraphs: ["A few habits make the difference between a clip you share and one you delete."],
        bullets: [
          { lead: "Garden football or basketball:", body: "stand the phone behind the goal line or beside the hoop and choose 30 seconds, so the build-up is in the clip too." },
          { lead: "First steps and birthdays:", body: "arm the camera before you sit down. You can watch with your own eyes and tap later." },
          { lead: "Screen off or another app open:", body: "with the phone still pointing at the scene, QUICK SAVE in the notification keeps the replay without going back to MomentBack." },
        ],
      },
      {
        id: "checklist",
        tocLabel: "What to check in any replay cam",
        heading: "Check these before you choose a replay cam app",
        paragraphs: ["These questions apply to every app in this category, ours included."],
        callout: {
          title: "Four honest questions",
          bullets: [
            { lead: "Does it save after the fact?", body: "Look for “last 30 seconds” or “pre-record” in the description. Some delayed playback apps only show the replay, others can also record it." },
            { lead: "Where do the videos go?", body: "MomentBack writes an MP4 to Movies/MomentBack on your phone. There is no account and no upload." },
            { lead: "What does it cost?", body: "In MomentBack 15 and 30 seconds are free without ads. 60 and 120 seconds, plus 1080p60 and 4K30 on supported phones, come with a one-time Pro purchase." },
            { lead: "What about battery?", body: "Any replay cam keeps the camera running, so the phone gets warmer and uses more power. Stop capture when you are done." },
          ],
        },
      },
    ],
    faqEyebrow: "Common questions",
    faqHeading: "Replay cam questions",
    faq: [
      { q: "Is there a free replay cam app for Android?", a: "Yes. MomentBack keeps the last 15 or 30 seconds for free, without ads or an account. Longer replays are an optional one-time purchase." },
      { q: "Can a replay cam recover something from before I opened it?", a: "No app can. The camera has to be open and ready first. For a full 30-second replay it must have been ready for at least 30 seconds." },
      { q: "Can I watch the replay in slow motion?", a: "MomentBack saves a normal-speed MP4. Open the clip in your gallery or a video editor if you want to slow it down." },
      { q: "Can I use it as a dashcam?", a: "It is not made for driving. A dashcam app detects impacts and records long driving loops. MomentBack does neither." },
    ],
  },

  /* =========================================================================
   * 4B. REHBER — TR: Replay kamera uygulaması
   * ========================================================================= */
  {
    slug: "replay-cam-tr",
    pairId: "replay-cam",
    locale: "tr",
    category: "guide",
    path: "/momentback/tr/rehberler/replay-kamera-uygulamasi/",
    campaignKey: "web_guide_replaycam_tr",
    publishedDate: "2026-12-21",
    publishedLabel: "21 Aralık 2026",
    title: "Replay Kamera Uygulaması: Türleri ve Kullanımı",
    description:
      "Replay kamera uygulaması, kamera açıkken son saniyeleri tutar, güzel bir an yaşanınca o saniyeleri kaydetmenizi sağlar. Üç türün farkı ve telefonu hazırlama adımları.",
    ogImage: `${W}/og-image.jpg`,
    ogAlt: "MomentBack, Android için replay kamera uygulaması",
    eyebrow: "Android Geri Kayıt Rehberi",
    h1: "Android için replay kamera uygulaması",
    lede: "Az önce yaşanan anı kaydeder, ama tek şartla: kamera o sırada açık olmalı. Üç tür replay kameranın farkını ve telefonunuzu nasıl hazırlayacağınızı anlattık.",
    intro:
      "Maç başlamadan ya da çocuk oyuna dalmadan uygulamayı açıp telefonu o yöne çevirin. Kamera açık kaldıkça son saniyeler elinizin altında durur. Güzel bir şey olunca düğmeye basarsınız, o saniyeler kaydedilir. Kamera açık değilken yaşanan bir anı ise hiçbir uygulama geri getiremez.",
    metaLine: "Android 10+ · Hesap ve bulut yok",
    cardTitle: "Android için Replay Kamera Uygulaması",
    cardSummary: "Üç tür replay kamera, hangisinin neyi kaydettiği ve olaydan önce yapılacak hazırlık.",
    breadcrumbs: [
      { label: "MomentBack", href: "/momentback/tr/" },
      { label: "Replay Kamera Rehberi", href: "/momentback/tr/rehberler/replay-kamera-uygulamasi/" },
    ],
    heroVisual: {
      src: `${W}/moments/sc3-800.webp`,
      width: 800,
      height: 533,
      alt: "Bahçede topa vuran bir çocuğun çizimi; replay kameranın sakladığı türden bir an.",
      caption: "MomentBack web sitesi için hazırlanmış temsilî çizim, uygulamayla çekilmiş görüntü değil.",
    },
    factsAria: "Kısa teknik özet",
    facts: [
      { label: "Ne saklar?", value: "Son 15 veya 30 sn, ücretsiz" },
      { label: "Daha uzunu", value: "Tek seferlik Pro ile 60 ve 120 sn" },
      { label: "Tek şart", value: "Kamera olaydan önce açık olmalı" },
      { label: "Klip nerede?", value: "Telefonunuzda tek MP4, yükleme yok" },
    ],
    sections: [
      {
        id: "turler",
        tocLabel: "Üç tür replay kamera",
        heading: "Adı aynı, işi farklı üç uygulama",
        paragraphs: ["İndirmeden önce hangisine baktığınızı bilin. Adları benziyor, yaptıkları iş benzemiyor."],
        table: {
          headers: ["Tür", "Ne yapar?", "Ne zaman seçilir?"],
          rows: [
            ["Geri kayıt kamerası", "Son saniyeleri sürekli tutar, siz sonradan basınca kaydeder.", "Güzel anın ne zaman geleceği belli değilse: çocuk, evcil hayvan, halı saha, balık."],
            ["Gecikmeli izleme kamerası", "Görüntüyü birkaç saniye sonra aynı ekranda yeniden gösterir. Bazıları kayıt da yapabilir.", "Atış ya da hareket çalışırken kendinizi hemen izlemek istiyorsanız."],
            ["Araç kamerası uygulaması", "Yolu uzun parçalar hâlinde çeker, darbe olunca dosyayı korur.", "Telefon ön camda duruyorsa."],
          ],
        },
      },
      {
        id: "kurulum",
        tocLabel: "İki dakikada hazırlık",
        heading: "Telefonunuzu replay kameraya çevirin",
        paragraphs: ["MomentBack ilk türden, yani geri kayıt kamerası. Yapmanız gerekenlerin hepsi bu:"],
        steps: [
          { lead: "Telefonu olan biteni görecek bir yere koyun.", body: "Sağlam bir yere yaslayın ya da küçük bir tripod kullanın. Telefon dik dursun, kadrajda biraz fazladan boşluk bırakın. MomentBack dikey çeker." },
          { lead: "MomentBack’i açıp süreyi seçin.", body: "Çoğu durumda 30 saniye uygundur. Hemen basacaksanız 15 saniye yeter." },
          { lead: "HAZIR yazısını bekleyin.", body: "Artık son saniyeler uygulamanın kendi alanında tutulur, eskilerin üzerine yazılır. Galerinize henüz bir şey düşmez." },
          { lead: "Olay yaşanınca KAYDET’e basın.", body: "Bastığınız andan önceki saniyeler klibin başına girer, çekim sürer. Yeterli olunca DURDUR’a basın." },
        ],
        showScreens: {
          provenance: "Arayüz, Samsung Galaxy M21’deki MomentBack’ten alındı. Vizördeki ve klip önizlemesindeki yalıçapkını sahnesi çizimdir. İlk ekranda Pro süreleri de görünür. Ekran görüntüleri İngilizce, uygulama Türkçe de kullanılıyor.",
          items: [
            { file: "hold", title: "1. Hazır", body: "Son 30 saniye tutuluyor.", alt: "READY 30s yazısı ve SAVE düğmesiyle MomentBack replay kamera ekranı." },
            { file: "save", title: "2. Kaydedildi", body: "Önceki saniyeler korundu, çekim sürüyor.", alt: "SAVE’e basıldıktan sonra klip sayacı çalışan MomentBack ekranı." },
            { file: "keep", title: "3. Kliplerde", body: "İzlemeye ve paylaşmaya hazır tek MP4.", alt: "Yeni kaydedilen klibi gösteren MomentBack klip listesi." },
          ],
        },
      },
      {
        id: "kullanim",
        tocLabel: "Maçta ve evde kullanım",
        heading: "Çekimde işe yarayan alışkanlıklar",
        paragraphs: ["İyi bir klip çoğu zaman birkaç küçük hazırlığa bakar."],
        bullets: [
          { lead: "Futbol ya da basketbol:", body: "telefonu kale arkasına ya da potanın yanına koyup 30 saniyeyi seçin. Golden ya da basketten önceki pas da klibe girer." },
          { lead: "İlk adım, doğum günü:", body: "oturmadan önce kamerayı hazır edin. Anı kendi gözünüzle izleyin, düğmeye sonra basın." },
          { lead: "Ekran kapalıyken ya da başka uygulamadayken:", body: "telefon hâlâ o yöne bakıyorsa bildirimdeki HIZLI KAYDET yeterli, MomentBack’e dönmeniz gerekmez." },
        ],
      },
      {
        id: "kontrol-listesi",
        tocLabel: "Seçerken neye bakmalı?",
        heading: "Replay kamera seçerken bunlara bakın",
        paragraphs: ["Bu sorular yalnız bizim için değil, bu türdeki her uygulama için geçerli."],
        callout: {
          title: "Sormanız gereken dört soru",
          bullets: [
            { lead: "Olaydan sonra kaydediyor mu?", body: "Açıklamada “son 30 saniye” ya da “ön kayıt” ifadesini arayın. Gecikmeli izleme uygulamalarının bir kısmı yalnızca gösterir, bir kısmı kayıt da yapar." },
            { lead: "Videolar nereye gidiyor?", body: "MomentBack klibi telefonunuzdaki Movies/MomentBack klasörüne yazar. Hesap da yükleme de yok." },
            { lead: "Ücreti ne?", body: "MomentBack’te 15 ve 30 saniye reklamsız ve ücretsiz. 60 ve 120 saniye ile destekleyen telefonlarda 1080p60 ve 4K30 tek seferlik Pro’ya dahil." },
            { lead: "Pili ne kadar yorar?", body: "Her replay kamera, kamerayı sürekli açık tutar. Telefon ısınır, pil daha hızlı biter. İşiniz bitince çekimi durdurun." },
          ],
        },
      },
    ],
    faqEyebrow: "Sık sorulanlar",
    faqHeading: "Replay kamera hakkında sorular",
    faq: [
      { q: "Android için ücretsiz replay kamera uygulaması var mı?", a: "Var. MomentBack son 15 veya 30 saniyeyi reklamsız, hesap açmadan ve ücretsiz saklar. Daha uzun süreler, isterseniz tek seferlik bir ödemeyle açılır." },
      { q: "Uygulamayı açmadan önceki anı geri getirir mi?", a: "Hayır, bunu hiçbir uygulama yapamaz. Kameranın önceden açık ve hazır olması gerekir. Tam 30 saniyelik kayıt için de en az 30 saniye önce hazır duruma geçmiş olması gerekir." },
      { q: "Klibi ağır çekimde izleyebilir miyim?", a: "MomentBack klibi normal hızda kaydeder. Yavaşlatmak için galerinizdeki düzenleyiciyi ya da bir video uygulamasını kullanabilirsiniz." },
      { q: "Araç kamerası olarak kullanılır mı?", a: "Sürüş için tasarlanmadı. Araç kamerası uygulamaları darbeyi algılar ve uzun sürüşü döngüyle kaydeder. MomentBack bunları yapmaz." },
    ],
  },
];

export const editorialBySlug: Record<EditorialSlug, EditorialPage> = Object.fromEntries(
  editorialPages.map((p) => [p.slug, p]),
) as Record<EditorialSlug, EditorialPage>;

export const getEditorialPage = (slug: EditorialSlug): EditorialPage => editorialBySlug[slug];

export const editorialAlternates = (pairId: EditorialPairId): { hreflang: string; href: string }[] => {
  const enPage = editorialPages.find((p) => p.pairId === pairId && p.locale === "en")!;
  const trPage = editorialPages.find((p) => p.pairId === pairId && p.locale === "tr")!;
  return [
    { hreflang: "en", href: enPage.path },
    { hreflang: "tr", href: trPage.path },
    { hreflang: "x-default", href: enPage.path },
  ];
};
