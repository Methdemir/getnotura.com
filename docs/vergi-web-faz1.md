# Vergi Hesabım Web 2.0 Faz 1 inceleme raporu

> Bu kayıt 9 Aralık’taki çalışmayı anlatır. 13 araç, güncel testler, özgün GMSİ senaryoları ve önizleme paketi için [Faz 2 raporuna](./vergi-web-faz2.md) bakın.

**9 Aralık 2026 · Yerel incelemeye hazır**

[Yerel ana sayfa](http://127.0.0.1:4178/vergi-hesabim/) · [GMSİ hesaplayıcı](http://127.0.0.1:4178/vergi-hesabim/hesaplayicilar/kira-gelir-vergisi/) · [Araç kataloğu](http://127.0.0.1:4178/vergi-hesabim/hesaplayicilar/)

## Tasarım ve kapsam

Ana sayfa, seçilen üçüncü konseptteki lacivert GMSİ alanını, nane rengini, orijinal VH simgelerini ve Inter yazı tipini kullanır. Araçlar katalogdan gelir. Kategori filtresi ve arama, Türkçe karakterli ve karaktersiz girişleri destekler. Katalogdaki 13 araçtan GMSİ’nin web formu çalışır. Diğer araç kartları mobildeki erişimi belirtir.

GMSİ, 2025 ve 2026 gelir yıllarında aynı türden 20 taşınmaza kadar çalışır. Yıllık veya aylık kira, fiilen tahsil edilen ay ve hisse hesaplanır. Yedi adımlı form, beyan kapsamını, istisnayı veya stopajı, gider yöntemini ve ek indirimleri sorar. Sonuç fişi, matrahı, stopaj mahsubunu veya olası iadeyi, gider farkını, taksitleri ve varsa doğrulanmış damga vergisini gösterir.

## Hesaplama ve yayın mimarisi

- Astro statik sayfaları, ayrı dal `codex/vergi-web-faz1` üzerinde `origin/studio-production` tabanı `722a662` ile derlenir. Yerel önizleme loopback adresinden sunulur ve `X-Robots-Tag: noindex, nofollow` gönderir.
- Kaynak, mobildeki imzalı 2.0.0 (4) hazırlık dalının `5e971d3b7082d40cbc74e9943572b8dce02e05df` revizyonudur. GMSİ hesaplayıcısı, Decimal/Rational işlemleri ve 23 kural JSON’u bu revizyondan gelir. Flutter’a bağımlı asset yükleyicisinin dışa aktarımı web snapshot’ında çıkarılır. Tarayıcı ilgili JSON’u aynı origin’den alır ve saf Dart `RuleSet` sınıfına verir.
- İki hedef aynı Dart hesaplayıcısını çalıştırır. Web adaptörü taşınmaz girişlerini birleştirir, yöntem kıyasını iki motor çağrısıyla üretir ve para değerlerini JSON’da ondalık dizge olarak taşır. İstemci JS form ve sonuç görünümünü yönetir. Dart JS çıktısı web build’ine önceden derlenmiş dosya olarak girer, böylece mevcut yayın hattında Dart SDK gerekmez.
- Yeni modül için araç kaydı, doğrulanmış kural ve dönemler, istemci formu ve motor köprüsü eklenir. Astro yalnız etkin kayıtlara rota üretir. Ana sayfa, arama, kaynaklar ve sitemap katalogdan beslenir.
- Web politikası `/vergi-hesabim/web-gizlilik/` altında. Mobil gizlilik politikasının gövdesi ve CSS’i başlangıçla birebir aynı. Astro CSS yolunun dosya ön eki değişti. Web reklam bayrağı kapalı. Aktif reklam/analiz sağlayıcısı, çerez ve depolama bulunmadığından bu sürümde bir onay bannerı görünmez. İsteğe bağlı teknoloji eklendiğinde eşit kabul/ret ve geri alınabilir tercih gerekir. AEA, Birleşik Krallık ve İsviçre için Google CMP gereksinimi reklam entegrasyonunda uygulanmalı. [KVKK çerez rehberi](https://www.kvkk.gov.tr/SharedFolderServer/CMSFiles/fb193dbb-b159-4221-8a7b-3addc083d33f.pdf) · [Google CMP gereksinimleri](https://support.google.com/adsense/answer/13554116)

## Test sonuçları

| Kontrol | Sonuç |
| --- | --- |
| Mobil başlangıç testi | 857 başarılı, 27 atlandı |
| Ortak motor | 28 Dart VM / JS senaryosunda sonuç ve hata yanıtı eşit |
| Kaynak eşliği | 23 JSON ve taşınan Dart dosyaları Git revizyonuna karşı doğrulandı |
| Tarayıcı | Konut, hisseli iş yeri, stopaj sınırı/iade, kalemli gider, iki yıl kuralı, 20 taşınmaz, düzenleme/sıfırlama, arama, kategori, klavye, koyu tema |
| M21 gerçek cihazı | SM-M215F ve Chrome 159 ile 2026 konut örneği, 23.205,00 TL |
| Responsive | 320, 360, 390, 768, 1440 ve 1920 CSS pikselinde ana sayfa, katalog ve GMSİ taşma kontrolü |
| Erişilebilirlik | Dört görünümde axe WCAG 2/2.1 A–AA otomatik taramasında ihlal yok |
| Ağ ve depolama | 272 adet yerel GET, form gövdesi veya sorgu parametresi yok. Çerez ve web depolaması boş |
| Site regresyonu | Astro kontrolü 0 hata. 62 HTML çıktı, 60 canonical sitemap kaydı, 18 korumalı çıktı doğrulandı |
| Yük | Dart motoru 124.105 bayt, gzip 40.373 bayt. Ana sayfa motoru indirmiyor. Beş temiz masaüstü Chromium oturumunda localhost medyan ilk içerik boyaması ana sayfada 220 ms, GMSİ’de 136 ms. GMSİ formu için test hazır olma medyanı 249 ms |

### Kuruş sınırı

2025 tarifesindeki 158.000 TL üstü %20 dilimiyle sentetik bir sınır örneğinde 286.503,125 TL hasılattan 47.000 TL istisna düşüldüğünde 239.503,125 TL matrah kalır. Motor 40.000,625 TL vergi tutarını **40.000,63 TL** olarak yuvarlar. Hisseden önceki kira tutarını bir kuruş azaltan eş örnek **40.000,62 TL** verir. İlk örneğin taksitleri 20.000,32 ve 20.000,31 TL’dir. [GİB 2025 gelir vergisi tarifesi](https://cdn.gib.gov.tr/api/gibportal-file/file/getFileResources?objectKey=arsiv%2Fyardim-kaynaklar%2Fyararli-bilgiler%2Fgelir-vergisi-tarifeleri%2Fgelir-vergisi-tarifesi-2025.pdf)

2025 gelirinin 2026 beyannamesi için 1.189,50 TL damga vergisi ayrı gösterilir. 2027 beyanında tutar, doğrulanmış kural verisi eklenene kadar açık kalır. [GİB 2026 damga vergisi tablosu](https://cdn.gib.gov.tr/api/gibportal-file/file/getFileResources?objectKey=arsiv%2Fyardim-kaynaklar%2Fyararli-bilgiler%2Fvergi-beyannamelerinde-uygulanan-damga-vergisi-tutarlari.pdf)

## İncelemede açık kalanlar

- Erişilebilir konumlarda 88 dosyalık ön inceleme paketi bulunamadı. Bu rapor başlangıç eki, güncel mobil kaynak ve GİB kaynaklarına dayanır. Paketteki özgün 40.000,62/63 TL senaryosunun girdileriyle yeniden karşılaştırma açık.
- Hesap Türkiye’de yerleşik ve kira dışında beyana tabi geliri olmayan kişiler için. Konut ile iş yerinin birlikte beyanı ve stopajlı/stopajsız iş yerlerinin birlikte beyanı kapsam genişletmesi gerektirir.
- S24, Safari ve Firefox cihaz/tarayıcı testi bu incelemede yapılmadı. Web gizliliğindeki veri sorumlusu unvanı ve altyapı günlüklerinin saklama koşulları canlı yayın öncesi işletmeci kayıtlarıyla teyit edilmeli.
- Üretim yayını, Play Console güncellemesi ve reklam aktivasyonu tasarım onayından sonraki ayrı işlerdir.

## Kalan 12 araç

1. Kira stopajı ve gelir vergisi tarifesi. GMSİ’de kullanılan tutar geçişlerini ve yıl bazlı dilim eşiklerini doğrula.
2. KDV, maaş, MTV ve tapu harcı. Form girişlerini ortak şablona taşı, mobil kural eşliğini ve dönem sınırlarını doğrula.
3. Gecikme zammı, gecikme faizi, tecil faizi, damga vergisi, serbest meslek makbuzu ve VUK ceza/hadleri. Tarih aralıkları, oran değişimi günleri ve birden fazla kural dönemine yayılan hesaplar için sınır testleri ekle.

## Yerel komutlar

```powershell
npm run validate
python scripts/vergi-preview.py
$env:VH_DART = 'C:/src/flutter/bin/cache/dart-sdk/bin/dart.exe'
node scripts/test-vergi-engine.mjs 'D:/Projects/Mobile-Portfolio/apps/VergiHesabi'
python scripts/test-vergi-browser.py --shots ./tmp/vergi-evidence
```

Motoru güncellemek için `node scripts/sync-vergi-engine.mjs <mobil-checkout> <git-revizyonu>` ve ardından `node scripts/build-vergi-engine.mjs` çalıştırılır. Tarayıcı testi Python Playwright ve Chromium kullanır. WCAG taramasını tekrar etmek için `--axe <axe.min.js-yolu>` eklenir.
