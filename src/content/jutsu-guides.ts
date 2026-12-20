export const guideLocales = ["en", "tr", "de", "fr", "it", "es"] as const;
export type GuideLocale = (typeof guideLocales)[number];
type GuideId = "effects" | "clips" | "clones" | "orb" | "signs" | "eye" | "lightning";

export const jutsuGuidesPath = (locale: GuideLocale) => locale === "tr" ? "/jutsu/tr/rehberler/" : locale === "en" ? "/jutsu/guides/" : "/jutsu/" + locale + "/guides/";

export const guideLabels = {
  tr: { related: "Diğer rehberler", demo: "Örnek video", free: "Ücretsiz efektler" },
  en: { related: "More guides", demo: "Staged demo", free: "Free effects" },
  de: { related: "Weitere Anleitungen", demo: "Beispielvideo", free: "Kostenlose Effekte" },
  fr: { related: "Autres guides", demo: "Démonstration", free: "Effets gratuits" },
  it: { related: "Altre guide", demo: "Video dimostrativo", free: "Effetti gratuiti" },
  es: { related: "Más guías", demo: "Demostración", free: "Efectos gratuitos" },
};

export const guideIndex = {
  "de": {
    "title": "Anleitungen für Anime-Effekte",
    "description": "Lerne die Handzeichen für sechs kostenlose Jutsus und filme Rasengan und Schattenklone auf Android."
  },
  "fr": {
    "title": "Guides des effets anime",
    "description": "Apprends les gestes de six jutsus gratuits et filme un Rasengan ou des clones sur Android."
  },
  "it": {
    "title": "Guide agli effetti anime",
    "description": "Impara i gesti per sei jutsu gratuiti e filma il Rasengan o i cloni sul tuo telefono Android."
  },
  "es": {
    "title": "Guías de efectos de anime",
    "description": "Aprende los gestos de seis jutsus gratuitos y graba un Rasengan o clones de sombra en Android."
  },
  en: { title: "Anime camera guides", description: "Find the hand sign for Rasengan, film shadow clones and record a jutsu clip with your Android camera." },
  tr: { title: "Anime kamera rehberleri", description: "Android kameranda anime efektleri oluştur, gölge klon sahneni kadraja al ve jutsu klibini kaydet." },
};

interface Guide {
  id: GuideId;
  locale: GuideLocale;
  slug: string;
  title: string;
  description: string;
  lab: string;
  sections: { title: string; body: string }[];
}

export const jutsuGuides: Guide[] = [
  {
    "id": "orb",
    "locale": "en",
    "slug": "rasengan-camera-effect",
    "title": "How to make a Rasengan with your Android camera",
    "description": "In Ninja Jutsu, hold an open palm toward the camera until the ring fills. Wait for the sphere to grow, then push forward. Rasengan is free.",
    "lab": "rasengan",
    "sections": [
      {
        "title": "Camera setup",
        "body": "Frame your face and hand together. Put your palm beside your chin so you can see the edge of the sphere against the background."
      },
      {
        "title": "When to move",
        "body": "If the sphere vanishes before the push, try one take with no forward movement. Check that the ring fills before you add the push back in."
      },
      {
        "title": "Record a clip",
        "body": "Turn on CLIP and perform the gesture. Preview the full take before saving it. If a loop is available, compare the short replay with the full shot."
      },
      {
        "title": "Can I add Rasengan to an existing photo?",
        "body": "The effect follows your palm as you film in the Android app. To put a sphere on an old picture, use a photo editor. The example on this page runs without opening your camera."
      }
    ]
  },
  {
    "id": "signs",
    "locale": "en",
    "slug": "jutsu-hand-signs",
    "title": "Jutsu hand signs for six free Android camera effects",
    "description": "Start with Rasengan for one hand or Kage Bunshin for two. Learn the six free hand signs that Ninja Jutsu recognizes on your Android camera.",
    "lab": "kamui",
    "sections": [
      {
        "title": "Which hand sign should I start with?",
        "body": "For a close-up, try Kamui. For a wider shot with room on both sides, choose Kage Bunshin. Open the matching technique before you try its sign."
      },
      {
        "title": "What if the hand sign does not register?",
        "body": "Try Rasengan first with your entire palm visible. If that works, check whether one hand hides the other in a two-hand sign. You can also select an unlocked effect and tap the shutter."
      },
      {
        "title": "Which effects can I use for free?",
        "body": "The six techniques shown here are always unlocked. The free plan includes 10 casts a day and a rotating PRO technique each week. All 20 video guides are open to everyone."
      }
    ]
  },
  {
    "id": "orb",
    "locale": "de",
    "slug": "rasengan-kamera",
    "title": "Rasengan mit der Android-Kamera aufnehmen",
    "description": "Halte in Ninja Jutsu die Handfläche zur Kamera, bis der Ring voll ist. Lass die Kugel wachsen und stoße die Hand nach vorn. Rasengan ist kostenlos.",
    "lab": "rasengan",
    "sections": [
      {
        "title": "Kamera aufstellen",
        "body": "Stell das Handy auf Augenhöhe. Halte die Hand neben das Kinn, damit die Kugel dein Gesicht nicht verdeckt."
      },
      {
        "title": "Der richtige Moment",
        "body": "Verschwindet die Kugel zu früh? Lass die Hand beim ersten Versuch ruhig stehen. Warte beim nächsten Mal mit dem Stoß, bis die Kugel groß ist."
      },
      {
        "title": "Clip aufnehmen",
        "body": "Aktiviere den Clip-Modus und zeige das Handzeichen. Sieh dir vor dem Speichern die ganze Aufnahme und, falls verfügbar, die kurze Schleife an."
      },
      {
        "title": "Kann ich Rasengan in ein vorhandenes Foto einfügen?",
        "body": "Die Android-App folgt deiner Handfläche beim Filmen. Für eine Kugel auf einem älteren Foto brauchst du einen Fotoeditor. Das Beispiel auf dieser Seite läuft ohne Kamerazugriff."
      }
    ]
  },
  {
    "id": "clones",
    "locale": "de",
    "slug": "schattendoppelgaenger",
    "title": "Schattenklone mit dem Kage-Bunshin-Handzeichen filmen",
    "description": "Für Kage Bunshin kreuzt du in Ninja Jutsu Zeige- und Mittelfinger beider Hände vor der Brust. Das kostenlose Jutsu erzeugt die Klone direkt im Kamerabild.",
    "lab": "kage_bunshin",
    "sections": [
      {
        "title": "Warum sind die Schattenklone am Rand abgeschnitten?",
        "body": "Stell das Handy auf einen festen Untergrund und geh so weit zurück, dass auf jeder Seite noch eine Person Platz hätte. Kage Bunshin zeigt je nach Bildausschnitt bis zu 16 Klone."
      },
      {
        "title": "Der richtige Moment",
        "body": "Halte das Kreuz still, bis die Klone erscheinen. Wenn die Hände sich verdecken, drehe eine Hand so, dass die Kamera beide Fingerpaare sieht."
      },
      {
        "title": "Clip aufnehmen",
        "body": "Aktiviere den Clip-Modus und zeige das Handzeichen. Sieh dir vor dem Speichern die ganze Aufnahme und, falls verfügbar, die kurze Schleife an."
      }
    ]
  },
  {
    "id": "signs",
    "locale": "de",
    "slug": "jutsu-handzeichen",
    "title": "Jutsu-Handzeichen für sechs kostenlose Kameraeffekte",
    "description": "Für Rasengan reicht eine Hand, für Kage Bunshin brauchst du beide. Diese sechs Jutsus sind mit dem Tageslimit kostenlos.",
    "lab": "kamui",
    "sections": [
      {
        "title": "Mit welchem Handzeichen fange ich an?",
        "body": "Wähle für eine Nahaufnahme Kamui. Hast du links und rechts viel Platz, probiere Kage Bunshin. Öffne zuerst das passende Jutsu."
      },
      {
        "title": "Was mache ich, wenn die Kamera das Handzeichen nicht erkennt?",
        "body": "Teste Rasengan mit der ganzen Handfläche im Bild. Achte bei Zeichen mit zwei Händen darauf, dass sich die Finger nicht verdecken. Du kannst auch ein freigeschaltetes Jutsu wählen und auf den Auslöser tippen."
      },
      {
        "title": "Was ist kostenlos?",
        "body": "Diese sechs Techniken bleiben freigeschaltet. Du hast täglich zehn Einsätze. Jede Woche kommt vorübergehend eine PRO-Technik dazu. Alle 20 Videoanleitungen sind frei zugänglich."
      }
    ]
  },
  {
    "id": "orb",
    "locale": "fr",
    "slug": "rasengan-camera",
    "title": "Comment faire un Rasengan avec la caméra sur Android ?",
    "description": "Présente ta paume à la caméra dans Ninja Jutsu. Attends que le cercle se ferme et que la sphère grossisse, puis pousse la main en avant.",
    "lab": "rasengan",
    "sections": [
      {
        "title": "Préparer la caméra",
        "body": "Pose le téléphone à hauteur des yeux. Place ta paume à côté du menton pour que la sphère se détache du fond sans cacher ton visage."
      },
      {
        "title": "Quand bouger ?",
        "body": "Si la sphère disparaît trop tôt, essaie une fois sans avancer la main. Repère le moment où le cercle se ferme et laisse la sphère grossir au prochain essai."
      },
      {
        "title": "Filmer un clip",
        "body": "Active le mode CLIP et fais le geste. Regarde la prise entière avant de l’enregistrer. Si la boucle est disponible, compare les deux versions."
      },
      {
        "title": "Puis-je ajouter un Rasengan à une photo existante ?",
        "body": "Sur Android, la sphère suit ta paume pendant que tu filmes. Pour modifier une ancienne photo, utilise un éditeur d’images. La démo sur cette page ne demande aucun accès à ta caméra."
      }
    ]
  },
  {
    "id": "clones",
    "locale": "fr",
    "slug": "clones-ombre",
    "title": "Quel signe de main pour le Multiclonage sur Android ?",
    "description": "Pour Kage Bunshin, croise les deux paires de doigts devant ta poitrine. Dans Ninja Jutsu, ce signe fait apparaître gratuitement tes clones à l’écran.",
    "lab": "kage_bunshin",
    "sections": [
      {
        "title": "Pourquoi le cadre coupe-t-il certains clones ?",
        "body": "Pose le téléphone et recule pour laisser la place à une personne de chaque côté. Le Multiclonage peut afficher jusqu’à 16 clones selon le cadrage."
      },
      {
        "title": "Quand bouger ?",
        "body": "Garde la croix immobile jusqu’à l’apparition des clones. Si les doigts se cachent, éloigne légèrement les mains du visage et vérifie la forme de la croix à l’écran."
      },
      {
        "title": "Filmer un clip",
        "body": "Active le mode CLIP et fais le geste. Regarde la prise entière avant de l’enregistrer. Si la boucle est disponible, compare les deux versions."
      }
    ]
  },
  {
    "id": "signs",
    "locale": "fr",
    "slug": "signes-de-mains-jutsu",
    "title": "Quels signes de mains pour lancer un jutsu sur Android ?",
    "description": "Pour le Rasengan, une main suffit. Pour le Multiclonage, il en faut deux. Voici les six signes à essayer gratuitement sur Android.",
    "lab": "kamui",
    "sections": [
      {
        "title": "Par quel signe commencer ?",
        "body": "En gros plan, essaie Kamui. Si tu as de la place de chaque côté, choisis Kage Bunshin. Sélectionne la technique avant de faire le geste."
      },
      {
        "title": "Que faire si le signe ne déclenche rien ?",
        "body": "Essaie le Rasengan en montrant toute la paume. Pour un signe à deux mains, vérifie ensuite que tes doigts restent visibles. Tu peux aussi choisir un effet débloqué et appuyer sur le déclencheur."
      },
      {
        "title": "Quels jutsus sont gratuits ?",
        "body": "Ces six techniques restent accessibles avec dix utilisations par jour. Chaque semaine, tu peux aussi essayer gratuitement une technique PRO différente. Les 20 guides vidéo sont accessibles à tous."
      }
    ]
  },
  {
    "id": "orb",
    "locale": "it",
    "slug": "rasengan-fotocamera",
    "title": "Come fare il Rasengan con la fotocamera su Android",
    "description": "Mostra il palmo alla fotocamera in Ninja Jutsu. Aspetta che l’anello si riempia e che la sfera cresca, poi spingi la mano in avanti.",
    "lab": "rasengan",
    "sections": [
      {
        "title": "Prepara la fotocamera",
        "body": "Posiziona il telefono all’altezza degli occhi. Tieni il palmo accanto al mento così la sfera non copre il viso."
      },
      {
        "title": "Quando muoversi",
        "body": "Se la sfera sparisce, fai una prova senza spingere. Osserva quando si chiude l’anello e al tentativo successivo aspetta che la sfera cresca."
      },
      {
        "title": "Registra una clip",
        "body": "Attiva la modalità CLIP e fai il gesto. Guarda il video completo prima di salvarlo. Se è disponibile un loop, confronta le due versioni."
      },
      {
        "title": "Posso applicare il Rasengan a una foto esistente?",
        "body": "Su Android la sfera segue il palmo mentre filmi. Per modificare una vecchia foto usa un editor fotografico. La demo su questa pagina non accede alla fotocamera."
      }
    ]
  },
  {
    "id": "clones",
    "locale": "it",
    "slug": "cloni-ombra",
    "title": "Come filmare i cloni d’ombra con il sigillo di Kage Bunshin",
    "description": "Incrocia davanti al petto l’indice e il medio uniti di ciascuna mano. Con Kage Bunshin, Ninja Jutsu mostra i cloni in tempo reale. L’effetto è gratuito.",
    "lab": "kage_bunshin",
    "sections": [
      {
        "title": "Perché i cloni ai lati sono tagliati?",
        "body": "Appoggia il telefono e fai un passo indietro. Lascia spazio sufficiente per una persona su ciascun lato. A seconda dell’inquadratura, Kage Bunshin può mostrare fino a 16 cloni."
      },
      {
        "title": "Quando muoversi",
        "body": "Mantieni la croce finché appaiono i cloni. Se una mano nasconde l’altra, ruotala un poco per rendere visibili entrambe le coppie di dita."
      },
      {
        "title": "Registra una clip",
        "body": "Attiva la modalità CLIP e fai il gesto. Guarda il video completo prima di salvarlo. Se è disponibile un loop, confronta le due versioni."
      }
    ]
  },
  {
    "id": "signs",
    "locale": "it",
    "slug": "sigilli-jutsu",
    "title": "Sei jutsu gratuiti e i loro sigilli su Android",
    "description": "Per il Rasengan basta una mano. Per Kage Bunshin ne servono due. Ecco i gesti che Ninja Jutsu riconosce per i sei effetti gratuiti entro il limite giornaliero.",
    "lab": "kamui",
    "sections": [
      {
        "title": "Da quale gesto conviene iniziare?",
        "body": "Per un primo piano prova Kamui. Se hai spazio ai lati scegli Kage Bunshin. Seleziona la tecnica prima di fare il gesto."
      },
      {
        "title": "Cosa faccio se il sigillo non viene riconosciuto?",
        "body": "Prova il Rasengan con tutto il palmo in vista. Nei sigilli a due mani, controlla che le dita non si coprano. Puoi anche selezionare un effetto sbloccato e toccare il pulsante di scatto."
      },
      {
        "title": "Quali tecniche sono gratuite?",
        "body": "Queste sei tecniche rimangono sbloccate con dieci utilizzi al giorno. Ogni settimana puoi provare anche una tecnica PRO a rotazione. Le 20 videoguide sono accessibili a tutti."
      }
    ]
  },
  {
    "id": "orb",
    "locale": "es",
    "slug": "rasengan-camara",
    "title": "Cómo hacer un Rasengan con la cámara en Android",
    "description": "Muestra la palma a la cámara en Ninja Jutsu. Cuando se cierre el círculo y crezca la esfera, empuja la mano hacia delante. El Rasengan es gratis.",
    "lab": "rasengan",
    "sections": [
      {
        "title": "Coloca el móvil",
        "body": "Coloca el móvil a la altura de los ojos y la palma junto a la barbilla. Así la esfera queda a un lado de la cara."
      },
      {
        "title": "Cuándo moverte",
        "body": "Si la esfera desaparece, prueba primero sin empujar. Fíjate en cuándo se cierra el círculo. En la siguiente toma, deja crecer la esfera antes de mover la mano."
      },
      {
        "title": "Graba un vídeo",
        "body": "Activa CLIP y haz el gesto. Revisa la toma completa antes de guardarla. Si hay un bucle disponible, compara las dos versiones."
      },
      {
        "title": "¿Puedo añadir el Rasengan a una foto que ya tengo?",
        "body": "En Android, la esfera sigue la palma mientras grabas. Para modificar una foto antigua, usa un editor de fotos. La demostración de esta página no accede a tu cámara."
      }
    ]
  },
  {
    "id": "clones",
    "locale": "es",
    "slug": "clones-de-sombra",
    "title": "Cómo grabar clones de sombra con el sello de Kage Bunshin",
    "description": "Junta el índice y el corazón de cada mano y forma una cruz delante del pecho. Kage Bunshin crea clones en directo y es gratis en Ninja Jutsu.",
    "lab": "kage_bunshin",
    "sections": [
      {
        "title": "¿Por qué se cortan los clones en los bordes?",
        "body": "Apoya el móvil y aléjate hasta que quepa otra persona a cada lado. Kage Bunshin puede mostrar hasta 16 clones según el encuadre."
      },
      {
        "title": "Cuándo moverte",
        "body": "Mantén la cruz hasta que aparezcan los clones. Si una mano tapa la otra, gírala un poco hasta que se vean los dos pares de dedos."
      },
      {
        "title": "Graba un vídeo",
        "body": "Activa CLIP y haz el gesto. Revisa la toma completa antes de guardarla. Si hay un bucle disponible, compara las dos versiones."
      }
    ]
  },
  {
    "id": "signs",
    "locale": "es",
    "slug": "sellos-jutsu",
    "title": "Sellos de manos para seis jutsus gratis en Android",
    "description": "Para el Rasengan basta una mano. Para Kage Bunshin necesitas las dos. Estos son los gestos que reconoce Ninja Jutsu para sus seis efectos gratuitos con límite diario.",
    "lab": "kamui",
    "sections": [
      {
        "title": "¿Con qué gesto empiezo?",
        "body": "Para un primer plano, prueba Kamui. Si tienes espacio a ambos lados, elige Kage Bunshin. Selecciona la técnica antes de hacer el gesto."
      },
      {
        "title": "¿Qué hago si no se reconoce el sello?",
        "body": "Prueba el Rasengan con toda la palma a la vista. En los sellos a dos manos, comprueba que los dedos no se tapen entre sí. También puedes seleccionar un efecto desbloqueado y tocar el disparador."
      },
      {
        "title": "¿Qué jutsus son gratuitos?",
        "body": "Estas seis técnicas siempre están disponibles con diez usos al día. Cada semana se desbloquea temporalmente una técnica PRO. Puedes ver las 20 guías de vídeo gratis."
      }
    ]
  },
  {
    "id": "eye",
    "locale": "en",
    "slug": "sharingan-camera-effect",
    "title": "How to film a Sharingan eye reveal on Android",
    "description": "In Ninja Jutsu, cover one eye with your palm, pause, then slide your hand sideways or up. Sharingan is a PRO effect. Its gesture guide is free.",
    "lab": "sharingan",
    "sections": [
      {
        "title": "Why does the direction matter?",
        "body": "Dropping your hand straight down misses the second part of this gesture. Leave space beside your head and rehearse the sideways motion before recording. For a free eye effect, choose Kamui and look through a ring formed with your thumb and index finger."
      },
      {
        "title": "Record the reveal",
        "body": "Turn on CLIP and perform the gesture. Preview the full take before saving it. If a loop is available, compare the short replay with the full shot."
      }
    ]
  },
  {
    "id": "lightning",
    "locale": "en",
    "slug": "chidori-camera-effect",
    "title": "How to trigger the Chidori lightning effect on camera",
    "description": "Show an open hand and grip its wrist with the other hand in Ninja Jutsu. Hold both still to trigger Chidori. This PRO technique has a free video guide.",
    "lab": "chidori",
    "sections": [
      {
        "title": "Where should the lightning appear?",
        "body": "Frame the open hand below and to one side of your face. Keep the wrist in the shot. If the hand is cut off, move the phone back before changing your grip. For a free one-handed effect, try Rasengan instead."
      },
      {
        "title": "Record the reveal",
        "body": "Turn on CLIP and perform the gesture. Preview the full take before saving it. If a loop is available, compare the short replay with the full shot."
      }
    ]
  },
  {
    id: "effects", locale: "en", slug: "anime-camera-effects-android",
    title: "How to make live anime camera effects on Android",
    description: "Set up the front camera, find the right hand sign and trigger a live Fireball effect for your first anime video.",
    lab: "katon_goukakyuu",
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
    lab: "katon_goukakyuu",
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
    description: "Use CLIP mode to record a jutsu. Compare the full take with the short replay when a loop is available.",
    lab: "katon_goukakyuu",
    sections: [
      { title: "Set the shot before turning on CLIP", body: "Hold the phone vertically if the video is for Shorts or Reels. Use a stand if you need both hands and leave space for the effect above or beside you. Practise with the technique selected, then tap CLIP and perform the hand sign again. The next jutsu triggers the recording." },
      { title: "Use the full clip for the setup and payoff", body: "Pick Full when the hand sign or your reaction matters along with the effect. Review the start and end before sharing. The app uses its own effect sounds and music. If you want spoken narration, add it in a separate editor after saving the clip." },
      { title: "Try the loop for one clear moment", body: "When available, the roughly 2.7-second loop suits a quick reveal or effect burst. Play it twice to check the repeat. Save it to your gallery when you plan to edit later, or share from the app. Check the crop again in the destination app before posting." },
    ],
  },
  {
    id: "clips", locale: "tr", slug: "anime-efektli-klip-kaydetme-paylasma",
    title: "Anime efektli klip nasıl kaydedilir ve paylaşılır?",
    description: "KLİP moduyla jutsunu kaydet. Tam kaydı ve varsa kısa döngüyü karşılaştır.",
    lab: "katon_goukakyuu",
    sections: [
      { title: "KLİP’i açmadan önce kadrajı kur", body: "Shorts veya Reels için telefonu dikey tut. Hareketi iki elle yapacaksan telefonu bir standa koy. Efektin görünmesi için yanında ya da üstünde boşluk bırak. Tekniği seçip bir kez prova yap. Ardından KLİP’e dokun ve hareketi tekrarla. Sıradaki jutsu kaydı başlatır." },
      { title: "Hareketi ve sonucu birlikte göstermek için tam klibi seç", body: "El işareti veya tepkini de göstermek istiyorsan tam klibi seç. Paylaşmadan önce başını ve sonunu izle. Uygulama kendi efekt seslerini ve müziğini kullanır. Konuşma eklemek istiyorsan klibi kaydet ve sesi sonradan bir video düzenleyicide ekle." },
      { title: "Tek bir anı öne çıkarmak için döngüyü dene", body: "Varsa yaklaşık 2,7 saniyelik döngü, efektin ortaya çıktığı kısa anı öne çıkarır. Geçişin nasıl göründüğünü anlamak için iki kez izle. Sonradan düzenleyeceksen galeriye kaydet. Doğrudan paylaşacaksan gönderiyi yayımlamadan önce hedef uygulamadaki kırpmayı kontrol et." },
    ],
  },
  {
    id: "clones", locale: "en", slug: "shadow-clone-camera-effect",
    title: "Make a shadow-clone camera effect with a hand sign",
    description: "For the shadow clone sign, press your index and middle fingers together on each hand and cross the two pairs at chest height. Hold for half a second in Ninja Jutsu on Android.",
    lab: "kage_bunshin",
    sections: [
      { title: "Why do my shadow clones get cut off?", body: "Start with a waist-up shot. Put the phone on a stand and step back until you have room for another person on either side. Kage Bunshin can show up to 16 clones. The number you see depends on the framing." },
      { title: "Show the cross sign to the camera", body: "Choose the free Kage Bunshin effect. Hold one pair of fingers upright and the other horizontally. Fold the remaining fingers in. Keep both hands in view until the clones appear." },
      { title: "Give the reveal room in the edit", body: "Test one take and check the outer edges of the portrait crop. When the framing works, turn on CLIP and repeat the sign. Use the full clip if you want viewers to see the sign and use the short loop when the reveal is the whole shot." },
    ],
  },
  {
    id: "clones", locale: "tr", slug: "golge-klon-kamera-efekti",
    title: "El işaretiyle gölge klon efekti nasıl yapılır?",
    description: "Kage Bunshin el işaretini prova et, klonlara kadrajda yer aç ve gölge klon sahneni Android’de kaydet.",
    lab: "kage_bunshin",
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
  return [...guideLocales.filter((locale) => !id || jutsuGuides.some((g) => g.locale === locale && g.id === id)).map((locale) => ({ hreflang: locale, href: path(locale) })),
    { hreflang: "x-default", href: path("en") }];
};
