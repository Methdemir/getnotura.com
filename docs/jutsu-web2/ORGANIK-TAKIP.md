# Jutsu Web 2.1 organik büyüme takibi

D0, V2.1'in canlı URL'lerde doğrulandığı gün. D+7, D+14 ve D+30 o tarihten başlar. Takvim Europe/Istanbul üzerinden kaydedilir. MomentBack'teki gibi önce teknik keşif ve başlangıç verisi, sonra sorgu/edinim verisine göre karar. Mevcut altı rehber ve iki dizin kullanılır.

| Gün | Search Console ve Bing | Google Play |
| --- | --- | --- |
| D0 | Canlı URL, dil eşleşmesi ve dizine eklenebilirliği doğrula, sitemap gönder. Bu değişiklikten önceki son 28 tamamlanmış günün Jutsu sayfa/sorgu/ülke ve mobil verisini dışa aktar. Başlangıçta olmayan URL'leri yeni olarak işaretle. | Son 28 tamamlanmış günün organik Play araması/keşfi, mağaza gösterimleri/tıklamaları ve mevcut edinimleri dışa aktar. Mevcut web kampanyalarını kaydet, yeni referrer parametresini canlı bağlantıda doğrula. |
| D+7 | Gönderim/tarama ve seçilen canonical durumunu denetle. İlk gösterim, tıklama ve sorguları marka/marka dışı ayır. | İlk web kampanya sinyallerini organik Play araması/keşfinden ayrı çıkar. Ülke, mağaza dili ve CTA konumunu örneklem yeterliyse aç. |
| D+14 | İki tamamlanmış haftayı karşılaştır. Gösterim var ama tıklama yoksa sayfa, sorgu, ülke ve cihaz bazında örnekleri incele. | Web’den gelen ve Play organik grupların gösterim→tıklama ve edinim akışlarını ayrı karşılaştır. Bir ülke/dil düşüşünü trafik karışımıyla birlikte oku. |
| D+30 | İlk 28 tamamlanmış günü D0 öncesi 28 günle karşılaştır. Ürün sayfası ve rehberleri ayrı raporla. Yeni içerik kararı için sorgu niyeti, hacim ve mevcut rehber kapsamını birlikte değerlendir. | Aynı tarih aralıklarında web kampanyası, Play araması ve Play keşfi için ayrı edinim tablosu. Yaşayan aday dilleri ve hangi ülke/sayfa grubunun sinyal verdiğini kaydet. |

- **Search Console** · Web aramasında `/jutsu/` ve alt yollarını filtrele. Gösterim, tıklama, CTR, ortalama konum, sorgu, sayfa, ülke ve cihazı dışa aktar. Sayfa yolundan dil grubu türetilir. Ülke verisi bir dil ölçümü olarak kullanılmaz. Sorgu toplamlarının gizlilik nedeniyle eksik olabileceğini ve son günlerin geçici olduğunu not et. [Google Search Console kullanımı](https://developers.google.com/search/docs/monitor-debug/search-console-start/)
- **Play Console** · `utm_source=sarperstudios` ve `utm_campaign=jutsu_web_<konum>_<dil>` ile atfedilen web trafiğini ayır. Play organik araması ve keşif/gezinti ayrı satırlar. Mağaza gösterimi, benzersiz mağaza tıklaması ve CTR için Store listings raporu, gerçek edinimler için uygun Statistics/legacy CSV çıktısı. Ülke, Play dili ve URL kampanya dili farklı alanlar. Küçük kampanya satırları “Other” altında birleşebilir. Google organik tıklamalarını Play edinimleriyle bölüp kullanıcı düzeyinde dönüşüm oranı üretme. [Play Console edinim ve mağaza raporları](https://support.google.com/googleplay/android-developer/answer/9859173?hl=en-EN)

## Yayın sonrasında arama motoru işlemleri

1. Search Console’da `sarperstudios.com` alan mülkünü aç. Mülk yoksa sahip hesabıyla DNS TXT doğrulaması yap. Sitemaps bölümünde mevcut `https://sarperstudios.com/sitemap.xml` kaydını ve son okuma durumunu kontrol et veya gönder. URL Inspection'da EN, TR, AR ve iki rehber dizinini canlı test et. Sahip veya tam yetkili hesapla gerekirse bu adreslerde dizine ekleme talebi yap. [Google tarama ve sitemap](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
2. Bing Webmaster Tools'ta mevcut doğrulanmış siteyi kullan veya Search Console'dan içe aktar. Aynı sitemap'in son işlenme durumunu kontrol et veya gönder. Aşağıdaki 20 adresi URL Submission bölümünden toplu olarak gönderebilirsin. Mevcut iki gizlilik politikası sitemap'te kalır ve ayrıca canlı doğrulanır. [Bing URL gönderimi](https://www.bing.com/webmasters/help/URL-Submission-62f2860b)

```text
https://sarperstudios.com/jutsu/
https://sarperstudios.com/jutsu/tr/
https://sarperstudios.com/jutsu/ja/
https://sarperstudios.com/jutsu/es/
https://sarperstudios.com/jutsu/pt-br/
https://sarperstudios.com/jutsu/fr/
https://sarperstudios.com/jutsu/de/
https://sarperstudios.com/jutsu/id/
https://sarperstudios.com/jutsu/ko/
https://sarperstudios.com/jutsu/ar/
https://sarperstudios.com/jutsu/it/
https://sarperstudios.com/jutsu/ru/
https://sarperstudios.com/jutsu/guides/
https://sarperstudios.com/jutsu/tr/rehberler/
https://sarperstudios.com/jutsu/guides/anime-camera-effects-android/
https://sarperstudios.com/jutsu/tr/rehberler/android-anime-kamera-efekti/
https://sarperstudios.com/jutsu/guides/record-share-anime-effect-clips/
https://sarperstudios.com/jutsu/tr/rehberler/anime-efektli-klip-kaydetme-paylasma/
https://sarperstudios.com/jutsu/guides/shadow-clone-camera-effect/
https://sarperstudios.com/jutsu/tr/rehberler/golge-klon-kamera-efekti/
```
