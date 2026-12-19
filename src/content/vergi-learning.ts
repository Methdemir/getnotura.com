// Examples are dated fixtures, never inputs to the calculation engine.
export const learning:Record<string,{formula:string;example:string;question:string;answer:string}>={
 "rent-rise":{
  formula:"Yenileme ayından önceki ayın TÜFE on iki aylık ortalamalara göre değişim oranını alın. Konutta geçici sınır varsa düşük oranı kullanın. Sözleşmede daha düşük sabit artış varsa bu oranı mevcut aylık kirayla çarpıp kiraya ekleyin.",
  example:"1 Temmuz 2024’te yenilenen 20.000 TL konut kirasında tavan 25.000 TL’dir. Sözleşmede %18 varsa yeni bedel 23.600 TL olur. 26.000 TL talep bu hesabın 2.400 TL üzerindedir.",
  question:"Beş yıl dolunca kira otomatik olarak rayice çıkar mı?",
  answer:"Hayır. Emsal kiralar, kiralananın durumu, TÜFE değişimi ve hakkaniyet mahkemece değerlendirilebilir. Burada yalnızca olağan yıllık yenileme hesaplanır. Artış şartı yoksa tavan tek başına borç doğurmaz."
 },
 gains:{
  formula:"Satış bedelinden maliyet ve kabul edilen satıcı giderlerini çıkarın. Önceki ayların Yİ-ÜFE artışı en az %10 ise maliyeti endeksleyin. Aynı yıla ait istisnayı bir kez uygulayın. Satış dahil ve hariç ücret dışı gelir vergileri arasındaki fark bu satışa ait ek vergidir.",
  example:"2026’da aynı ayda 2.000.000 TL’ye alınıp 2.300.000 TL’ye satılan bir evde 50.000 TL uygun gider varsa kazanç 250.000 TL olur. Başka gelir yoksa 150.000 TL istisnadan sonra 100.000 TL matrah ve 15.000 TL vergi çıkar.",
  question:"Miras kalan ev beş yıl içinde satılırsa vergi çıkar mı?",
  answer:"Karşılıksız edinilen taşınmazın kişisel satışı değer artışı kazancı kapsamı dışındadır. Ticari faaliyet, veraset ve intikal vergisi ile tapu masrafları ayrıca değerlendirilir."
 },
 gmsi:{
  formula:"Kira payınızdan geçerli istisna, indirilebilen giderler ve beyanname indirimleri düşülür. Artan oranlı tarifeyle hesaplanan vergiden kesilmiş stopaj mahsup edilir.",
  example:"2026’da istisnaya uygun bir konuttan 240.000 TL tahsil ettiyseniz götürü gider yöntemiyle matrah 154.700 TL, gelir vergisi 23.205 TL olur.",
  question:"Gider yöntemini her yıl değiştirebilir miyim?",
  answer:"Götürü gideri seçtiğinizde iki yıl geçmeden gerçek gidere dönemezsiniz. Yöntemi aynı yıl için tüm kiralarınıza birlikte uygulayın."
 },
 withholding:{
  formula:"Brüt kirayı ödeme günündeki stopaj oranıyla çarpın. Net kira, brüt tutardan stopaj çıkarıldığında kalır.",
  example:"2026’da %20 kesintiye tabi 10.000 TL brüt kirada stopaj 2.000 TL, net kira 8.000 TL’dir.",
  question:"Sözleşmede net kira yazıyorsa ne seçmeliyim?",
  answer:"Net kira seçeneğine mal sahibine kalan tutarı girin. Araç brüt tutarı ve kesintiyi ayrı gösterir. Önce ödemenizin stopaja tabi olduğunu doğrulayın."
 },
 brackets:{
  formula:"Her vergi diliminde yalnız o dilime düşen matrah ilgili oranla çarpılır. Dilimlerdeki vergiler toplanır.",
  example:"2026’da 190.000 TL matrahın tamamı ilk dilimdedir. Hesaplanan gelir vergisi 28.500 TL’dir.",
  question:"En yüksek oran tüm gelire mi uygulanır?",
  answer:"Hayır. Önceki dilimlerin oranları korunur. Ücret gelirlerinde bazı dilim sınırları farklıdır."
 },
 kdv:{
  formula:"KDV eklemek için matrahı bir artı oranla çarpın. Dahil tutardan matraha dönmek için aynı katsayıya bölün.",
  example:"%20 KDV ile 1.000 TL matrahın vergisi 200 TL, toplamı 1.200 TL’dir.",
  question:"Yalnızca KDV tutarını biliyorsam ne yapmalıyım?",
  answer:"KDV tutarından matrah bul seçeneğini kullanın. Mal veya hizmetinize uygulanacak oranı ilgili listeden kontrol edin."
 },
 salary:{
  formula:"Hesap yalnız tam ay standart 4/a içindir. SGDP, kısmi süreli çalışma ve eksik gün kapsam dışındadır. Brüt ücretten çalışan primleri ve istisna sonrası vergiler çıkarılır. Gelir vergisi için önceki ayların birikimli matrahı dikkate alınır.",
  example:"Ocak 2026’da standart çalışan için 60.000 TL brüt ücret, varsayılan koşullarda 47.356,63 TL net ücret verir.",
  question:"Aynı brüt ücretle net maaşım neden değişir?",
  answer:"Yıl içinde vergi dilimi ve istisna değişebilir. Önceki aylara ait matrahı bordronuzdan girerek tahmin yerine kendi birikiminizi kullanın."
 },
 mtv:{
  formula:"Yaş ve taşıt sınıfına göre tarife satırı bulunur. İlgili araçlarda motor hacmi veya gücü, ilk tescil yılı ve taşıt değeri de kullanılır.",
  example:"2026’da ilk kez tescil edilen 2026 model, 1.300 cm³, 309.100 TL değerli otomobil için yıllık MTV 5.750 TL’dir.",
  question:"Model yılı ve tescil yılı aynı mı?",
  answer:"Model yılı aracın yaşını, ilk tescil tarihi ise ilgili tarife ve değer sınırını belirler. Ruhsattaki iki bilgiyi ayrı girin."
 },
 deed:{
  formula:"Beyan edilen satış bedeli ile emlak vergisi değerinden yüksek olanı üzerinden alıcı ve satıcı harcı ayrı hesaplanır. Döner sermaye bedeli ayrıca gösterilir.",
  example:"2026’da 1.500.000 TL harç matrahıyla standart satışta her taraf için 30.000 TL, toplamda 60.000 TL harç çıkar.",
  question:"Döner sermaye bedeli iki defa mı eklenir?",
  answer:"Standart işlem tahmininde tek bedel eklenir. Tahmin, taşınmazın bağlı olduğu müdürlükteki standart satış içindir."
 },
 "delay-fee":{
  formula:"Vade sonrasında geçen tam aylara aylık oran, ay kesirlerine günlük oran uygulanır. Oran değişiklikleri ve asgari zam dikkate alınır.",
  example:"10 Ocak 2026 vadeli 10.000 TL borç 10 Şubat 2026’da ödenirse 370 TL zamla toplam 10.370 TL olur.",
  question:"İlk gün hangi tarihtir?",
  answer:"Normal vadeyi girin. Araç vade gününü hariç tutar ve izleyen günden başlar. Özel vade uzatmalarını ayrıca kontrol edin."
 },
 "delay-interest":{
  formula:"Vergi aslı her tam ayın başlangıcında geçerli aylık oranla çarpılır. Tamamlanmamış ay hesaba katılmaz.",
  example:"10 Ocak 2026’dan 9 Şubat 2026’ya kadar bir tam ay dolmadığı için 10.000 TL vergi aslına gecikme faizi eklenmez.",
  question:"Bu araç ile gecikme zammı arasındaki fark nedir?",
  answer:"Bu araç sonradan tarh edilen vergiler için tam ayları esas alır. Vadesi geçmiş normal bir ödeme için gecikme zammı aracını kullanın."
 },
 deferment:{
  formula:"Her taksit için faiz, anapara ile yıllık yüzde oran ve gün sayısı çarpımının 36.000’e bölünmesiyle hesaplanır. Oran geçişleri ayrı değerlendirilir.",
  example:"20 Kasım 2026 vadeli 36.000 TL için 25 Kasım başvurusu ve 28 Kasım ödemesinde genel tecil faizi 136 TL’dir.",
  question:"Özel tecil seçeneği ne zaman kullanılmalı?",
  answer:"Yalnızca kurumun kabul ettiği plan türünü seçin. Hesaplama, başvuru hakkı veya kabul kararı vermez. İleri tarihli ödemelerde yeni bir oran kararı sonucu değiştirebilir."
 },
 stamp:{
  formula:"Nispi vergide belge tutarı ve ilgili oran, maktu vergide belgeye ait sabit tutar kullanılır. İstisna ve üst sınır sonucu değiştirebilir.",
  example:"2026’da aylık 10.000 TL tutarlı, 12 aylık, istisnasız sabit kira sözleşmesinde 120.000 TL üzerinden 226,80 TL hesaplanır.",
  question:"Bir belge istisna kapsamındaysa ne yapmalıyım?",
  answer:"Belge türünü seçtikten sonra yalnızca koşullarını karşıladığınız istisnayı işaretleyin. Özel hükümleri olan belgeler için sözleşmeyi ayrıca inceleyin."
 },
 smm:{
  formula:"Brüt ücretten gelir vergisi kesintisini çıkarın. Hesaplanan KDV’nin tevkif edilmeyen bölümünü ekleyerek tahsilata ulaşın.",
  example:"10.000 TL brüt ücrette %20 stopaj, %20 KDV ve 5/10 KDV tevkifatı varsayımıyla tahsilat 9.000 TL olur.",
  question:"Net ücret ile tahsilat aynı mı?",
  answer:"Net ücret KDV hariç tutardır. Tahsilat, müşterinin ödeyeceği KDV payını da içerir. Örnekteki oranlar her hizmete uygulanmaz."
 },
 vuk:{
  formula:"İlgili yıl ve yürürlük dönemine ait tablo seçilir. Madde ve arama filtresi uygulanır. Karşılaştırma aynı kayıtların iki dönemdeki tutarlarını gösterir.",
  example:"2024 içindeki bir işlem için önce geçerli dönemi seçin. 353. maddeyi filtreleyip başka bir yılla karşılaştırın.",
  question:"Buradaki tutar kesin cezam mı?",
  answer:"Tablo yasal hadleri gösterir. Somut işlemde uygulanacak ceza, tekrar sayısı ve diğer koşullara göre değişebilir."
 }
};
