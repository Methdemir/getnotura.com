# Jutsu Web 2.1 yayın kapanışı

7 Aralık 2026 · Tasarım, yerelleştirme, ASO/SEO ve performans aşamaları onaylandı. Karakter menşei yazılı teyitle ve üretim kayıtlarıyla belgelendi. Web paketinde somut bir hak engeli saptanmadı. Teknik adları ve görsel benzerlikler için risk kaydı hazır. [Medya ve isim hakları](HAK-DENETIMI.md)

## Yayın öncesi sonuçlar

- **12 dil** · 134 alan/dil, 17 teknik etiketi/dil ve Android kaynaklı toplam 408 hareket adımı. CLIP ses metni 12 dilde uygulamada üretilen klibi tarif ediyor. TR döngü metni iki sürümün hazır olduğunu açıklıyor ve İngilizce Android yanıtı gelecek sürüm ima etmiyor. Ücretsiz/PRO ve SSS metinleri 12 dilde ödüllü reklamla ek hakkı reklamın kullanılabilirliğine bağlıyor. Bu ifade Android kodundaki doğrudan ek hak yoluyla da uyumlu. Dil denetimi kaynak karşılaştırması ve editoryal okumayla yapıldı, bağımsız anadil okuyucusu kullanılmadı.
- **PT-BR/IT mobil Lighthouse** · Her turda Chrome 158, Lighthouse 13.7.0, simüle mobil ve dil başına üç tekil oturum. Erişilebilirlik, en iyi uygulamalar ve SEO tüm ölçümlerde 100.

| Tur | PT-BR performans | IT performans | LCP (iki dil) | CLS (iki dil) | TBT (iki dil) |
| --- | --- | --- | --- | --- | --- |
| İlk ölçüm | 82, 95, 87 | 96, 90, 86 | 1,97–1,98 sn | 0,011–0,021 | 211–728 ms |
| Son metin ve etkileşim derlemesi | 72, 76, 86 | 74, 73, 78 | 1,67–2,15 sn | 0–0,011 | 506–1.668 ms |

İkinci turda Lighthouse makine benchmark endeksi yaklaşık 690–775, ilk turda 1.362–1.877. Son turda yüksek TBT görülüyor, turların puan farkından tek başına kod gerilemesi sonucu çıkarılamıyor. Gerçek cihaz bulgusu aşağıda; Lighthouse puanı için tasarım değişikliği yapılmadı.

- **Gerçek M21, Türkçe** · Chrome 158, 411 × 756 CSS px, tarayıcı önbelleği kapalı altı açılış ve her turda sekiz kontrollü dokunma. Event Timing sonuçları 8 ms adımda raporlanır. Listeden seçim sonrası odak korunuyor ve otomatik kaydırma ilk çizimden sonraya alındı.

| Etkileşim | Önce medyan / en yavaş | Sonra medyan / en yavaş |
| --- | ---: | ---: |
| Tümü aç | 220 / 264 ms | 272 / 288 ms |
| Tümü içinden Chidori seç | 224 / 328 ms | 212 / 232 ms |
| Sonraki teknik | 244 / 272 ms | 252 / 272 ms |
| Dil menüsünü kapat | 76 / 360 ms | 92 / 336 ms |
| KLİP oynatma düğmesi | 104 / 144 ms | 120 / 152 ms |

Teknik seçimi son örneklerde iyileşti. Panel açma gecikmesinde baskın pay ilk çizim süresi ve dalgalanma sürüyor. Dil menüsündeki en yavaş örnek giriş kuyruğunda birikmeyi gösterdi. Bu küçük örneklem gerçek ziyaretçi INP verisi yerine kullanılmaz.

- **Teknik ve bağlantılar** · Yerelde 12 dil, 8 rehber/dizin sayfası, iki gizlilik politikası, 55 kanonik URL, karşılıklı hreflang, sitemap, robots.txt, yapılandırılmış veri ve statik Lab doğrulandı. Chrome'da 132 dil/genişlik birleşimi ve 204 teknik bağlantısı geçti. Google Play'e giden 60 CTA'nın dil ve referrer alanları doğru. Her dilden birer gerçek Play bağlantısı, toplam 12 HTTP 200 ve doğru paket/yayıncı ile açıldı.
- **Üretim karşılaştırması** · `b22ad11` kaynaklarından ayrı derleme alındı. Jutsu varlıkları, yeni Jutsu CSS'i ve sitemap haricindeki 276 dağıtım dosyası bayt düzeyinde eşleşti. Sitemap'teki Jutsu dışı satırlar aynı. Mevcut canlı EN/TR ana sayfaları, iki Jutsu politikası, robots.txt, sitemap ve stüdyo/diğer ürün örnekleri HTTP 200. Arapça V2.1 URL'si henüz 404. Eski sayfaların altı yer imi her iki dilde yerel adaya taşındı.

## Yayından sonra yapılacaklar

Haklar doğrulandığında yayın dalını yeniden kontrol et, yalnız bu aday değişikliklerini commit edip `studio-production` üzerinden Cloudflare Pages'e aktar. Yayın sonrası 12 dili ve altı rehberi gerçek URL'de denetle. HTTP 200, canonical/hreflang karşılıklılığı, sitemap ve robots, JSON-LD, 12 Play hedefi, EN/TR gizlilik ve eski yer imlerini doğrula. EN/TR ve AR'yi gerçek mobilde, diğer stüdyo sayfalarını yayın öncesi bazla karşılaştır.

Arama motorlarına üretim doğrulamasından sonra gönderim yapılır. Doğrulanmış hesap erişimi varsa mevcut mülkte işlemleri tamamla. Hesap erişimi yoksa aynı belge mülk, sitemap ve gönderilecek 20 URL'yi içeriyor. D0, D+7, D+14 ve D+30 ölçümleri orada tanımlı. [Organik takip ve arama motoru işlemleri](ORGANIK-TAKIP.md)

Yayın adayı `feat/jutsu-web2-20261206` dalında hazırlandı. Üretim dalı `studio-production`.
