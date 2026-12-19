# Vergi Hesabım · Organik büyüme ve yayın kararları

19 Aralık 2026 · Yerel sürüm · Uzak yayın yapılmadı

## Ölçümün başlangıç noktası

Canlı [ürün sayfası](https://sarperstudios.com/vergi-hesabim/) 200, GMSİ aracı 404 döndü. Canlı [site haritasında](https://sarperstudios.com/sitemap.xml) bu ürüne ait yalnız tanıtım ve mobil gizlilik adresleri vardı. Yeni araç sayfalarının Google gösterimleri henüz ölçülemez. [18 sorguluk arama örnekleminde](vergi-faz3-arama.md) her sorgunun ilk on benzersiz kaynağında sarperstudios.com görülmedi. Bunlar genel arama sonuçlarıdır. Search Console mülkü, Google Türkiye sırası, reklam maliyeti, arama hacmi veya yapay zekâ paylaşım oranı bu veriden çıkarılamaz.

Google Play Türkiye web sayfası oturum açılmadan iki kez kontrol edildi. “vergi hesaplama” 5/8 ve 5/8, “kira gelir vergisi” 6/50 ve 6/20. “GMSİ” tek başına ilk örnekte 30, ikincide 20 kart içinde görülmedi. Sponsorlu ayrımı yapılmadı. Mağaza paketinde sorgu, uygulama listeleri ve ret gerekçeleri ayrıca kaydedildi. Google organik arama ve Play sırası ayrı ölçülmeli.

## Rekabet ve seçilen ürün yaklaşımı

| Örnek | Gözlenen özellik | Uygulama kararı |
|---|---|---|
| [Vergi Yorum araçları](https://vergiyorum.com/araclar) | İncelenen HTML’de canonical, 101 bağlantı, ItemList, CollectionPage, BreadcrumbList ve FAQPage vardı. [Kanun sayfası](https://vergiyorum.com/mevzuat/1-gelir-vergisi-kanunu) 398 bağlantı, Legislation ve madde ağı taşıyordu. Bağlantı sayıları menü ve tekrarları içerir. | Araçları ve rehberleri gerçek bağlantılarla birleştirdik. Mevzuatı yayımlayan kurum olmadığımız için kendi yorumumuzu Legislation olarak etiketlemedik. Bir soru-cevap, kaynak ve örnek sayfada okunuyor. |
| [Hesaplama.NET](https://kira-vergisi.hesaplama.net/) | Kısa formda yıl, gelir türleri, konut ve iş yeri tutarları, gider ve istisna var. Karma gelir girdisi bizden geniş. | Uzman olmayan kullanıcılar için taşınmaz, pay ve tahsilat ayını ayırdık. Karma beyanı yönlendirdik. GMSİ’yi yalnız bize ait bir özellik gibi sunmadık. |
| [Hesapkurdu](https://www.hesapkurdu.com/konut-kredisi/h/kira-vergisi-hesaplama) | Hesapla aynı adreste kesinti ve gider sorularını yanıtlıyor. | Vergi, mahsup, olası iade, taksitler ve gider avantajını belirginleştirdik. Sonucun arkasındaki işlem bir örnekle doğrulanabiliyor. |
| [Vergi Buluştayı](https://www.vergibulustayi.com/araclar) | Açık katalogda hesaplama, karar, kaynak ve kişisel hizmet grupları var. Örnek HTML’de 111 bağlantı sayıldı. | Aramayı işlem adı, kısaltma, Türkçe karakter ve yıl ile genişlettik. Kişisel bilgi istemeden 24’er sonuç sunuluyor. |
| [Verginet](https://www.verginet.net/dtt/reeskonthesaplama.aspx) | Tablo merkezli uzman aracı ve [dönemli örnek beyan rehberleri](https://www.verginet.net/Dokumanlar/2020/2020-Kira-Geliri-Rehberi.pdf) ayrı kaynaklar. | Tarihsel PDF’yi güncel tarife olarak kullanmadık. Hesapla aynı HTML içinde tarih, yöntem, satır dökümü ve ilgili resmî kaynaklar var. |

HTTP incelemesinde Hesaplama.NET, Hesapkurdu ve Verginet doğrudan isteği engelledi. Bu ürünlerde aramada okunabilen sayfa içeriği esas alındı. Araçların doğruluğu veya kullanım oranı hakkında sıralama iddiası yoktur. [Vergi Yorum robots.txt](https://vergiyorum.com/robots.txt) aramayı ve AI girdisini destekleyen sinyaller içeriyor. [llms.txt](https://vergiyorum.com/llms.txt) de mevcut. Bu uygulamaların rakibe kaç atıf getirdiği dışarıdan doğrulanamıyor.

## Arama niyeti haritası

Her satırın tek bir ana işlem adresi var. Aynı niyet için ikinci yıl veya eş anlamlı adresler açılmadı. URL kökü /vergi-hesabim/hesaplayicilar/ olarak korunuyor.

| Yol | Birincil sorgu | Karar sorusu |
|---|---|---|
| kira-gelir-vergisi | kira gelir vergisi hesaplama, GMSİ | Hangi gider daha avantajlı, iade var mı? |
| kira-stopaji | iş yeri kira stopajı netten brüte | Mal sahibinin eline ne kadar geçer? |
| gelir-vergisi-tarifesi | gelir vergisi dilimleri 2026 | Ücret ve ücret dışı matrah nerede ayrılır? |
| kdv | KDV dahil hariç hesaplama | Yalnız vergi tutarından matrah bulunur mu? |
| maas | brütten nete maaş hesaplama | Önceki ayların matrahı neti nasıl etkiler? |
| mtv | MTV hesaplama, elektrikli araç | İlk tescil hangi değer sınırını değiştirir? |
| tapu-harci | tapu harcı alıcı satıcı | Döner sermaye iki kez mi ödenir? |
| gecikme-zammi | vergi borcu gecikme zammı | Vade sonrası gün nasıl sayılır? |
| gecikme-faizi | VUK 112 gecikme faizi | Tam olmayan ay hesaba katılır mı? |
| tecil-faizi | tecil faizi taksit hesaplama | Hangi planın anaparası girilir? |
| damga-vergisi | kira sözleşmesi damga vergisi | Maktu tutar mı, oran mı? |
| serbest-meslek-makbuzu | SMM hesaplama, KDV tevkifatı | Net ücret ve tahsilat nasıl ayrılır? |
| vuk-ceza-ve-hadleri | VUK ceza hadleri | İşlem gününde hangi cetvel yürürlükte? |

Ana sayfa geniş “vergi hesaplama” niyetini karşılar. Katalog araç bulmak, detay sayfaları hesap yapmak, rehberler ise karar vermek içindir. Mart 2027 kümesi tahsilat ve takvim, eşikler, gider yöntemleri, hisseli kiralar ve iş yeri stopajı şeklinde beş ayrı soruyu çözer. Ocak ayında yeni resmî parametreleri, şubatta Hazır Beyan ve damga tutarını, mart boyunca olası süre uzatmalarını, temmuzda ikinci taksit tarihini kontrol edin. Takvim değişikliği tek başına yeni oran veya içerik güncelleme tarihi üretmesin.

**İngilizce fırsatı.** [GİB’in yurt dışında yaşayanlar için İngilizce rehberi](https://cdn.gib.gov.tr/api/gibportal-file/file/getFile?objectKey=DUYURU%2FUNIVERSAL%2F2026%2F2026_theguidebooktaxpayers.pdf) ve [İngilizce danışmanlık içeriği](https://lpturkey.com/turkey-rental-income-nonresident-en) ayrı bir bilgi ihtiyacı gösteriyor. “Turkey rental income tax non-resident”, “Turkish rental tax return” ve “rental income Turkey exemption” sorguları izlenebilir. İlk aday ikamet ve stopaja göre resmî kaynağa yönlendiren bir rehberdir. Dar mükellef örnekleri doğrulanmadan Türkçe formu çevirip bu kitleye açmayın. Şimdilik Türkçe korunuyor. İleride yalnız eşdeğer çevirilerde karşılıklı hreflang kullanın.

## Yapay zekâ görünürlüğü

- [Google Search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) için sayfalar taranabilir, kanıtlar görünür HTML içindedir. Özel bir yapay zekâ dosyası gerekmiyor. [llms.txt](https://llmstxt.org/) bir öneri. Bu aşamada eklenmedi. Makinece okunabilen tabloların kaynağı aynı JSON dosyalarıdır.
- [OpenAI](https://developers.openai.com/api/docs/bots/) arama için OAI-SearchBot, model geliştirme için GPTBot ayrımını yapıyor. [Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) arama tarayıcısını kullanıcı isteğiyle yapılan erişimden ayırıyor. [Google-Extended](https://developers.google.com/crawling/docs/google-extended) Gemini kullanımı ve grounding ile ilgilidir. Googlebot’un arama görevi ayrı değerlendirilir. Stüdyonun mevcut genel Allow kuralı değiştirilmedi. Eğitim izni bütün alanı etkileyen ayrı bir yayın kararıdır.
- Bot adını taklit eden isteği güvenilir saymayın. Yayında CDN doğrulanmış bot kayıtları, son HTTP kodu, ana belge ve kaynak erişimini kontrol edin. Özel staging kilitli kalsın. Botlara insanlardan farklı içerik sunmayın.
- Her ay aynı soruları ChatGPT, Gemini, Perplexity ve mevcutsa AI Overviews üzerinde yeni oturumlarda ayrı ayrı deneyin. “2026 kira geliri 240 bin, sigorta gideri 60 bin, götürü mü gerçek mi?”, “İki evin birinde yarı hissedarım, istisna kaç kez?”, “Stopaj ödenecek vergiyi aşıyorsa beyan gerekir mi?” gibi sentetik örneklerde tarihi, dili, kullanılan sistemi, yanıt doğruluğunu ve tıklanabilir kaynak URL’sini kaydedin. Marka sözü ile kaynak bağlantısını ayrı sayın. Tek yanıt kalıcı öneri sayılmaz.

## Ölçüm planı

1. Üretim kararı sonrasında sarperstudios.com mülkünün sahipliğini doğrulayın. [Search Console](https://support.google.com/webmasters/answer/17010961) ve [Bing Webmaster Tools](https://blogs.bing.com/webmaster/2025/6/Start-Using-Bing-Webmaster-Tools-to-Improve-Your-Site-Visibility/) içinde /sitemap.xml gönderin. Test ortamını göndermeyin. Ana sayfa, GMSİ, beş rehber ve iki farklı araç için URL denetimi yapın.
2. Ülke Türkiye, web arama türü, sayfa /vergi-hesabim/ altında, marka dışı tam sorgu ve mobil/masaüstü ayrımıyla haftalık dışa aktarın. Google hedefi “vergi hesaplama” için 28 günlük ortalama konum ≤10, “GMSİ hesaplama” ve “kira gelir vergisi hesaplama” için ayrı ayrı ≤3. Her satırda gösterim, tıklama, CTR ve konum yer alsın. Sıfır gösterimi başarısız konum değeri olarak yazmayın. Önceki 28 gün ve mevsimsellik için önceki yıl aynı dönemi karşılaştırın.
3. Görünüm artmış ama CTR düşmüşse ilk olarak başlık ve niyet eşleşmesini kontrol edin. Aynı sorguda rehberle araç yarışıyorsa iki sayfanın bağlantı metinlerini ve ayrı amaçlarını inceleyin. Hangi sayfanın dizine alınmadığını, Core Web Vitals verilerini ve son tarama gününü ayrı tutun.
4. [Bing AI Performance](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/) üzerinden atıflar ve grounding sorgularını inceleyin. Play Console edinim raporları web performansından ayrıdır. Hiçbir kanala vergi girdisi, hesap sonucu veya araç içi metin göndermeyin.
