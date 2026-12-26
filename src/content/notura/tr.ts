import type { NoturaCopy } from "./types";

export const tr: NoturaCopy = {
  ui: {
    skip: "İçeriğe geç",
    language: "Dil",
    menu: "Notura",
    footer: "Notura sayfaları",
    nav: { how: "Nasıl çalışır", explore: "Öğün fikirleri", plans: "Ücretsiz ve Premium", privacy: "Gizlilik" },
    privacy: "Gizlilik politikası",
    terms: "Kullanım koşulları",
    deleteAccount: "Hesabı sil",
    studio: "Tüm Sarper Studios uygulamaları",
    updated: "Son güncelleme: 26 Aralık 2026",
    contents: "Bu sayfada",
    tagline: "Android için kalori sayacı ve öğün takibi.",
  },
  home: {
    meta: {
      title: "Notura: Fotoğraftan kalori hesaplama ve kalori takibi",
      description:
        "Tabağını çek, yaz ya da barkodu okut. Notura kaloriyi, proteini, karbonhidratı ve yağı tahmin eder. Yakında Android için Google Play’de.",
    },
    hero: {
      question: "Ne yedin?",
      lead: "Notura, Sarper Studios’un Android için kalori sayacı ve öğün takip uygulaması. Tabağının fotoğrafını çek ya da kendi cümlenle anlat. Yapay zekâ kaloriyi, proteini, karbonhidratı ve yağı tahmin eder; sonuca bakıp gününe eklersin.",
      soon: "Yakında Google Play’de",
      how: "Nasıl çalıştığına bak",
    },
    shots: {
      today: "Notura’nın Bugün ekranı: kalan kalori, protein, karbonhidrat ve yağ; altında fotoğraflarıyla kahvaltı ve öğle yemeği",
      explore: "Notura’nın Keşfet ekranı: fotoğrafı, kalorisi ve proteiniyle bir akşam yemeği fikri",
      progress: "Notura’nın İlerleme ekranı: son yedi günün kalorileri ve günlük ortalama",
      account: "Notura’nın Hesap ekranı, en altta Hesabı sil satırı",
      note: "Ekranlar uygulamadan, veriler örnek. Öğün görselleri yapay zekâyla üretildi.",
    },
    ways: {
      heading: "Nasıl kolayına gelirse öyle anlat.",
      intro: "Her öğün aynı değil, bu yüzden eklemenin tek bir yolu da yok.",
      items: [
        { name: "Fotoğrafını çek", text: "Tabağını çek ya da galerinden bir fotoğraf seç. Yapay zekâ yiyecekleri tanır, miktarlarını tahmin eder." },
        { name: "Yazarak anlat", text: "“Bir kase yulaf, bir muz” demen yeter. Konuşur gibi yaz." },
        { name: "Barkodu okut", text: "Paketli ürünler için. Ürün bilgileri, herkese açık bir veritabanı olan Open Food Facts’ten gelir." },
        { name: "Ara", text: "Yiyeceği Türkçe adıyla bul, porsiyonunu seç." },
        { name: "Yiyeceklerinden seç", text: "Favorilerin, son yediklerin ve sık yediklerin bir dokunuş uzağında." },
        { name: "Değerleri elle gir", text: "Etiket elindeyse rakamları kendin yazabilirsin." },
      ],
      after: "Fotoğraf ve yazıda önce sonucu görürsün. Miktarı değiştir ya da olmayan yiyeceği çıkar, sonra gününe ekle.",
    },
    explore: {
      heading: "Şimdi ne yesem?",
      intro: "Keşfet, gününden kalana uyan öğünler önerir. Yaşadığın yerde pişen yemeklerden başlar; kalorisi ve proteiniyle 300’den fazla öğün var.",
      more: "Sana daha özel bir fikir istersen, bugün kalan hedeflerine göre yapay zekâya da sorabilirsin.",
      protein: (grams) => `${grams} g protein`,
      note: "Değerler uygulamadaki bir standart porsiyon içindir. Öğün görselleri yapay zekâyla üretildi.",
    },
    progress: {
      heading: "Haftan nasıl geçmiş, gör.",
      intro: "Günlük, haftalık ve aylık görünüm kayıtlarını hedeflerinin yanına koyar. Kayıt girmediğin gün boş görünür, sıfır sayılmaz.",
      items: [
        { name: "Su ve kilo", text: "İkisini de aynı yerde kaydet, gidişatı izle." },
        { name: "Hatırlatmalar", text: "Öğün, su ya da tartı için; gününü ve saatini sen seçersin." },
        { name: "PDF raporu", text: "Bir dönemi saklayabileceğin ya da diyetisyenine gösterebileceğin bir belgeye çevir." },
      ],
    },
    estimate: {
      heading: "Tahmin, tahmindir.",
      body: [
        "Tavaya ne kadar yağ konduğu fotoğraftan anlaşılmaz. Yapay zekâ yiyeceği, porsiyonu ya da kaloriyi yanlış tahmin edebilir. Kaydetmeden önce sonuca bir göz at.",
        "Notura bir günlük, doktor değil. Tıbbi tavsiye vermez. Bir sağlık sorunun varsa, hamileysen ya da yeme bozukluğu geçirdiysen önce doktoruna veya diyetisyenine danış.",
      ],
    },
    plans: {
      heading: "Ücretsiz. Daha fazlası istersen Premium.",
      intro: "Günlük, su, kilo, hatırlatmalar ve öğün fikirleri ücretsiz.",
      feature: "Özellik",
      free: "Ücretsiz",
      premium: "Premium",
      rows: [
        { feature: "Öğün, su, kilo ve hatırlatmalar", free: "yes", premium: "yes" },
        { feature: "Keşfet’teki öğün fikirleri", free: "yes", premium: "yes" },
        { feature: "Yapay zekâ kullanımı", free: "Günde 15, ayda 100", premium: "Günde 30, ayda 500" },
        { feature: "PDF raporu", free: "Ayda 2, her biri 7 günlük", premium: "1–60 günlük, aylık sınır yok" },
        { feature: "Raporda yemek günlüğü", free: "no", premium: "yes" },
        { feature: "Yapay zekâyla dönem değerlendirmesi", free: "no", premium: "yes" },
      ],
      included: "Var",
      notIncluded: "Yok",
      notes: [
        "Fotoğraf, yazı, yapay zekâ önerileri ve öğün değerlendirmesi aynı kullanım hakkını paylaşır.",
        "Premium aylık ya da yıllık bir aboneliktir. Fiyat ülkeye göre değişir; satın almadan önce Google Play’de kendi fiyatını görürsün.",
      ],
    },
    data: {
      heading: "Günlüğün senin.",
      intro: "Kısacası böyle. Ayrıntılar gizlilik politikasında.",
      items: [
        { name: "Reklam yok", text: "Notura’da reklam yok, verilerini de satmıyoruz." },
        { name: "Yapay zekâ yalnız sen isteyince", text: "Fotoğraf ya da yazı, sen analize gönderince gider. Adın ve e-postan onunla gitmez." },
        { name: "Kayıtlarını al", text: "İstediğin zaman hepsini dosya olarak dışa aktar." },
        { name: "Hesabını sil", text: "Hesabını uygulamadan silince içindeki her şey sunucumuzdan da silinir." },
      ],
    },
    questions: {
      heading: "Sık sorulanlar",
      items: [
        { name: "Fotoğraftan kalori hesaplanır mı?", text: "Evet, tahmin olarak. Tabağının fotoğrafını çekersin; Notura’nın yapay zekâsı yiyecekleri tanır, miktarlarını ve kalorilerini tahmin eder. Kaydetmeden önce miktarı değiştirebilir ya da bir yiyeceği çıkarabilirsin." },
        { name: "Sonuç ne kadar doğru?", text: "Bir tahmindir. Fotoğrafta görünmeyen yağ, sos ve porsiyon farkı sonucu değiştirir. Paketli üründe etikete güven: barkod bilgileri herkese açık bir veritabanından gelir ve eski olabilir." },
        { name: "Notura ücretsiz mi?", text: "Günlük, barkod okuma, su ve kilo takibi ücretsiz. Yapay zekâyı ücretsiz planda günde 15, ayda 100 kez kullanabilirsin; Premium bu sınırları yükseltir." },
        { name: "iPhone’da var mı?", text: "Hayır, Notura yalnız Android için." },
      ],
    },
    facts: {
      heading: "Bilmende fayda var",
      rows: [
        { label: "Telefon", value: "Android" },
        { label: "Durum", value: "Yakında Google Play’de" },
        { label: "Giriş", value: "Google hesabıyla" },
        { label: "İnternet", value: "Öğün kaydetmek ve yapay zekâ için gerekli" },
        { label: "Yaş", value: "18 ve üzeri" },
        { label: "Diller", value: "Türkçe, İngilizce, Almanca, İspanyolca, Fransızca, İtalyanca, Brezilya Portekizcesi" },
        { label: "Yayıncı", value: "Sarper Studios" },
        { label: "İletişim", value: "[email](email)" },
      ],
    },
  },
  privacy: {
    meta: {
      title: "Notura gizlilik politikası",
      description: "Notura hangi verileri toplar, yapay zekâya ne gider, verilerin nerede durur ve nasıl silinir.",
    },
    heading: "Gizlilik politikası",
    intro:
      "Notura, Android için bir öğün, su ve kilo günlüğü. Bu sayfada uygulamanın hangi verileri neden topladığını, onları kimin işlediğini ve nasıl silebileceğini anlatıyoruz. Notura’nın 1. sürümü için geçerlidir.",
    glance: {
      heading: "Kısaca",
      what: "Ne",
      where: "Nereye gider",
      rows: [
        { what: "Google’dan gelen ad, e-posta ve profil resmi adresi", where: "Sunucumuz" },
        { what: "IP adresi ve cihaz bilgisi", where: "Sunucumuz" },
        { what: "Profil, hedefler, öğünler, su ve kilo", where: "Telefonun ve sunucumuz" },
        { what: "Kaydettiğin öğün fotoğrafları", where: "Telefonun ve sunucumuz\u00ADdaki özel alan" },
        { what: "Analize gönderdiğin fotoğraf ya da yazı", where: "Sunucumuz üzerinden OpenAI" },
        { what: "Barkod numarası", where: "Open Food Facts" },
        { what: "Hatırlatmalar ve kayıtlı PDF raporları", where: "Yalnız telefonun" },
        { what: "Kart bilgileri", where: "Google Play; biz görmeyiz" },
      ],
    },
    sections: [
      {
        id: "responsible",
        heading: "Sorumlu kim",
        body: ["Notura’yı Sarper Studios yayımlar. Verilerinle ilgili her soru ve istek için [email](email) adresine yaz."],
      },
      {
        id: "sign-in",
        heading: "Google ile giriş",
        body: [
          "Notura’ya Google hesabınla girersin. Google bize e-posta adresini, adını, profil resminin adresini ve hesabın için bir kimlik numarası verir. Bunları Notura hesabını açmak ve geri geldiğinde seni tanımak için kullanırız.",
          "Giriş yaptığında sunucumuz IP adresini ve uygulama ya da cihazınla ilgili teknik bilgiyi oturum kaydına yazar. Bunlar oturumunu açık tutmaya ve hesabını korumaya yarar. Hesabını silince bu kayıtlar da silinir.",
          "Google şifren bize gelmez. Gmail’ini, kişilerini ve dosyalarını göremeyiz.",
        ],
      },
      {
        id: "diary",
        heading: "Girdiğin bilgiler",
        body: [
          {
            list: [
              "Profil: cinsiyet, doğum yılı, boy ve hareket düzeyi.",
              "Hedefler: hedef türü, hedef kilo, haftalık tempo; kalori, besin ve su hedeflerin. Önceki kalori hedeflerini de saklarız.",
              "Öğünler: ad, miktar, kalori, protein, karbonhidrat, yağ, saat ve nasıl eklediğin. Paketli ürünlerde barkod da.",
              "Su ve kilo kayıtların, favori yaptığın yiyecekler.",
              "Ayarlar: dilin ve ölçü birimlerin.",
            ],
          },
          "Bunların bir kısmı sağlığınla ilgili bilgi verir. Onları uygulamayı senin için çalıştırmakta kullanırız: hedeflerini hesaplamak, günlüğünü ve ilerlemeni göstermek, başka bir telefonda giriş yaptığında kayıtlarını geri getirmek için.",
        ],
      },
      {
        id: "photos",
        heading: "Öğün fotoğrafları",
        body: [
          "Fotoğraf çekebilir ya da galerinden seçebilirsin. Uygulama, analize göndermeden önce fotoğrafı küçültür.",
          "Öğünü günlüğüne eklersen fotoğraf da onunla saklanır: bir kopyası telefonunda, bir kopyası sunucumuzda yalnız senin hesabının açabildiği özel alanda. Öğünü silince sunucumuzdaki kopya da silinir. Telefonundaki kopya, uygulamayı bir sonraki açışında temizlenir; fotoğraf yeniyse bir gün sonra.",
          "Fotoğrafta insan ya da belge olmamasına dikkat et.",
        ],
      },
      {
        id: "ai",
        heading: "Yapay zekâya ne gider",
        body: [
          "Yapay zekâ yalnız sen isteyince çalışır. İstek sunucumuz üzerinden OpenAI’a gider, OpenAI onu bizim adımıza işler. Gönderilen bilgi özelliğe göre değişir:",
          {
            list: [
              "Fotoğraf: fotoğrafın ve uygulama dilin.",
              "Yazı: yazdığın metin ve uygulama dilin.",
              "Öğün fikirleri: hangi öğün olduğu, gün için kalan kalori ve besinler, son yediğin en çok sekiz yiyecek, daha önce gösterilen öneriler ve telefonunun ülke ayarı.",
              "Öğün değerlendirmesi: öğünün adı, saati, içindekiler ve değerleri, hedeflerin ve hedef türün, bir de aynı öğünün son iki haftadaki ortalama kalorisi, proteini ve yağı.",
              "Gün değerlendirmesi: o günkü öğünlerin adı, saati, içindekiler ve değerleri, günün suyu, hedeflerin ve hedef türün, bir de son yedi günün ortalamaları. Bu ortalamalarda yiyecek adı olmaz.",
              "Dönem değerlendirmesi (Premium): dönemin ve her haftanın ortalamaları, kalorinin öğünlere dağılımı, hedeflerin, su, dönem başındaki, haftalık ve dönem sonundaki kilon, hedef türün. Yiyecek adları gitmez.",
            ],
          },
          "Bu isteklere adını, e-postanı ya da hesap numaranı eklemeyiz. Yine de yazdığın metinde veya fotoğrafta kişisel bilgi olabilir; göndermek istemediğin şeyleri dışarıda bırak.",
          "OpenAI, bu yolla gönderilen verileri varsayılan olarak modellerini eğitmek için kullanmadığını, kötüye kullanımı saptamak için kayıtları 30 güne kadar, yasa gerektirirse daha uzun sakladığını belirtiyor. Bkz. [OpenAI’ın veri sayfası](openaiData).",
          "Sunucumuz, aynı isteğin iki kez sayılmaması için cevabı ve isteğin teknik kaydını (tür, zaman, model, boyut, varsa hata ve geri çevrilemeyen bir parmak izi) tutar. Fotoğraf ve yazı bu kayda girmez. Kaydın süresi 30 dakikada dolar; bir sonraki yapay zekâ kullanımında ya da hesabını sildiğinde silinir. Sınırları uygulamak için yapay zekâyı kaç kez kullandığını da sayarız.",
          "Bir yapay zekâ sonucunu bildirdiğinde seçtiğin sebep, notun, yapay zekâ yazısının bir bölümü, hangi özellikten geldiği, uygulama dilin ve uygulama sürümü bize ulaşır; fotoğraf gönderilmez. Bildirimleri hataları düzeltmek için kullanırız; 12 ay sonra ya da hesabını sildiğinde sileriz.",
        ],
      },
      {
        id: "barcode",
        heading: "Barkodlar",
        body: [
          "Barkod okuttuğunda ya da yazdığında telefonun, ürünü bulmak için numarayı herkese açık bir gıda veritabanı olan [Open Food Facts](openFoodFacts)’e gönderir. Her internet sitesi gibi o da IP adresini görebilir.",
          "Kamera görüntüsünü Google’ın ML Kit aracı telefonunda okur; biz bu görüntüyü hiçbir yere göndermeyiz. Google’ın açıklamasına göre ML Kit, tanılama ve kullanım analizi için cihaz ve uygulama bilgisi, kurulum kimliği ve performans verisi toplar. Bkz. [Google’ın ML Kit sayfası](mlkit).",
        ],
      },
      {
        id: "premium",
        heading: "Premium satın alma",
        body: [
          "Ödemeyi Google Play alır, kart bilgilerini hiç görmeyiz. Premium’u açmak için satın alma kodunu, ürünü, abonelik durumunu ve yenileme ya da bitiş tarihini alıp saklar, bunları Google’dan doğrularız.",
        ],
      },
      {
        id: "permissions",
        heading: "Telefonundaki izinler",
        body: [
          {
            list: [
              "Kamera: öğün fotoğrafı çekmek ve barkod okutmak için.",
              "Bildirim, titreşim ve telefonla birlikte başlama: açtığın hatırlatmalar için. Hatırlatmalar sunucumuzdan gelmez, telefonunda planlanır.",
              "İnternet ve ağ durumu: giriş yapmak, günlüğünü kaydetmek ve yapay zekâyı kullanmak için.",
              "Google Play faturalandırma: Premium için.",
            ],
          },
          "Uygulama paketinde, bir Android kitaplığıyla gelen parmak izi izinleri de yazıyor. Notura parmak izini kullanmaz.",
        ],
      },
      {
        id: "where",
        heading: "Verilerin nerede durur, kim işler",
        body: [
          "Hesabın ve günlüğün Avrupa Birliği’nde, İrlanda’daki sunucularda durur. Uygulamanın çalışması için verileri şu şirketler işler:",
          {
            list: [
              "[Supabase](supabase): giriş, veritabanı ve fotoğraf saklama.",
              "[OpenAI](openai): yapay zekâ istekleri.",
              "[Google](google): giriş, Google Play ödemeleri ve barkod okuyucu.",
              "[Open Food Facts](openFoodFacts): ürün arama.",
            ],
          },
          "Bu şirketler verileri ABD dahil başka ülkelerde işleyebilir. Yasa gerektirirse verileri yetkili makamlarla da paylaşırız.",
          "Notura’da reklam yok; reklam ya da kullanım ölçümü aracı da eklemedik. Verilerini satmayız.",
        ],
      },
      {
        id: "phone",
        heading: "Telefonunda kalanlar",
        body: [
          "Uygulama günlüğünün bir kopyasını telefonunda tutar. Çıkış yapınca bu kopya, öğün fotoğraflarının kopyalarıyla birlikte silinir. PDF raporları, sen onları uygulamadan silene ya da hesabını silene kadar durur.",
          "Notura’nın verileri Android yedeğine ve telefondan telefona aktarıma girmez. Giriş yaptığında günlüğün geri gelir.",
        ],
      },
      {
        id: "retention",
        heading: "Ne kadar saklarız",
        body: [
          "Verilerini hesabın açık olduğu sürece saklarız. Öğün, su ve kilo kayıtlarını istediğin zaman tek tek silebilirsin.",
          "Hesabını sildiğinde hesabı, ona bağlı her şeyi ve fotoğraflarını sunucumuzdan sileriz. Barındırma sağlayıcımızın yedekleri ve teknik kayıtları, üzerlerine yazılana ya da silinene kadar bunların bir kısmını içerebilir. Bkz. [hesabını nasıl silersin](delete).",
        ],
      },
      {
        id: "rights",
        heading: "Seçeneklerin ve hakların",
        body: [
          "Uygulamada profilini ve kayıtlarını düzeltebilir, **Profil** → **Veri ve gizlilik** → **Verilerini dışa aktar** ile kayıtlarını alabilir, hesabını silebilirsin.",
          "Yaşadığın yere göre KVKK, GDPR, Birleşik Krallık GDPR’ı ya da Brezilya’daki LGPD gibi yasalar sana verilerini görme, düzelttirme, sildirme, bir kopyasını alma, kullanılmasını sınırlama ya da buna itiraz etme hakkı verebilir. Bunun için [email](email) adresine yaz. Ülkendeki veri koruma kurumuna şikâyette de bulunabilirsin.",
        ],
      },
      {
        id: "age",
        heading: "Yaş",
        body: ["Notura 18 yaş ve üzeri içindir; uygulama doğum yılını sorar. Daha küçük birinin hesabı olduğunu düşünüyorsan bize yaz, inceleyip sileriz."],
      },
      {
        id: "security",
        heading: "Güvenlik",
        body: ["Bağlantılar şifrelidir, her hesap yalnız kendi kayıtlarına ulaşır, fotoğraf bağlantılarının süresi bir saatte dolar. Hiçbir hizmet tamamen güvenli değildir. Bir sorun fark edersen lütfen bize yaz."],
      },
      {
        id: "website",
        heading: "Bu web sitesi",
        body: ["Notura’nın web sayfaları çerez bırakmaz, ziyaretleri ölçmez. Siteyi barındıran Cloudflare, sayfaları sana ulaştırmak için IP adresi gibi olağan bağlantı bilgilerini işler ve e-posta adresimizi botlardan gizleyen küçük bir kod ekler."],
      },
      {
        id: "changes",
        heading: "Değişiklikler",
        body: ["Uygulama verileri farklı toplamaya ya da kullanmaya başlarsa bu sayfayı ve en üstteki tarihi güncelleriz."],
      },
    ],
  },
  terms: {
    meta: {
      title: "Notura kullanım koşulları",
      description: "Notura’yı kullanmanın kuralları: yaş, sağlık bilgisi, yapay zekâ tahminleri, ücretsiz plan, Premium ve iptal.",
    },
    heading: "Kullanım koşulları",
    intro: "Notura’yı kullanmanın kuralları bunlar. Uygulamayı kullanarak bu koşulları kabul etmiş olursun.",
    sections: [
      {
        id: "service",
        heading: "Notura nedir",
        body: ["Notura; hedefleri, öğün fikirleri ve ilerleme raporlarıyla bir öğün, su ve kilo günlüğüdür. Uygulamayı Sarper Studios yayımlar."],
      },
      {
        id: "account",
        heading: "Kimler kullanabilir",
        body: ["18 yaşını doldurmuş olman ve kendi Google hesabınla girmen gerekir. Bu hesabı güvende tut; Notura hesabında yapılanlardan sen sorumlusun."],
      },
      {
        id: "health",
        heading: "Tıbbi tavsiye değildir",
        body: [
          "Notura genel bilgi verir. Tıbbi cihaz değildir, tanı koymaz, tedavi etmez. Hedeflerin genel formüllerle hesaplanır; bu formüller sağlık durumunu bilmez.",
          "Beslenme düzenini değiştirmeden önce doktoruna ya da diyetisyenine danış. Özellikle hamileysen, diyabet gibi bir hastalığın varsa, ilaç kullanıyorsan ya da yeme bozukluğu geçirdiysen bunu atlama.",
          "Notura alerjen denetimi yapmaz. Etiketi her zaman kendin oku.",
        ],
      },
      {
        id: "estimates",
        heading: "Değerler tahmindir",
        body: ["Yapay zekâ yiyeceği, miktarı ya da kaloriyi yanlış tahmin edebilir. Ürün bilgileri Open Food Facts’ten, öteki değerler gıda veritabanlarından ve tipik tariflerden gelir; bunlar da hatalı ya da eski olabilir. Kaydetmeden önce sonucu kontrol et."],
      },
      {
        id: "content",
        heading: "Eklediklerin senindir",
        body: ["Kayıtların ve fotoğrafların sana aittir. Onları yalnız uygulamayı senin için çalıştırmak üzere saklamamıza ve işlememize izin verirsin. Yalnız kullanma hakkın olan fotoğrafları kullan."],
      },
      {
        id: "fair-use",
        heading: "Doğru kullanım",
        body: ["Başkalarının hesabına girmeye, sınırları aşmaya, hizmeti aşırı yüklemeye ya da Notura’yı yasa dışı bir iş için kullanmaya çalışma. Bunu yapan hesabı kısıtlayabilir ya da kapatabiliriz."],
      },
      {
        id: "plans",
        heading: "Ücretsiz plan ve Premium",
        body: [
          "Ücretsiz planda yapay zekâyı günde 15, ayda en çok 100 kez kullanabilir, ayda 7 günlük iki PDF raporu alabilirsin.",
          "Premium’da yapay zekâyı günde 30, ayda en çok 500 kez kullanabilir, yemek günlüğü dahil 1–60 günlük PDF raporları ve yapay zekâyla dönem değerlendirmesi alabilirsin.",
          "Haklar UTC saatine göre her gün ve her takvim ayında yenilenir. Kullanılmayan hak devretmez.",
        ],
      },
      {
        id: "billing",
        heading: "Abonelik ve ödeme",
        body: [
          "Premium, Google Play üzerinden satılan aylık ya da yıllık bir aboneliktir. Ülkendeki fiyatı ödemeden önce Google Play gösterir. Abonelik, sen iptal edene kadar kendiliğinden yenilenir.",
          "Google Play’den istediğin zaman iptal edebilir, ödediğin dönemin sonuna kadar Premium’u kullanabilirsin. İadelerde Google Play’in kuralları ve yaşadığın yerin yasaları geçerlidir.",
          "Uygulamayı kaldırmak ya da Notura hesabını silmek aboneliği iptal etmez. Önce Google Play’den iptal et.",
        ],
      },
      {
        id: "leaving",
        heading: "Notura’yı bırakmak",
        body: ["Notura’yı istediğin zaman bırakabilir ve [hesabını silebilirsin](delete)."],
      },
      {
        id: "availability",
        heading: "Hizmetin sürekliliği",
        body: ["Notura’yı çalışır tutmak için uğraşırız ama her zaman açık ya da hatasız olacağına söz veremeyiz. Özellikler değişebilir ya da kaldırılabilir."],
      },
      {
        id: "liability",
        heading: "Sorumluluğumuz",
        body: ["Yasanın izin verdiği ölçüde, tahminlere güvenmekten ya da kesintilerden doğan kayıplardan sorumlu değiliz. Buradaki hiçbir madde, tüketici olarak yasadan doğan haklarını elinden almaz ve yasanın sınırlandırılmasına izin vermediği sorumluluğu sınırlamaz."],
      },
      {
        id: "changes",
        heading: "Değişiklikler ve iletişim",
        body: ["Bu koşullar değişirse bu sayfayı ve en üstteki tarihi güncelleriz. Verilerini nasıl kullandığımızı [gizlilik politikasında](privacy) okuyabilirsin. Soruların için [email](email) adresine yaz."],
      },
    ],
  },
  deletion: {
    meta: {
      title: "Notura hesabını silme",
      description: "Notura hesabını uygulamadan ya da e-postayla nasıl silersin, neler silinir, neler silinmez.",
    },
    heading: "Notura hesabını sil",
    intro: "Hesabını ve içindeki verileri uygulamadan silebilirsin. Uygulamaya giremiyorsan bize yaz, biz silelim.",
    sections: [
      {
        id: "in-app",
        heading: "Uygulamadan",
        body: [
          {
            steps: [
              "Notura’yı aç, **Profil**’e dokun.",
              "En üstte adına dokun, **Hesap** ekranı açılır.",
              "**Hesap yönetimi** altında **Hesabı sil**’e dokun.",
              "**Devam et**’e, sonra **Kalıcı olarak sil**’e dokun.",
            ],
          },
          "Hesabın hemen silinir ve geri getirilemez. Kayıtlarını saklamak istersen önce **Profil**’deki **Verilerini dışa aktar**’ı kullan.",
          "Henüz kurulumdaysan üstteki hesap simgesi de aynı ekranı açar.",
        ],
      },
      {
        id: "by-email",
        heading: "Uygulamaya giremiyorsan",
        body: [
          "[email](email) adresine “Notura hesabımı silin” konusuyla yaz. Mümkünse Notura’da kullandığın adresten gönder. Başka bir adresten yazıyorsan hesabın hangi e-postayla açıldığını belirt.",
          "Silmeden önce hesabın sana ait olduğunu doğrularız. Hesabını, isteğin bize ulaştıktan sonra en geç 30 gün içinde sileriz. Şifre, giriş kodu, öğün fotoğrafı ya da sağlık bilgisi gönderme.",
        ],
      },
      {
        id: "deleted",
        heading: "Neler silinir",
        body: [
          {
            list: [
              "Sunucumuzdan: hesabın ve giriş kaydın, profilin, hedeflerin, öğünlerin, favorilerin, su ve kilo kayıtların, öğün fotoğrafların, yapay zekâ kayıtların ve sayaçların, rapor sayaçların ve Premium kaydın.",
              "Silme işlemini yaptığın telefondan: günlüğünün kopyası, öğün fotoğraflarının kopyaları, kayıtlı PDF raporların ve hatırlatma ayarların.",
            ],
          },
          "Günlüğünün bir kopyasını saklamayız. Barındırma sağlayıcımızın yedekleri ve teknik kayıtları, üzerlerine yazılana ya da silinene kadar hesap numaran gibi bazı verileri içerebilir.",
        ],
      },
      {
        id: "not-deleted",
        heading: "Senin kaldırman gerekenler",
        body: [
          {
            list: [
              "Premium aboneliği: Google Play’de **Ödemeler ve abonelikler** bölümünden iptal et, yoksa yenilenmeye devam eder. Google Play kendi satın alma geçmişini saklar.",
              "Dışa aktardığın ya da paylaştığın dosyalar.",
            ],
          },
          "Google hesabının kendisi bundan etkilenmez.",
        ],
      },
      {
        id: "without-account",
        heading: "Yalnız bazı verileri silmek",
        body: ["Bunun için hesabını kapatman gerekmez. Uygulamada öğün, su ve kilo kayıtlarını, kayıtlı PDF raporlarını tek tek silebilirsin. Öğünü silince fotoğrafı sunucumuzdan da silinir."],
      },
    ],
    mailSubject: "Notura hesabımı silin",
    mailButton: "Bize yaz",
  },
};
