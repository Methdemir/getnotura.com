# Vergi Hesabım Web 2.0 · 19 Aralık 2026

## Teslim

Yerel `codex/vergi-web-faz1` dalında 13 araç çalışıyor. `74af1b1` ilk 78 dosyayı saklar. `3cb1328` stüdyo üretim tabanı `99c9d41` ile birleştirir. `c20af41` ortak motoru, `d15941e` web arayüzünü, sayfaları ve testleri içerir. Uzak depoya yazılmadı. Üretim, reklamlar ve Play sürümü değiştirilmedi.

Mobilde yerel `main` imzalı +4 kaydı `5e971d3` ile eşitlendi. Ayrı `codex/vergi-web-parity` dalında `1a9221f` kuruş altındaki pozitif gecikme zammında asgari tutarı korur, `72888cf` MTV değer eşiği açıklamasını tescil yılıyla eşler. Web motoru bu son hesap revizyonuna sabitlendi. `35e8d1e` yalnızca silinen GİB kaynağını, yerel mağaza metni oluşturucusunu ve bağlantı testini değiştirir. Üç düzeltme de +4 sonrasıdır. Play’deki uygulama bu değişiklikleri henüz içermez.

## Doğrulama

- Ortak motor için 51 mobil dosya, 23 JSON kuralı, 60 dosya özeti ve 74 Dart VM/JS senaryosu geçti. Mobil GMSİ formülü korunuyor. Brifingdeki beş örnekte Dart ve JS eşleşti. İkinci örneğin özgün mobil görseli de 40.000,63 TL gösteriyor. Girdi ve beklenen değerler `scripts/test-vergi-engine.mjs` içinde.
- Mobil düzeltme dalında Flutter analizi temiz, debug APK derlemesi başarılı. Flutter mevcut Gradle, AGP ve Kotlin sürümleri için yaklaşan destek sonu uyarısı verdi. Bağımlılıklar değiştirilmedi. Canlı bağlantılar dahil 890 test başarılı, 27 koşullu atlama var. 25 bağlantı testinin dördü bilerek bozuk adresleri sınar. Mobil +4 ana dalında çevrimdışı 863 test geçti, 52 test atlandı.
- Astro kontrolünde 0 hata, 0 uyarı, 6 mevcut HMM ipucu. 74 sayfa, 72 canonical sitemap girdisi, 18 korunmuş çıktı ve Jutsu’nun 12 ana sayfası ile 8 rehber doğrulandı.
- Chromium, Firefox ve WebKit’te araç başına 320, 360, 390, 768, 1440 ve 1920 piksel kontrol edildi. Her tarayıcıda sekiz araç için 24 sonuç, 6 geçersiz giriş ve 72 taksit geçişi sınandı. Dört kapsamlı araç için 24 gönderim, GMSİ için ayrıca konut, iş yeri, iade, karşılaştırma ve 20 taşınmaz akışları geçti.
- M21 Chrome 159’da 13 araç sentetik girdilerle geçti. 2026 konut, yılda 240.000 TL tahsilat ve 60.000 TL sigorta gideri örneğinde gerçek gider 20.475 TL, götürü 23.205 TL, fark 2.730 TL. Paylaşım metni cihaz dışına gönderilmeden sınandı. Telefonun kurulu uygulamasına dokunulmadı.
- axe-core 4.10.3 ile Chromium’da 13 form ve üç tarayıcıda dört GMSİ/ana sayfa görünümü için WCAG 2.0/2.1 A–AA otomatik taramasında ihlal bulunmadı. Bu sonuç manuel ekran okuyucu denetimi yerine geçmez. WebKit testi fiziksel Safari testi değildir.
- Yerel ilk içerik boyaması medyanı Chromium 52 ms, Firefox 56 ms, WebKit 38 ms. Üretim ağına genellenemez. Dart JS 248.528 bayt, gzip 81.264 bayt, 96 KiB sınırı altında. Ana sayfa motoru indirmez. Yeni paket uygulama bağımlılığı eklenmedi.

## Yeniden çalıştırma

[Motor yönergesi](../tax-engine/README.md) ve aşağıdaki komutlar web repo kökünden çalışır. Dart, Node, Python Playwright ve yerel tarayıcı kurulumları gerekir. axe denetimi için yerel `axe.min.js` yolunu kullanın.

```powershell
$env:VH_MOBILE = 'D:/Projects/Mobile-Portfolio/apps/VergiHesabi'
npm run vergi:verify
npm run validate
python scripts/vergi-preview.py
```

Önizleme çalışırken ayrı terminalde aşağıdaki testleri çalıştırın. Kanıt ve axe yollarını kendi çalışma dizininize göre ayarlayın.

```powershell
$qa = 'D:/Projects/Mobile-Portfolio/apps/VergiHesabi-wt/web-qa-20261218'
$axe = "$qa/node_modules/axe-core/axe.min.js"
foreach ($engine in 'chromium','firefox','webkit') {
  $env:VH_BROWSER = $engine
  python scripts/test-vergi-browser.py --shots "$qa/$engine" --axe $axe
  python scripts/test-vergi-complex.py
  python scripts/test-vergi-standard.py
}
python scripts/test-vergi-quality.py --shots "$qa/shots" --axe $axe
```

M21 için cihaz seri numarasını doğrulayın. 4178 numaralı önizleme portunun ters yönlendirmesi ve Chrome’un yerel 9428 bağlantısı hazırken `python scripts/test-vergi-device.py --shots "$qa/shots"` çalışır. Test sonunda yalnızca oluşturulan iki yönlendirmeyi kaldırın.

## Mevzuat ve yıl geçişi

Örnek ve sınır kontrollerinde kullanılan kaynaklar aşağıdadır. Sayısal kıyas ortak kodun iki hedefte aynı çalıştığını gösterir. Tüm mükellef koşullarına yönelik bağımsız hukuki onay alınmadı.

- [GİB kira geliri](https://gib.gov.tr/vergi-konulari/1_bireysel/9_kira_geliri/9) ve [GVK 103 tarifesi](https://gib.gov.tr/mevzuat/kanun/433/madde/6937) ile dönem ve gelir türü sınırları incelendi. 2027 beyan yılı damga vergisi için veri yoksa tutar gösterilmez. Konut ve iş yeri birlikte, karma stopaj veya başka beyana tabi gelir kapsam dışıdır.
- [Tahsilat Genel Tebliği A/1, s. 86–87](https://cdn.gib.gov.tr/api/gibportal-file/file/getFileResources?objectKey=arsiv%2Ffileadmin%2Fmevzuatek%2Feski%2FTahsilat_Genel_Tebligi_A1_01102024_1.pdf#page=86) asgari gecikme zammı kontrolünün dayanağıdır. [Gecikme zammı oranları](https://cdn.gib.gov.tr/api/gibportal-file/file/getFile?objectKey=PAGE%2FUNIVERSAL%2F2026%2Fgecikme-zammi-orani.pdf), [Seri C/10](https://gib.gov.tr/mevzuat/kanun/442/teblig/11922) ve [Seri B/21](https://gib.gov.tr/mevzuat/kanun/442/teblig/11923) dönem ayrımları test edildi.
- [SGK prime esas kazanç](https://www.sgk.gov.tr/Content/Post/2e0c9e1a-2cfe-4456-af10-49d3de0c58ba/Prime-Esas-Kazanc-Miktarlari-2026-01-14-10-35-39), [MTV tarifesi](https://gib.gov.tr/mevzuat/kanun/441/teblig/11860), [damga vergisi](https://gib.gov.tr/mevzuat/kanun/438/teblig/11858) ve [VUK](https://gib.gov.tr/mevzuat/kanun/434/teblig/11851) dahil araç kaynakları sayfaların altında yer alır.
- Yıllık seçenekler `snapshot/revision.json` dosyasındaki kaynak adlarından türetilir. Yeni dönem için önce onaylı JSON ve Dart desteğini aynı kaynak revizyonuna ekleyin. Tarife, yürürlük günü, son geçerli gün, alt ve üst eşik testleri geçmeden sürümü değiştirmeyin. Katalog, sabit örnekler ve rehber metinlerini de gözden geçirin. Takvim yılı değişikliği tek başına destek açmaz. Gelecek taksitler için tecil planının son yayımlanan orana dayanan tahmini, yeni yıl tarifesi değildir.

## Güvenli inceleme ve yayın öncesi

`python scripts/package-vergi-review.py <yeni-zip-yolu>` yalnızca derlenmiş vergi sayfalarını, bağımlı statik varlıkları ve önizleme politikalarını paketler. Arşivde uygulama kaynakları, özel anahtarlar, diğer ürün sayfaları veya müşteri verileri yoktur. Hesaplayıcı JS ve tarife JSON’ları istemciye sunulur.

Öneri, ayrı ve geçici bir önizleme alanını Cloudflare Access gibi kimlik doğrulamalı erişimle sınırlamak. Önce erişim kuralını oluşturun, sonra yalnız ZIP’in açılmış içeriğini yükleyin. Varsayılan doğrudan barındırma adresinin de korunduğunu doğrulayın. Girişsiz bağlantı uygulamaya erişememeli. İnceleme sırasında oturum açılmış tarayıcıyı kullanın. GPT oturumu erişemiyorsa parola veya oturum bilgisi paylaşmayın, sentetik ekran görüntülerini kullanın. ZIP’in robots ve noindex kuralları erişim kontrolü sağlamaz. Bu oturumda dış yükleme yapılmadı.

Web sitesi çerez, kalıcı hesap geçmişi, reklam veya analiz betiği çalıştırmıyor. Reklam alanı sonuç formunun dışında ve varsayılan olarak kapalı. Veri sorumlusunun unvanı, barındırma günlüklerinin amacı ve saklama süresi, alıcılar ve varsa yurt dışı aktarımı gerçek işletmeci kayıtlarıyla netleşmeli. [KVKK çerez rehberi](https://kvkk.gov.tr/SharedFolderServer/CMSFiles/fb193dbb-b159-4221-8a7b-3addc083d33f.pdf) ile [Google CMP gereklilikleri](https://support.google.com/adsense/answer/13554116?hl=en) kapsamında kabul, ret ve tercih değiştirme akışları doğrulanmadan sağlayıcı betiği eklenmemeli. Hesap girdileri ve sonuçlar reklam veya analiz olaylarına bağlanmamalı. Reklam katmanı henüz hazır bir CMP entegrasyonu içermez.

Bir sonraki kullanıcı incelemesinden sonra ayrı karar gerektiren işler uzak dal yayını, mobil düzeltmelerin ana dala alınması, üretim, Play, reklamlar ve ileri SEO/ASO/GEO/AEO çalışmalarıdır.

