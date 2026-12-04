# MomentBack Web 2.0: canlı öncesi teknik kalite kontrol raporu

Tarih: 3 Aralık 2026 · Dal: `feat/momentback-web2-20261202` (worktree `D:\Projects\_worktrees\momentback-web2`, taban `origin/studio-production` 9f4dd75)
Durum: **commit, push ve deploy yapılmadı.** Bütün testler production build (`npm run build` → `dist/`) üzerinde, yerel statik sunucu ve gerçek cihazla yapıldı; prototip kullanılmadı.

## Özet

| Alan | Sonuç |
|---|---|
| Tip kontrolü (`astro check`) | 0 hata, 0 uyarı |
| Build doğrulayıcı (`validate-build.mjs`) | geçti: 31 canonical sayfa, karşılıklı hreflang, 11 MomentBack sayfası, 21 sabit hash |
| Bağımsız SEO denetimi (11 dil) | sorun yok |
| Çeviri yapısı/terim denetimi | 10 çeviri en.json ile birebir, uygulama buton kelimeleri doğru |
| Regresyon korumasının mutasyon testi | 13/13 bozulma yakalandı |
| 11 dil × 6 genişlik yerleşim testi | 66/66 |
| Gerçek telefon görünüm alanları (9 boyut × 11 dil) | 98/99 (tek istisna aşağıda) |
| Demo senaryoları (11 dil) | 297/297 |
| Galaxy M21 gerçek cihaz (Chrome 158) | 44/44 |
| Lighthouse (5 sayfa, 3 ölçüm medyanı) | Erişilebilirlik, en iyi uygulamalar, SEO: hepsi 100 · Performans masaüstü 94–100, mobil 76–89 (aşağıda) |

## Düzeltilen sorunlar

Engelleyici / önemli:
1. **Demo sonunda yanlış kare** (Codex P1): `finish()` kare numarasını zaman gibi kullanıyordu; SAVE → STOP sonrası her zaman ilk kare görünüyordu. Mesaj "balık klipte" derken görsel başa dönüyordu. Düzeltildi, test kareyi de doğruluyor.
2. **768 px tablet**: sahne ~148 px'e sıkışıyor, SAVE kırpılıyordu (Gemini). 761–1023 px arası artık telefon gibi alt alta.
3. **Gerçek telefonda SAVE ilk ekranın altında** (M21 testiyle bulundu): Chrome çubukları düşülünce görünüm 411×756; 7 dilde (es, fr, pt-BR, id, de, it, pl) SAVE 30–80 px aşağıdaydı. Kısa ekranlarda kısa kamera cümlesi + biraz daha sıkı başlık; artık tüm dillerde ilk ekranda.
4. **Almanca yatay taşma** (320–360 px): uzun bileşik kelimeler ve `Movies/MomentBack` yolu sayfayı genişletiyordu; "Fischgeschichte" başlığı kesiliyordu.
5. **Oynatılamayan Miller içeriği**: "Trailer coming soon" yanında turuncu oynat düğmesi vardı; düğme kaldırıldı, düz bilgi metni.
6. **JavaScript kapalıyken gerçek kayıt oynatılamıyordu**: video artık yerel kontrollerle gelir, JS özel düğmeye geçer.
7. **Klavye odağı**: STOP sonrası odak kayboluyordu; artık sahnedeki görünür "Start over" düğmesinde kalıyor.
8. **Sürekli hareket** (WCAG 2.2.2): Miller görselleri sonsuz döngüdeydi; artık görünür olunca bir kez (<5 sn) oynayıp yakalama karesinde duruyor.
9. **Koyu bölümlerde odak çerçevesi kontrastı** 2,58:1 → açık renk.
10. **Video reduced-motion'da ekran dışında durmuyordu**; sekme gizlenince de duruyor.

Yerelleştirme ve görünüm:
- Japonca/Korece: harf aralığı kaldırıldı, sahte italik kapatıldı, Japonca ifade bazlı satır kırma, Korece kelime içinde kırmama, başlık satır aralığı, Japonca `、` sonrası çift boşluk.
- Türkçe "ANDROİD" → "ANDROID" (marka adı büyük harf dönüşümünden korunuyor).
- 1280×720'de İspanyolca başlığın görsele taşması; dar ekranlarda "Start over" ile durum rozetinin çakışması (gerekirse yalnız ↺ simgesi); 320 px'te sahne notunun SAVE'e değmesi; kayıt bandı etiketinin kayıt başlamadan görünmesi.
- Çeviri düzeltmeleri (49 alan): DE "scharfgestellt", "auf SPEICHERN", "Nutzungsbedingungen"; IT "la clip" (uygulama sözlüğü), "senza modifiche"; PL "jednorazowy zakup", "uzbrojone", "w sekcji Klipy", cinsiyet-nötr; ID "Tersimpan" ("Simpanan" yan anlamı), "mengetuk SIMPAN"; FR "gratuites", "appuyer sur"; ES/PT sahne notundaki anlam hatası ("5× en tiempo real"); TR "yalıçapkını" (TDK), "Çizim sahnesi"; JA/KO karakter adları yerel yazıyla; noktalama düzeltmeleri.
- EN/TR başlık ve açıklama uzunlukları arama sonucuna sığacak şekilde kısaltıldı (≤65/≤165).

Marka:
- Header, footer, favicon (`mark.svg`), stüdyo ana sayfa kartı, yeni paylaşım görseli ve gizlilik/koşullar sayfalarının paylaşım görseli artık aynı gerçek uygulama işaretini kullanıyor (eski "C" işareti `og-image.png` içinde değiştirildi; o sayfaların HTML'i değişmedi).

## Regresyon koruması (EN/TR)

Koruma zayıflatılmadı, güçlendirildi:
- EN ve TR ana sayfaları yeni tasarımın build çıktısıyla **yeniden bayt bayt hash'e bağlandı** (`studio-baseline-hashes.json`, `momentBackWeb2Pin`). Gizlilik/koşullar hash'leri hiç değişmedi.
- 11 dil sayfasının hepsi için anlamsal kontroller: h1 metni kopya dosyasıyla aynı, SAVE/STOP uygulamanın kelimesi, demo kontrolleri ve `aria-live`, 15 demo mesajı, kısa kamera cümlesi, JS'siz ilk kare, video yerel kontrolleri, sahte oynat düğmesi yok, yayınlanmamış rehber bağlantısı yok, favicon ve gerçek işaret geometrisi, doğru gizlilik/koşullar adresleri, destek e-postası, tek Play listesi.
- `replay.js` artık içerik olarak da taranıyor: ağ çağrısı, depolama, kamera, izleyici, dinamik kod yok; 12 KB bütçe.
- `scripts/qa/validator-mutations.mjs` bu kontrollerin gerçekten yakaladığını kanıtlar (13/13).

## SEO

11 sayfada: `lang`, kendine canonical, 11 dil + x-default karşılıklı hreflang (pt-BR → `/pt-br/`), sitemap girdisi ve alternatifleri, `og:url`, tek h1, geçerli SoftwareApplication JSON-LD (Play adresi, 0 USD teklif; uydurma puan yok). Gizlilik/koşullar: EN sayfaları `/momentback/privacy/`, `/momentback/terms/`; TR `/momentback/tr/...`. Dört politika adresi build'de ve sitemap'te.

## Lighthouse (production build, yerel sunucu, 3 ölçüm medyanı)

| Sayfa | Mobil perf | Masaüstü perf | A11y | BP | SEO | Mobil LCP | Mobil TBT | CLS |
|---|---|---|---|---|---|---|---|---|
| EN | 89 | 100 | 100 | 100 | 100 | 2,7 sn | 311 ms | 0,007 |
| TR | 88 | 99 | 100 | 100 | 100 | 3,1 sn | 292 ms | 0,005 |
| JA | 76 | 98 | 100 | 100 | 100 | 3,0 sn | 724 ms | 0 |
| KO | 83 | 94 | 100 | 100 | 100 | 2,8 sn | 499 ms | 0 |
| DE | 89 | 100 | 100 | 100 | 100 | 2,7 sn | 307 ms | 0 |

Hiçbir sayfada başarısız erişilebilirlik/SEO/en iyi uygulama denetimi yok. Mobil performans, oturum başındaki tek ölçümden (EN 95–96) düşük: TBT'nin kaynağı web fontları geldikten ve demo başladıktan sonra ~2,2 sn'deki tek büyük stil/yerleşim işi; Japoncada `auto-phrase` satır kırma bunu büyütüyor. Ölçüm makinesi aynı anda masaüstü uygulamalarıyla yüklüydü (4× CPU yavaşlatmalı simülasyonda bu TBT'yi şişirir; aynı build'de masaüstü KO 94–100 arası oynadı). Deney: "Start over" ölçümünü kaldırmak TBT'yi 288→213 ms düşürdü; bu ölçüm artık zorunlu yerleşim yapmayan ResizeObserver ile çalışıyor. Gerçek cihazda (M21) demo 60 fps, en kötü kare 17 ms, DOMContentLoaded 116 ms. Yayın engeli değil; ayrı bir mobil performans turu önerilir (demo başlangıcını fontlar yüklendikten sonraya almak, JA satır kırmayı yalnız başlıklarla sınırlamayı ölçmek).

## Gerçek cihaz: Samsung Galaxy M21 (Android 12, Chrome 158)

Görünüm 411×756 @2,625x. EN, TR, JA, DE, KO: yatay taşma yok, SAVE ve Play ilk ekranda, kamera cümlesi görünür, web fontları yüklü. EN/TR'de dokunmayla SAVE → STOP → oynatma → yakalama karesi, Start over, SAVE ekran dışındayken saatin durması, gerçek kaydın görünürken oynaması, demo animasyonu 60 fps (en kötü kare 17 ms), JavaScript hatası yok. Ekran görüntüleri `qa/device/`. MomentBack uygulaması test öncesi kapatıldı; Chrome'daki diğer sekmelere dokunulmadı.

## Kalan konular

Yayın engeli değil, bilinçli olarak bırakıldı:
0. **Mobil Lighthouse performansı 76–89** (yukarıda); ayrı performans turu önerilir.
1. **İtalyanca 375×635'te SAVE 10 px aşağıda** (iPhone SE sınıfı). Demo bu durumda SAVE tam görünene kadar bekliyor; davranış bozulmuyor.
2. **Yerel Google Play rozetleri**: tüm dillerde İngilizce "GET IT ON" rozeti. Google'ın resmi yerel rozetleri dosya indirmeyi gerektirdiği için onayınız olmadan indirilmedi.
3. **Yerel uygulama ekranları**: "nasıl çalışır" telefon ekranları İngilizce arayüz. Yerel ekran kompozitleri sonraki tur.
4. **Korece buton adlarında tırnak** (Gemini önerisi, isteğe bağlı üslup).
5. Kullanılmayan eski bileşenler (`MomentBackHome`, `ViewfinderHero`, `AppTour`) ve eski görseller dalda duruyor; yayınlanan sayfalarda kullanılmıyor.

Yayın öncesi sizden gereken: onay (commit → studio-production push → Cloudflare Pages), ardından canlı adreslerde aynı SEO denetimi ve Search Console'da 11 adres için dizin isteği.

## Dosyalar

- İnceleme paketi: `docs/momentback-web2/review/MomentBack-web2-production-review.pdf`
- Test betikleri: `scripts/qa/` (cdp, locales, fold-real, demo, device-m21, seo-audit, validator-mutations, pin-momentback-hashes, review-package)
- Ham sonuçlar: `docs/momentback-web2/qa/` · Codex: `audit-codex.log` · Gemini: `audit-gemini.log`

## Ek: tarayıcı diline göre dil önerisi (3 Aralık, kullanıcı isteği)

- Header altında küçük şerit (modal yok, yerleşim kayması 0); metin önerilen dilde. Yönlendirme yok: arama motorundan gelinen dil URL'si korunur.
- Öncelik: elle seçim (dil menüsü, şeritteki düğmeler; yalnız cihazda `mb-lang` anahtarı) > tarayıcı dili. Desteklenmeyen dillerde öneri yok, İngilizce varsayılan. pt-PT→pt-BR, es-MX→es gibi bölgesel eşleme.
- JS kapalıyken şerit gizli, dil menüsü düz bağlantılarla çalışır. Şerit `data-nosnippet`; canonical/hreflang/sitemap değişmedi.
- Validator: `replay.js` yalnız `mb-lang` anahtarını kullanabilir; şerit varsayılan gizli, 11 doğru adres, yönlendirme yok. Mutasyon testi 18/18.
- Konum: masaüstünde header altında ince şerit; telefonda header satırının içinde küçük hap (dil adı + ×), dil düğmesinin üstünde. Başlığı, markayı, SAVE'i ve Play'i örtmez; içerik aşağı itilmez (CLS 0). Desteklenmeyen genişlikte (320 px, uzun dil adı) etiket kısalır.
- Senaryo testleri (`scripts/qa/lang-suggest.mjs`): öneri, kabul, reddetme, elle seçim önceliği, desteklenmeyen diller (zh/ar/ru), bölgesel eşleme (pt-PT, es-MX, fr-CA, en-GB), 320–1920 px'te hiçbir öğeyi örtmeme, klavye, JS kapalı. Sonuç: 29/29 geçti.
- Galaxy S24 (Android 17, Chrome 158, tarayıcı dili Türkçe): 44/44 cihaz kontrolü; İngilizce sayfada Türkçe öneri göründü, yönlendirme yok. Sonra telefon için konum header satırına alındı.
- M21 son turda bağlantısı "offline" olduğu için atlandı (önceki tur 44/44; son değişiklik yalnız şerit konumu).
