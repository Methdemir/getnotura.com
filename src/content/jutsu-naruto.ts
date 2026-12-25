/**
 * What people actually type when they look for these guides: "naruto hand signs", "naruto rasengan".
 * The hand-sign and Rasengan guides answer that question first, then show the gesture the app reads.
 *
 * "Naruto" is used only to name the series the signs come from. Every page that uses it carries `note`.
 * Facts about the series: the twelve seals, the Great Fireball and Summoning orders, and that the Rasengan
 * needs no seal are published references (series wiki, checked 21 Dec 2026). Chidori has two published orders,
 * so it is only called "one short sequence". `uses` follows `names`: where each sign is seen.
 * The "in the app" column matches the gestures in jutsu-web2 (howto).
 */
import type { GuideLocale } from "./jutsu-guides";

interface NarutoCopy {
  seals: { heading: string; intro: string; names: string[]; uses: string[] };
  compare: { heading: string; intro: string; headers: [string, string, string]; rows: [string, string, string][] };
  orb: { title: string; body: string };
  note: string;
}

/** Japanese names, in zodiac order; `names` lists the translations in the same order. */
export const sealNames = ["Ne", "Ushi", "Tora", "U", "Tatsu", "Mi", "Uma", "Hitsuji", "Saru", "Tori", "Inu", "I"];

export const narutoCopy: Record<GuideLocale, NarutoCopy> = {
  en: {
    seals: {
      heading: "The 12 basic hand signs in Naruto",
      intro: "Each basic sign is named after an animal of the Chinese zodiac. A ninja links several of them in a set order, and some are closely tied to one kind of technique.",
      names: ["Rat", "Ox", "Tiger", "Hare", "Dragon", "Snake", "Horse", "Ram", "Monkey", "Bird", "Dog", "Boar"],
      uses: [
        "The Nara clan’s shadow techniques",
        "Third in the Substitution Jutsu",
        "Fire techniques; the last sign of Fireball",
        "Second in one short Chidori sequence",
        "Part of the Reanimation Jutsu",
        "Earth, lightning and wood techniques; opens Fireball",
        "Fifth in Fireball",
        "Second in Fireball; closes Summoning",
        "Third in Fireball; fourth in Summoning",
        "Wind techniques; third in Summoning",
        "Water techniques; second in Summoning",
        "Opens Summoning; fourth in Fireball",
      ],
    },
    compare: {
      heading: "In the anime and on your camera",
      intro: "In the series most jutsu take several signs in a row. The Ninja Jutsu app recognizes one single pose per technique, so the camera pose can differ from the anime.",
      headers: ["Jutsu", "In Naruto", "In the Ninja Jutsu app"],
      rows: [
        ["Shadow Clone", "Its own sign: two fingers of each hand, crossed.", "The same crossed fingers at your chest."],
        ["Great Fireball", "Snake, Ram, Monkey, Boar, Horse, Tiger.", "An OK ring in front of your mouth."],
        ["Rasengan", "No hand sign. The sphere is shaped in the palm.", "Hold an open palm to the camera, then push."],
        ["Summoning", "Boar, Dog, Bird, Monkey, Ram.", "One index finger pressed into an open palm. PRO."],
      ],
    },
    orb: {
      title: "Does the Rasengan need a hand sign in Naruto?",
      body: "No. In the series it is made by shaping chakra in the palm, without any hand sign. That is why the app asks for an open palm instead of a sign.",
    },
    note: "Ninja Jutsu is an independent app. It is not affiliated with or endorsed by the creators, publishers or studio behind Naruto. All names and trademarks belong to their respective owners.",
  },
  tr: {
    seals: {
      heading: "Naruto’daki 12 temel el işareti",
      intro: "Her işaret adını Çin takvimindeki bir hayvandan alır. Animede bunlara mühür de denir. Ninja birkaçını belli bir sırayla yapar; bazıları belli bir teknik türüyle özdeşleşmiştir.",
      names: ["Sıçan", "Öküz", "Kaplan", "Tavşan", "Ejderha", "Yılan", "At", "Koç", "Maymun", "Kuş", "Köpek", "Yaban domuzu"],
      uses: [
        "Nara klanının gölge teknikleri",
        "Yer Değiştirme’nin üçüncü işareti",
        "Ateş teknikleri; Ateş Topu’nun son işareti",
        "Chidori’nin kısa sıralamasında ikinci",
        "Edo Tensei’de geçer",
        "Toprak, yıldırım ve ahşap teknikleri; Ateş Topu bununla başlar",
        "Ateş Topu’nda beşinci",
        "Ateş Topu’nda ikinci; Çağırma’nın son işareti",
        "Ateş Topu’nda üçüncü, Çağırma’da dördüncü",
        "Rüzgâr teknikleri; Çağırma’da üçüncü",
        "Su teknikleri; Çağırma’da ikinci",
        "Çağırma bununla başlar; Ateş Topu’nda dördüncü",
      ],
    },
    compare: {
      heading: "Animede nasıl, kamerada nasıl?",
      intro: "Animede çoğu jutsu için art arda birkaç işaret yapılır. Ninja Jutsu uygulaması her teknik için tek bir poz tanır, bu yüzden kameradaki poz animedekinden farklı olabilir.",
      headers: ["Jutsu", "Naruto’da", "Ninja Jutsu uygulamasında"],
      rows: [
        ["Gölge Klon", "Kendine özgü işareti var: iki elin ikişer parmağı çapraz.", "Aynı çapraz parmaklar, göğüs hizasında."],
        ["Büyük Ateş Topu", "Yılan, Koç, Maymun, Yaban domuzu, At, Kaplan.", "Ağzının önünde baş ve işaret parmağınla halka yap."],
        ["Rasengan", "El işareti yok. Küre avuç içinde oluşur.", "Açık avucunu kameraya tut, sonra ileri it."],
        ["Çağırma", "Yaban domuzu, Köpek, Kuş, Maymun, Koç.", "İşaret parmağını açık avucuna bastır. PRO."],
      ],
    },
    orb: {
      title: "Naruto’da Rasengan için el işareti gerekir mi?",
      body: "Gerekmez. Animede Rasengan, el işareti yapmadan, çakraya avuç içinde şekil verilerek oluşturulur. Uygulamanın da senden işaret yerine açık avuç istemesinin nedeni bu.",
    },
    note: "Ninja Jutsu bağımsız bir uygulamadır. Naruto’nun yaratıcısı, yayıncıları veya stüdyosuyla bağlantılı değildir, onlar tarafından onaylanmamıştır. Tüm adların ve markaların hakları sahiplerine aittir.",
  },
  de: {
    seals: {
      heading: "Die 12 Fingerzeichen in Naruto",
      intro: "Jedes Grundzeichen ist nach einem Tier des chinesischen Tierkreises benannt. Ein Ninja formt mehrere davon in fester Reihenfolge, und manche gehören typischerweise zu einer bestimmten Art von Jutsu.",
      names: ["Ratte", "Ochse", "Tiger", "Hase", "Drache", "Schlange", "Pferd", "Schaf", "Affe", "Vogel", "Hund", "Eber"],
      uses: [
        "Schattentechniken des Nara-Clans",
        "Drittes Zeichen beim Jutsu des Tausches",
        "Feuertechniken; letztes Zeichen der Feuerkugel",
        "Zweites Zeichen in einer kurzen Chidori-Folge",
        "Kommt bei Edo Tensei vor",
        "Erd-, Blitz- und Holztechniken; eröffnet die Feuerkugel",
        "Fünftes Zeichen der Feuerkugel",
        "Zweites Zeichen der Feuerkugel; beendet das Jutsu des vertrauten Geistes",
        "Drittes Zeichen der Feuerkugel, viertes beim vertrauten Geist",
        "Windtechniken; drittes Zeichen beim vertrauten Geist",
        "Wassertechniken; zweites Zeichen beim vertrauten Geist",
        "Eröffnet das Jutsu des vertrauten Geistes; viertes Zeichen der Feuerkugel",
      ],
    },
    compare: {
      heading: "Im Anime und vor deiner Kamera",
      intro: "In der Serie folgen meist mehrere Zeichen aufeinander. Die App Ninja Jutsu erkennt pro Technik genau eine Pose. Sie kann daher anders aussehen als im Anime.",
      headers: ["Jutsu", "In Naruto", "In der App Ninja Jutsu"],
      rows: [
        ["Schattendoppelgänger", "Eigenes Zeichen: je zwei Finger beider Hände gekreuzt.", "Dieselben gekreuzten Finger vor der Brust."],
        ["Flammende Feuerkugel", "Schlange, Schaf, Affe, Eber, Pferd, Tiger.", "Daumen und Zeigefinger als Kreis vor dem Mund."],
        ["Rasengan", "Kein Fingerzeichen. Die Kugel entsteht in der Handfläche.", "Offene Handfläche zur Kamera halten, dann nach vorn stoßen."],
        ["Vertrauter Geist", "Eber, Hund, Vogel, Affe, Schaf.", "Zeigefinger in die offene Handfläche drücken. PRO."],
      ],
    },
    orb: {
      title: "Braucht das Rasengan in Naruto ein Fingerzeichen?",
      body: "Nein. In der Serie entsteht es allein dadurch, dass Chakra in der Handfläche geformt wird. Darum erwartet die App eine offene Handfläche und kein Siegel.",
    },
    note: "Ninja Jutsu ist eine unabhängige App. Sie steht in keiner Verbindung zu den Urhebern, Verlagen oder dem Studio von Naruto und wird von ihnen nicht unterstützt. Alle Namen und Marken gehören ihren jeweiligen Rechteinhabern.",
  },
  fr: {
    seals: {
      heading: "Les 12 mudras de base dans Naruto",
      intro: "Chaque mudra porte le nom d’un animal du zodiaque chinois. Un ninja en enchaîne plusieurs dans un ordre précis, et certains sont associés à un type de technique.",
      names: ["Rat", "Bœuf", "Tigre", "Lièvre", "Dragon", "Serpent", "Cheval", "Bélier", "Singe", "Oiseau", "Chien", "Sanglier"],
      uses: [
        "Techniques d’ombre du clan Nara",
        "Troisième signe de la Permutation",
        "Techniques de feu ; dernier signe de la boule de feu",
        "Deuxième dans une version courte du Chidori",
        "Présent dans l’Edo Tensei",
        "Techniques de terre, de foudre et de bois ; ouvre la boule de feu",
        "Cinquième signe de la boule de feu",
        "Deuxième signe de la boule de feu ; termine l’Invocation",
        "Troisième de la boule de feu, quatrième de l’Invocation",
        "Techniques de vent ; troisième signe de l’Invocation",
        "Techniques d’eau ; deuxième signe de l’Invocation",
        "Ouvre l’Invocation ; quatrième signe de la boule de feu",
      ],
    },
    compare: {
      heading: "Dans l’anime et devant ta caméra",
      intro: "Dans la série, la plupart des jutsus demandent plusieurs signes à la suite. L’application Ninja Jutsu reconnaît une seule pose par technique, qui peut donc différer de l’anime.",
      headers: ["Jutsu", "Dans Naruto", "Dans l’application Ninja Jutsu"],
      rows: [
        ["Multiclonage", "Son propre signe : deux doigts de chaque main, croisés.", "Les mêmes doigts croisés devant la poitrine."],
        ["Boule de feu suprême", "Serpent, Bélier, Singe, Sanglier, Cheval, Tigre.", "Le pouce et l’index en cercle devant la bouche."],
        ["Rasengan", "Aucun signe. La sphère se forme dans la paume.", "Paume ouverte face à la caméra, puis pousse."],
        ["Invocation", "Sanglier, Chien, Oiseau, Singe, Bélier.", "L’index appuyé dans la paume ouverte. PRO."],
      ],
    },
    orb: {
      title: "Faut-il un signe de main pour le Rasengan dans Naruto ?",
      body: "Non. Dans la série, il naît du chakra façonné dans la paume, sans aucun sceau. C’est pour cela que l’application demande une paume ouverte.",
    },
    note: "Ninja Jutsu est une application indépendante. Elle n’est ni affiliée aux créateurs, éditeurs ou studio de Naruto, ni approuvée par eux. Tous les noms et marques appartiennent à leurs propriétaires respectifs.",
  },
  it: {
    seals: {
      heading: "I 12 segni delle mani di base in Naruto",
      intro: "Ogni sigillo prende il nome da un animale dello zodiaco cinese. Un ninja ne esegue diversi in un ordine preciso, e alcuni sono legati a un certo tipo di tecnica.",
      names: ["Topo", "Bue", "Tigre", "Lepre", "Drago", "Serpente", "Cavallo", "Ariete", "Scimmia", "Uccello", "Cane", "Cinghiale"],
      uses: [
        "Tecniche d’ombra del clan Nara",
        "Terzo nella Tecnica della sostituzione",
        "Tecniche di fuoco; ultimo segno della palla di fuoco",
        "Secondo in una sequenza breve del Chidori",
        "Compare nell’Edo Tensei",
        "Tecniche di terra, fulmine e legno; apre la palla di fuoco",
        "Quinto nella palla di fuoco",
        "Secondo nella palla di fuoco; chiude la Tecnica del richiamo",
        "Terzo nella palla di fuoco, quarto nel richiamo",
        "Tecniche di vento; terzo nel richiamo",
        "Tecniche d’acqua; secondo nel richiamo",
        "Apre la Tecnica del richiamo; quarto nella palla di fuoco",
      ],
    },
    compare: {
      heading: "Nell’anime e davanti alla fotocamera",
      intro: "Nella serie quasi tutte le tecniche richiedono più segni di fila. L’app Ninja Jutsu riconosce una sola posa per tecnica, che quindi può essere diversa da quella dell’anime.",
      headers: ["Jutsu", "In Naruto", "Nell’app Ninja Jutsu"],
      rows: [
        ["Moltiplicazione superiore del corpo", "Un segno tutto suo: due dita per mano, incrociate.", "Le stesse dita incrociate davanti al petto."],
        ["Palla di fuoco suprema", "Serpente, Ariete, Scimmia, Cinghiale, Cavallo, Tigre.", "Pollice e indice a cerchio davanti alla bocca."],
        ["Rasengan", "Nessun sigillo. La sfera si forma nel palmo.", "Palmo aperto verso la fotocamera, poi spingi."],
        ["Tecnica del richiamo", "Cinghiale, Cane, Uccello, Scimmia, Ariete.", "L’indice premuto contro il palmo aperto. PRO."],
      ],
    },
    orb: {
      title: "In Naruto il Rasengan richiede un sigillo?",
      body: "No. Nella serie nasce dando forma al chakra nel palmo, senza alcun sigillo. Per questo l’app ti chiede di mostrare il palmo aperto.",
    },
    note: "Ninja Jutsu è un’app indipendente. Non è affiliata ai creatori, agli editori o allo studio di Naruto, né approvata da loro. Tutti i nomi e i marchi appartengono ai rispettivi proprietari.",
  },
  es: {
    seals: {
      heading: "Los 12 sellos de manos básicos de Naruto",
      intro: "Cada sello lleva el nombre de un animal del zodiaco chino. Un ninja encadena varios en un orden concreto, y algunos están ligados a un tipo de técnica.",
      names: ["Rata", "Buey", "Tigre", "Liebre", "Dragón", "Serpiente", "Caballo", "Carnero", "Mono", "Pájaro", "Perro", "Jabalí"],
      uses: [
        "Técnicas de sombra del clan Nara",
        "Tercero en la Sustitución",
        "Técnicas de fuego; último sello de la bola de fuego",
        "Segundo en una secuencia corta del Chidori",
        "Aparece en el Edo Tensei",
        "Técnicas de tierra, rayo y madera; abre la bola de fuego",
        "Quinto en la bola de fuego",
        "Segundo en la bola de fuego; cierra la Invocación",
        "Tercero en la bola de fuego, cuarto en la Invocación",
        "Técnicas de viento; tercero en la Invocación",
        "Técnicas de agua; segundo en la Invocación",
        "Abre la Invocación; cuarto en la bola de fuego",
      ],
    },
    compare: {
      heading: "En el anime y frente a tu cámara",
      intro: "En la serie, la mayoría de los jutsus llevan varios sellos seguidos. La app Ninja Jutsu reconoce una sola pose por técnica, así que puede ser distinta de la del anime.",
      headers: ["Jutsu", "En Naruto", "En la app Ninja Jutsu"],
      rows: [
        ["Clones de sombra", "Un sello propio: dos dedos de cada mano, cruzados.", "Los mismos dedos cruzados frente al pecho."],
        ["Gran bola de fuego", "Serpiente, Carnero, Mono, Jabalí, Caballo, Tigre.", "El pulgar y el índice en círculo delante de la boca."],
        ["Rasengan", "Sin sello. La esfera se forma en la palma.", "Palma abierta hacia la cámara y luego empuja."],
        ["Invocación", "Jabalí, Perro, Pájaro, Mono, Carnero.", "El índice apoyado en la palma abierta. PRO."],
      ],
    },
    orb: {
      title: "¿El Rasengan necesita un sello de manos en Naruto?",
      body: "No. En la serie se crea dando forma al chakra en la palma, sin ningún sello. Por eso la app te pide la palma abierta.",
    },
    note: "Ninja Jutsu es una app independiente. No está afiliada a los creadores, editoriales ni al estudio de Naruto, ni cuenta con su aprobación. Todos los nombres y marcas pertenecen a sus respectivos propietarios.",
  },
};
