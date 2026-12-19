# Vergi Hesabım Web 2.0 · Faz 3 inceleme paketi

19 Aralık 2026 · Yayın kararı bekliyor

## Ne değişti?

- [Motor denetimi](vergi-faz3-motor-denetimi.md) 13 aracın 49 bağımsız örneğinden sekizinde önceki sürümle fark buldu. Mobil geliştirme dalındaki `c0e02cd` ile üç stopaj mahsup örneği, geçersiz gün ve doğrulanmamış ileri dönem örnekleri düzeldi. Web motoru bu revizyona sabitlendi. Özgün 40.000,63 TL senaryosu korundu. Yerel mobil main +4 sürümündedir.
- [Ürün incelemesi](vergi-faz3-ux.md) ve [arama planı](vergi-faz3-buyume.md) sorgu, ürün kapsamı ve rakip gözlemlerini ayırır. [Ham arama örneklemi](vergi-faz3-arama.md) 18 sorguyu kapsar. Google ve yapay zekâ hedefleri için üretim sonrası ölçüm gerekir.
- Ana sayfa, katalog, 13 araç ve beş rehber güncellendi. Araç başına kalıcı URL, özgün başlık ve açıklama, kısa örnek, SSS, ilgili işlem, kaynak, kontrol tarihi ve sosyal kart bulunur. Kartlar `python scripts/render-vergi-social.py` ile yerel yazı tiplerinden üretilir. Katalog ve hızlı arama aynı terim listesini kullanır. 100 öğeli sentetik katalog test edildi.
- GMSİ rehberleri tahsilat tarihi, beyan eşikleri, gerçek/götürü gider karşılaştırması, hisseli konut ve iş yeri iadesine ayrıldı. Yeni dönem gelmeden yeni yıl parametresi açılmıyor. Beyan yılı ile gelir yılını ayırın. 2027 yılı damga vergisi resmî kaynak bekliyor.

## Doğrulama

| Alan | Sonuç |
|---|---|
| Mobil düzeltme dalı | Analiz temiz, 870 geçti, 52 koşullu atlandı. Ayrıca 25 canlı bağlantı testi geçti. |
| Ortak Dart | 51 mobil dosya, 23 kural, 60 dosya özeti, 74 VM ve JS eşleşmesi. Ayrı 49 denetim geçti. |
| Astro | 79 sayfa, 77 canonical, 18 korunmuş çıktı, 0 hata, 0 uyarı. Altı mevcut HMM ipucu var. |
| Chromium, Firefox, WebKit | 13 araç × 6 genişlik. Her tarayıcıda 24 standart sonuç, 6 geçersiz girdi, dört kapsamlı araç, GMSİ ve 100 araç testi geçti. |
| Beş makale | 320, 390, 768 ve 1280 pikselde üç tarayıcı. Harici istek veya hesap motoru yüklenmiyor. |
| Otomatik erişilebilirlik | axe 4.10.3 ile dört ana akış görünümü, Chromium’da 13 araç ve beş makale. Test edilen durumlarda A–AA ihlali gözlenmedi. |
| Performans | Yerel ilk içerik boyaması medyanı sırasıyla 164, 97 ve 55 ms. Üretim ağını veya saha LCP, INP ve CLS değerlerini temsil etmez. |
| Staging | 24 statik HTML sayfası, 21 sosyal kart ve bağımlılıklar, başlıklar ve robots dosyası. ZIP içinden Chromium ile çevrimdışı test edildi. |

Bu fazın son kontrolünde adb listesi boştu. Faz 2 M21 kanıtları yeni sürümün testi sayılmıyor. Fiziksel Android, iPhone Safari, ekran okuyucu ve gerçek mağaza önizlemesini dağıtımdan önce ayrıca doğrulayın.

```powershell
$env:VH_MOBILE = 'D:/Projects/Mobile-Portfolio/apps/VergiHesabi'
npm run vergi:verify
npm run validate
python scripts/vergi-preview.py
```

Ayrı terminalde `VH_BROWSER` ortam değişkenini sırasıyla chromium, firefox ve webkit yapıp scripts/test-vergi-ux.py, test-vergi-standard.py, test-vergi-complex.py ve test-vergi-browser.py betiklerini çalıştırın. Tarayıcı betiği için `--shots <klasör> --axe <axe.min.js>` kullanın. test-vergi-quality.py ve test-vergi-guides.py aynı parametrelerle üç tarayıcıyı tarar. Çıktıyı `python scripts/package-vergi-review.py <yeni.zip>` ile oluşturup `python scripts/test-vergi-staging.py <yeni.zip>` ile sınayın.

## Reklam, gizlilik ve erişim

- [KVKK aydınlatma yükümlülüğü](https://www.kvkk.gov.tr/Icerik/2033/Aydinlatma-Yukumlulugu-) çerçevesinde gerçek veri sorumlusu unvanı, amaç, aktarım alıcısı ve amacı, toplama yöntemi, hukuki sebep ve başvuru hakları işletmeci kayıtlarıyla doğrulanmalı. Marka adını tek başına teyit saymayın. Barındırma, IP günlükleri, destek iletileri ve varsa yurt dışı aktarımı için alıcı, konum, saklama ve aktarım dayanağı belgelenmeden tam uyum beyanı vermeyin.
- [Çerez rehberi](https://www.kvkk.gov.tr/SharedFolderServer/CMSFiles/fb193dbb-b159-4221-8a7b-3addc083d33f.pdf) doğrultusunda mevcut sürümde zorunlu olmayan reklam ve ölçüm bileşeni yok. Hesap değerleri, arama metni ve sonuçlar ağa gönderilmiyor. Önizleme ve üretim CDN’inin eklediği çerezleri ayrı inceleyin.
- AdSense alanı artık kapalı sağlayıcı ayarı, boş yayıncı ve CMP bilgileriyle başlar. Gerçek CMP ve sağlayıcı betiği bağlanmadı. [Google’ın AEA, Birleşik Krallık ve İsviçre koşulları](https://support.google.com/adsense/answer/13554116?hl=tr) kapsamındaki kişiselleştirilmiş reklamlar için Google sertifikalı, TCF ile entegre CMP gerekir. Bu koşul tek başına Türkiye’deki hukuki değerlendirmeyi karşılamaz.
- Sonraki entegrasyonda açık seçim öncesi, ret, geri alma, bozuk CMP ve çevrimdışı durumda reklam isteği sıfır olmalı. Kabul, ret ve yönetim eşit erişilebilir olsun. Gereksiz tanımlayıcıları kaldırın. Tercihi değiştirmek hesaplama akışını engellemesin. Girdi ve sonuçların reklam kaynağına akmadığını sentetik verilerle doğrulayın. Mevcut app-ads.txt dosyası mobil uygulamalar içindir. Web ads.txt için doğrulanmış yayıncı hesabı olmadan kayıt üretilmedi.
- Harici inceleme için üretimden bağımsız, kimlik doğrulamalı bir önizleme alanı kullanın. ZIP içeriği yayımlanmadan önce doğrudan barındırma URL’si dahil erişim kısıtı doğrulanmalı. Noindex ve robots özel erişim sağlamaz. ZIP içinde production canonical adresleri korunuyor.

## Yayın kapısı

1. Ana siteye yeni değişiklikler geldiyse ayrı entegrasyon dalında güncel production tabanıyla 18 koruma kontrolünü yeniden çalıştırın.
2. Mağazadaki +4 sürümünde artık çalışmayan eski GİB adresi bulunuyor. Yeni AAB ve Türkçe mağaza metinleri birlikte gözden geçirilmeli. Uygulama hesabı ile mağaza açıklaması aynı kaynaklara gitmeli.
3. Yeni resmî yıllık tablo geldiğinde onaylı JSON, desteklenen yıllar, yürürlük günü ve sınır dosyalarını aynı revizyonda doğrulayın. Makale ve örneklerin tarihlerini yalnız gerçekten incelendiklerinde yenileyin.
4. Production, Play ve reklamlar için ayrı yayın kararını bekleyin.
