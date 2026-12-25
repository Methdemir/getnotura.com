/**
 * HMM Lite — oto servisleri için iş takibi uygulaması. `/hmm-lite/` altında:
 * Türkçe ürün sayfası, Türkçe + İngilizce gizlilik politikası ve hesap silme
 * sayfası (Google Play hesap silme bağlantısı).
 *
 * Veri akışı ifadeleri uygulama kaynağından doğrulandı
 * (Mobile-Portfolio/apps/hmm-lite-googleplay: AndroidManifest.xml,
 * lib/core/db/app_database.dart, lib/core/sync/, lib/features/intake/).
 * Uygulamanın veri akışı değişirse bu dosya da değişmeli.
 */

export type HmmLocale = "tr" | "en";
export type HmmPage = "home" | "privacy" | "deleteAccount";

export const hmmLite = {
  name: "HMM Lite",
  publisher: "Sarper Studios",
  supportEmail: "support@sarperstudios.com",
  androidPackage: "com.sarperstudios.hmmlite.play",
  /** İlk yayın günü; metin değişirse güncellenir. */
  effectiveDate: { tr: "25 Aralık 2026", en: "25 December 2026" },
  effectiveDateIso: "2026-12-25",
} as const;

export const hmmPaths = {
  home: { tr: "/hmm-lite/" },
  privacy: { tr: "/hmm-lite/privacy/", en: "/hmm-lite/en/privacy/" },
  deleteAccount: { tr: "/hmm-lite/delete-account/", en: "/hmm-lite/en/delete-account/" },
} as const;



/** Karşılıklı hreflang seti; ürün sayfası yalnız Türkçedir. */
export function hmmAlternates(page: HmmPage): { hreflang: string; href: string }[] {
  if (page === "home") return [];
  const group = hmmPaths[page];
  return [
    { hreflang: "tr", href: group.tr },
    { hreflang: "en", href: group.en },
    { hreflang: "x-default", href: group.tr },
  ];
}

export interface HmmSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  list?: string[];
  after?: string[];
}

export interface HmmDocument {
  title: string;
  metaTitle: string;
  description: string;
  intro: string;
  dateLabel: string;
  sections: HmmSection[];
}

export const hmmFeatures = [
  {
    title: "Araç kabulü",
    body: "Plaka ve şasi numarasını kameradan okuyun ya da elle yazın. Kilometre, müşteri ve şikâyet tek akışta kaydedilir.",
  },
  {
    title: "Parça ve işçilik",
    body: "Parçaları KDV dahil fiyatla ekleyin, işçiliği toplu yazın. Genel toplam kendiliğinden hesaplanır.",
  },
  {
    title: "Stok",
    body: "Stoktaki parça işe eklenince düşer, iş iptal edilince geri döner.",
  },
  {
    title: "Servis belgesi",
    body: "Servisinizin adı ve logosuyla PDF belge oluşturun, müşteriye telefondan gönderin.",
  },
] as const;

export const hmmSteps = [
  {
    title: "Hesabınızı biz açarız",
    body: "Uygulamada herkese açık kayıt yoktur. Servisiniz için tek kullanımlık bir kayıt kodu veririz.",
  },
  {
    title: "Kodla kurulumu tamamlayın",
    body: "Giriş ekranında “Kayıt kodum var” seçeneğine dokunun, servis bilgilerinizi ve şifrenizi girin.",
  },
  {
    title: "Ustalarınızı davet edin",
    body: "Her usta kendi telefonuna gelen davet koduyla servisinize katılır.",
  },
] as const;

export const hmmPrivacy: Record<HmmLocale, HmmDocument> = {
  tr: {
    title: "Gizlilik Politikası",
    metaTitle: "Gizlilik Politikası — HMM Lite | Sarper Studios",
    description:
      "HMM Lite Android uygulamasının gizlilik politikası: hangi bilgilerin işlendiği, nerede saklandığı, kimlerin gördüğü ve nasıl silindiği.",
    intro:
      "HMM Lite, oto servislerinin araç kabulü, iş emri, stok ve servis belgesi takibi için kullandığı bir iş uygulamasıdır. Hesaplar yalnız davetle açılır. Uygulamada reklam yoktur, reklam kimliği kullanılmaz ve bilgileriniz satılmaz.",
    dateLabel: "Yürürlük tarihi",
    sections: [
      {
        id: "sorumlu",
        heading: "Bilgilerden kim sorumlu?",
        paragraphs: [
          "Servisin müşterilerine, araçlarına ve işlerine ait kayıtlar o servise aittir; neyin kaydedileceğine servis karar verir. Sarper Studios bu kayıtları servis adına saklar ve işler.",
          "Kullanıcı hesapları ve servis üyeliği bilgilerinden Sarper Studios sorumludur.",
        ],
      },
      {
        id: "bilgiler",
        heading: "İşlenen bilgiler",
        list: [
          "Hesap: ad soyad, cep telefonu, görev (yönetici veya usta), bağlı olunan servis. Şifre okunabilir hâlde saklanmaz.",
          "Servis: servis adı, telefon, adres, il, isteğe bağlı e-posta, logo, hizmet verilen markalar ve üyelik tarihleri.",
          "Araç ve müşteri: plaka, şasi numarası, marka, model, yıl, yakıt türü, kilometre, aracı getiren kişinin adı ve telefonu, telefon doğrulama zamanı.",
          "İş kayıtları: şikâyet ve notlar, parçalar, işçilik, fiyatlar, stok hareketleri, servis belgeleri ve işlemi kimin ne zaman yaptığı.",
          "Fotoğraflar: kullanıcının işe kendisinin eklediği araç fotoğrafları.",
        ],
        after: [
          "Uygulama konum, rehber, takvim veya SMS bilgisi istemez. T.C. kimlik veya vergi numarası istemez ve ruhsattan okumaz.",
        ],
      },
      {
        id: "kamera",
        heading: "Kamera ve ruhsat okuma",
        paragraphs: [
          "Ruhsattan yalnız plaka ve şasi numarası okunur. Okuma telefonda yapılır; ruhsat görüntüsü saklanmaz ve sunucumuza gönderilmez.",
          "Metin tanımada Google ML Kit de kullanılır. ML Kit görüntüyü telefonda işler; Google’a cihaz ve performans bilgisi gibi teknik kullanım verileri gönderebilir.",
          "Araç fotoğrafı eklemek isterseniz seçtiğiniz fotoğraf iş kaydıyla birlikte sunucuya yüklenir.",
        ],
      },
      {
        id: "mikrofon",
        heading: "Mikrofon ve sesle yazma",
        paragraphs: [
          "Mikrofon yalnız sesle yazma düğmesine dokunduğunuzda çalışır. Konuşma, telefonunuzdaki ses tanıma hizmeti (çoğu telefonda Google) tarafından yazıya çevrilir ve bu hizmet sesi kendi sunucularında işleyebilir. HMM Lite ses kaydı saklamaz, yalnız oluşan yazıyı alana ekler.",
        ],
      },
      {
        id: "saklama",
        heading: "Nerede saklanır, kim görür?",
        paragraphs: [
          "Kayıtlar, barındırma hizmeti aldığımız Supabase üzerinde, Almanya’nın Frankfurt bölgesindeki sunucularda tutulur. Uygulama ile sunucu arasındaki bağlantı şifrelidir (HTTPS).",
          "Çevrimdışı çalışabilmek için kayıtların bir kopyası telefonda tutulur. Uygulama kaldırıldığında bu kopya silinir.",
          "Kayıtları yalnız aynı servisin yetkili kullanıcıları görür. Ekibimiz destek ve bakım için gerektiğinde erişebilir. Güvenlik için sunucu, bağlantı zamanı ve IP adresi gibi teknik kayıtlar tutabilir.",
        ],
      },
      {
        id: "paylasim",
        heading: "Bilgiler kimlerle paylaşılır?",
        list: [
          "Supabase: veritabanı, dosya saklama ve oturum hizmeti.",
          "Sizin seçtiğiniz uygulamalar: belge veya mesajı WhatsApp gibi bir uygulamayla gönderdiğinizde, yalnız o içerik seçtiğiniz uygulamaya iletilir.",
          "Yetkili kurumlar: yalnız yasal zorunluluk hâlinde.",
        ],
        after: ["Bilgiler reklam amacıyla kullanılmaz ve üçüncü kişilere satılmaz."],
      },
      {
        id: "sure",
        heading: "Saklama süresi ve silme",
        paragraphs: [
          "Hesap bilgileri hesap açık olduğu sürece, servis kayıtları servis uygulamayı kullandığı sürece saklanır.",
          "Hesabınızın silinmesini uygulamada Menü → Hesabımı sil adımından veya hesap silme sayfasından isteyebilirsiniz. Talepler en geç 30 gün içinde sonuçlanır. Hesaba ait kişisel bilgiler silinir veya kişiyle ilişkilendirilemeyecek hâle getirilir.",
          "Yasal olarak saklanması gereken kayıtlar yalnız zorunlu süre boyunca tutulur. Silinen kayıtlar yedeklerde bir süre daha kalabilir; yedekler yalnız arıza hâlinde geri yükleme için kullanılır.",
        ],
      },
      {
        id: "haklar",
        heading: "Haklarınız",
        paragraphs: [
          "6698 sayılı KVKK’nın 11. maddesine göre bilgilerinizin işlenip işlenmediğini öğrenebilir, düzeltilmesini veya silinmesini isteyebilir ve işlenmesine itiraz edebilirsiniz.",
          "HMM Lite kullanan bir servisin müşterisiyseniz talebinizi önce o servise iletin. Bize yazarsanız talebinizi ilgili servise yönlendiririz.",
        ],
      },
      {
        id: "cocuklar",
        heading: "Çocuklar",
        paragraphs: ["HMM Lite iş kullanımı içindir ve 18 yaşından küçüklere yönelik değildir."],
      },
      {
        id: "degisiklik",
        heading: "Değişiklikler",
        paragraphs: ["Uygulamanın bilgi işleme biçimi değişirse bu sayfa ve üstteki tarih güncellenir."],
      },
      {
        id: "iletisim",
        heading: "İletişim",
        paragraphs: ["Gizlilikle ilgili soru ve talepleriniz için Sarper Studios destek adresine yazabilirsiniz:"],
      },
    ],
  },
  en: {
    title: "Privacy Policy",
    metaTitle: "Privacy Policy — HMM Lite | Sarper Studios",
    description:
      "Privacy policy of the HMM Lite Android app: what information is processed, where it is stored, who can see it and how it is deleted.",
    intro:
      "HMM Lite is a business app that auto repair shops use to track vehicle check-in, work orders, stock and service documents. Accounts are created by invitation only. The app has no ads, uses no advertising ID, and your information is not sold.",
    dateLabel: "Effective date",
    sections: [
      {
        id: "responsible",
        heading: "Who is responsible for the information?",
        paragraphs: [
          "Records about a shop’s customers, vehicles and jobs belong to that shop, and the shop decides what is recorded. Sarper Studios stores and processes these records on the shop’s behalf.",
          "Sarper Studios is responsible for user account and shop membership information.",
        ],
      },
      {
        id: "information",
        heading: "Information we process",
        list: [
          "Account: full name, mobile phone number, role (manager or technician) and the shop the user belongs to. Passwords are not stored in readable form.",
          "Shop: name, phone, address, province, optional e-mail, logo, serviced vehicle brands and membership dates.",
          "Vehicle and customer: licence plate, chassis number (VIN), brand, model, year, fuel type, mileage, name and phone number of the person who brought the vehicle, and the time the phone number was verified.",
          "Job records: complaints and notes, parts, labour, prices, stock movements, service documents, and who did what and when.",
          "Photos: vehicle photos that the user chooses to add to a job.",
        ],
        after: [
          "The app does not ask for location, contacts, calendar or SMS data. It does not ask for national ID or tax numbers and does not read them from the registration card.",
        ],
      },
      {
        id: "camera",
        heading: "Camera and registration card reading",
        paragraphs: [
          "Only the licence plate and chassis number are read from the vehicle registration card. Reading happens on the phone; the image of the card is not kept and is not sent to our server.",
          "Google ML Kit is also used for text recognition. ML Kit processes the image on the phone; it may send Google technical usage data such as device and performance information.",
          "If you choose to add a vehicle photo, that photo is uploaded to the server with the job record.",
        ],
      },
      {
        id: "microphone",
        heading: "Microphone and voice typing",
        paragraphs: [
          "The microphone is used only when you tap the voice typing button. Speech is converted to text by the speech recognition service on your phone (Google on most phones), which may process audio on its own servers. HMM Lite does not store audio; it only inserts the resulting text.",
        ],
      },
      {
        id: "storage",
        heading: "Where it is stored and who can see it",
        paragraphs: [
          "Records are stored with our hosting provider Supabase, on servers in the Frankfurt region of Germany. The connection between the app and the server is encrypted (HTTPS).",
          "A copy of the records is kept on the phone so the app can work offline. That copy is deleted when the app is uninstalled.",
          "Only authorised users of the same shop can see its records. Our team may access them when needed for support and maintenance. For security, the server may keep technical logs such as connection time and IP address.",
        ],
      },
      {
        id: "sharing",
        heading: "Who information is shared with",
        list: [
          "Supabase: database, file storage and sign-in service.",
          "Apps you choose: when you send a document or message through an app such as WhatsApp, only that content is passed to the app you selected.",
          "Authorities: only where required by law.",
        ],
        after: ["Information is not used for advertising and is not sold to third parties."],
      },
      {
        id: "retention",
        heading: "Retention and deletion",
        paragraphs: [
          "Account information is kept while the account is open, and shop records are kept while the shop uses the app.",
          "You can ask for your account to be deleted in the app under Menü → Hesabımı sil, or on the account deletion page. Requests are completed within 30 days at the latest. Personal information in the account is deleted or made impossible to link to a person.",
          "Records that must be kept by law are held only for the required period. Deleted records may remain in backups for some time; backups are used only to restore the service after a failure.",
        ],
      },
      {
        id: "rights",
        heading: "Your rights",
        paragraphs: [
          "Under Article 11 of Turkish Personal Data Protection Law No. 6698 you can ask whether your information is processed, request correction or deletion, and object to processing.",
          "If you are a customer of a shop that uses HMM Lite, please contact that shop first. If you write to us, we will forward your request to the shop.",
        ],
      },
      {
        id: "children",
        heading: "Children",
        paragraphs: ["HMM Lite is for business use and is not directed at anyone under 18."],
      },
      {
        id: "changes",
        heading: "Changes",
        paragraphs: ["If the way the app processes information changes, this page and the date above are updated."],
      },
      {
        id: "contact",
        heading: "Contact",
        paragraphs: ["For privacy questions and requests, write to Sarper Studios support:"],
      },
    ],
  },
};

export const hmmDelete: Record<HmmLocale, HmmDocument & { mailLabel: string; mailSubject: string; mailBody: string }> = {
  tr: {
    title: "HMM Lite hesabını sil",
    metaTitle: "Hesap Silme — HMM Lite | Sarper Studios",
    description: "HMM Lite hesabınızın ve hesabınıza bağlı bilgilerin silinmesini nasıl isteyeceğiniz, nelerin silindiği ve nelerin kaldığı.",
    intro:
      "Sarper Studios tarafından yayımlanan HMM Lite uygulamasındaki hesabınızın ve hesabınıza bağlı bilgilerin silinmesini buradan isteyebilirsiniz. Uygulamanın telefonda kurulu olması gerekmez.",
    dateLabel: "Güncelleme tarihi",
    mailLabel: "Silme talebini e-postayla gönder",
    mailSubject: "HMM Lite hesap silme talebi",
    mailBody: "HMM Lite hesabımın silinmesini istiyorum.\n\nAd soyad: \nServis adı: \nHesapta kayıtlı telefon numarası: \n",
    sections: [
      {
        id: "nasil",
        heading: "Nasıl istenir?",
        list: [
          "Uygulamadan: Menü → Hesabımı sil → Silme talebi gönder.",
          "Uygulama olmadan: destek adresimize ad soyadınızı, servisinizin adını ve hesabınızda kayıtlı telefon numarasını yazın.",
        ],
        after: [
          "Talebin size ait olduğunu doğrulamak için hesapta kayıtlı telefon numarasından sizinle iletişime geçeriz. Şifrenizi hiçbir zaman istemeyiz.",
        ],
      },
      {
        id: "silinen",
        heading: "Silinenler",
        list: [
          "Giriş hesabınız, telefon numaranız ve şifreniz.",
          "Profilinizdeki adınız.",
          "Servisin başka yöneticisi yoksa ve servisi kapatmak istiyorsanız: servisin araç, müşteri, iş emri, stok, fotoğraf ve belge kayıtları.",
        ],
      },
      {
        id: "kalan",
        heading: "Kalanlar",
        list: [
          "Servisin iş kayıtları servise aittir; servis çalışmaya devam ediyorsa kayıtlar kalır ve kişisel hesabınızla bağı kaldırılır.",
          "Yasal olarak saklanması gereken kayıtlar, yalnız zorunlu süre boyunca.",
        ],
      },
      {
        id: "sure",
        heading: "Ne kadar sürer?",
        paragraphs: [
          "Talepler en geç 30 gün içinde sonuçlanır ve sonuç size bildirilir. Uygulamayı telefondan kaldırmak hesabınızı silmez.",
        ],
      },
    ],
  },
  en: {
    title: "Delete your HMM Lite account",
    metaTitle: "Account Deletion — HMM Lite | Sarper Studios",
    description: "How to request deletion of your HMM Lite account and associated data, what is deleted and what is kept.",
    intro:
      "Use this page to request deletion of your account and associated data in HMM Lite, an app published by Sarper Studios. You do not need to have the app installed.",
    dateLabel: "Last updated",
    mailLabel: "Send the deletion request by e-mail",
    mailSubject: "HMM Lite account deletion request",
    mailBody: "Please delete my HMM Lite account.\n\nFull name: \nShop name: \nPhone number registered in the account: \n",
    sections: [
      {
        id: "how",
        heading: "How to request deletion",
        list: [
          "In the app: Menü (Menu) → Hesabımı sil (Delete my account) → Silme talebi gönder (Send request).",
          "Without the app: write to our support address with your full name, the name of your shop and the phone number registered in the account.",
        ],
        after: [
          "To confirm that the request is yours, we contact you on the phone number registered in the account. We never ask for your password.",
        ],
      },
      {
        id: "deleted",
        heading: "What is deleted",
        list: [
          "Your sign-in account, phone number and password.",
          "The name in your profile.",
          "If the shop has no other manager and you want to close it: the shop’s vehicle, customer, work order, stock, photo and document records.",
        ],
      },
      {
        id: "kept",
        heading: "What is kept",
        list: [
          "The shop’s job records belong to the shop. If the shop keeps operating, they remain and are no longer linked to your personal account.",
          "Records that must be kept by law, only for the required period.",
        ],
      },
      {
        id: "time",
        heading: "How long it takes",
        paragraphs: [
          "Requests are completed within 30 days at the latest and we inform you of the result. Uninstalling the app does not delete your account.",
        ],
      },
    ],
  },
};
