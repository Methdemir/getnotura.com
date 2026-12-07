# Jutsu Web 2.1 — Yayın hazırlığı

7 Aralık 2026 · Yerel yayın adayı

## İnceleme bağlantıları

- [İngilizce](http://127.0.0.1:4328/jutsu/) · [Türkçe](http://127.0.0.1:4328/jutsu/tr/) · [Arapça](http://127.0.0.1:4328/jutsu/ar/) · [Japonca](http://127.0.0.1:4328/jutsu/ja/) · [Korece](http://127.0.0.1:4328/jutsu/ko/) · [Rusça](http://127.0.0.1:4328/jutsu/ru/)
- [Tümü seçicisi ve Lab](http://127.0.0.1:4328/jutsu/tr/#lab) · [Ateş Topu KLİP](http://127.0.0.1:4328/jutsu/tr/#clip) · [Ömür Boyu PRO](http://127.0.0.1:4328/jutsu/tr/#access)
- [Türkçe rehberler](http://127.0.0.1:4328/jutsu/tr/rehberler/) · [İngilizce rehberler](http://127.0.0.1:4328/jutsu/guides/) · [Sitemap](http://127.0.0.1:4328/sitemap.xml)
- [Kaynaklı ASO/SEO araştırması](ASO-SEO.md)

Yerel önizlemeyi `D:/Projects/_worktrees/jutsu-web2-20261206` altında açabilirsin.

```powershell
npm run validate
node scripts/run-astro.mjs preview --host 127.0.0.1 --port 4328
```

## Uygulanan değişiklikler

- Onaylı V2.1 sayfa düzeni, temsili Ateş Topu videosu ve Miller bölümü korundu. TR’de “Jutsunu yap. Kaydet. Paylaş.” ve “Ücretsiz başla. Tüm jutsulara ömür boyu eriş.” kullanıldı. Mobilde vurgulu “Tümü · 17” seçicisi açıldığında 17 tekniği gösteriyor.
- 12 dilde sayfa metni, erişilebilirlik etiketleri, 17 efekt açıklaması ve uygulamadan alınan hareket adımları var. Açılır dil menüsü JS kapalıyken de çalışır. İsteğe bağlı tarayıcı dili önerisi sayfanın adresini değiştirmez. Elle seçilen dil tarayıcıda tutulur.
- `/jutsu/`, `/jutsu/tr/`, iki gizlilik URL’si ve önceki `#features` bağlantısı korunuyor. On yeni dil kökü, karşılıklı hreflang, x-default, self-canonical, sitemap ve OG metadatası aldığı dilde kuruldu. Gizlilik sayfaları EN/TR olarak kaldı. Diğer diller İngilizce gizlilik sayfasına bağlanır.
- Uygulama şeması SoftwareApplication ve MobileApplication türlerini, gerçek Play URL’sini ve ücretsiz indirme bilgisini taşır. Puan, yorum ve ücretli PRO fiyatı kullanılmadı. Google’ın uygulama zengin sonucu için istediği inceleme/puan alanı açık. Görünür SSS statik HTML’de korunuyor. [Google uygulama şeması](https://developers.google.com/search/docs/appearance/structured-data/software-app)
- Lab ve KLİP medyası görünürken istenir ve görünür alandan çıkınca durur. Hareket azaltma açıkken oynatma kullanıcı isteğiyle başlar. JavaScript kapalıyken tüm hareket tarifleri, dil menüsü, KLİP dosyası ve Play bağlantısı erişilebilir.
- Arapçada şerit, önceki/sonraki kontrolleri, kaydırma, adım sırası ve açılış kompozisyonu sağdan sola. Japonca, Korece, Arapça ve Kiril fontları yerel WOFF2 üzerinden doğrulandı. [Font kaynakları ve lisansları](../../public/jutsu/w2/fonts/FONTS.md)
- 17 teknik için ayrı indekslenebilir sayfalar ertelendi. Lab’deki kalıcı bağlantılar çalışıyor. Yeni rehberler belirli çekim işlerine odaklanıyor. Diğer dillere açılım D+7/14/30 verisiyle değerlendirilecek.

## Yeni rehberler

| Konu | EN | TR |
| --- | --- | --- |
| Canlı anime kamera efekti | [Aç](http://127.0.0.1:4328/jutsu/guides/anime-camera-effects-android/) | [Aç](http://127.0.0.1:4328/jutsu/tr/rehberler/android-anime-kamera-efekti/) |
| Klip kaydetme ve paylaşma | [Aç](http://127.0.0.1:4328/jutsu/guides/record-share-anime-effect-clips/) | [Aç](http://127.0.0.1:4328/jutsu/tr/rehberler/anime-efektli-klip-kaydetme-paylasma/) |
| Gölge klon ve kadraj | [Aç](http://127.0.0.1:4328/jutsu/guides/shadow-clone-camera-effect/) | [Aç](http://127.0.0.1:4328/jutsu/tr/rehberler/golge-klon-kamera-efekti/) |

İki rehber dizini ve altı makale HTML olarak sunulur. Makalelerde Article ve BreadcrumbList, dizinlerde BreadcrumbList var. Rehberler birbirine ve ilgili Lab tekniğine bağlanır. Play URL’si dil ve içerik bazlı yönlendirme parametreleri taşır.

## Doğrulama

- Tam derleme ve Astro kontrolü, 55 canonical URL, 22 ulaşılabilir Jutsu sayfası, 60 yerelleştirilmiş ana sayfa Play bağlantısı, karşılıklı hreflang ve bağlantı hedefleri. Jutsu’nun iki mevcut gizlilik sayfası dahil 19 korunan dosyanın hash’i eşleşti.
- Chrome’da 12 dil × 11 genişlik (320–1920 px). Her dilde 17 doğrudan bağlantı, seçilen tekniğin görseli ve mobil açılır seçici. Arapça şerit yönü, dokunma ile kaydırma, ok tuşları, Escape, klip ve Lab oynatma/duraklatma. Üç dilde JavaScript kapalı temel içerik denendi.
- Android’in Dart rotasyon fonksiyonuyla web JS’i, 12 PRO tekniği ve altı saat diliminde 5.280 karşılaştırmanın tamamında eşleşti. Gece yarısı ve Pazartesi geçişi dahil. Günde 10 kullanım, ödüllü reklamla ek hak ve tek ödemeli ömür boyu PRO metinleri korundu.
- Samsung M21 Chrome üzerinde TR ve AR. Tarayıcı görünümü 411 × 755 CSS px. Dil menüsü, 17’li seçici, Chidori ve Ateş Topu oynatma/duraklatma. S24’e işlem uygulanmadı.
- Başlıca kontrast çiftleri hesaplandı. Turuncu buton 6,73:1, altın buton 9,60:1, ikincil metin 6,71:1, odak halkası 6,85:1. Fotoğraf üstündeki katmanlar görsel değerlendirme kapsamında.

## 12 dilin durumu ve performans

Lighthouse 13.7.0, Chrome 158, yerel üretim derlemesi. Tabloda her dilde masaüstü ve simüle mobil için ayrı, tek Chrome oturumunda alınan ölçümler var. İlk paralel turda CPU kullanımı puanları düşürdü. İki turun ham JSON raporları pakette yer alıyor.

| Dil | Yerel sayfa | Chrome | Lighthouse P masaüstü / mobil | Mobil LCP | Mobil CLS | Mobil TBT |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| English | [EN](http://127.0.0.1:4328/jutsu/) | Geçti | 100 / 96 | 1,96 sn | 0,007 | 191 ms |
| Türkçe | [TR](http://127.0.0.1:4328/jutsu/tr/) | Geçti | 100 / 98 | 1,96 sn | 0,000 | 148 ms |
| 日本語 | [JA](http://127.0.0.1:4328/jutsu/ja/) | Geçti | 100 / 97 | 1,89 sn | 0,000 | 198 ms |
| Español | [ES](http://127.0.0.1:4328/jutsu/es/) | Geçti | 100 / 98 | 1,96 sn | 0,011 | 143 ms |
| Português (Brasil) | [PT-BR](http://127.0.0.1:4328/jutsu/pt-br/) | Geçti | 100 / 88 | 1,96 sn | 0,011 | 432 ms |
| Français | [FR](http://127.0.0.1:4328/jutsu/fr/) | Geçti | 100 / 98 | 1,96 sn | 0,002 | 147 ms |
| Deutsch | [DE](http://127.0.0.1:4328/jutsu/de/) | Geçti | 100 / 94 | 1,96 sn | 0,011 | 270 ms |
| Bahasa Indonesia | [ID](http://127.0.0.1:4328/jutsu/id/) | Geçti | 100 / 97 | 1,96 sn | 0,002 | 187 ms |
| 한국어 | [KO](http://127.0.0.1:4328/jutsu/ko/) | Geçti | 100 / 97 | 1,82 sn | 0,000 | 172 ms |
| العربية | [AR](http://127.0.0.1:4328/jutsu/ar/) | Geçti | 100 / 99 | 1,82 sn | 0,000 | 112 ms |
| Italiano | [IT](http://127.0.0.1:4328/jutsu/it/) | Geçti | 100 / 90 | 1,96 sn | 0,021 | 376 ms |
| Русский | [RU](http://127.0.0.1:4328/jutsu/ru/) | Geçti | 100 / 97 | 1,89 sn | 0,000 | 186 ms |

- LCP masaüstü **0,31–0,45 sn**, mobil **1,82–1,96 sn**. CLS masaüstü **0,000–0,021**, mobil **0,000–0,021**. TBT masaüstü **0–17 ms**, mobil **112–432 ms**.
- Lighthouse erişilebilirlik masaüstü **100**, mobil **100**. SEO masaüstü **100**, mobil **100**. En iyi uygulamalar masaüstü **96**, mobil **100**. Masaüstünde hareket sırasında büyütülen dekoratif duman görseli görsel boyutu uyarısı verdi.
- M21 üzerinde Event Timing örneğinde en uzun gözlenen etkileşim TR’de **384 ms**, AR’da **192 ms**. Bunlar seçici ve video kontrollerinin de dahil olduğu kısa bir oturumun örnekleri. Saha INP’si ve gerçek ziyaretçi Core Web Vitals verisi yayın sonrası ölçülür. Yavaş etkileşimlerin tekrar ölçülmesi yayın öncesi kontrol listesinde.
- Tek kapsamlı JS **17,6 KiB** ham, **5,22 KiB** gzip. Sınır 18 KiB ham / 5,25 KiB gzip. Yerel alfabe fontları 170 KiB altında. En büyük video **1090 KiB**, bütçe 1.100 KiB. KLİP Ateş Topu dosyası **383.801 bayt** ve önceki inceleme paketindeki dosyayla bayt bayt aynı.
- Açılış animasyonu ve klavye ile tekrar tetikleme EN/TR/AR’da mobil ve masaüstünde ayrıca geçti. Açık 17’li mobil Lab 320 px’de ayrıca kontrol edildi. Tüm dillerde 134 metin alanı, 204 yerelleştirilmiş efekt etiketi ve 408 hareket adımı denetlendi.


## Yayın öncesi ve sonrası

7 Aralık kapanış denetimi, ölçüm tekrarı ve yayın durumu [KAPANIS.md](KAPANIS.md) dosyasında. Ticari medya hakları için [hak denetimi](HAK-DENETIMI.md), yayın sonrası gönderimler ve takip için [organik plan](ORGANIK-TAKIP.md) kullanılır.

- [ ] Varlıkların ticari kullanım/menşe kayıtlarını teyit et. Özellikle temsili Ateş Topu, Miller, hero, OG, sesler ve üçüncü taraf seri/teknik adları. [Risk dökümü](ASO-SEO.md#fikrî-mülkiyet-ve-marka-riski)
- [ ] Yeni diller için anadil okuyucusu kontrolünü tamamla. M21’de TR/AR test edildi. iOS Safari, diğer tarayıcılar ve ek fiziksel cihazlar kapsam dışında kaldı.
- [ ] Yayın onayıyla CDN sonrası canonical, hreflang, robots ve EN/TR politikalarını gerçek URL üzerinden tekrar doğrula. Eski kampanya bağlantıları ve `#features` dahil.
- [ ] M21’de en yavaş TR etkileşimlerini birden fazla soğuk çalıştırmada ölç. Varsa yayın sonrası saha metrikleriyle karşılaştır.
- [ ] Site canlı olduktan sonra Google Search Console ve Bing’de sitemap’i incele/gönder, örnek URL’leri denetle. Staging veya yerel URL gönderme.
- [ ] D0, D+7, D+14, D+30’da Search Console görünürlüğünü ve Play web kampanyalarını dil bazında karşılaştır. Dönüşüm ve sorgu verisine göre yeni rehber veya üçüncü dil için karar ver.

Web worktree’i `feat/jutsu-web2-20261206` dalında, taban `b22ad11`. Değişiklikler yerelde, commit edilmemiş durumda.
