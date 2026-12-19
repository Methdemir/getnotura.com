# Faz 3 · Hesaplama araçlarının bağımsız ürün denetimi

19 Aralık 2026, Türkiye. İnceleme, kullanıcıya gösterilen girişler, hesaplama bağlamı, sonuç ve yeniden düzenleme adımlarını kapsar. Rakamlar yalnızca sentetik örneklerdir. Mevzuat ve motor doğrulamalarının ayrıntıları ayrı denetim raporundadır.

## Rakiplerden çıkan ürün kararları

| İncelenen sayfa | Gözlem | Vergi Hesabım’a etkisi |
|---|---|---|
| [Vergi Yorum](https://vergiyorum.com/araclar) ve [stopaj aracı](https://vergiyorum.com/araclar/kira-stopaj-hesaplama) | İşlemle sonucu birlikte anlatıyor. Brüt ve net yönleri kullanıcının ödediği tutarla ilişkilendiriyor. | Katalogda işlem dilini de aramaya kattık. Tarihsel stopaj çıktısında ödeme tarihi artık doğru dönem bilgisinin yerini tutuyor. |
| [Hesaplama.NET](https://kira-vergisi.hesaplama.net/) | Aynı formda konut, iş yeri, kira dışı gelir ve gider yöntemini soruyor. | Karma kirada rakibin kapsamı daha geniş. Bizde bu durum engelleniyor. Kullanıcının yanlış beyanda bulunmaması için kapsamı ve brüt kira beklentisini görünür tutuyoruz. |
| [Hesapkurdu](https://www.hesapkurdu.com/konut-kredisi/h/kira-vergisi-hesaplama) | Gider yöntemine göre açılan alanları ve stopajı açıklıyor. | Yöntem seçiminin, olası iadenin ve iki gider yöntemine göre vergi farkının aynı sonuçta okunabilmesini öne aldık. |
| [Vergi Buluştayı](https://www.vergibulustayi.com/araclar) | KDV dahil/hariç, damga ve farklı tecil kapsamları için işlem odaklı yollar sunuyor. | Kısa adlarla uzman terimleri birlikte aranabiliyor. Özel tecil ile genel tecil seçimini ayrı tuttuk. |
| [Verginet](https://www.verginet.net/) | Hesaplamalara ana sayfadan erişim ve [yıl bazlı rehberler](https://www.verginet.net/Dokumanlar/2026/Ucret-Gelirleri-Beyani-2026-Rehber.pdf) bulunuyor. | Hesaplamadan dönem rehberine doğrudan bağlantı verildi. |

Vergi Yorum ve Vergi Buluştayı bulguları erişilebilen arama dizini metinlerine dayanır. Diğer üç örnekte sayfa içerikleri doğrudan incelendi. Her rakibin bütün koşullu form adımları veya işlem sonuçları çalıştırılmadı. Bir özelliğin rakiplerde bulunmadığı ya da ürünün sıralama üstünlüğü olduğu ileri sürülmemeli.

## Araç bazında kontrol

| Araç | Sorun veya hata riski | Uygulanan kontrol |
|---|---|---|
| GMSİ | Aylık ve yıllık kiranın karışması, kullanıcıya kalan verginin 0 TL görünmesiyle iadenin kaçması | Tutar etiketi dönem ve türle değişir. Mobilde kira payı formda görünür. İade tutarı özet ve paylaşımda yer alır. Tür veya yıl değişince kapsam ve stopaj onayları tekrar sorulur. |
| Kira stopajı | Geçmiş tarihli işlemin dosya yılını gerçek ödeme dönemi gibi göstermesi | Sonuçta ödeme günü, formda tarihe göre hesap bilgisi yer alır. |
| Gelir vergisi tarifesi | Brüt tutarla matrahın, ücretle diğer gelirin karışması | Matrah açıklaması, gelir türü seçimi ve tarife satırları korunur. |
| KDV | Dahil ve hariç yönler, özel oran ile parasal tutarların karışması | Tutarın TL birimi açıkça yazılır. Özel oran alanında TL gösterilmez. |
| Maaş | Önceki matrahın bilinmemesi ve sonuç hassasiyeti | Tahmin etiketi, Ocak ve diğer ay ayrımı, netten brüte ve işveren maliyeti seçenekleri korunur. |
| MTV | Tescil yılı değiştiğinde eski değer diliminin korunması | Otomatik geçersiz seçim temizliği ve ilk tescil yılına ait eşik açıklaması kontrol edilir. |
| Tapu | İl değiştirildiğinde eski müdürlük ve standart dışı satışlar | İlçe sıfırlanır. Koşullar uygun değilse döner sermaye tahmini engellenir. |
| Gecikme zammı | Ay kesri ile tam ay hesabının karışması | Vade ve ödeme günü, anapara ve gün sayısı ayrı görünür. Tarih sınırının tek kaynağı ortak motor. |
| Gecikme faizi | Sonraki yıla taşan tam ayın arayüzde erken reddi | Aynı sınırı tekrar hesaplayan web kodu kaldırıldı. Tam ayın hangi orana tabi olduğu motorda çözülür. |
| Tecil | 72 taksit içinde yanlış alana odaklanma | Taksit sıra numaraları ve alan hatası korunur. Özet yalnızca gerçekten doldurulmuş ek alan sayısını verir. |
| Damga | İstisnanın kendiliğinden seçilmesi | İstisna ve düzeltme seçimi açık bırakılır. Giriş yoksa hesaplanmaz. |
| Serbest meslek | Net ücretin tahsilat sanılması | Ayrı giriş yönleri ile stopaj, KDV ve tevkifat satırları korunur. |
| VUK | Kayıt sayısının TL gibi gösterilmesi veya iki yıl içinde farklı yürürlük dönemlerinin kıyaslanması | Kayıt sayısı birimsizdir. Dönem, dayanak ve sonuç bulunamadı açıklaması korunur. |

## Ölçek ve test yöntemi

Katalog statik HTML bağlantılarını korur. Her öğenin aranabilir metni tarayıcıda bir kez hazırlanır. Sıralama başlık öneki, başlıktaki sözcükler ve açıklama eşleşmesine göre yapılır. Türkçe karakter farkları, bitişik yazım ve noktalı kısaltmalar desteklenir. Ana sayfada öne çıkan GMSİ dışında 12 araç gösterilir. Katalogda ilk 24 sonuçtan sonra sonraki 24 öğeyi açan düğme odağı yeni gruba taşır. Sorgu URL’ye veya cihaz depolamasına eklenmez.

`python scripts/test-vergi-ux.py` varsayılan olarak 4178 numaralı yerel önizlemeyi kullanır. `VH_BASE` ve `VH_BROWSER` ile yerel adres ve tarayıcı seçilebilir. Test, 13 gerçek arama niyeti ve tarayıcı test ortamında eklenen 87 örnekle 100 araçlık katalog, klavye erişimi, boş durum, 2025 iş yeri örneğinin 16.840 TL iadesi, paylaşım metni ve geri dönüşte tür değiştirmeyi denetler. Paylaşım tarayıcı arabiriminde yakalanır, dışarıya gönderilmez.

100 araca doğru yeni kategori ve terimleri trafik verileriyle gözden geçirin. Ana sayfa seçimlerini işlem önceliğine göre yönetin. Tek bir kategori 24 aracı aşarsa, o kategori içindeki alt işlem gruplarını ve sabit bağlantıları değerlendirin. Yeni bir arama sunucusu kurmadan önce düşük özellikli cihazlarda gecikme ölçün.
