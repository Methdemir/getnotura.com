export const guideLocales = ["en", "tr"] as const;
export type GuideLocale = (typeof guideLocales)[number];
type GuideId = "effects" | "clips" | "clones";

export const jutsuGuidesPath = (locale: GuideLocale) => locale === "tr" ? "/jutsu/tr/rehberler/" : "/jutsu/guides/";

export const guideIndex = {
  en: { title: "Anime camera guides", description: "Make anime effects with your Android camera, frame a shadow-clone shot and record a jutsu clip." },
  tr: { title: "Anime kamera rehberleri", description: "Android kameranda anime efektleri oluştur, gölge klon sahneni kadraja al ve jutsu klibini kaydet." },
};

interface Guide {
  id: GuideId;
  locale: GuideLocale;
  slug: string;
  title: string;
  description: string;
  lab: string;
  image: "kage_bunshin" | "katon_goukakyuu";
  sections: { title: string; body: string }[];
}

export const jutsuGuides: Guide[] = [
  {
    id: "effects", locale: "en", slug: "anime-camera-effects-android",
    title: "How to make live anime camera effects on Android",
    description: "Set up the front camera, find the right hand sign and trigger a live Fireball effect for your first anime video.",
    lab: "katon_goukakyuu", image: "katon_goukakyuu",
    sections: [
      { title: "Frame the hand and the effect", body: "Put the phone at eye level with a soft light in front of you. Step back until both hands stay in frame, even when you move. Leave some empty space beside your face for the effect. A backlit window makes hands harder to see, so try turning toward it." },
      { title: "Start with Fireball", body: "Choose Fireball in the app. Open its movement guide and practise the sequence slowly once before recording. For each stage, show your hands clearly to the front camera. Keep the final position steady until the ring fills and the effect appears." },
      { title: "Know which workflow fits the shot", body: "Live effects are useful when you can film a fresh take and want the gesture and effect together. For a clip you already shot, use a video editor and add a separate effect in post. The website's Lab is a preview and does not activate your camera." },
      { title: "Fix a missed trigger", body: "Check that the entire hand is visible, move a little further from the lens and check the selected technique's illustrated steps. Change one thing at a time so you can tell what helped." },
    ],
  },
  {
    id: "effects", locale: "tr", slug: "android-anime-kamera-efekti",
    title: "Android kamerada canlı anime efekti nasıl yapılır?",
    description: "Ön kamerayı ayarla, doğru el hareketini öğren ve ilk anime videon için kameranda canlı Ateş Topu efekti oluştur.",
    lab: "katon_goukakyuu", image: "katon_goukakyuu",
    sections: [
      { title: "Elini ve efektin yerini kadraja al", body: "Telefonu göz hizasına koy. Yüzüne ve ellerine önden yumuşak ışık gelsin. Hareket ederken iki elin de kadrajda kalacak kadar geri çekil. Efekt için yüzünün yanında boşluk bırak. Pencere arkanda kalıyorsa kameranın ellerini daha net görebilmesi için pencereye doğru dön." },
      { title: "İlk denemede Ateş Topu’nu seç", body: "Uygulamadan Ateş Topu’nu aç. Hareket rehberine bak ve kayda geçmeden önce sıralamayı yavaşça dene. Her aşamada ellerini ön kameraya açıkça göster. Son pozda halka dolup efekt görünene kadar ellerini sabit tut." },
      { title: "Çekime uygun yöntemi seç", body: "Yeni bir çekimde hareketle efekti eşzamanlı yakalamak için canlı kamerayı kullan. Önceden kaydettiğin bir videoyla çalışıyorsan efekti bir video düzenleyicide ayrı katman olarak ekle. Sitedeki Jutsu Lab, örnek sahneleri gösterir ve kameranı açmaz." },
      { title: "Efekt çıkmadığında tek tek kontrol et", body: "Elinin tamamı görünüyor mu? Kameraya fazla yakın mısın? Seçtiğin tekniğin görsel rehberindeki sıra doğru mu? Her seferinde bir şeyi değiştirirsen neyin işe yaradığını görebilirsin." },
    ],
  },
  {
    id: "clips", locale: "en", slug: "record-share-anime-effect-clips",
    title: "Record and share anime-effect clips on Android",
    description: "Use CLIP mode to record a jutsu. Decide when to save the full take and when to share the 2.7-second loop.",
    lab: "katon_goukakyuu", image: "katon_goukakyuu",
    sections: [
      { title: "Set the shot before turning on CLIP", body: "Hold the phone vertically if the video is for Shorts or Reels. Use a stand if you need both hands and leave space for the effect above or beside you. Practise with the technique selected, then tap CLIP and perform the hand sign again. The next jutsu triggers the recording." },
      { title: "Use the full clip for the setup and payoff", body: "Pick Full when the hand sign or your reaction matters along with the effect. Review the start and end before sharing. The app uses its own effect sounds and music. If you want spoken narration, add it in a separate editor after saving the clip." },
      { title: "Try the loop for one clear moment", body: "The 2.7-second Loop suits a quick reveal or effect burst. Play it twice to check the repeat. Save it to your gallery when you plan to edit later, or share from the app. Check the crop again in the destination app before posting." },
    ],
  },
  {
    id: "clips", locale: "tr", slug: "anime-efektli-klip-kaydetme-paylasma",
    title: "Anime efektli klip nasıl kaydedilir ve paylaşılır?",
    description: "KLİP moduyla jutsunu kaydet. Tam klibi ne zaman seçeceğini, 2,7 saniyelik döngüyü nasıl paylaşacağını öğren.",
    lab: "katon_goukakyuu", image: "katon_goukakyuu",
    sections: [
      { title: "KLİP’i açmadan önce kadrajı kur", body: "Shorts veya Reels için telefonu dikey tut. Hareketi iki elle yapacaksan telefonu bir standa koy. Efektin görünmesi için yanında ya da üstünde boşluk bırak. Tekniği seçip bir kez prova yap. Ardından KLİP’e dokun ve hareketi tekrarla. Sıradaki jutsu kaydı başlatır." },
      { title: "Hareketi ve sonucu birlikte göstermek için tam klibi seç", body: "El işareti veya tepkini de göstermek istiyorsan tam klibi seç. Paylaşmadan önce başını ve sonunu izle. Uygulama kendi efekt seslerini ve müziğini kullanır. Konuşma eklemek istiyorsan klibi kaydet ve sesi sonradan bir video düzenleyicide ekle." },
      { title: "Tek bir anı öne çıkarmak için döngüyü dene", body: "2,7 saniyelik döngü, efektin ortaya çıktığı kısa anı öne çıkarır. Geçişin nasıl göründüğünü anlamak için iki kez izle. Sonradan düzenleyeceksen galeriye kaydet. Doğrudan paylaşacaksan gönderiyi yayımlamadan önce hedef uygulamadaki kırpmayı kontrol et." },
    ],
  },
  {
    id: "clones", locale: "en", slug: "shadow-clone-camera-effect",
    title: "Make a shadow-clone camera effect with a hand sign",
    description: "Frame your shadow clones, practise the Kage Bunshin hand sign and capture a clean reveal on Android.",
    lab: "kage_bunshin", image: "kage_bunshin",
    sections: [
      { title: "Make room for the clones", body: "Use a fixed phone position and leave space on either side of your shoulders. In a tight close-up the extra figures can disappear off the edge. A waist-up test shot against a plain background makes it easier to see what the effect is doing." },
      { title: "Show the cross sign to the camera", body: "Choose Kage Bunshin. Open the Lab's illustrated guide or the in-app guide and match the cross sign. Keep your hands visible in front of your chest rather than up against the lens. Wait for the ring to complete before moving." },
      { title: "Give the reveal room in the edit", body: "Test one take and check the outer edges of the portrait crop. When the framing works, turn on CLIP and repeat the sign. Use the full clip if you want viewers to see the sign and use the short loop when the reveal is the whole shot." },
    ],
  },
  {
    id: "clones", locale: "tr", slug: "golge-klon-kamera-efekti",
    title: "El işaretiyle gölge klon efekti nasıl yapılır?",
    description: "Kage Bunshin el işaretini prova et, klonlara kadrajda yer aç ve gölge klon sahneni Android’de kaydet.",
    lab: "kage_bunshin", image: "kage_bunshin",
    sections: [
      { title: "Klonlara kadrajda yer aç", body: "Telefonu sabitle ve omuzlarının iki yanında boşluk bırak. Çok yakın çekimde klonlar kenarlardan kesilebilir. Sade bir arka plan önünde belden yukarı bir prova çekimi, efektin kadraja nasıl yerleştiğini görmeyi kolaylaştırır." },
      { title: "Çapraz el işaretini kameraya göster", body: "Kage Bunshin’i seç. Jutsu Lab’deki veya uygulamadaki görsel hareket rehberini aç ve çapraz işareti gösterildiği gibi yap. Ellerini lense dayamak yerine göğüs hizasında ve kadraj içinde tut. Hareket etmeden önce halkanın dolmasını bekle." },
      { title: "Klipte klonların ortaya çıkışına yer ver", body: "Bir deneme çek ve dikey kadrajın kenarlarına bak. Sonuç içini sindirince KLİP’i aç ve hareketi tekrarla. İzleyenlerin el işaretini de görmesini istiyorsan tam klibi seç. Kısa bir klon sahnesi için döngüyü dene." },
    ],
  },
];

export const jutsuGuidePath = (guide: Guide) => jutsuGuidesPath(guide.locale) + guide.slug + "/";

export const jutsuGuideAlternates = (id?: GuideId) => {
  const path = (locale: GuideLocale) => {
    const guide = jutsuGuides.find((entry) => entry.id === id && entry.locale === locale);
    return guide ? jutsuGuidePath(guide) : jutsuGuidesPath(locale);
  };
  return [...guideLocales.map((locale) => ({ hreflang: locale, href: path(locale) })),
    { hreflang: "x-default", href: path("en") }];
};
