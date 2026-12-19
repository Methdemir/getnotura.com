# Faz 3 · Bağımsız hesap ve kapsam denetimi

19 Aralık 2026 · Mobil `codex/vergi-web-parity` dalı · `c0e02cd`

## Sonuç

Önceki derlemede 49 sınır ve kapsam örneğinin sekizi beklenen sonucu vermedi. Bunların üçü iş yeri kirasında stopaj mahsubuyla, beşi geçersiz takvim günü ve oranların ileri tarihlere taşınmasıyla ilgiliydi. Düzeltilmiş ortak motordan derlenen JS ile 49/49 örnek geçti. Betik, beklenen tutarları sınanan hesaplayıcılardan üretmez. Yeniden çalıştırmak için web deposunun kökünde `node scripts/test-vergi-audit.mjs` kullanılır.

Mobilde `flutter analyze --no-pub` temiz. `flutter test --no-pub --reporter expanded` ile 870 test geçti, 52 koşullu atlama oldu. Ayrıca `LIVE_LINKS=1` ile `test/official_sources_live_test.dart` dosyasındaki 25 kontrol geçti. Bu 25 kontrolün dördü geçersiz bağlantıların yakalanmasına yöneliktir. Canlı kontroller erişimi ve ilgili içerik işaretini sınar. Bütün tarife satırları için bağımsız hukuki doğrulama sağlamaz.

### GMSİ stopajı

2025 iş yeri örneğinde 480.010 TL brüt hasılata götürü gider uygulandığında matrah 408.008,50 TL olur. Tarifeyle hesaplanan 79.162,295 TL vergi, para politikası gereği 79.162,30 TL görünür. Kesinti de 79.162,30 TL iken eski kod yuvarlanmamış vergiyi kesintiden çıkarıyor ve yarım kuruşu bir kuruş iadeye dönüştürüyordu. Yeni hesap, mahsupta fişte gösterilen vergiyi kullanıyor. Sonuç eşitlikte sıfır, bir kuruş fazla kesintide bir kuruş iade. 96.002 TL stopajda 16.839,70 TL iade çıkar. Gider ve tarife ara işlemleri tam hassasiyette kalır. Konut örneğindeki 40.000,63 TL korunur.

[GİB kira geliri rehberi, bölüm 14](https://cdn.gib.gov.tr/api/gibportal-file/file/getFile?objectKey=DUYURU%2FUNIVERSAL%2F2026%2F2026_Kira_Geliri.pdf#page=30) mahsup ve iadeyi açıklar. Kuruş eşitliği düzeltmesi uygulama içi hesap tutarlılığına dayanır. Bu hassas örneğin tutarını GİB’in kişisel beyan ekranında denemedik.

### 2027 tarihleri

- Gecikme zammında 29 Şubat 2026 gibi var olmayan günler daha önce sonraki aya devredilebiliyordu. Bu girdiler alan hatasına dönüyor.
- Yeni bir aylık veya günlük oran gerektiğinde kural dosyasının destek yılı dışına çıkılmıyor. 20 Aralık 2026–20 Ocak 2027 aralığında 10.000 TL borca önceki dönemde başlayan tam ay için 320 TL zam çıkıyor. 21 Ocak’a uzatmak yeni günlük oran gerektirdiğinden işlem duruyor.
- Gecikme faizinde 26 Kasım 2026–26 Ocak 2027 için iki tam ayın başlangıcı 2026’dadır. 10.000 TL’ye 690 TL faiz korunur. 26 Şubat’a uzatıldığında Ocak ayında başlayan tam ay için doğrulanmış oran gerekir.
- Genel tecilde 2027 tarihli taksite 2026’daki son oran taşınmaz. Kurumun kabul ettiği özel B/21 planları ayrı değerlendirilir. 5 Şubat 2027 başvurusu ve 28 Şubat ödemesinde 36.000 TL için 24 gün ve 432 TL faiz örneği geçti. Uygunluk kararı hesaplayıcıya ait değildir.
- GMSİ’de 2026 gelirinin 2027’de beyan edilmesi ile 2027 yılı gelir tarifesi farklıdır. Yayımlanmamış damga tutarı sıfır kabul edilmez. Yeni yıllık kuralları açmak için kaynağı doğrulayın, destek yılını ve ilgili dönemi birlikte güncelleyin, bu tarihlere ait ret testlerini güncel sınırların hemen dışına taşıyın.

## Araç bazında kanıt

| Araç | Test edilen örnek ve kullanıcının dikkat etmesi gereken koşul | Dayanak |
|---|---|---|
| GMSİ | Konutta 58.000 TL ve bir kuruş üstü, stopajsız iş yerinde 22.000 TL ve bir kuruş üstü. 1.500.000 TL brüt gelir sınırında istisna kontrolü. Karma kira türü, dar mükellef veya başka beyana tabi gelir için tek araçla toplam vergi çıkarılmaz. | [GİB kira geliri](https://gib.gov.tr/vergi-konulari/1_bireysel/9_kira_geliri/9) |
| Kira stopajı | 15.000 TL brütte 30 Eylül 2021 için 1.500 TL, ertesi gün için 3.000 TL. 2027 ödemesi reddedilir. | [GİB ödeme dönemi açıklaması](https://gib.gov.tr/mevzuat/kanun/433/ozelge/37716) |
| Gelir vergisi | 2026 ücret dışı matrahında dört dilim sınırı ve üst uçtaki kuruş geçişi. Ücret matrahı 1,5 milyon TL için 367.500 TL. | [GVK 103](https://gib.gov.tr/mevzuat/kanun/433/madde/6937) |
| KDV | 200 TL üzerinden %1, %10, %20 ve her üçünün ters hesabı. Ürün sınıfının seçimi kullanıcıya ait. | [GİB oranları](https://cdn.gib.gov.tr/api/gibportal-file/file/getFileResources?objectKey=arsiv%2Fyardim-kaynaklar%2Fyararli-bilgiler%2Fkdv-oranlari.pdf) |
| Maaş | 33.030 TL brüt asgari ücretle ocak, temmuz ve aralıkta sabit brüt varsayımıyla 28.075,50 TL net. Ek ödemeli bordro bu örneğin dışında. | [SGK kazanç sınırları](https://www.sgk.gov.tr/Content/Post/2e0c9e1a-2cfe-4456-af10-49d3de0c58ba/Prime-Esas-Kazanc-Miktarlari-2026-01-14-10-35-39) |
| MTV | 1.300 cm³ iki otomobilde 2018 ve 2026 tescil yılı değer dilimi uçlarında 2.238 TL ve 5.750 TL. | [GİB 2026 I sayılı tarife](https://cdn.gib.gov.tr/api/gibportal-file/file/getFile?objectKey=MEVZUAT_MADDE%2FUNIVERSAL%2F2026%2F58_serno_mtv_I_say_tar.pdf) |
| Tapu | Satış bedeli 2,4 milyon, emlak değeri 2,5 milyon TL ise iki tarafın toplam harcı 100.000 TL. Döner sermaye hariçtir. | [GİB satış harcı](https://cdn.gib.gov.tr/api/gibportal-file/file/getFileResources?objectKey=arsiv%2Fyardim-kaynaklar%2Finfografikler%2Fpdfs%2Ftapuharci.pdf) |
| Gecikme zammı | Geçersiz gün, tam ay sınırı ve izleyen günlük dönem. | [GİB oran çizelgesi](https://cdn.gib.gov.tr/api/gibportal-file/file/getFile?objectKey=PAGE%2FUNIVERSAL%2F2026%2Fgecikme-zammi-orani.pdf) |
| Gecikme faizi | İki aylık oran geçişi, üçüncü ayda doğrulanmamış oran. | [VUK 112](https://gib.gov.tr/mevzuat/kanun/434) |
| Tecil | Genel tecilde iki gün 58 TL, B/21 kapsamındaki örnekte 432 TL. Onaylı plandaki faiz hariç taksit tutarı gereklidir. | [GİB taksitlendirme rehberi](https://cdn.gib.gov.tr/api/gibportal-file/file/getFile?objectKey=PAGE%2FUNIVERSAL%2F2026%2F2026_Vergi_Borclarinin_Taksitlendirilmesi_Rehberi.pdf) |
| Damga | 2026 yıllık gelir beyannamesi 1.189,50 TL. İstisnasız sabit kira sözleşmesinde 120.000 TL üzerinden 226,80 TL. | [GİB damga tarifesi](https://gib.gov.tr/mevzuat/kanun/438/teblig/11858) |
| SMM | 25.000 TL brüt, %20 stopaj, %20 KDV, 5/10 KDV tevkifatı varsayımında 22.500 TL tahsilat. Oranlar her hizmete uygulanmaz. | [Gelir vergisi kesintileri](https://gib.gov.tr/mevzuat/kanun/433/bkk/1232) |
| VUK | 2026 cetvelinde 232. madde için 12.000 TL fatura sınırı. 2027 tarihine 2026 cetveli döndürülmez. | [GİB 588 sayılı tebliğ](https://gib.gov.tr/mevzuat/kanun/434/teblig/11851) |

## Ürün değerlendirmesi

[Vergi Yorum](https://vergiyorum.com/araclar) benzer araçları yan yana sunuyor ve bazı işlemlerde ek vergi kalemlerini birleştiriyor. Kira stopajı ekranımızda KDV ve beyan hesabının kapsamını ayırmak önemli. [Hesaplama.NET](https://kira-vergisi.hesaplama.net/) kira vergisiyle gider yöntemini birlikte anlatıyor. [Hesapkurdu](https://www.hesapkurdu.com/ticari/h/gelir-vergisi-hesaplama) yıllık tarife için ücret ayrımını görünür kılıyor. [Vergi Buluştayı](https://www.vergibulustayi.com/hakkimizda) uzman topluluğu ve araç erişimini birleştiriyor. [Verginet’in tarihsel rehberi](https://www.verginet.net/Dokumanlar/2019/2019-Kira-Geliri-Rehberi.pdf) örnek beyan dökümü sunuyor. Bu eski rehberden güncel parametre alınmadı.

GMSİ girişinde pay, tahsilat süresi, belgeli gider ve geçmiş yöntem bilgisi birlikte görünmeli. Sonuçta iki yöntemin stopaj öncesi vergisini, mahsup sonrası ödenecek tutarı ve olası iadeyi ayrı tutmak gerekir. Her iki yöntemde de ödeme sıfır olabileceği için avantajı yalnızca ödeme tutarından çıkarmak yanıltır. Geniş katalogda benzer adlar için işlem niyetini göstermeye devam edin. VUK cetvelindeki yasal sınır ile fiilen uygulanacak ceza farklı olabilir.

Bu çalışma kapsamlı ancak örneklem temellidir. Vergi dairesi başvurusu, gerçek kişiye ait beyan, yeni yayın veya reklam açılışı yapılmadı. Tebliğ değişiklikleri ve özel mükellef koşulları yayın öncesi meslek mensubu incelemesini gerektirebilir.
