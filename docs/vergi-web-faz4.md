# Vergi Hesabım · Faz 4 yayın kararı
19 Aralık 2026 · Yerel adaylar. Web, Google Play ve reklam için üç ayrı onay bekleniyor.

## Hesaplama sınırı ve doğrulama

Tam aylık standart 4/a esas alındı. [SGK prim tablosunda](https://sgd.sgk.gov.tr/Content/Post/c7812ea8-5087-413f-aeb5-d3c1d153e11a/Isveren-Prim-Oranlari-2026-01-13-04-52-38) SGDP işçi payı %7,5 iken standart bordroda %14 ve işsizlik için %1 var. [SGK günlük kazanç sınırları](https://www.sgk.gov.tr/Content/Post/2e0c9e1a-2cfe-4456-af10-49d3de0c58ba/Prime-Esas-Kazanc-Miktarlari-2026-01-14-10-35-39) prim gününe bağlı. Aylık tutar tek başına eksik gün hesabına yetmez. SGDP, kısmi süre ve eksik gün seçimlerinde hesap kapatılır. Bunlar yeni bir bordro modeli gerektirir. Ret, ücretin hukuka aykırı olduğu anlamına gelmez.

[ÇSGB asgari ücret](https://www.csgb.gov.tr/tr/poco-pages/asgari-ucret) ve [GİB ücret rehberi](https://cdn.gib.gov.tr/api/gibportal-file/file/getFile?objectKey=DUYURU%2FUNIVERSAL%2F2026%2F2026_Ucret_Geliri.pdf#page=36) kontrol noktalarıdır. 2026 Ocak ilk işveren için 33.030 TL → 28.075,50 TL. Ters yönde önce asgari brütün o ay, önceki matrah, işveren ve indirimle neti bulunur. Bu sayede ikinci işveren için ilk işveren neti zorlanmaz. Kuruş yuvarlama politikası korunur. Geçmişten gelen ikinci işveren bilgisi de korunur.

Mobil e7d4438, sürüm 2.0.1+5. Web eşitleme 51 dosya, 23 kural, 85 VM/JS senaryosu ve 53 bağımsız örnek. 13 araç ve 5 rehber dahil 25 sayfa taranabilir. Mobil gizlilik metni ile staging 26 sayfadır. M21 Android 12'de ayrı QA kimliğiyle SGDP engeli, 33.029 TL hatası ve 33.030 TL sonucu denendi. Aralık için önceki matrah boş olduğunda tahmini ibaresi görüldü. Play imzalı dağıtım cihazda denenmedi. Chromium, Firefox ve WebKit 320 piksel testleri scripts/test-vergi-faz4.py ile tekrarlanabilir.

## 2027 kural değişikliği

1. Resmî belgeyi, ekini, yayın ve yürürlük tarihlerini ayrı kaydet. Geriye yürüyen düzenlemeyi ayrıca incele. Beyan yılı, gelir yılını değiştirmez. 2027 gelir parametresi eklenmedi.
2. Mobil assets/rules içinde yıllık dosya ekle veya tarih aralıklı dosyayı sürümleyerek değiştir. Desteklenen yılları, yürürlük sınırlarını, bağlı tarifeleri, form ve AI şemasını birlikte kontrol et. Eski dönemleri koru. Yıl değişiminde oran kopyalama yapma.
3. Flutter testlerinde ve scripts/test-vergi-audit.mjs içinde bağımsız beklenen değerle önceki gün, ilk gün, alt ve üst kuruş, geçersiz dönem senaryolarını ekle. İlgili test bloğuna benzersiz // rule-case: kimlik satırı koy. Motor paritesi için scripts/test-vergi-engine.mjs güncellenir. Yeni yıl açıldığında eski geçersiz yıl testini henüz desteklenmeyen yıla taşı.
4. Mobil commit sonrasında node scripts/sync-vergi-engine.mjs <mobil> <commit> komutu incelemesiz dosyada durur. tax-engine/rule-review.json içinde baseline sabit kalır. changes altında dosya gövde adıyla sha256 (LF), version, year, source (HTTPS gov.tr), reference, published, effective, checked (YYYY-MM-DD), summary, tests (kimlik dizisi) ve decision (approved) kaydı ekle. İkinci göz belge ile hesaplamayı onaylamadan approved kullanma. Betik imza veya hukuki içerik doğrulamaz. Önceki kararları Git geçmişinde koru. Her dosyanın son kararı kamu sayfasına yansır.
5. Eşitlemeyi tekrarla. node scripts/build-vergi-engine.mjs <mobil>, node scripts/build-vergi-engine.mjs --check <mobil> ve npm run validate çalıştır. Sayfa tarihleri, örnekleri, yıllık başlıkları ve sürüm listesini kontrol et. Web dizinindeki JSON elle değiştirilmez. Yılın eksik veya onaysız olduğu hesaplar açılmaz.

## Yayın güvenliği ve gizlilik

- Uzak studio-production 99c9d41 ile karşılaştırıldı. 79 canonical ve 18 korunmuş dosya kontrolü geçti. Canlı ana sayfa, robots, sitemap ve mobil gizlilik 200, yeni maaş adresi 404. Canlı sitemap henüz hesaplayıcıları içermiyor. Yayından önce uzak dalı tekrar kontrol et. Güncelse doğrulanan kaynak dalını ayrı entegrasyon dalında dene. Diğer stüdyo ürünlerini silmemek için yalnız Vergi dosyalarını içeren ZIP ile tüm alanı değiştirme. Sitemap ortak Astro derlemesinde üretilir.
- Staging ZIP çevrimdışı veya kimlik doğrulamalı kullanım içindir. noindex erişim kontrolü sağlamaz. Production adreslerine staging başlıklarını taşıma.
- Web formu tarayıcıda işlenir. AdSense kapalı, CMP ve yayıncı yok. Gerçek CDN çerezleri ve logları, saklama süresi, veri sorumlusunun hukuki kimliği, e-posta işleme dayanağı, alıcılar ve silme süreçleri işletmeciyle kesinleştirilmeden tam KVKK uyumu varsayılmamalı. [KVKK çerez rehberi](https://www.kvkk.gov.tr/SharedFolderServer/CMSFiles/fb193dbb-b159-4221-8a7b-3addc083d33f.pdf) ve [yurt dışı aktarım](https://www.kvkk.gov.tr/Icerik/2053/Yurtdisina-Aktarim) üzerinden CDN, Supabase, OpenAI ve ses hizmetleri için fiilî veri akışını ve aktarım mekanizmasını belgeleyin. Rıza gereken araçlarda seçim öncesi, ret ve geri alma sonrasında istek olmamalı. Reklam açılmadan önce CMP senaryoları ve bölgesel gereklilikler tekrar denetlenmeli.
- Mobil reklam çağrıları kapalı. AdMob SDK, başlangıç sağlayıcısı ve reklam kimliği izinleri AAB içinde kalıyor. Reklamsız gösterimi SDK yokluğu olarak beyan etmeyin. Play Veri Güvenliği, reklam kimliği, isteğe bağlı AI, yedekleme ve gizlilik politikası gerçek dağıtımla karşılaştırılmalı. Mevcut Play adı Vergi Hesabım. 19 resmî bağlantı ve gizlilik adresi aday açıklamasında yer alır. Eski +4 kaynak sorununu önlemek için +5 ile birlikte değerlendirin. Play Console'da 5 kodunun boş olduğunu ve imzalı paketi iç testte onaylayın.

## Ölçüm planı

| Zaman | Search Console ve Bing | Play Console |
| --- | --- | --- |
| Yayından önce | Alan sahipliğini doğrula. Türkiye, web, mobil ve masaüstü için önceki 28 günü dışa aktar. Marka ve marka dışı sorguları ayır. | Türkiye, Türkçe, Google Play arama kaynağı, son 28 gün ziyaretçi, edinme ve dönüşüm bazını kaydet. |
| Onaylı yayın günü | HTTPS, 200, X-Robots-Tag, canonical, robots ve sitemap'i gerçek CDN üzerinden doğrula. /sitemap.xml gönder. Ana sayfa, GMSİ, maaş ve yöntem URL'lerini incele. | +5 kaynak bağlantılarını temiz kurulumda ve +4 yükseltmesinde kontrol et. Sürüm notunu ölçüm tablosuna işle. |
| 7 ve 28 gün | 25 adres için indeksleme ve seçilen canonical, gösterim, tıklama, TO ve ortalama konumu önceki eşit dönemle karşılaştır. | Arama terimi raporunda görünüyorsa vergi hesaplama, kira vergisi ve GMSİ edinmelerini izle. Çökme, ANR ve kaldırmaları sürüme ayır. |
| Ocak–Nisan 2027 | Haftalık GMSİ, kira gelir vergisi ve 2026 kira beyannamesi sorgularını rehber ve hesaplayıcı bazında ayır. Mart mevsimselliği için varsa geçen yılın aynı dönemini ekle. | Aynı haftalarda mağaza dönüşümü ve edinme kaynağını izle. Görsel testi tek değişkenli planla. |

Google hedefleri vergi hesaplama ilk 10, GMSİ ilk 3. Play hedefi vergi hesaplama ilk 10. Ortalama konumu veya edinme sayısını kesin sıra olarak yorumlamayın. Play sırası için TR mağazasında tarih, dil, cihaz ve sponsorlu sonuçları ayrı kaydeden haftalık örnek kullanın. Konsol erişimiyle canlı ölçüm yapılmadı. Form bilgisi, sonuç veya serbest metin ölçüm verisine eklenmez.
