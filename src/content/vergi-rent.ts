import {vhGuides, type sources} from "./vergi-tools";

export const reviewed = "2026-12-19";
export const reviewedLabel = "19 Aralık 2026";
type Guide = {
  tool?:string; slug:string; title:string; short:string; description:string;
  lead:string; sections:{heading:string;body:string}[];
  caption:string; rows:[string,string,string][]; compare:[string,string,string];
  check:string; refs:(keyof typeof sources)[]; next:string;
};
export const rentGuides:Guide[]=[
 {
  slug:"mart-2027-kira-beyannamesi",short:"Mart 2027 beyan rehberi",
  title:"Mart 2027 kira beyannamesi için hangi gelirleri toplayacağım?",
  description:"2026’da tahsil edilen konut ve iş yeri kiralarını ayırın. Mart 2027 için beyan sınırlarını, belgeleri ve ödeme planını kontrol edin.",
  lead:"Mart 2027’de beyan edeceğiniz 2026 kira gelirini hazırlarken ilk işiniz sözleşmedeki yıllık bedeli bulmak değil, tahsilatları ait oldukları dönemlerle eşleştirmek. Ödenmemiş kiraları ayrı işaretleyin.",
  caption:"Aralık 2026’da banka hesabınıza gelen üç farklı ödeme",
  compare:["Ödeme","2026 toplamına etkisi","Neden?"],
  rows:[["Kasım 2026 kirası","20.000 TL eklenir","Cari yılın kirası 2026’da tahsil edildi."],["Aralık 2025’ten kalan kira","15.000 TL eklenir","Geçmiş yılın borcu 2026’da ödendi."],["Ocak 2027 peşin kirası","2026’ya eklenmez","Gelecek dönemin peşin kirası ilgili yıla ayrılır."]],
  sections:[
   {heading:"Dekontları nasıl ayırırım?",body:"Her taşınmaz için kira ayı, tahsil tarihi, brüt bedel, sizin payınız ve kesilmiş vergi sütunlarını açın. Örnekte 2026’ya girecek tutar 35.000 TL’dir. Bu üç satır tek başına yıllık beyan durumunuzu belirlemez. Diğer ayları ve mülkleri de ekleyin."},
   {heading:"Hazır Beyan’da hangi bilgileri kontrol ederim?",body:"Önceden doldurulmuş taşınmaz ve tahsilat listesini kendi dökümünüzle karşılaştırın. Aynı kira iki kez girilmiş mi, mülkiyet payınız doğru mu, kiracının bildirdiği kesinti elinizdeki belgeyle uyumlu mu? Uyuşmazlığı çözmeden beyanı onaylamayın."},
   {heading:"Beyan ile ödeme aynı gün mü?",body:"Normal takvimde 2026 gelirleri için yıllık beyan dönemi Mart 2027’dir. Gelir vergisinin ilk taksiti mart, ikincisi temmuz dönemindedir. Son günü tatil ve süre uzatımı etkileyebilir. GİB duyurularından doğrulayın. Beyanname damga vergisini gelir vergisinden ayrı kontrol edin."}
  ],
  check:"Türkiye’de yerleşik değilseniz veya ayrıca beyana tabi ücret ya da başka geliriniz varsa aşağıdaki tek gelir örneklerini toplam verginiz olarak kullanmayın.",
  refs:["kira","sureler","beyan","kiraRehberi","yurtDisi"],next:"konut-kira-istisnasi"
 },
 {
  slug:"konut-kira-istisnasi",short:"İstisna ve beyan sınırı",
  title:"2026 kira gelirinde 58.000 TL sınırı kime uygulanır?",
  description:"Konut istisnası ile iş yeri beyan sınırını ayırın. 58.000 TL, 400.000 TL ve 22.000 TL sınırlarında eşitlik ve aşım örneklerini inceleyin.",
  lead:"58.000 TL, 2026’da istisna hakkı bulunan kişinin konut kira gelirine uygulanır. Aynı kişinin iki konutu varsa önce gelirler toplanır. İstisna her konut için yenilenmez.",
  caption:"Yalnız belirtilen gelir türü varsa 2026 sınır testi",
  compare:["Yıllık gelir","Sınıra eşitse","Sınır aşılırsa"],
  rows:[["Konut · 58.000 TL","İstisnaya uygunsa bu kira için beyan gerekmez.","İstisna hakkı varsa 58.000 TL düşülür."],["Stopajlı iş yeri · 400.000 TL brüt","Tek başına bu gelirle sınır aşılmaz.","Brüt kira beyana girer. 400.000 TL gider gibi düşülmez."],["Kesintisiz ve istisnasız iş yeri · 22.000 TL","Tek başına bu gelirle sınır aşılmaz.","Gelirin tamamı değerlendirilir. Yalnız aşan kısım alınmaz."]],
  sections:[
   {heading:"İki konutta tek istisna nasıl işler?",body:"Birinden 36.000 TL, diğerinden 42.000 TL konut kirası aldınız. Her biri sınırın altında olsa da toplam 78.000 TL’dir. İstisna hakkınız varsa 20.000 TL kalır. %15 götürü gider sonrası matrah 17.000 TL, ilk dilimden vergi 2.550 TL olur."},
   {heading:"Yüksek toplam gelir neyi değiştirir?",body:"2026’da konut kiranız istisna tutarını aşıyorsa ücret, menkul ve gayrimenkul sermaye iradı ile diğer kazanç ve iratların ilgili brüt toplamını da kontrol edin. Bu toplam 1.500.000 TL’yi aştığında konut istisnasından yararlanamazsınız. Ticari, zirai veya mesleki kazancını yıllık beyan etmek zorunda olanlar için ayrıca hak kısıtı vardır."},
   {heading:"Konut ve iş yeri birlikteyse",body:"Konutun istisna sonrası tutarı, tevkifatlı iş yerinin beyan sınırı değerlendirmesini etkileyebilir. İki ayrı hesap sonucunu toplamak doğru beyanı garanti etmez. Birleşik durumu GİB’in ilgili açıklaması üzerinden değerlendirin."}
  ],
  check:"Beyan sınırı ile kazançtan indirilen istisnayı birbirine karıştırmayın. Başka gelirler varsa tek gelir varsayımı geçerli olmayabilir.",
  refs:["kira","karma","gvk","gelirTarifesi"],next:"gercek-goturu-gider"
 },
 {
  slug:"gercek-goturu-gider",short:"Gerçek ve götürü gider",
  title:"Gerçek gider mi, götürü gider mi? 240.000 TL kira örneği",
  description:"60.000 TL sigorta giderinin neden tamamı indirilmiyor? 2026 konut kirasında istisna oranlamasını ve 2.730 TL vergi farkını adım adım görün.",
  lead:"Yıllık 240.000 TL konut kirası ve tamamı uygun 60.000 TL sigorta giderinde, iki yöntemi de seçebildiğinizi varsayarsak gerçek gider yöntemi 2.730 TL daha az gelir vergisi doğurur.",
  caption:"2026 · Tek konut, tam pay, istisnaya uygun, başka indirim yok",
  compare:["İşlem","Götürü","Gerçek"],
  rows:[["Hasılat","240.000 TL","240.000 TL"],["İstisna sonrası","182.000 TL","182.000 TL"],["İndirilen gider","27.300 TL","45.500 TL"],["Matrah","154.700 TL","136.500 TL"],["Gelir vergisi","23.205 TL","20.475 TL"]],
  sections:[
   {heading:"60.000 TL nasıl 45.500 TL oldu?",body:"Konut istisnası kullanıldığında giderin istisnaya denk gelen kısmı indirilemez. Uygun gideri 182.000 / 240.000 ile çarpın. Götürü seçenekte ise 182.000 TL’nin %15’i alınır. İki matrah da ilk dilimde kaldığından 18.200 TL gider farkının vergiye etkisi 2.730 TL’dir."},
   {heading:"Bu örnekte başa baş noktası nerede?",body:"İndirilebilir nitelikteki toplam gider 36.000 TL olursa oranlama sonrası 27.300 TL’ye iner. Bu tutar götürü giderle aynıdır. Hesap yalnız bu varsayımlarla geçerli. İktisap indirimi, gider sınırlaması veya farklı dilimler sonucu değiştirebilir."},
   {heading:"Yöntem seçimi serbest mi?",body:"Götürü yöntemi seçtikten sonra iki yıl geçmeden gerçek gidere dönemezsiniz. Aynı yıl için yöntem seçimi kiraların bütününü kapsar. 2025’ten itibaren konut kira gelirinde borç faizini gerçek gider listesine eklemeyin. Uygun gider belgelerini saklayın."}
  ],
  check:"Gider tutarı, ödenecek vergiden doğrudan düşülen bir tutar değildir. Her iki yöntemi de aynı gelir ve indirimlerle karşılaştırın.",
  refs:["gvk","kiraRehberi","kira","tarife"],next:"hisseli-kira-hesabi"
 },
 {
  slug:"hisseli-kira-hesabi",short:"Hisseli ve çoklu kiralar",
  title:"Hisseli evin kira geliri nasıl hesaplanır?",
  description:"%50 hisseli bir ev ve tam paylı ikinci bir konut için ödenmeyen ayı çıkarın, kira payını bulun ve istisnayı tek kez uygulayın.",
  lead:"Önce her taşınmazdan size düşen yıllık tutarı bulun. Dekont zaten yalnız sizin payınızı gösteriyorsa bir kez daha hisseyle çarpmayın.",
  caption:"2026’da iki konuttan aynı kişinin aldığı pay",
  compare:["Konut","Tahsil edilen kira","Sizin geliriniz"],
  rows:[["A · %50 pay","10 ay × 20.000 TL","100.000 TL"],["B · tam pay","12 ay × 8.000 TL","96.000 TL"],["Toplam","İki farklı taşınmaz","196.000 TL"]],
  sections:[
   {heading:"Aylık tutar ne zaman kullanılmalı?",body:"A konutunda iki ayın kirası henüz ödenmediği için 10 ay seçin. Kiralar yıl içinde değiştiyse eşit aylık tutar varsaymak yerine gerçekten tahsil ettiğiniz yıllık toplamı yazın."},
   {heading:"Hisseyi iki kere düşürme hatası",body:"A konutunun tamamı için 200.000 TL yazarsanız payı %50 seçin. Doğrudan 100.000 TL yazarsanız “Sadece benim payım” seçeneğini kullanın. Bu iki giriş aynı sonuca ulaşır."},
   {heading:"Kişi başına istisna nasıl uygulanır?",body:"Diğer hissedar kendi payını ve istisna hakkını ayrıca değerlendirir. Örnekte sizin iki konuttan geliriniz 196.000 TL. 58.000 TL istisna sonrası 138.000 TL, götürü gider sonrası 117.300 TL kalır. Başka indirim yoksa gelir vergisi 17.595 TL’dir."}
  ],
  check:"Hisse oranı yıl içinde değiştiyse her ödeme için hak ettiğiniz payı kontrol edin. Tek bir oranı bütün yıla uygulamayın.",
  refs:["kira","kiraRehberi","tarife"],next:"mart-2027-kira-beyannamesi"
 },
 {
  slug:"isyeri-kira-stopaj-mahsup",short:"İş yeri stopajı ve iade",
  title:"İş yeri kira stopajı gelir vergisinden nasıl düşülür?",
  description:"Aylık 32.000 TL net iş yeri kirasını brüte çevirin. 2026 gelir vergisinden kesintileri mahsup ederek olası iadeyi bulun.",
  lead:"Stopaj kesilen iş yeri kirasında beyan sınırına bakarken mal sahibinin eline geçen net ödemeyi değil, kesinti öncesi brüt kirayı kullanın. Mahsup için belgedeki kesintileri toplayın.",
  caption:"2026 · Yıl boyu aynı kira, %20 stopaj, tek gelir, götürü gider",
  compare:["Adım","İşlem","Sonuç"],
  rows:[["Aylık brüt","32.000 ÷ 0,80","40.000 TL"],["Yıllık brüt","40.000 × 12","480.000 TL"],["Toplam stopaj","8.000 × 12","96.000 TL"],["Matrah","480.000 × 0,85","408.000 TL"],["Hesaplanan vergi","70.500 + 8.000 × %27","72.660 TL"],["İade talebine konu olabilecek fark","96.000 − 72.660","23.340 TL"]],
  sections:[
   {heading:"İlk kontrol neden brüt kira?",body:"Net yıllık tahsilat 384.000 TL görünür. Ancak bu örnekte 400.000 TL sınırıyla karşılaştırılacak brüt gelir 480.000 TL’dir. Konut istisnası iş yeri kirasına uygulanmaz."},
   {heading:"Ödenecek tutar sıfırsa beyan gerekir mi?",body:"Bu örnekte sınır aşıldığı için beyan gerekir. Hesaplanan gelir vergisi kesintiden küçük olduğundan ilave gelir vergisi çıkmaz. İade işlemi için kesintinin doğrulanması ve ilgili başvuru koşulları gerekir. Fark otomatik ödeme sözü değildir."},
   {heading:"Birden fazla kiracı varsa",body:"Her kiracının ödeme tarihini ve gerçek kesintisini ayrı kontrol edin. Tek bir aydaki oranı tüm yıla yaymayın. Stopajlı ve stopajsız iş yerleri birlikteyse aracın tek tür hesabıyla yetinmeyin."}
  ],
  check:"Yıllık beyanname damga vergisi gelir vergisi mahsubundan ayrı değerlendirilir. 2027 tutarı için güncel resmî tarifeyi kontrol edin.",
  refs:["kira","kesinti","tarife","beyan"],next:"konut-kira-istisnasi"
 },{
  tool:"rent-rise",slug:"kira-yenileme-gunu",short:"Kira artışında bir günün farkı",
  title:"1 ve 2 Temmuz 2024’te aynı evin kira tavanı neden farklı?",
  description:"Geçici %25 sınırının son gününü, çatılı iş yeri farkını ve sözleşmedeki daha düşük oranı 20.000 TL üzerinden karşılaştırın.",
  lead:"Konut yenilemesinde geçici sınırın son günü 1 Temmuz 2024’tü. Ertesi gün başlayan dönemlerde olağan TÜFE sınırına dönüldü. Belirleyici olan havale günü değil, yenilenen dönemin başlangıcıdır.",
  caption:"20.000 TL aylık kira ve Haziran 2024 verisiyle olağan yenileme",
  compare:["Yenileme","Üst sınır","Aylık tavan"],
  rows:[["Konut · 1 Temmuz","%25","25.000 TL"],["Konut · 2 Temmuz","%65,07","33.014 TL"],["Çatılı iş yeri · 1 Temmuz","%65,07","33.014 TL"]],
  sections:[
   {heading:"Hangi TÜFE satırına bakacağım?",body:"Yenilemeden önceki ayın genel endeksinde on iki aylık ortalamalara göre değişimi bulun. Yıllık enflasyon veya aylık değişim bu hesabı vermez. Örneğin Aralık 2026 yenilemesinde Kasım verisi %31,13 olduğundan 20.000 TL’nin tavanı 26.226 TL’dir. Ay başında bülten henüz çıkmadıysa oranı tahmin etmeyin."},
   {heading:"Sözleşmede %18 yazarsa ne olur?",body:"Geçerli sabit artış koşulu %18 ise tablodaki üç örnekte de artış 3.600 TL olur. 26.000 TL talebinden yeni kira olan 23.600 TL’yi çıkarınca fark 2.400 TL’dir. Artış hükmü veya anlaşma yoksa dava ve bildirim sürelerini ayrıca inceleyin."},
   {heading:"Yıllık tutar kira beyannamesine aynen yazılır mı?",body:"Temmuz başında 20.000 TL’den 23.600 TL’ye geçen konutta bütün aylar zamanında ödenirse takvim yılı tahsilatı 120.000 + 141.600 = 261.600 TL olur. Yeni kirayı 12 ile çarpmak gelecek kira dönemini gösterir. GMSİ hesabında tahsilatları ait oldukları yıllara ayırın."}
  ],
  check:"11 Haziran 2022 ile 1 Temmuz 2024 dahil geçici konut sınırı %25 veya daha düşükse TÜFE idi. Beş yılı aşan ilişkilerde mahkemece bedel tespiti, uyarlama ve dövizli kiralar ayrıca incelenir.",
  refs:["tbk","tufe","kira"],next:"mart-2027-kira-beyannamesi"
 },{
  tool:"gains",slug:"ev-satisi-endeksleme",short:"Ev satışında Yİ-ÜFE ve istisna",
  title:"Kiraya verdiğim evi sattım. Satış kazancı ile kira nasıl ayrılır?",
  description:"Satıştaki beş yıllık süreyi, önceki ay endekslerini ve birden çok satışta kalan istisnayı adım adım izleyin.",
  lead:"Kira tahsilatı ile satış bedelini ayrı kaydedin. Kira GMSİ hesabına girer. Kişisel taşınmaz satışında önce edinim şekli ve beş yıllık süreye, sonra maliyet artışına bakılır.",
  caption:"19 Aralık 2023’te 5 milyon TL’ye alınıp 11 Ağustos 2025’te 8 milyon TL’ye satılan ev",
  compare:["Adım","Sonuç","Nasıl bulundu?"],
  rows:[["Endeksli maliyet","7.650.362,24 TL","Kasım 2023 ve Temmuz 2025 Yİ-ÜFE oranıyla"],["Safi kazanç","349.637,76 TL","Başka gider yoksa satış eksi maliyet"],["Ek matrah","229.637,76 TL","2025 istisnası 120.000 TL bir kez düşülür"],["Gelir vergisi","38.027,55 TL","Başka matrah yoksa ilk 158.000 TL %15, kalanı %20"]],
  sections:[
   {heading:"Alış fiyatını ne zaman artırabilirim?",body:"Satıştan önceki ayın Yİ-ÜFE değerini edinimden önceki ayın değerine bölün. Katsayı en az 1,10 ise maliyetinizi bu katsayıyla çarpın. GİB rehberindeki örnekte maliyet tam liraya gösterilir. Kuruş korunduğunda örneğin vergisinde beş kuruş fark oluşur."},
   {heading:"İkinci satış için tekrar istisna var mı?",body:"2026’da aynı istisnaya giren ilk safi kazanç 110.000 TL ise 150.000 TL yıllık tutarın 40.000 TL’si kalır. Sonraki satışta 90.000 TL kazancın 50.000 TL’si ek matrah olur. İlk kazancı diğer kazanç alanına 110.000 TL olarak yazın. Satışların sıklığı ve organizasyonu ticari kazanç değerlendirmesi gerektirebilir."},
   {heading:"Kiradan gelen matrahı nereye yazacağım?",body:"Beyana giren 100.000 TL kira matrahınız varsa diğer ücret dışı matrah alanına bunu yazın. Brüt tahsilatı veya kira vergisini yazmayın. Satışın başka istisnalara etkisini ayrıca kontrol edin. Sonuç, yıllık beyannameye ait tüm borcu veya damga vergisini göstermez."}
  ],
  check:"Miras ve bağış ayrı değerlendirilir. Tam beşinci yıl dönümünde, kat karşılığı işlemde veya birden fazla edinim tarihinde belgelerinizle GİB’den teyit alın.",
  refs:["kazanc","satisRehberi","gvk","ufe","tarife2025","kira","beyan"],next:"kira-yenileme-gunu"
 }
];
export const rentPath=(slug:string)=>vhGuides+slug+"/";
export const rentPaths=rentGuides.map(g=>rentPath(g.slug));
