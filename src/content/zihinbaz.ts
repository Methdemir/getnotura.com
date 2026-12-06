/**
 * Zihinbaz — Sarper Studios'un Türkiye popüler kültürü için karakter ve ünlü
 * tahmin oyunu. `/zihinbaz/` altında yalnızca Türkçe olarak yayımlanır.
 *
 * Gizlilik ve veri akışı ifadeleri doğrudan uygulama kaynak kodundan
 * (Mobile-Portfolio/apps/KimO: kimo_cloud_service.dart, wiki_image.dart,
 * settings_sheet.dart, AndroidManifest.xml) doğrulanmıştır.
 */

export const zihinbaz = {
  name: "Zihinbaz",
  slogan: "Sen düşün, ben bulayım.",
  publisher: "Sarper Studios",
  supportEmail: "support@sarperstudios.com",
  androidPackage: "com.sarperstudios.zihinbaz",
  characterCount: "2.541",
  questionCount: "247",
  effectiveDate: "6 Aralık 2026",
  effectiveDateIso: "2026-12-06",
  paths: {
    home: "/zihinbaz/",
    privacy: "/zihinbaz/privacy/",
  },
} as const;

export type ZihinbazPage = keyof typeof zihinbaz.paths;

export const zihinbazPath = (page: ZihinbazPage) => zihinbaz.paths[page];

export const howItWorksSteps = [
  {
    step: "01",
    title: "Aklından birini tut",
    body: "Türkiye'den bir sanatçı, sporcu, oyuncu, dizi veya film karakteri, tarihî figür ya da internet fenomeni seç.",
  },
  {
    step: "02",
    title: "Soruları yanıtla",
    body: "Puhu'nun evet-hayır sorularını beş seçenekle yanıtla: Evet, Sanırım evet, Bilmiyorum, Sanırım hayır veya Hayır.",
  },
  {
    step: "03",
    title: "Tahmini gör, koleksiyonu büyüt",
    body: "Puhu aklındaki ismi bulduğunda karakter Kültür Albümü'nde açılır. Bilemezse karakteri Puhu'ya öğretebilirsin.",
  },
] as const;

export const zihinbazFeatures = [
  {
    title: "2.541 karakter, 247 soru",
    body: "Müzik, sinema, televizyon, spor, edebiyat, tarih ve internet kültürü — Türkiye popüler kültürüne göre derlenmiş, denetimli veri seti.",
  },
  {
    title: "Çevrimdışı çalışan tahmin motoru",
    body: "Tahmin motoru doğrudan telefonunda çalışır. İnternet bağlantın yokken de tur oynayabilir, koleksiyonunu ve serini sürdürebilirsin.",
  },
  {
    title: "Kültür Albümü ve günlük seri",
    body: "Puhu'nun bildiği karakterler albümünde toplanır; oynadığın turları, doğru tahmin serini ve albüm ilerlemeni takip edersin.",
  },
  {
    title: "Puhu'ya Öğret",
    body: "Aklındaki karakter arşivde yoksa ya da Puhu yanıldıysa birkaç dokunuşla karakteri öğretebilir, sonraki turların daha isabetli olmasına katkı sağlayabilirsin.",
  },
] as const;

export interface PolicyLink {
  href: string;
  label: string;
}

export interface PolicySection {
  id: string;
  heading: string;
  paragraphs: string[];
  list?: string[];
  after?: string[];
  links?: PolicyLink[];
}

/** "Bir bakışta": hangi bilginin nerede tutulduğu. */
export const privacyGlance = [
  { what: "Kültür Albümü, seri ve ses/titreşim tercihleri", where: "Telefonunuzda", local: true },
  { what: "Çevrimdışı öğrenme ve gönderim kuyruğu", where: "Telefonunuzda", local: true },
  {
    what: "Anonim oyun istatistikleri (kurulum kimliğiyle)",
    where: "Supabase · kişisel veri içermez",
    local: false,
  },
  {
    what: "Puhu'ya Öğret ile gönderdiğiniz karakter önerileri",
    where: "İsteğe bağlı · Supabase",
    local: false,
  },
  {
    what: "Karakter portre görselleri ve lisans atıfları",
    where: "Wikimedia Commons / Wikipedia / Wikidata (doğrulanmış özgür lisans)",
    local: false,
  },
  {
    what: "Görsel paylaşım kartları (4:5 ve 9:16 PNG)",
    where: "Yalnızca telefonunuzda üretilir · sunucuya yüklenmez",
    local: true,
  },
  {
    what: "Reklamlar ve reklam kimliği (AAID/IDFA)",
    where: "Mevcut sürümde (v2.0.0) kullanılmaz",
    local: true,
  },
  { what: "Hesap veya oturum açma", where: "Kullanılmaz", local: true },
] as const;

export const privacyIntro =
  "Bu politika, Sarper Studios tarafından yayımlanan Zihinbaz Android uygulamasının (v2.0.0) bilgilerinizi nasıl ele aldığını açıklar. Uygulama hesap açmanızı veya giriş yapmanızı istemez, kişisel kimlik bilginizi toplamaz ve mevcut sürümde reklam göstermez.";

export const privacySections: PolicySection[] = [
  {
    id: "telefonda",
    heading: "Telefonunuzda saklanan bilgiler",
    paragraphs: [
      "Oyun deneyiminiz için gereken aşağıdaki bilgiler yalnızca telefonunuzda, uygulamanın yerel deposunda (SharedPreferences) tutulur:",
    ],
    list: [
      "Kültür Albümü'nde açtığınız karakterler, oynanan tur sayısı ve tahmin serisi.",
      "Ses efektleri ve titreşim (haptics) tercihleri.",
      "Cihazınızda öğrettiğiniz özel karakter kayıtları ve yerel öğrenme matrisi.",
      "İnternet yokken oluşan anonim istatistiklerin veya karakter önerilerinin geçici gönderim kuyruğu.",
    ],
    after: [
      "Uygulama verilerini Android ayarlarından temizlediğinizde veya uygulamayı kaldırdığınızda bu yerel kayıtlar silinir.",
    ],
  },
  {
    id: "istatistikler",
    heading: "Anonim oyun istatistikleri ve Puhu'ya Öğret",
    paragraphs: [
      "Tahmin motorunun soru sıralamasını ve isabet oranını iyileştirmek amacıyla uygulama, yalnızca cihaz üzerinde rastgele üretilen anonim bir kurulum kimliği (UUIDv4) kullanarak Supabase sunucularına temel oyun olayları (örneğin turun başlaması, tahminin tutması veya yanılması, soru yanıt istatistikleri) iletebilir.",
      "Puhu'ya Öğret özelliğini kullandığınızda girdiğiniz karakter adı, açıklaması ve yanıtlar da aynı anonim kurulum kimliğiyle Supabase'e gönderilir. Bu alana kişisel bilgi (adınız, telefonunuz, e-postanız) yazmamanızı öneririz.",
      "Adınız, e-posta adresiniz, telefon numaranız, konumunuz veya reklam tanımlayıcınız (AAID/IDFA) toplanmaz ve bu kayıtlara eklenmez. İnternet yokken gönderimler cihazda kuyrukta bekler ve bağlantı sağlandığında iletilir.",
    ],
    links: [
      {
        href: "https://supabase.com/privacy",
        label: "Supabase gizlilik politikası",
      },
    ],
  },
  {
    id: "gorseller",
    heading: "Karakter portreleri, paylaşım kartları ve ağ istekleri",
    paragraphs: [
      "Tahmin ekranında, Kültür Albümü'nde ve paylaşım kartlarında yalnızca kullanım hakkı, eser sahibi ve kesin lisansı doğrulanmış özgür Wikimedia Commons (CC BY, CC BY-SA, CC0, Kamu Malı) portreleri gösterilir. Bu görselleri ve lisans/atıf meta verilerini indirmek için yalnızca Wikimedia sunucularına (upload.wikimedia.org, thumb.wikimedia.org, commons.wikimedia.org, wikipedia.org, wikidata.org) standart HTTPS istekleri yapılır ve sonuçlar cihazda önbelleğe alınır.",
      "Lisansı doğrulanamayan görseller ve üçüncü parti TV/müzik API'leri çağrılmaz; bu karakterlerde tamamen cihazınızda çizilen yerel monogram gösterilir. Uygulama yazı tipleri (Baloo 2 ve Nunito) paket içine gömülüdür; harici yazı tipi sunucularına istek yapılmaz.",
      "4:5 ve 9:16 görsel paylaşım kartları tamamen cihazınızda PNG olarak üretilir ve yalnızca siz Android paylaşım ekranını kullandığınızda seçtiğiniz uygulamaya iletilir; sunucularımıza yüklenmez.",
    ],
    links: [
      {
        href: "https://foundation.wikimedia.org/wiki/Policy:Privacy_policy",
        label: "Wikimedia gizlilik politikası",
      },
    ],
  },
  {
    id: "reklam-ve-hesap",
    heading: "Hesap durumu ve reklamlar",
    paragraphs: [
      "Zihinbaz'ı kullanmak için hesap açmanız veya oturum açmanız gerekmez.",
      "Uygulamanın mevcut sürümünde (v2.0.0) reklam gösterilmez, reklam kimliği (AAID/IDFA) toplanmaz ve herhangi bir reklam SDK'sı başlatılmaz. Gelecek sürümlerde reklam eklenirse bu politika önceden güncellenir ve gerekli onay ekranları sunulur.",
    ],
  },
  {
    id: "izinler",
    heading: "Uygulama izinleri",
    paragraphs: [
      "Zihinbaz Android üzerinde yalnızca ağ erişimi (INTERNET) iznini ister; bu izin karakter portrelerini yüklemek, güncel karakter/istatistik senkronizasyonu yapmak ve Puhu'ya Öğret gönderimlerini iletmek için kullanılır. Kamera, mikrofon, konum, rehber veya dosya erişimi istenmez.",
    ],
  },
  {
    id: "cocuklar",
    heading: "Çocukların gizliliği",
    paragraphs: [
      "Uygulama kişisel kimlik bilgisi toplamaz ve kullanıcı hesabı barındırmaz. Yine de bir çocuğun Puhu'ya Öğret metin alanına yanlışlıkla kişisel bilgi yazdığını düşünüyorsanız bize e-posta ile ulaşabilirsiniz; ilgili kaydı inceler ve sileriz.",
    ],
  },
  {
    id: "degisiklikler",
    heading: "Bu politikadaki değişiklikler",
    paragraphs: [
      "Uygulamanın veri akışı değiştiğinde bu sayfa güncellenir ve üstteki yürürlük tarihi yenilenir.",
    ],
  },
  {
    id: "iletisim",
    heading: "İletişim",
    paragraphs: [
      "Zihinbaz veya gizlilik uygulamalarımız hakkında sorularınız ya da veri kaldırma talepleriniz için Sarper Studios destek adresine yazabilirsiniz:",
    ],
  },
];

export const privacyFootnote =
  "Zihinbaz, Sarper Studios tarafından bağımsız olarak geliştirilen bir tahmin oyunudur. Karakter portreleri açık ansiklopedi arşivlerinden derlenmiştir ve ilgili katkıcıların lisans koşullarına tabidir.";
