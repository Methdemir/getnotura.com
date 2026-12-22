/**
 * "Naruto jutsu list" in all 12 languages: the app's 20 techniques, who uses them in the series and how to do them
 * on camera. Built around what people type (Google autocomplete, 21 Dec 2026): "kakashi jutsu list", "naruto jutsu
 * list with hand signs", "jutsus de kakashi", "техники мадары", "カカシ 術 一覧".
 *
 * - `users`: canon users only, checked against the series wiki on 21 Dec 2026. Anime-, game- or film-only users are left
 *   out, and so is anyone we could not confirm (Naruto and Sasuke for Kawarimi).
 * - The list covers the app's 20 techniques; the copy must never suggest it is every technique in the series.
 * - Steps come from lab.json (generated from the app), so the page never invents a gesture.
 * - The series and its names are mentioned to describe the techniques; every page carries `note`.
 */
import { jutsuHomePath, jutsuLocaleMeta, jutsuLocales, type JutsuLocale } from "./jutsu-web2";

export type CharacterId =
  | "kakashi" | "naruto" | "sasuke" | "itachi" | "madara" | "obito" | "minato" | "jiraiya" | "pain"
  | "tobirama" | "hiruzen" | "hashirama" | "orochimaru" | "kabuto" | "zabuza" | "hinata" | "neji";

/** Characters with their own block, Kakashi first: he is the page's theme. The others are named on the cards. */
export const leadCharacters: CharacterId[] = ["kakashi", "naruto", "sasuke", "itachi", "madara", "obito", "minato", "jiraiya", "pain"];

export const jutsuUsers: Record<string, CharacterId[]> = {
  katon_goukakyuu: ["sasuke", "itachi", "madara", "obito"],
  doton_doryuheki: ["kakashi", "hiruzen"],
  kage_bunshin: ["naruto", "kakashi", "sasuke", "itachi", "madara", "minato", "jiraiya", "tobirama", "hiruzen", "orochimaru"],
  kawarimi: ["kakashi"],
  rasengan: ["naruto", "minato", "jiraiya", "kakashi"],
  kamui: ["obito", "kakashi", "madara"],
  karasu_bunshin: ["itachi"],
  katon_karyu_endan: ["hiruzen"],
  suiton_suiryudan: ["zabuza", "kakashi", "tobirama", "itachi", "kabuto"],
  chidori: ["sasuke", "kakashi"],
  kuchiyose: ["naruto", "jiraiya", "kakashi", "sasuke", "orochimaru", "itachi", "madara", "obito", "minato", "pain", "tobirama", "hiruzen", "hashirama", "kabuto"],
  edo_tensei: ["tobirama", "orochimaru", "kabuto"],
  sharingan: ["sasuke", "itachi", "kakashi", "madara", "obito"],
  byakugan: ["hinata", "neji"],
  sennin_modu: ["naruto", "jiraiya", "minato", "hashirama", "kabuto"],
  amaterasu: ["itachi", "sasuke"],
  shinra_tensei: ["pain"],
  rasenshuriken: ["naruto"],
  susanoo: ["itachi", "sasuke", "madara", "kakashi"],
  kurama: ["naruto", "minato"],
};

const latin: Record<CharacterId, string> = {
  kakashi: "Kakashi", naruto: "Naruto", sasuke: "Sasuke", itachi: "Itachi", madara: "Madara", obito: "Obito", minato: "Minato",
  jiraiya: "Jiraiya", pain: "Pain", tobirama: "Tobirama", hiruzen: "Hiruzen", hashirama: "Hashirama", orochimaru: "Orochimaru",
  kabuto: "Kabuto", zabuza: "Zabuza", hinata: "Hinata", neji: "Neji",
};

export const characterNames: Record<JutsuLocale, Record<CharacterId, string>> = {
  en: latin, tr: latin, es: latin, pt: latin, fr: latin, de: latin, id: latin, it: latin,
  ja: { kakashi: "カカシ", naruto: "ナルト", sasuke: "サスケ", itachi: "イタチ", madara: "マダラ", obito: "オビト", minato: "ミナト", jiraiya: "自来也", pain: "ペイン", tobirama: "扉間", hiruzen: "ヒルゼン", hashirama: "柱間", orochimaru: "大蛇丸", kabuto: "カブト", zabuza: "再不斬", hinata: "ヒナタ", neji: "ネジ" },
  ko: { kakashi: "카카시", naruto: "나루토", sasuke: "사스케", itachi: "이타치", madara: "마다라", obito: "오비토", minato: "미나토", jiraiya: "지라이야", pain: "페인", tobirama: "토비라마", hiruzen: "히루젠", hashirama: "하시라마", orochimaru: "오로치마루", kabuto: "카부토", zabuza: "자부자", hinata: "히나타", neji: "네지" },
  ru: { kakashi: "Какаши", naruto: "Наруто", sasuke: "Саске", itachi: "Итачи", madara: "Мадара", obito: "Обито", minato: "Минато", jiraiya: "Джирайя", pain: "Пейн", tobirama: "Тобирама", hiruzen: "Хирузен", hashirama: "Хаширама", orochimaru: "Орочимару", kabuto: "Кабуто", zabuza: "Забуза", hinata: "Хината", neji: "Неджи" },
  ar: { kakashi: "كاكاشي", naruto: "ناروتو", sasuke: "ساسكي", itachi: "إيتاتشي", madara: "مادارا", obito: "أوبيتو", minato: "ميناتو", jiraiya: "جيرايا", pain: "باين", tobirama: "توبيراما", hiruzen: "هيروزين", hashirama: "هاشيراما", orochimaru: "أوروتشيمارو", kabuto: "كابوتو", zabuza: "زابوزا", hinata: "هيناتا", neji: "نيجي" },
};

/** The name fans of each language know a technique by, where it differs from the Japanese one. */
export const jutsuAlias: Record<JutsuLocale, Record<string, string>> = {
  en: { katon_goukakyuu: "Fireball Jutsu", doton_doryuheki: "Mud Wall", kage_bunshin: "Shadow Clone Jutsu", kawarimi: "Substitution Jutsu", karasu_bunshin: "Crow Clone Jutsu", katon_karyu_endan: "Fire Dragon Flame Bullet", suiton_suiryudan: "Water Dragon Jutsu", chidori: "One Thousand Birds", kuchiyose: "Summoning Jutsu", edo_tensei: "Reanimation Jutsu", sennin_modu: "Sage Mode", shinra_tensei: "Almighty Push", kurama: "Nine-Tails Mode" },
  tr: { katon_goukakyuu: "Ateş Topu", doton_doryuheki: "Toprak Duvar", kage_bunshin: "Gölge Klon", kawarimi: "Yer Değiştirme", karasu_bunshin: "Karga Klon", katon_karyu_endan: "Ateş Ejderi Mermisi", suiton_suiryudan: "Su Ejderi", chidori: "Bin Kuş", kuchiyose: "Çağırma", edo_tensei: "Ölüleri Diriltme", sennin_modu: "Bilge Modu", kurama: "Dokuz Kuyruklu Modu" },
  de: { katon_goukakyuu: "Flammende Feuerkugel", kage_bunshin: "Schattendoppelgänger", kawarimi: "Jutsu des Tausches", suiton_suiryudan: "Wasserdrache", chidori: "Tausend Vögel", kuchiyose: "Jutsu des vertrauten Geistes", sennin_modu: "Eremitenmodus", kurama: "Kurama-Modus" },
  fr: { katon_goukakyuu: "Boule de feu suprême", kage_bunshin: "Multiclonage", kawarimi: "Permutation", suiton_suiryudan: "Dragon aqueux", chidori: "Les Mille Oiseaux", kuchiyose: "Invocation", edo_tensei: "Réincarnation des âmes", sennin_modu: "Mode Ermite", kurama: "Mode Kyûbi" },
  es: { katon_goukakyuu: "Gran bola de fuego", kage_bunshin: "Clones de sombra", kawarimi: "Sustitución", suiton_suiryudan: "Dragón de agua", kuchiyose: "Invocación", edo_tensei: "Resurrección del Mundo Impuro", sennin_modu: "Modo Sabio", kurama: "Modo Kyubi" },
  it: { katon_goukakyuu: "Palla di fuoco suprema", kage_bunshin: "Moltiplicazione superiore del corpo", kawarimi: "Tecnica della sostituzione", suiton_suiryudan: "Drago acquatico", chidori: "Mille Falchi", kuchiyose: "Tecnica del richiamo", edo_tensei: "Resurrezione impura", sennin_modu: "Modalità eremitica", kurama: "Modalità Volpe a Nove Code" },
  pt: { katon_goukakyuu: "Jutsu bola de fogo", doton_doryuheki: "Muralha de terra", kage_bunshin: "Clones das sombras", kawarimi: "Jutsu de substituição", suiton_suiryudan: "Dragão de água", kuchiyose: "Jutsu de invocação", edo_tensei: "Reencarnação do Mundo Impuro", sennin_modu: "Modo Sábio", kurama: "Modo Kurama" },
  id: { katon_goukakyuu: "Jurus bola api", kage_bunshin: "Jurus seribu bayangan", kawarimi: "Jurus pengganti tubuh", suiton_suiryudan: "Naga air", kuchiyose: "Jurus pemanggil", sennin_modu: "Mode Sage", kurama: "Mode Kurama" },
  ja: { katon_goukakyuu: "火遁・豪火球の術", doton_doryuheki: "土遁・土流壁", kage_bunshin: "影分身の術", kawarimi: "変わり身の術", rasengan: "螺旋丸", kamui: "神威", karasu_bunshin: "烏分身の術", katon_karyu_endan: "火遁・火龍炎弾", suiton_suiryudan: "水遁・水龍弾の術", chidori: "千鳥", kuchiyose: "口寄せの術", edo_tensei: "穢土転生", sharingan: "写輪眼", byakugan: "白眼", sennin_modu: "仙人モード", amaterasu: "天照", shinra_tensei: "神羅天征", rasenshuriken: "風遁・螺旋手裏剣", susanoo: "須佐能乎", kurama: "九尾チャクラモード" },
  ko: { katon_goukakyuu: "호화구의 술", doton_doryuheki: "토류벽", kage_bunshin: "그림자 분신술", kawarimi: "바꿔치기술", rasengan: "나선환", kamui: "카무이", karasu_bunshin: "까마귀 분신술", katon_karyu_endan: "화룡염탄", suiton_suiryudan: "수룡탄의 술", chidori: "치도리", kuchiyose: "소환술", edo_tensei: "예토전생", sharingan: "사륜안", byakugan: "백안", sennin_modu: "선인 모드", amaterasu: "아마테라스", shinra_tensei: "신라천정", rasenshuriken: "나선수리검", susanoo: "스사노오", kurama: "구미 차크라 모드" },
  ru: { katon_goukakyuu: "Великий огненный шар", doton_doryuheki: "Земляная стена", kage_bunshin: "Теневое клонирование", kawarimi: "Техника замены", rasengan: "Расенган", kamui: "Камуи", karasu_bunshin: "Вороний клон", katon_karyu_endan: "Огненный дракон", suiton_suiryudan: "Водяной дракон", chidori: "Чидори", kuchiyose: "Техника призыва", edo_tensei: "Эдо Тенсей", sharingan: "Шаринган", byakugan: "Бьякуган", sennin_modu: "Режим отшельника", amaterasu: "Аматерасу", shinra_tensei: "Шинра Тенсей", rasenshuriken: "Расен-сюрикен", susanoo: "Сусаноо", kurama: "Режим Девятихвостого" },
  ar: { katon_goukakyuu: "كرة النار العظيمة", doton_doryuheki: "جدار الأرض", kage_bunshin: "استنساخ الظل", kawarimi: "تقنية الاستبدال", rasengan: "راسينغان", kamui: "كاموي", karasu_bunshin: "استنساخ الغربان", katon_karyu_endan: "تنين النار", suiton_suiryudan: "تنين الماء", chidori: "تشيدوري", kuchiyose: "تقنية الاستدعاء", edo_tensei: "إيدو تنسي", sharingan: "شارينغان", byakugan: "بياكوغان", sennin_modu: "طور الناسك", amaterasu: "أماتيراسو", shinra_tensei: "شينرا تينسي", rasenshuriken: "راسين شوريكين", susanoo: "سوسانو", kurama: "طور تشاكرا كوراما" },
};

/** Japanese names as shown on the list and the guides: one romanization (macrons), whatever the app data uses. */
const romaji: Record<string, string> = { katon_goukakyuu: "Katon: Gōkakyū no Jutsu", sennin_modu: "Sennin Mōdo", kurama: "Kyūbi Chakra Mōdo" };
export const japaneseName = (item: { id: string; name: string }) => romaji[item.id] ?? item.name;

/** In Latin-script languages fans say these by their Japanese name; the translation goes underneath. */
export const keepsJapaneseName = new Set(["chidori", "edo_tensei", "shinra_tensei"]);

export interface JutsuListCopy {
  title: string;
  description: string;
  h1: string;
  lead: string;
  kakashi: { heading: string; body: string };
  /** Short line under the first download button; `note` at the end is the full statement. */
  unofficial: string;
  byCharacter: string;
  /** Heading of a character block, e.g. "Kakashi jutsu". */
  of: (id: CharacterId) => string;
  all: string;
  usedBy: string;
  signs: string;
  faq: { q: string; a: string }[];
  note: string;
  /** Link text on the product home. */
  homeLink: string;
}

const simple = (locale: JutsuLocale, pattern: string) => (id: CharacterId) => pattern.replace("{}", characterNames[locale][id]);
const ruGenitive: Partial<Record<CharacterId, string>> = { madara: "Мадары", jiraiya: "Джирайи", pain: "Пейна" };

export const jutsuList: Record<JutsuLocale, JutsuListCopy> = {
  en: {
    title: "Naruto Jutsu List with Hand Signs: Kakashi, Sasuke, Madara",
    description: "20 Naruto jutsu you can do on camera: who uses each one in the series, from Kakashi and Sasuke to Madara and Pain, and the pose that sets it off.",
    h1: "Naruto jutsu list with hand signs for your camera",
    lead: "These are the 20 jutsu in the Ninja Jutsu app, not every technique in the series. See who uses each one and the single pose your Android camera looks for.",
    kakashi: { heading: "Feel like Kakashi", body: "Kakashi is the Copy Ninja, said to have copied over a thousand jutsu. Even he can’t copy a kekkei genkai. He uses ten of the 20 jutsu here. Make the pose, and it’s your turn." },
    unofficial: "Unofficial app, not affiliated with Naruto.",
    byCharacter: "Who uses these 20 jutsu?",
    of: simple("en", "{} jutsu"),
    all: "The 20 jutsu and their camera poses",
    usedBy: "Used by",
    signs: "Hand signs step by step, with video",
    faq: [
      { q: "Is there a Naruto jutsu camera app?", a: "Ninja Jutsu is an Android app that recognizes your hand sign and plays the effect on you live. It is unofficial. Unlike a Sharingan or Naruto filter on social media, the effect starts when you make the sign, and you can save the clip." },
      { q: "Do I have to do the full hand sign sequence?", a: "No. In the series some jutsu need several signs in a row. The app recognizes a single pose per jutsu, so you can learn each in a few seconds." },
      { q: "Which jutsu are free?", a: "Six are always free, including Rasengan, Shadow Clone, Fireball and Kamui. You get 10 casts a day, and a different PRO jutsu is free each week. All 20 video guides are free to watch." },
    ],
    note: "Ninja Jutsu is an independent app. It is not affiliated with or endorsed by the creators, publishers or studio behind Naruto. All names and trademarks belong to their respective owners.",
    homeLink: "Feel like Kakashi: 20 jutsu by character",
  },
  tr: {
    title: "Naruto Jutsu Listesi ve El İşaretleri: Kakashi, Sasuke, Madara",
    description: "Kamerada yapabileceğin 20 Naruto jutsusu: Kakashi’den Sasuke’ye, Madara’dan Pain’e hangisini kim kullanıyor, kamerada hangi pozla yapılıyor?",
    h1: "Naruto jutsu listesi: 20 jutsu ve kamerada el işaretleri",
    lead: "Burada Ninja Jutsu uygulamasındaki 20 jutsu var, animedeki tekniklerin hepsi değil. Her birini kim kullanıyor, kamerada hangi pozla yapılıyor, hepsi aşağıda.",
    kakashi: { heading: "Kakashi gibi hisset", body: "Kakashi’ye boşuna Kopya Ninja demiyorlar: binden fazla jutsu kopyaladığı söylenir. Ama kan bağıyla geçen tekniklere onun bile gücü yetmez. Buradaki 20 jutsunun 10’u Kakashi’de de var. Pozu ver, sıra sende." },
    unofficial: "Resmî Naruto uygulaması değildir.",
    byCharacter: "Bu 20 jutsuyu kim kullanıyor?",
    of: simple("tr", "{} jutsuları"),
    all: "20 jutsu ve kameradaki pozları",
    usedBy: "Kullananlar",
    signs: "El işaretlerini videolu rehberde gör",
    faq: [
      { q: "Naruto jutsularını yapabileceğim bir kamera uygulaması var mı?", a: "Ninja Jutsu, el işaretini tanıyıp efekti canlı olarak üzerine yerleştiren bir Android uygulaması. Resmî bir Naruto uygulaması değil. Sosyal medyadaki Sharingan ya da Naruto filtrelerinden farkı, efektin sen işareti yapınca başlaması. Klibi de kaydedebilirsin." },
      { q: "Animedeki gibi art arda işaret yapmam gerekiyor mu?", a: "Hayır. Animede bazı jutsular için arka arkaya birkaç el işareti yapılır. Uygulamada her jutsunun tek bir pozu var, birkaç saniyede öğrenirsin." },
      { q: "Hangi jutsular ücretsiz?", a: "Rasengan, Gölge Klon, Ateş Topu ve Kamui dahil altısı hep ücretsiz. Günde 10 jutsu hakkın var, her hafta bir PRO jutsu da açılıyor. 20 jutsunun video rehberleri herkese açık." },
    ],
    note: "Ninja Jutsu bağımsız bir uygulamadır. Naruto’nun yaratıcısı, yayıncıları veya stüdyosuyla bağlantılı değildir, onlar tarafından onaylanmamıştır. Tüm adların ve markaların hakları sahiplerine aittir.",
    homeLink: "Kakashi gibi hisset: karakterlere göre 20 jutsu",
  },
  de: {
    title: "Naruto-Jutsu-Liste mit Fingerzeichen: Kakashi, Sasuke, Madara",
    description: "20 Jutsus aus Naruto für deine Kamera: wer sie in der Serie einsetzt, von Kakashi und Sasuke bis Madara und Pain, und mit welcher Pose du sie auslöst.",
    h1: "Naruto-Jutsu-Liste mit Fingerzeichen für deine Kamera",
    lead: "Hier findest du die 20 Jutsus aus der App Ninja Jutsu, nicht alle Techniken der Serie. Du siehst, wer sie einsetzt und welche Pose deine Android-Kamera jeweils erkennt.",
    kakashi: { heading: "Fühl dich wie Kakashi", body: "Kakashi, der Kopierninja, soll über tausend Jutsus kopiert haben. Ein Kekkei Genkai kann aber selbst er nicht kopieren. Zehn der 20 Jutsus hier beherrscht auch er. Mach die Pose, jetzt bist du dran." },
    unofficial: "Inoffizielle App, nicht mit Naruto verbunden.",
    byCharacter: "Wer setzt diese 20 Jutsus ein?",
    of: simple("de", "{}s Jutsus"),
    all: "Die 20 Jutsus und ihre Posen vor der Kamera",
    usedBy: "Eingesetzt von",
    signs: "Fingerzeichen Schritt für Schritt, mit Video",
    faq: [
      { q: "Gibt es eine Kamera-App für Naruto-Jutsus?", a: "Ninja Jutsu ist eine Android-App, die dein Fingerzeichen erkennt und den Effekt live an dir zeigt. Sie ist kein offizielles Naruto-Produkt. Anders als bei einem Sharingan- oder Naruto-Filter in sozialen Netzwerken startet der Effekt mit deinem Fingerzeichen, und du kannst den Clip speichern." },
      { q: "Muss ich die ganze Folge von Fingerzeichen machen?", a: "Nein. In der Serie brauchen manche Jutsus mehrere Zeichen hintereinander. Die App erkennt pro Jutsu eine einzige Pose, und die lernst du in wenigen Sekunden." },
      { q: "Welche Jutsus sind kostenlos?", a: "Sechs sind immer kostenlos, darunter Rasengan, Schattendoppelgänger, Feuerkugel und Kamui. Du kannst sie zehnmal am Tag nutzen, und jede Woche wird ein PRO-Jutsu kostenlos freigeschaltet. Alle 20 Videoanleitungen sind kostenlos." },
    ],
    note: "Ninja Jutsu ist eine unabhängige App. Sie steht in keiner Verbindung zu den Urhebern, Verlagen oder dem Studio von Naruto und wird von ihnen nicht unterstützt. Alle Namen und Marken gehören ihren jeweiligen Rechteinhabern.",
    homeLink: "Fühl dich wie Kakashi: 20 Jutsus nach Figuren",
  },
  fr: {
    title: "Liste de jutsus de Naruto avec signes : Kakashi, Sasuke, Madara",
    description: "20 jutsus de Naruto à faire en vidéo : qui les utilise dans la série, de Kakashi et Sasuke à Madara et Pain, et la pose qui déclenche chacun d’eux.",
    h1: "Liste de jutsus de Naruto avec les signes à faire en vidéo",
    lead: "Voici les 20 jutsus de l’application Ninja Jutsu, pas toutes les techniques de la série. Découvre qui les utilise et la pose que ta caméra Android reconnaît pour chacun d’eux.",
    kakashi: { heading: "Mets-toi dans la peau de Kakashi", body: "Kakashi, le ninja copieur, aurait copié plus de mille techniques. Mais même lui ne peut pas copier un Kekkei Genkai. Dix de ces 20 jutsus font partie de son arsenal. Prends la pose, c’est ton tour." },
    unofficial: "Application non officielle, sans lien avec Naruto.",
    byCharacter: "Qui utilise ces 20 jutsus ?",
    of: (id) => (/^[AEIOU]/.test(latin[id]) ? `Techniques d’${latin[id]}` : `Techniques de ${latin[id]}`),
    all: "Les 20 jutsus et leur pose devant la caméra",
    usedBy: "Utilisé par",
    signs: "Les signes de mains pas à pas, en vidéo",
    faq: [
      { q: "Existe-t-il une application caméra pour faire des jutsus de Naruto ?", a: "Ninja Jutsu est une application Android qui reconnaît ton signe de main et affiche l’effet sur toi en direct. Elle n’est pas officielle. À la différence d’un filtre Sharingan ou Naruto sur les réseaux, l’effet démarre quand tu fais le signe, et tu peux enregistrer le clip." },
      { q: "Faut-il faire tout l’enchaînement de mudras ?", a: "Non. Dans la série, certains jutsus demandent plusieurs sceaux d’affilée. L’application attend une seule pose claire par jutsu, qui s’apprend en quelques secondes." },
      { q: "Quels jutsus sont gratuits ?", a: "Six le sont en permanence, dont le Rasengan, le Multiclonage, la boule de feu et Kamui. Tu as 10 utilisations par jour et un jutsu PRO se débloque chaque semaine. Les 20 guides vidéo sont gratuits." },
    ],
    note: "Ninja Jutsu est une application indépendante. Elle n’est ni affiliée aux créateurs, éditeurs ou studio de Naruto, ni approuvée par eux. Tous les noms et marques appartiennent à leurs propriétaires respectifs.",
    homeLink: "Dans la peau de Kakashi : 20 jutsus par personnage",
  },
  es: {
    title: "Jutsus de Naruto con posiciones de manos: Kakashi, Sasuke, Madara",
    description: "20 jutsus de Naruto para hacer con la cámara: quién los usa en la serie, de Kakashi y Sasuke a Madara y Pain, y la pose que activa cada uno.",
    h1: "Lista de jutsus de Naruto con posiciones de manos para tu cámara",
    lead: "Estos son los 20 jutsus de la app Ninja Jutsu, no todas las técnicas de la serie. Mira quién usa cada uno y qué pose reconoce tu cámara Android.",
    kakashi: { heading: "Siéntete como Kakashi", body: "De Kakashi, el Ninja que Copia, se dice que ha copiado más de mil jutsus. Pero ni él puede copiar un Kekkei Genkai. Diez de estos 20 jutsus también los usa él. Haz la pose: te toca." },
    unofficial: "App no oficial, sin relación con Naruto.",
    byCharacter: "¿Quién usa cada uno de estos 20 jutsus?",
    of: simple("es", "Jutsus de {}"),
    all: "Los 20 jutsus y su pose ante la cámara",
    usedBy: "Lo usan",
    signs: "Los sellos de manos paso a paso, con vídeo",
    faq: [
      { q: "¿Hay una app de cámara para hacer jutsus de Naruto?", a: "Ninja Jutsu es una app de Android que reconoce la posición de tus manos y muestra el efecto sobre ti en directo. No es una app oficial. A diferencia de un filtro de Sharingan o de Naruto en redes, el efecto empieza cuando haces el gesto y puedes guardar el clip." },
      { q: "¿Tengo que hacer toda la secuencia de sellos?", a: "No. En la serie algunos jutsus piden varios sellos seguidos. La app busca una sola pose clara por jutsu, que se aprende en segundos." },
      { q: "¿Qué jutsus son gratis?", a: "Seis lo son siempre, entre ellos Rasengan, Clones de sombra, Bola de fuego y Kamui. Tienes 10 usos al día y cada semana se desbloquea un jutsu PRO. Las 20 guías en vídeo son gratis." },
    ],
    note: "Ninja Jutsu es una app independiente. No está afiliada a los creadores, editoriales ni al estudio de Naruto, ni cuenta con su aprobación. Todos los nombres y marcas pertenecen a sus respectivos propietarios.",
    homeLink: "Siéntete como Kakashi: 20 jutsus por personaje",
  },
  it: {
    title: "Tecniche di Naruto e segni delle mani: Kakashi, Sasuke, Madara",
    description: "20 tecniche di Naruto da fare con la fotocamera: chi le usa nella serie, da Kakashi e Sasuke a Madara e Pain, e la posa che attiva ciascuna.",
    h1: "Lista di tecniche di Naruto e segni delle mani per la fotocamera",
    lead: "Qui trovi i 20 jutsu dell’app Ninja Jutsu, non tutte le tecniche della serie. Scopri chi li usa e quale posa riconosce la tua fotocamera Android per ognuno.",
    kakashi: { heading: "Sentiti come Kakashi", body: "Di Kakashi, il Ninja Copiatore, si dice che abbia copiato più di mille tecniche. Ma una Kekkei Genkai non può copiarla nemmeno lui. Dieci di questi 20 jutsu li usa anche lui. Mettiti in posa: tocca a te." },
    unofficial: "App non ufficiale, non affiliata a Naruto.",
    byCharacter: "Chi usa questi 20 jutsu?",
    of: simple("it", "Tecniche di {}"),
    all: "I 20 jutsu e la loro posa davanti alla fotocamera",
    usedBy: "Usato da",
    signs: "I segni delle mani passo dopo passo, con video",
    faq: [
      { q: "Esiste un’app per fare le tecniche di Naruto con la fotocamera?", a: "Ninja Jutsu è un’app Android che riconosce il gesto delle mani e mostra l’effetto su di te in tempo reale. Non è un’app ufficiale. A differenza di un filtro Sharingan o Naruto sui social, l’effetto parte quando fai il gesto e puoi salvare la clip." },
      { q: "Devo fare tutta la sequenza di sigilli?", a: "No. Nella serie alcune tecniche richiedono più sigilli di fila. L’app cerca una sola posa chiara per ogni jutsu, che si impara in pochi secondi." },
      { q: "Quali jutsu sono gratis?", a: "Sei lo sono sempre, tra cui Rasengan, i cloni, la palla di fuoco e Kamui. Hai 10 utilizzi al giorno e ogni settimana si sblocca un jutsu PRO. Le 20 guide video sono gratuite." },
    ],
    note: "Ninja Jutsu è un’app indipendente. Non è affiliata ai creatori, agli editori o allo studio di Naruto, né approvata da loro. Tutti i nomi e i marchi appartengono ai rispettivi proprietari.",
    homeLink: "Sentiti come Kakashi: 20 jutsu per personaggio",
  },
  pt: {
    title: "Jutsus do Naruto com sinais de mão: Kakashi, Sasuke, Madara",
    description: "20 jutsus do Naruto para fazer na câmera: quem usa cada um na série, de Kakashi e Sasuke a Madara e Pain, e a pose que ativa o efeito.",
    h1: "Lista de jutsus do Naruto com sinais de mão para a câmera",
    lead: "Aqui estão os 20 jutsus do app Ninja Jutsu, não todas as técnicas da série. Veja quem usa cada um e qual pose a câmera do seu Android reconhece.",
    kakashi: { heading: "Sinta-se como o Kakashi", body: "Dizem que o Kakashi, o Ninja Copiador, copiou mais de mil jutsus. Mas nem ele consegue copiar uma Kekkei Genkai. Dez destes 20 jutsus ele também usa. Faça a pose: agora é a sua vez." },
    unofficial: "App não oficial, sem ligação com Naruto.",
    byCharacter: "Quem usa cada um destes 20 jutsus?",
    of: simple("pt", "Jutsus do {}"),
    all: "Os 20 jutsus e a pose de cada um na câmera",
    usedBy: "Quem usa",
    signs: "Sinais de mão passo a passo, com vídeo (em inglês)",
    faq: [
      { q: "Existe um app de câmera para fazer jutsus do Naruto?", a: "O Ninja Jutsu é um app para Android que reconhece o seu sinal de mão e mostra o efeito em você ao vivo. Não é um app oficial. Diferente de um filtro do Sharingan ou do Naruto nas redes, o efeito começa quando você faz o sinal, e dá para salvar o clipe." },
      { q: "Preciso fazer a sequência inteira de selos?", a: "Não. Na série, alguns jutsus pedem vários selos seguidos. O app procura uma única pose clara para cada jutsu, que você aprende em segundos." },
      { q: "Quais jutsus são grátis?", a: "Seis são sempre grátis, entre eles Rasengan, Clones das sombras, Bola de fogo e Kamui. São 10 usos por dia, e toda semana um jutsu PRO é liberado. Os 20 guias em vídeo são gratuitos." },
    ],
    note: "O Ninja Jutsu é um app independente. Não é afiliado aos criadores, editoras ou estúdio de Naruto, nem aprovado por eles. Todos os nomes e marcas pertencem aos respectivos titulares.",
    homeLink: "Sinta-se como o Kakashi: 20 jutsus por personagem",
  },
  id: {
    title: "Daftar Jurus Naruto dan Segel Tangan: Kakashi, Sasuke, Madara",
    description: "20 jurus Naruto yang bisa kamu lakukan di kamera: siapa pemakainya, dari Kakashi dan Sasuke sampai Madara dan Pain, serta pose untuk memunculkannya.",
    h1: "Daftar jurus Naruto dan gerakan tangannya di kamera",
    lead: "Ini 20 jurus yang ada di aplikasi Ninja Jutsu, bukan semua teknik di serialnya. Lihat siapa pemakainya dan pose mana yang dikenali kamera Android-mu.",
    kakashi: { heading: "Rasakan jadi Kakashi", body: "Kakashi, si Ninja Peniru, konon sudah meniru lebih dari seribu jurus. Tapi kekkei genkai tetap tidak bisa ia tiru. Sepuluh dari 20 jurus di sini juga ia kuasai. Tunjukkan posenya, sekarang giliranmu." },
    unofficial: "Aplikasi tidak resmi, tidak terkait dengan Naruto.",
    byCharacter: "Siapa saja pemakai 20 jurus ini?",
    of: simple("id", "Jurus {}"),
    all: "20 jurus dan posenya di kamera",
    usedBy: "Dipakai oleh",
    signs: "Gerakan tangan langkah demi langkah, dengan video (bahasa Inggris)",
    faq: [
      { q: "Adakah aplikasi kamera untuk jurus Naruto?", a: "Ninja Jutsu adalah aplikasi Android yang mengenali gerakan tanganmu dan menampilkan efeknya secara langsung di layar. Ini bukan aplikasi resmi. Berbeda dari filter Sharingan atau filter Naruto di media sosial, efeknya langsung muncul saat kamu membuat gerakan, dan klipnya bisa disimpan." },
      { q: "Apakah harus melakukan semua urutan segel tangan?", a: "Tidak. Di serialnya beberapa jurus butuh segel beruntun. Aplikasi ini hanya mencari satu pose yang jelas untuk tiap jurus, jadi bisa dipelajari dalam hitungan detik." },
      { q: "Jurus mana yang gratis?", a: "Enam jurus selalu gratis, termasuk Rasengan, seribu bayangan, bola api, dan Kamui. Kamu punya 10 kesempatan per hari, dan tiap minggu satu jurus PRO dibuka. Semua 20 panduan video gratis." },
    ],
    note: "Ninja Jutsu adalah aplikasi independen. Aplikasi ini tidak berafiliasi dengan pencipta, penerbit, atau studio Naruto dan tidak didukung oleh mereka. Semua nama dan merek dagang adalah milik pemiliknya masing-masing.",
    homeLink: "Rasakan jadi Kakashi: 20 jurus per karakter",
  },
  ja: {
    title: "ナルトの術一覧20種：カカシ・サスケ・マダラの術と手のポーズ",
    description: "カメラでできるナルトの術20種。カカシ、サスケ、イタチ、マダラ、ペインなど作中の使い手と、術を発動させる手のポーズを紹介します。",
    h1: "ナルトの術一覧：カメラでできる20種と手のポーズ",
    lead: "アプリ「Ninja Jutsu」で使える20種の一覧です。作中のすべての術ではありません。使い手と、Androidのカメラが認識する1つのポーズを確認できます。",
    kakashi: { heading: "カカシになった気分で", body: "千以上の術をコピーしたといわれる「コピー忍者」カカシ。それでも血継限界だけはコピーできません。ここにある20種のうち10種はカカシも使う術。ポーズを決めて、次はあなたの番です。" },
    unofficial: "非公式アプリです。NARUTOとは関係ありません。",
    byCharacter: "この20種を使うキャラクター",
    of: simple("ja", "{}の術"),
    all: "20種の術と、カメラでの手のポーズ",
    usedBy: "使い手",
    signs: "手のポーズを動画で見る（英語）",
    faq: [
      { q: "ナルトの術ができるカメラアプリはありますか？", a: "Ninja Jutsuは、手のポーズを認識してエフェクトをその場で重ねるAndroidアプリです。公式アプリではありません。SNSの写輪眼フィルターやナルトのフィルターと違い、ポーズをした瞬間にエフェクトが始まり、クリップとして保存できます。" },
      { q: "印を全部結ぶ必要がありますか？", a: "いいえ。作中では印をいくつも続けて結ぶ術がありますが、アプリが見るのは術ごとに一つのポーズだけです。数秒で覚えられます。" },
      { q: "無料で使える術は？", a: "螺旋丸、影分身、豪火球、神威など6種はいつでも無料です。1日10回まで使え、毎週PROの術が一つ解放されます。20種の動画ガイドはすべて無料です。" },
    ],
    note: "Ninja Jutsuは独立したアプリです。『NARUTO -ナルト-』の作者、出版社、制作会社とは関係がなく、承認も受けていません。名称は各権利者に帰属します。",
    homeLink: "カカシになった気分で：キャラクター別の術20種",
  },
  ko: {
    title: "나루토 술법 20가지 모음: 카카시, 사스케, 마다라와 손동작",
    description: "카메라로 할 수 있는 나루토 술법 20가지. 카카시, 사스케, 이타치, 마다라, 페인 중 누가 쓰는지, 어떤 손동작으로 발동하는지 확인하세요.",
    h1: "나루토 술법 모음: 카메라로 하는 20가지와 손동작",
    lead: "Ninja Jutsu 앱에 있는 술법 20가지입니다. 작품에 나오는 모든 술법은 아닙니다. 누가 쓰는지, 안드로이드 카메라가 인식하는 손동작은 무엇인지 확인하세요.",
    kakashi: { heading: "카카시가 된 기분으로", body: "카피 닌자 카카시는 천 가지가 넘는 술법을 복사했다고 합니다. 그래도 혈계한계만은 복사할 수 없습니다. 여기 있는 20가지 중 10가지는 카카시도 쓰는 술법입니다. 이제 직접 손동작을 해 볼 차례입니다." },
    unofficial: "비공식 앱이며 나루토와 관련이 없습니다.",
    byCharacter: "이 20가지 술법을 쓰는 캐릭터",
    of: simple("ko", "{} 술법"),
    all: "술법 20가지와 카메라 손동작",
    usedBy: "사용자",
    signs: "손동작을 영상으로 보기 (영어)",
    faq: [
      { q: "나루토 술법을 쓸 수 있는 카메라 앱이 있나요?", a: "Ninja Jutsu는 손동작을 인식해 효과를 실시간으로 보여 주는 안드로이드 앱입니다. 공식 앱은 아닙니다. 인스타 사륜안 필터나 나루토 필터와 달리 손동작을 하는 순간 효과가 시작되고, 클립으로 저장할 수 있습니다." },
      { q: "인을 전부 맺어야 하나요?", a: "아니요. 작품에서는 인을 여러 번 이어서 맺는 술법이 있지만, 앱은 술법마다 정해진 손동작 하나만 인식합니다. 몇 초면 익힐 수 있습니다." },
      { q: "무료로 쓸 수 있는 술법은 무엇인가요?", a: "나선환, 그림자 분신술, 호화구의 술, 카무이를 포함한 6가지는 언제나 무료입니다. 하루 10번 쓸 수 있고, 매주 PRO 술법 하나가 열립니다. 20가지 영상 안내는 모두 무료입니다." },
    ],
    note: "Ninja Jutsu는 독립적으로 만든 앱입니다. 나루토의 작가, 출판사, 제작사와 관련이 없으며 승인을 받지 않았습니다. 모든 명칭은 각 권리자의 것입니다.",
    homeLink: "카카시가 된 기분으로: 캐릭터별 술법 20가지",
  },
  ru: {
    title: "Техники из «Наруто» и печати: Какаши, Саске, Мадара",
    description: "20 техник из «Наруто», которые можно повторить на камеру: кто использует их в аниме, от Какаши и Саске до Мадары и Пейна, и каким жестом они вызываются.",
    h1: "Техники из «Наруто»: список из 20 дзюцу и жесты для камеры",
    lead: "Здесь собраны 20 техник приложения Ninja Jutsu, а не все дзюцу из аниме. Посмотрите, кто их использует и какой жест для каждой распознаёт камера Android.",
    kakashi: { heading: "Почувствуйте себя Какаши", body: "О Копирующем ниндзя Какаши говорят, что он скопировал больше тысячи техник. Но улучшенный геном не может скопировать даже он. Десять из этих 20 техник есть и у Какаши. Покажите жест: теперь ваша очередь." },
    unofficial: "Неофициальное приложение, не связано с «Наруто».",
    byCharacter: "Кто использует эти 20 техник",
    of: (id) => `Техники ${ruGenitive[id] ?? characterNames.ru[id]}`,
    all: "20 техник и жесты для камеры",
    usedBy: "Кто использует",
    signs: "Жесты шаг за шагом, с видео (на английском)",
    faq: [
      { q: "Есть ли приложение с техниками Наруто для камеры?", a: "Ninja Jutsu — приложение для Android, которое распознаёт жест и сразу накладывает эффект на видео. Оно неофициальное. В отличие от фильтра с шаринганом или фильтра Наруто в соцсетях, эффект запускается вашим жестом, а клип можно сохранить." },
      { q: "Нужно ли складывать все печати подряд?", a: "Нет. В аниме некоторым техникам нужна цепочка печатей. Приложению нужен один чёткий жест для каждой техники, его можно выучить за несколько секунд." },
      { q: "Какие техники бесплатны?", a: "Шесть техник бесплатны всегда, среди них Расенган, Теневое клонирование, Огненный шар и Камуи. Доступно 10 применений в день, и каждую неделю открывается одна PRO-техника. Все 20 видеоинструкций бесплатны." },
    ],
    note: "Ninja Jutsu — независимое приложение. Оно не связано с авторами, издателями и студией «Наруто» и не одобрено ими. Все названия и товарные знаки принадлежат их правообладателям.",
    homeLink: "Почувствуйте себя Какаши: 20 техник по персонажам",
  },
  ar: {
    title: "قائمة تقنيات ناروتو مع حركات اليد: كاكاشي وساسكي ومادارا",
    description: "20 تقنية من ناروتو يمكنك تنفيذها أمام الكاميرا: من يستخدمها في الأنمي، من كاكاشي وساسكي إلى مادارا وباين، والحركة التي تُطلق كل تقنية.",
    h1: "قائمة تقنيات ناروتو: 20 تقنية وحركات اليد أمام الكاميرا",
    lead: "هذه هي التقنيات العشرون الموجودة في تطبيق Ninja Jutsu، وليست كل تقنيات الأنمي. اكتشف من يستخدمها وحركة اليد التي تتعرف عليها كاميرا أندرويد لكل تقنية.",
    kakashi: { heading: "عِش دور كاكاشي", body: "يُقال إن كاكاشي، النينجا الناسخ، نسخ أكثر من ألف تقنية. لكن الكيكي غينكاي لا يستطيع نسخه حتى هو. عشر من التقنيات العشرين هنا يستخدمها كاكاشي أيضًا. نفّذ الحركة، فقد جاء دورك." },
    unofficial: "تطبيق غير رسمي ولا علاقة له بناروتو.",
    byCharacter: "من يستخدم هذه التقنيات العشرين؟",
    of: simple("ar", "تقنيات {}"),
    all: "التقنيات العشرون وحركة كل منها أمام الكاميرا",
    usedBy: "يستخدمها",
    signs: "حركات اليد خطوة بخطوة بالفيديو (بالإنجليزية)",
    faq: [
      { q: "هل يوجد تطبيق كاميرا لتقنيات ناروتو؟", a: "‏Ninja Jutsu تطبيق أندرويد يتعرف على حركة يدك ويضيف التأثير إلى الفيديو مباشرة. وهو تطبيق غير رسمي. وعلى عكس فلتر الشارينغان أو فلتر ناروتو في مواقع التواصل، يبدأ التأثير عندما تؤدي الحركة، ويمكنك حفظ المقطع." },
      { q: "هل يجب أداء سلسلة الأختام كاملة؟", a: "لا. في الأنمي تحتاج بعض التقنيات إلى عدة أختام متتالية. أما التطبيق فيكتفي بحركة يد واحدة واضحة لكل تقنية، ويمكن تعلمها في ثوانٍ." },
      { q: "ما التقنيات المجانية؟", a: "ست تقنيات مجانية دائمًا، منها راسينغان واستنساخ الظل وكرة النار وكاموي. لديك 10 استخدامات يوميًا، وتُفتح تقنية PRO واحدة كل أسبوع. أدلة الفيديو العشرون كلها مجانية." },
    ],
    note: "‏Ninja Jutsu تطبيق مستقل، ولا تربطه علاقة بمؤلف ناروتو أو ناشريه أو الاستوديو المنتج له، ولم يعتمدوه. جميع الأسماء والعلامات التجارية ملك لأصحابها.",
    homeLink: "عِش دور كاكاشي: 20 تقنية حسب الشخصية",
  },
};

export const jutsuListPath = (locale: JutsuLocale) => `${jutsuHomePath(locale)}naruto-jutsu-list/`;

export const jutsuListAlternates = () => [
  ...jutsuLocales.map((locale) => ({ hreflang: jutsuLocaleMeta[locale].hreflang, href: jutsuListPath(locale) })),
  { hreflang: "x-default", href: jutsuListPath("en") },
];
