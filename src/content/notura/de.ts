import type { NoturaCopy } from "./types";

export const de: NoturaCopy = {
  ui: {
    skip: "Zum Inhalt springen",
    language: "Sprache",
    menu: "Notura",
    footer: "Notura-Seiten",
    nav: { how: "So geht’s", explore: "Essensideen", plans: "Kostenlos und Premium", privacy: "Datenschutz" },
    privacy: "Datenschutzerklärung",
    terms: "Nutzungsbedingungen",
    deleteAccount: "Konto löschen",
    studio: "Alle Apps von Sarper Studios",
    updated: "Zuletzt aktualisiert: 26. Dezember 2026",
    contents: "Auf dieser Seite",
    tagline: "Kalorienzähler und Ernährungstagebuch für Android.",
  },
  home: {
    meta: {
      title: "Notura: Kalorienzähler mit Foto und Ernährungstagebuch",
      description:
        "Teller fotografieren, Mahlzeit beschreiben oder Barcode scannen: Notura schätzt Kalorien, Protein, Kohlenhydrate und Fett. Bald bei Google Play.",
    },
    hero: {
      question: "Was hast du gegessen?",
      lead: "Notura ist ein Kalorienzähler und Ernährungstagebuch von Sarper Studios für Android. Fotografiere deinen Teller oder beschreib ihn in deinen Worten. Die KI schätzt Kalorien, Protein, Kohlenhydrate und Fett; du prüfst das Ergebnis und trägst es ein.",
      soon: "Bald bei Google Play",
      how: "So funktioniert’s",
    },
    shots: {
      today: "Der Bildschirm „Heute“ in Notura: übrige Kalorien, Protein, Kohlenhydrate und Fett, darunter Frühstück und Mittagessen mit Fotos",
      explore: "Der Bildschirm „Entdecken“ in Notura: eine Idee fürs Abendessen mit Foto, Kalorien und Protein",
      progress: "Der Bildschirm „Fortschritt“ in Notura: Kalorien der letzten sieben Tage und der Tagesdurchschnitt",
      account: "Der Bildschirm „Konto“ in Notura, ganz unten „Konto löschen“",
      note: "Bildschirme aus der App mit Beispieldaten. Die Bilder der Mahlzeiten wurden mit KI erstellt.",
    },
    ways: {
      heading: "Antworte, wie es dir passt.",
      intro: "Nicht jede Mahlzeit ist gleich, deshalb gibt es mehr als einen Weg.",
      items: [
        { name: "Foto machen", text: "Fotografiere deinen Teller oder nimm ein Bild aus der Galerie. Die KI erkennt die Lebensmittel und schätzt die Mengen." },
        { name: "Beschreiben", text: "„Eine Schüssel Haferflocken und eine Banane“ reicht. Schreib es so, wie du es erzählen würdest." },
        { name: "Barcode scannen", text: "Für verpackte Lebensmittel. Die Produktdaten kommen von Open Food Facts, einer öffentlichen Datenbank." },
        { name: "Suchen", text: "Such das Lebensmittel auf Deutsch und wähl die Portion." },
        { name: "Aus deinen Lebensmitteln", text: "Favoriten, zuletzt und oft Gegessenes sind nur einen Tipp entfernt." },
        { name: "Werte eintippen", text: "Du hast das Etikett vor dir? Dann gib die Werte selbst ein." },
      ],
      after: "Bei Foto und Text siehst du zuerst das Ergebnis. Ändere eine Menge oder entferne ein Lebensmittel, dann kommt es in deinen Tag.",
    },
    explore: {
      heading: "Was könnte ich jetzt essen?",
      intro: "„Entdecken“ schlägt Mahlzeiten vor, die zum Rest deines Tages passen. Es beginnt mit dem, was bei dir zu Hause auf den Tisch kommt, und kennt über 300 Mahlzeiten mit Kalorien und Protein.",
      more: "Du willst es persönlicher? Frag die KI nach Ideen für das, was heute noch übrig ist.",
      protein: (grams) => `${grams} g Protein`,
      note: "Die Werte gelten für eine Standardportion in der App. Die Bilder der Mahlzeiten wurden mit KI erstellt.",
    },
    progress: {
      heading: "Sieh, wie deine Woche war.",
      intro: "Tages-, Wochen- und Monatsansicht stellen deine Einträge neben deine Ziele. Ein Tag ohne Eintrag bleibt leer und zählt nie als null.",
      items: [
        { name: "Wasser und Gewicht", text: "Trag beides am selben Ort ein und behalte den Verlauf im Blick." },
        { name: "Erinnerungen", text: "Für Mahlzeiten, Wasser oder die Waage, an den Tagen und zu den Zeiten, die du wählst." },
        { name: "PDF-Bericht", text: "Mach aus einem Zeitraum ein Dokument, das du aufbewahren oder in der Ernährungsberatung zeigen kannst." },
      ],
    },
    estimate: {
      heading: "Geschätzt heißt geschätzt.",
      body: [
        "Wie viel Öl in der Pfanne war, sieht man auf keinem Foto. Die KI kann sich beim Lebensmittel, bei der Portion oder bei den Kalorien irren. Schau dir das Ergebnis an, bevor du es speicherst.",
        "Notura ist ein Tagebuch und ersetzt keine ärztliche Beratung. Wenn du eine Erkrankung hast, schwanger bist oder eine Essstörung hattest, sprich zuerst mit deiner Arztpraxis oder Ernährungsberatung.",
      ],
    },
    plans: {
      heading: "Kostenlos. Mit Premium, wenn du mehr willst.",
      intro: "Tagebuch, Wasser, Gewicht, Erinnerungen und Essensideen sind kostenlos.",
      feature: "Funktion",
      free: "Kostenlos",
      premium: "Premium",
      rows: [
        { feature: "Mahlzeiten, Wasser, Gewicht und Erinnerungen", free: "yes", premium: "yes" },
        { feature: "Essensideen in „Entdecken“", free: "yes", premium: "yes" },
        { feature: "KI-Nutzungen", free: "15 am Tag, 100 im Monat", premium: "30 am Tag, 500 im Monat" },
        { feature: "PDF-Berichte", free: "2 im Monat, je 7 Tage", premium: "1 bis 60 Tage, ohne Monatslimit" },
        { feature: "Ernährungstagebuch im Bericht", free: "no", premium: "yes" },
        { feature: "KI-Auswertung eines Zeitraums", free: "no", premium: "yes" },
      ],
      included: "Enthalten",
      notIncluded: "Nicht enthalten",
      notes: [
        "Foto, Text, KI-Essensideen und Feedback zur Mahlzeit teilen sich ein Kontingent.",
        "Premium ist ein Monats- oder Jahresabo. Der Preis hängt vom Land ab; Google Play zeigt dir deinen vor dem Kauf.",
      ],
    },
    data: {
      heading: "Dein Tagebuch gehört dir.",
      intro: "Das Wichtigste in Kürze. Alles Weitere steht in der Datenschutzerklärung.",
      items: [
        { name: "Keine Werbung", text: "In Notura gibt es keine Werbung, und wir verkaufen deine Daten nicht." },
        { name: "KI nur, wenn du sie nutzt", text: "Ein Foto oder Text geht an die KI, wenn du ihn zur Analyse schickst. Dein Name und deine E-Mail-Adresse gehen nicht mit." },
        { name: "Zum Mitnehmen", text: "Exportiere deine Einträge als Datei, wann immer du willst." },
        { name: "Löschen", text: "Lösch dein Konto in der App, dann verschwindet alles darin auch von unserem Server." },
      ],
    },
    questions: {
      heading: "Häufige Fragen",
      items: [
        { name: "Kann man Kalorien per Foto zählen?", text: "Ja, als Schätzung. Du fotografierst deinen Teller, und die KI von Notura erkennt die Lebensmittel und schätzt Mengen und Kalorien. Vor dem Speichern kannst du eine Menge ändern oder ein Lebensmittel entfernen." },
        { name: "Wie genau ist das?", text: "Es ist eine Schätzung. Öl, Soßen und Mengen, die man auf dem Foto nicht sieht, verändern das Ergebnis. Bei verpackten Produkten gilt das Etikett: Barcode-Angaben kommen aus einer öffentlichen Datenbank und können veraltet sein." },
        { name: "Ist Notura kostenlos?", text: "Tagebuch, Barcode-Scanner, Wasser und Gewicht sind kostenlos. Die KI kannst du kostenlos 15-mal am Tag und bis zu 100-mal im Monat nutzen, mit Premium öfter." },
        { name: "Gibt es Notura fürs iPhone?", text: "Nein, Notura gibt es nur für Android." },
      ],
    },
    facts: {
      heading: "Gut zu wissen",
      rows: [
        { label: "Handy", value: "Android" },
        { label: "Verfügbar", value: "Bald bei Google Play" },
        { label: "Anmeldung", value: "Mit einem Google-Konto" },
        { label: "Internet", value: "Nötig zum Speichern und für die KI" },
        { label: "Alter", value: "Ab 18 Jahren" },
        { label: "Sprachen", value: "Deutsch, Englisch, Türkisch, Spanisch, Französisch, Italienisch, brasilianisches Portugiesisch" },
        { label: "Anbieter", value: "Sarper Studios" },
        { label: "Kontakt", value: "[email](email)" },
      ],
    },
  },
  privacy: {
    meta: {
      title: "Datenschutzerklärung von Notura",
      description: "Welche Daten Notura erfasst, was die KI bekommt, wo deine Daten liegen und wie du sie löschst.",
    },
    heading: "Datenschutzerklärung",
    intro:
      "Notura ist ein Tagebuch für Mahlzeiten, Wasser und Gewicht auf Android. Hier steht, welche Daten die App erfasst, wozu, wer sie verarbeitet und wie du sie löschen kannst. Die Erklärung gilt für Version 1 von Notura.",
    glance: {
      heading: "Auf einen Blick",
      what: "Was",
      where: "Wohin es geht",
      rows: [
        { what: "Name, E-Mail und Adresse deines Profilbilds von Google", where: "Unser Server" },
        { what: "IP-Adresse und Geräte\u00ADinformationen", where: "Unser Server" },
        { what: "Profil, Ziele, Mahlzeiten, Wasser und Gewicht", where: "Dein Handy und unser Server" },
        { what: "Gespei\u00ADcherte Fotos deiner Mahlzeiten", where: "Dein Handy und privater Speicher auf unserem Server" },
        { what: "Foto oder Text, den du zur Analyse schickst", where: "OpenAI, über unseren Server" },
        { what: "Barcode-Nummer", where: "Open Food Facts" },
        { what: "Erinnerungen und gespeicherte PDF-Berichte", where: "Nur dein Handy" },
        { what: "Kartendaten", where: "Google Play; wir sehen sie nie" },
      ],
    },
    sections: [
      {
        id: "responsible",
        heading: "Wer verantwortlich ist",
        body: ["Notura wird von Sarper Studios angeboten. Bei Fragen oder Anliegen zu deinen Daten schreib an [email](email)."],
      },
      {
        id: "sign-in",
        heading: "Anmeldung mit Google",
        body: [
          "Du meldest dich mit deinem Google-Konto an. Google gibt uns deine E-Mail-Adresse, deinen Namen, die Adresse deines Profilbilds und eine Kennung deines Kontos. Damit legen wir dein Notura-Konto an und erkennen dich wieder.",
          "Bei der Anmeldung speichert unser Server deine IP-Adresse und technische Angaben zu App oder Gerät im Sitzungseintrag. Damit bleibst du angemeldet, und dein Konto ist besser geschützt. Diese Einträge werden mit deinem Konto gelöscht.",
          "Dein Google-Passwort bekommen wir nicht. Dein Gmail, deine Kontakte und deine Dateien können wir nicht sehen.",
        ],
      },
      {
        id: "diary",
        heading: "Was du einträgst",
        body: [
          {
            list: [
              "Profil: Geschlecht, Geburtsjahr, Größe und Aktivitätsniveau.",
              "Ziele: Art des Ziels, Zielgewicht, Wochentempo sowie deine Ziele für Kalorien, Nährstoffe und Wasser. Auch deine früheren Kalorienziele bleiben gespeichert.",
              "Mahlzeiten: Name, Menge, Kalorien, Protein, Kohlenhydrate, Fett, Uhrzeit und wie du sie eingetragen hast. Bei verpackten Lebensmitteln auch der Barcode.",
              "Einträge zu Wasser und Gewicht sowie Lebensmittel, die du als Favorit markierst.",
              "Einstellungen: deine Sprache und deine Maßeinheiten.",
            ],
          },
          "Einige dieser Angaben sagen etwas über deine Gesundheit aus. Wir nutzen sie, um die App für dich zu betreiben: um deine Ziele zu berechnen, dein Tagebuch und deinen Fortschritt zu zeigen und deine Einträge zurückzubringen, wenn du dich auf einem anderen Handy anmeldest.",
        ],
      },
      {
        id: "photos",
        heading: "Fotos deiner Mahlzeiten",
        body: [
          "Du kannst ein Foto machen oder eins aus der Galerie wählen. Die App verkleinert es, bevor sie es zur Analyse schickt.",
          "Wenn du die Mahlzeit in dein Tagebuch übernimmst, wird das Foto mitgespeichert: eine Kopie auf deinem Handy und eine im privaten Speicher auf unserem Server, die nur dein Konto öffnen kann. Löschst du die Mahlzeit, wird auch die Kopie auf unserem Server gelöscht. Die Kopie auf deinem Handy verschwindet, wenn du die App das nächste Mal öffnest, bei einem neuen Foto einen Tag später.",
          "Achte bitte darauf, dass keine Menschen oder Dokumente im Bild sind.",
        ],
      },
      {
        id: "ai",
        heading: "Was die KI bekommt",
        body: [
          "Die KI arbeitet nur, wenn du sie nutzt. Die Anfrage geht über unseren Server an OpenAI, das sie für uns verarbeitet. Was gesendet wird, hängt von der Funktion ab:",
          {
            list: [
              "Foto: das Foto und die Sprache deiner App.",
              "Text: was du geschrieben hast und die Sprache deiner App.",
              "Essensideen: die Mahlzeit, die übrigen Kalorien und Nährstoffe des Tages, bis zu acht zuletzt gegessene Lebensmittel, schon gezeigte Vorschläge und das Land, auf das dein Handy eingestellt ist.",
              "Feedback zur Mahlzeit: Name, Uhrzeit, Inhalt und Werte der Mahlzeit, deine Ziele und die Art deines Ziels sowie die durchschnittlichen Kalorien, Eiweiß- und Fettwerte dieser Mahlzeit in den letzten zwei Wochen.",
              "Feedback zum Tag: Namen, Uhrzeiten, Inhalt und Werte der Mahlzeiten des Tages, das Wasser des Tages, deine Ziele und die Art deines Ziels sowie Durchschnitte deiner letzten sieben Tage ohne Namen von Lebensmitteln.",
              "Auswertung eines Zeitraums (Premium): Durchschnitte des Zeitraums und jeder Woche, Verteilung der Kalorien auf die Mahlzeiten, deine Ziele, Wasser, dein Gewicht am Anfang, pro Woche und am Ende sowie die Art deines Ziels. Keine Namen von Lebensmitteln.",
            ],
          },
          "Deinen Namen, deine E-Mail-Adresse und deine Kontokennung fügen wir diesen Anfragen nicht hinzu. Dein Text oder Foto kann trotzdem Persönliches enthalten. Lass weg, was du nicht senden möchtest.",
          "OpenAI gibt an, so gesendete Daten standardmäßig nicht zum Training seiner Modelle zu nutzen und Protokolle bis zu 30 Tage aufzubewahren, um Missbrauch zu erkennen, oder länger, wenn das Gesetz es verlangt. Siehe [Datenseite von OpenAI](openaiData).",
          "Unser Server speichert die Antwort und einen technischen Eintrag zur Anfrage (Art, Zeit, Modell, Umfang, Fehler und einen nicht umkehrbaren Fingerabdruck), damit eine wiederholte Anfrage nicht doppelt zählt. Foto und Text landen dort nicht. Der Eintrag läuft nach 30 Minuten ab und wird gelöscht, wenn du die KI das nächste Mal nutzt oder dein Konto löschst. Wir zählen auch, wie oft du die KI nutzt, um die Limits anzuwenden.",
          "Wenn du ein KI-Ergebnis meldest, erhalten wir den gewählten Grund, deine Anmerkung, einen Teil des KI-Textes, die Funktion, aus der er stammt, deine App-Sprache und die App-Version, aber kein Foto. Wir nutzen Meldungen, um Fehler zu beheben, und löschen sie nach 12 Monaten oder wenn du dein Konto löschst.",
        ],
      },
      {
        id: "barcode",
        heading: "Barcodes",
        body: [
          "Wenn du einen Barcode scannst oder eintippst, schickt dein Handy die Nummer an [Open Food Facts](openFoodFacts), eine öffentliche Lebensmitteldatenbank, um das Produkt zu finden. Wie jede Website kann sie deine IP-Adresse sehen.",
          "Das Kamerabild liest Googles ML Kit auf deinem Handy; wir senden es nirgendwohin. Laut Google erfasst ML Kit Geräte- und App-Informationen, eine Installationskennung und Leistungsdaten für Diagnose und Nutzungsanalyse. Siehe [Seite von Google zu ML Kit](mlkit).",
        ],
      },
      {
        id: "premium",
        heading: "Kauf von Premium",
        body: [
          "Die Zahlung wickelt Google Play ab, deine Kartendaten sehen wir nie. Um Premium freizuschalten, erhalten und speichern wir das Kauf-Token, das Produkt, den Status des Abos und das Verlängerungs- oder Enddatum und prüfen sie bei Google.",
        ],
      },
      {
        id: "permissions",
        heading: "Berechtigungen auf deinem Handy",
        body: [
          {
            list: [
              "Kamera: um Mahlzeiten zu fotografieren und Barcodes zu scannen.",
              "Benachrichtigungen, Vibration und Start mit dem Handy: für die Erinnerungen, die du einschaltest. Sie werden auf deinem Handy geplant und nicht von unserem Server geschickt.",
              "Internet und Netzwerkstatus: um dich anzumelden, dein Tagebuch zu speichern und die KI zu nutzen.",
              "Google-Play-Abrechnung: für Premium.",
            ],
          },
          "Im App-Paket stehen auch Berechtigungen für den Fingerabdruck, die eine Android-Bibliothek mitbringt. Notura nutzt deinen Fingerabdruck nicht.",
        ],
      },
      {
        id: "where",
        heading: "Wo deine Daten liegen und wer sie verarbeitet",
        body: [
          "Dein Konto und dein Tagebuch liegen auf Servern in Irland, also in der Europäischen Union. Damit die App funktioniert, verarbeiten diese Unternehmen Daten:",
          {
            list: [
              "[Supabase](supabase): Anmeldung, Datenbank und Fotospeicher.",
              "[OpenAI](openai): KI-Anfragen.",
              "[Google](google): Anmeldung, Zahlungen über Google Play und der Barcode-Leser.",
              "[Open Food Facts](openFoodFacts): Produktsuche.",
            ],
          },
          "Sie können Daten auch in anderen Ländern verarbeiten, darunter die USA. Wir geben Daten außerdem weiter, wenn ein Gesetz uns dazu verpflichtet.",
          "In Notura gibt es keine Werbung, und wir haben kein Werkzeug für Werbung oder Nutzungsanalyse eingebaut. Wir verkaufen deine Daten nicht.",
        ],
      },
      {
        id: "phone",
        heading: "Was auf deinem Handy bleibt",
        body: [
          "Die App hält eine Kopie deines Tagebuchs auf deinem Handy. Beim Abmelden wird sie zusammen mit den Kopien deiner Fotos gelöscht. PDF-Berichte bleiben, bis du sie in der App oder dein Konto löschst.",
          "Die Daten von Notura landen weder in Android-Sicherungen noch bei der Übertragung auf ein neues Handy. Dein Tagebuch ist wieder da, sobald du dich anmeldest.",
        ],
      },
      {
        id: "retention",
        heading: "Wie lange wir sie behalten",
        body: [
          "Wir behalten deine Daten, solange dein Konto besteht. Einzelne Mahlzeiten sowie Einträge zu Wasser und Gewicht kannst du jederzeit löschen.",
          "Wenn du dein Konto löschst, löschen wir das Konto, alles, was damit verknüpft ist, und deine Fotos von unserem Server. Sicherungen und technische Protokolle unseres Hosting-Anbieters können einen Teil davon noch enthalten, bis sie überschrieben oder gelöscht werden. Siehe [So löschst du dein Konto](delete).",
        ],
      },
      {
        id: "rights",
        heading: "Deine Möglichkeiten und Rechte",
        body: [
          "In der App kannst du dein Profil und deine Einträge berichtigen, deine Einträge unter **Profil** → **Daten und Datenschutz** → **Daten exportieren** mitnehmen und dein Konto löschen.",
          "Je nachdem, wo du lebst, geben dir Gesetze wie die DSGVO, die UK GDPR, das KVKK in der Türkei oder die LGPD in Brasilien das Recht, deine Daten einzusehen, berichtigen oder löschen zu lassen, eine Kopie zu erhalten oder ihre Nutzung einzuschränken oder ihr zu widersprechen. Schreib dazu an [email](email). Du kannst dich auch bei deiner Datenschutzbehörde beschweren.",
        ],
      },
      {
        id: "age",
        heading: "Alter",
        body: ["Notura ist für Menschen ab 18 Jahren; die App fragt nach deinem Geburtsjahr. Wenn du glaubst, dass jemand Jüngeres ein Konto hat, schreib uns. Wir prüfen das und löschen es."],
      },
      {
        id: "security",
        heading: "Sicherheit",
        body: ["Verbindungen sind verschlüsselt, jedes Konto erreicht nur seine eigenen Einträge, und Links zu Fotos laufen nach einer Stunde ab. Kein Dienst ist vollkommen sicher. Wenn dir ein Problem auffällt, schreib uns bitte."],
      },
      {
        id: "website",
        heading: "Diese Website",
        body: ["Die Seiten von Notura setzen keine Cookies und messen keine Besuche. Unser Webhoster Cloudflare verarbeitet übliche Verbindungsdaten wie deine IP-Adresse, um sie auszuliefern, und fügt ein kleines Skript hinzu, das unsere E-Mail-Adresse vor Bots verbirgt."],
      },
      {
        id: "changes",
        heading: "Änderungen",
        body: ["Wenn die App Daten anders erfasst oder nutzt, aktualisieren wir diese Seite und das Datum oben."],
      },
    ],
  },
  terms: {
    meta: {
      title: "Nutzungsbedingungen von Notura",
      description: "Die Regeln für Notura: Alter, Gesundheitshinweise, KI-Schätzungen, kostenloser Plan, Premium und Kündigung.",
    },
    heading: "Nutzungsbedingungen",
    intro: "Das sind die Regeln für Notura. Wenn du die App nutzt, stimmst du ihnen zu.",
    sections: [
      {
        id: "service",
        heading: "Was Notura ist",
        body: ["Notura ist ein Tagebuch für Mahlzeiten, Wasser und Gewicht, mit Zielen, Essensideen und Fortschrittsberichten. Angeboten wird es von Sarper Studios."],
      },
      {
        id: "account",
        heading: "Wer es nutzen kann",
        body: ["Du musst mindestens 18 Jahre alt sein und dich mit deinem eigenen Google-Konto anmelden. Schütze dieses Konto: Du bist dafür verantwortlich, was mit deinem Notura-Konto geschieht."],
      },
      {
        id: "health",
        heading: "Keine medizinische Beratung",
        body: [
          "Notura gibt allgemeine Informationen. Es ist kein Medizinprodukt, stellt keine Diagnosen und behandelt nichts. Deine Ziele werden mit allgemeinen Formeln berechnet, die deinen Gesundheitszustand nicht kennen.",
          "Sprich mit deiner Arztpraxis oder Ernährungsberatung, bevor du deine Ernährung umstellst, vor allem, wenn du schwanger bist, eine Krankheit wie Diabetes hast, Medikamente nimmst oder eine Essstörung hattest.",
          "Notura prüft nicht auf Allergene. Lies immer das Etikett.",
        ],
      },
      {
        id: "estimates",
        heading: "Werte sind Schätzungen",
        body: ["Die KI kann sich beim Lebensmittel, bei der Menge oder bei den Kalorien irren. Produktdaten kommen von Open Food Facts, andere Werte aus Lebensmitteldatenbanken und typischen Rezepten; auch sie können falsch oder veraltet sein. Prüfe das Ergebnis, bevor du es speicherst."],
      },
      {
        id: "content",
        heading: "Deine Inhalte bleiben deine",
        body: ["Deine Einträge und Fotos gehören dir. Du erlaubst uns, sie zu speichern und zu verarbeiten, aber nur, um die App für dich zu betreiben. Verwende nur Fotos, die du nutzen darfst."],
      },
      {
        id: "fair-use",
        heading: "Faire Nutzung",
        body: ["Versuch nicht, in fremde Konten zu gelangen, die Limits zu umgehen, den Dienst zu überlasten oder Notura für etwas Rechtswidriges zu nutzen. Konten, die das tun, können wir einschränken oder schließen."],
      },
      {
        id: "plans",
        heading: "Kostenlos und Premium",
        body: [
          "Kostenlos kannst du die KI 15-mal am Tag und bis zu 100-mal im Monat nutzen und zwei PDF-Berichte im Monat über je 7 Tage erstellen.",
          "Mit Premium kannst du die KI 30-mal am Tag und bis zu 500-mal im Monat nutzen, PDF-Berichte über 1 bis 60 Tage mit Ernährungstagebuch erstellen und Zeiträume von der KI auswerten lassen.",
          "Kontingente erneuern sich täglich und jeden Kalendermonat nach UTC. Nicht Genutztes verfällt.",
        ],
      },
      {
        id: "billing",
        heading: "Abo und Zahlung",
        body: [
          "Premium ist ein Monats- oder Jahresabo über Google Play. Google Play zeigt dir den Preis in deinem Land, bevor du zahlst. Das Abo verlängert sich automatisch, bis du es kündigst.",
          "Du kannst jederzeit bei Google Play kündigen und Premium bis zum Ende des bezahlten Zeitraums nutzen. Für Erstattungen gelten die Regeln von Google Play und das Recht an deinem Wohnort.",
          "Wenn du die App deinstallierst oder dein Notura-Konto löschst, ist das Abo damit nicht gekündigt. Kündige es vorher bei Google Play.",
        ],
      },
      {
        id: "leaving",
        heading: "Notura verlassen",
        body: ["Du kannst jederzeit aufhören, Notura zu nutzen, und [dein Konto löschen](delete)."],
      },
      {
        id: "availability",
        heading: "Verfügbarkeit",
        body: ["Wir tun, was wir können, damit Notura läuft, können aber nicht versprechen, dass es immer verfügbar oder fehlerfrei ist. Funktionen können sich ändern oder wegfallen."],
      },
      {
        id: "liability",
        heading: "Unsere Haftung",
        body: ["Soweit das Gesetz es erlaubt, haften wir nicht für Schäden, die entstehen, weil sich jemand auf Schätzungen verlassen hat oder der Dienst ausgefallen ist. Deine gesetzlichen Rechte als Verbraucherin oder Verbraucher bleiben bestehen, ebenso jede Haftung, die sich gesetzlich nicht beschränken lässt."],
      },
      {
        id: "changes",
        heading: "Änderungen und Kontakt",
        body: ["Wenn sich diese Bedingungen ändern, aktualisieren wir diese Seite und das Datum oben. Wie wir mit deinen Daten umgehen, steht in der [Datenschutzerklärung](privacy). Fragen beantworten wir unter [email](email)."],
      },
    ],
  },
  deletion: {
    meta: {
      title: "Notura-Konto löschen",
      description: "So löschst du dein Notura-Konto in der App oder per E-Mail, was gelöscht wird und was nicht.",
    },
    heading: "Notura-Konto löschen",
    intro: "Du kannst dein Konto und seine Daten in der App löschen. Kommst du nicht in die App, schreib uns, dann erledigen wir das.",
    sections: [
      {
        id: "in-app",
        heading: "In der App",
        body: [
          {
            steps: [
              "Öffne Notura und tippe auf **Profil**.",
              "Tippe oben auf deinen Namen, um **Konto** zu öffnen.",
              "Tippe unter **Kontoverwaltung** auf **Konto löschen**.",
              "Tippe auf **Weiter** und dann auf **Endgültig löschen**.",
            ],
          },
          "Dein Konto wird sofort gelöscht und lässt sich nicht wiederherstellen. Wenn du deine Einträge behalten willst, nutze vorher **Daten exportieren** im **Profil**.",
          "Noch bei der Einrichtung? Das Kontosymbol oben öffnet dieselbe Seite.",
        ],
      },
      {
        id: "by-email",
        heading: "Wenn du nicht in die App kommst",
        body: [
          "Schreib an [email](email) mit dem Betreff „Mein Notura-Konto löschen“, möglichst von der E-Mail-Adresse, die du für Notura nutzt. Schreibst du von einer anderen, nenn uns die Adresse des Kontos.",
          "Bevor wir etwas löschen, prüfen wir, ob das Konto dir gehört. Wir löschen es spätestens 30 Tage nach Eingang deiner Anfrage. Schick keine Passwörter, Anmeldecodes, Fotos oder Gesundheitsangaben.",
        ],
      },
      {
        id: "deleted",
        heading: "Was gelöscht wird",
        body: [
          {
            list: [
              "Von unserem Server: dein Konto und deine Anmeldedaten, Profil, Ziele, Mahlzeiten, Favoriten, Einträge zu Wasser und Gewicht, Fotos, KI-Einträge und -Zähler, Berichtszähler und der Eintrag zu Premium.",
              "Von dem Handy, auf dem du löschst: die Kopie deines Tagebuchs, die Kopien deiner Fotos, gespeicherte PDF-Berichte und die Einstellungen für Erinnerungen.",
            ],
          },
          "Wir behalten keine Kopie deines Tagebuchs. Sicherungen und technische Protokolle unseres Hosting-Anbieters können einzelne Daten wie deine Kontokennung noch enthalten, bis sie überschrieben oder gelöscht werden.",
        ],
      },
      {
        id: "not-deleted",
        heading: "Was du selbst entfernen musst",
        body: [
          {
            list: [
              "Ein Premium-Abo: Kündige es bei Google Play unter **Zahlungen und Abos**, sonst verlängert es sich weiter. Google Play führt einen eigenen Kaufverlauf.",
              "Dateien, die du exportiert oder geteilt hast.",
            ],
          },
          "Dein Google-Konto selbst bleibt unberührt.",
        ],
      },
      {
        id: "without-account",
        heading: "Nur einzelne Daten löschen",
        body: ["Dafür musst du dein Konto nicht schließen. In der App kannst du einzelne Mahlzeiten, Einträge zu Wasser und Gewicht und gespeicherte PDF-Berichte löschen. Mit einer Mahlzeit wird auch ihr Foto von unserem Server gelöscht."],
      },
    ],
    mailSubject: "Mein Notura-Konto löschen",
    mailButton: "Schreib uns",
  },
};
