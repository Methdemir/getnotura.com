import type { NoturaCopy } from "./types";

export const it: NoturaCopy = {
  ui: {
    skip: "Vai al contenuto",
    language: "Lingua",
    menu: "Notura",
    footer: "Pagine di Notura",
    nav: { how: "Come funziona", explore: "Idee per i pasti", plans: "Gratis e Premium", privacy: "Privacy" },
    privacy: "Informativa sulla privacy",
    terms: "Condizioni d’uso",
    deleteAccount: "Elimina account",
    studio: "Tutte le app di Sarper Studios",
    updated: "Ultimo aggiornamento: 26 dicembre 2026",
    contents: "In questa pagina",
    tagline: "Contacalorie e diario alimentare per Android.",
  },
  home: {
    meta: {
      title: "Notura: contacalorie con foto e diario alimentare",
      description:
        "Fotografa il piatto, descrivilo o scansiona il codice a barre. Notura stima calorie, proteine, carboidrati e grassi. Presto su Google Play per Android.",
    },
    hero: {
      question: "Cosa hai mangiato?",
      lead: "Notura è un contacalorie e diario alimentare per Android, creato da Sarper Studios. Fotografa il piatto o descrivilo a parole tue. L’IA stima calorie, proteine, carboidrati e grassi; tu controlli il risultato e lo aggiungi alla tua giornata.",
      soon: "Presto su Google Play",
      how: "Guarda come funziona",
    },
    shots: {
      today: "La schermata Oggi di Notura: calorie rimaste, proteine, carboidrati e grassi, poi colazione e pranzo con le foto",
      explore: "La schermata Esplora di Notura: un’idea per la cena con foto, calorie e proteine",
      progress: "La schermata Progressi di Notura: le calorie degli ultimi sette giorni e la media giornaliera",
      account: "La schermata Account di Notura, con Elimina account in fondo",
      note: "Schermate dell’app con dati di esempio. Le immagini dei pasti sono state create con l’IA.",
    },
    ways: {
      heading: "Rispondi come ti viene meglio.",
      intro: "I pasti non sono tutti uguali, perciò c’è più di un modo per segnarli.",
      items: [
        { name: "Scatta una foto", text: "Fotografa il piatto o scegli un’immagine che hai già. L’IA riconosce gli alimenti e ne stima le quantità." },
        { name: "Raccontalo", text: "Basta “una ciotola di avena e una banana”. Scrivilo come lo diresti a qualcuno." },
        { name: "Scansiona il codice", text: "Per i prodotti confezionati. I dati arrivano da Open Food Facts, un database pubblico." },
        { name: "Cerca", text: "Trova l’alimento in italiano e scegli la porzione." },
        { name: "Scegli tra i tuoi", text: "Preferiti, pasti recenti e quello che mangi spesso sono a un tocco." },
        { name: "Inserisci i valori", text: "Hai l’etichetta davanti? Scrivi tu i numeri." },
      ],
      after: "Con foto e testo vedi prima il risultato. Cambia una quantità o togli un alimento, poi aggiungilo alla giornata.",
    },
    explore: {
      heading: "Cosa potrei mangiare adesso?",
      intro: "Esplora propone pasti adatti a quello che ti resta della giornata. Parte dalla cucina di dove vivi e ha più di 300 pasti, ognuno con calorie e proteine.",
      more: "Vuoi qualcosa di più personale? Chiedi idee all’IA in base a quello che ti resta oggi.",
      protein: (grams) => `${grams} g di proteine`,
      note: "I valori valgono per una porzione standard nell’app. Le immagini dei pasti sono state create con l’IA.",
    },
    progress: {
      heading: "Guarda com’è andata la settimana.",
      intro: "Le viste per giorno, settimana e mese mettono i tuoi pasti accanto agli obiettivi. Un giorno senza voci resta vuoto: non conta mai come zero.",
      items: [
        { name: "Acqua e peso", text: "Segnali nello stesso posto e segui l’andamento." },
        { name: "Promemoria", text: "Per i pasti, l’acqua o la bilancia, nei giorni e agli orari che scegli." },
        { name: "Report PDF", text: "Trasforma un periodo in un documento da conservare o da mostrare al tuo dietista." },
      ],
    },
    estimate: {
      heading: "Una stima è una stima.",
      body: [
        "Da una foto non si capisce quanto olio c’era in padella. L’IA può sbagliare alimento, porzione o calorie: controlla il risultato prima di salvarlo.",
        "Notura è un diario, non un medico, e non dà consigli medici. Se hai un problema di salute, sei in gravidanza o hai avuto un disturbo alimentare, parlane prima con il medico o il dietista.",
      ],
    },
    plans: {
      heading: "Gratis, con Premium se vuoi di più.",
      intro: "Diario, acqua, peso, promemoria e idee per i pasti sono gratis.",
      feature: "Funzione",
      free: "Gratis",
      premium: "Premium",
      rows: [
        { feature: "Pasti, acqua, peso e promemoria", free: "yes", premium: "yes" },
        { feature: "Idee per i pasti in Esplora", free: "yes", premium: "yes" },
        { feature: "Utilizzi dell’IA", free: "15 al giorno, 100 al mese", premium: "30 al giorno, 500 al mese" },
        { feature: "Report PDF", free: "2 al mese, di 7 giorni", premium: "Da 1 a 60 giorni, senza limite mensile" },
        { feature: "Diario alimentare nel report", free: "no", premium: "yes" },
        { feature: "Valutazione di un periodo con l’IA", free: "no", premium: "yes" },
      ],
      included: "Incluso",
      notIncluded: "Non incluso",
      notes: [
        "Foto, testo, idee dell’IA e commenti ai pasti usano lo stesso numero di utilizzi.",
        "Premium è un abbonamento mensile o annuale. Il prezzo cambia da paese a paese; Google Play ti mostra il tuo prima dell’acquisto.",
      ],
    },
    data: {
      heading: "Il diario è tuo.",
      intro: "Questo è l’essenziale. Il resto è nell’informativa sulla privacy.",
      items: [
        { name: "Niente pubblicità", text: "In Notura non c’è pubblicità e non vendiamo i tuoi dati." },
        { name: "L’IA solo quando la usi", text: "Una foto o un testo arriva all’IA quando lo invii per l’analisi. Il tuo nome e la tua email restano fuori." },
        { name: "Portalo con te", text: "Esporta le tue voci in un file quando vuoi." },
        { name: "Eliminalo", text: "Elimina l’account nell’app e tutto quello che contiene sparisce anche dal nostro server." },
      ],
    },
    questions: {
      heading: "Domande frequenti",
      items: [
        { name: "Si possono contare le calorie da una foto?", text: "Sì, come stima. Fotografi il piatto e l’IA di Notura riconosce gli alimenti e ne stima quantità e calorie. Prima di salvare puoi cambiare una quantità o togliere un alimento." },
        { name: "Quanto è precisa la stima?", text: "È una stima. Olio, salse e quantità che nella foto non si vedono cambiano il risultato. Per i prodotti confezionati fidati dell’etichetta: i dati del codice a barre vengono da un database pubblico e possono non essere aggiornati." },
        { name: "Notura è gratis?", text: "Diario, scanner dei codici a barre, acqua e peso sono gratis. Con il piano gratuito puoi usare l’IA 15 volte al giorno, fino a 100 al mese; Premium alza questi limiti." },
        { name: "C’è per iPhone?", text: "No, Notura è solo per Android." },
      ],
    },
    facts: {
      heading: "Buono a sapersi",
      rows: [
        { label: "Telefono", value: "Android" },
        { label: "Disponibilità", value: "Presto su Google Play" },
        { label: "Accesso", value: "Con un account Google" },
        { label: "Internet", value: "Serve per salvare i pasti e usare l’IA" },
        { label: "Età", value: "Dai 18 anni in su" },
        { label: "Lingue", value: "Italiano, inglese, turco, tedesco, spagnolo, francese, portoghese brasiliano" },
        { label: "Editore", value: "Sarper Studios" },
        { label: "Contatti", value: "[email](email)" },
      ],
    },
  },
  privacy: {
    meta: {
      title: "Informativa sulla privacy di Notura",
      description: "Quali dati raccoglie Notura, cosa riceve l’IA, dove si trovano i tuoi dati e come eliminarli.",
    },
    heading: "Informativa sulla privacy",
    intro:
      "Notura è un diario di pasti, acqua e peso per Android. Qui spieghiamo quali dati raccoglie l’app, perché, chi li tratta e come puoi eliminarli. Vale per la versione 1 di Notura.",
    glance: {
      heading: "In breve",
      what: "Cosa",
      where: "Dove va",
      rows: [
        { what: "Nome, email e indirizzo della foto del profilo Google", where: "Il nostro server" },
        { what: "Indirizzo IP e informazioni sul dispositivo", where: "Il nostro server" },
        { what: "Profilo, obiettivi, pasti, acqua e peso", where: "Il tuo telefono e il nostro server" },
        { what: "Foto dei pasti che salvi", where: "Il tuo telefono e uno spazio privato sul nostro server" },
        { what: "Foto o testo che invii per l’analisi", where: "OpenAI, tramite il nostro server" },
        { what: "Numero del codice a barre", where: "Open Food Facts" },
        { what: "Promemoria e report PDF salvati", where: "Solo il tuo telefono" },
        { what: "Dati della carta", where: "Google Play; noi non li vediamo mai" },
      ],
    },
    sections: [
      {
        id: "responsible",
        heading: "Chi è il responsabile",
        body: ["Notura è pubblicata da Sarper Studios. Per qualsiasi domanda o richiesta sui tuoi dati scrivi a [email](email)."],
      },
      {
        id: "sign-in",
        heading: "Accesso con Google",
        body: [
          "Accedi con il tuo account Google. Google ci comunica l’indirizzo email, il nome, l’indirizzo della foto del profilo e un identificativo dell’account. Li usiamo per creare il tuo account Notura e riconoscerti quando torni.",
          "Quando accedi, il nostro server salva nei dati della sessione il tuo indirizzo IP e informazioni tecniche sull’app o sul dispositivo. Servono a mantenere l’accesso e a proteggere l’account. Questi dati vengono eliminati insieme all’account.",
          "Non riceviamo la tua password Google e non possiamo vedere Gmail, contatti o file.",
        ],
      },
      {
        id: "diary",
        heading: "Quello che inserisci",
        body: [
          {
            list: [
              "Profilo: genere, anno di nascita, altezza e livello di attività.",
              "Obiettivi: tipo di obiettivo, peso desiderato, ritmo settimanale e i tuoi traguardi di calorie, nutrienti e acqua. Conserviamo anche i traguardi di calorie precedenti.",
              "Pasti: nome, quantità, calorie, proteine, carboidrati, grassi, ora e come li hai aggiunti. Per i prodotti confezionati anche il codice a barre.",
              "Voci di acqua e peso e gli alimenti che segni come preferiti.",
              "Impostazioni: la lingua e le unità di misura.",
            ],
          },
          "Alcune di queste informazioni dicono qualcosa sulla tua salute. Le usiamo per far funzionare l’app per te: calcolare gli obiettivi, mostrarti diario e progressi e ritrovare le tue voci quando accedi da un altro telefono.",
        ],
      },
      {
        id: "photos",
        heading: "Foto dei pasti",
        body: [
          "Puoi scattare una foto o sceglierne una dalla galleria. L’app la rimpicciolisce prima di inviarla per l’analisi.",
          "Se aggiungi il pasto al diario, la foto viene salvata insieme al pasto: una copia sul telefono e una in uno spazio privato del nostro server che solo il tuo account può aprire. Se elimini il pasto, si elimina anche la copia sul server. La copia sul telefono sparisce alla prossima apertura dell’app, o un giorno dopo se la foto è recente.",
          "Fai attenzione che nell’immagine non ci siano persone o documenti.",
        ],
      },
      {
        id: "ai",
        heading: "Cosa riceve l’IA",
        body: [
          "L’IA lavora solo quando la usi. La richiesta passa dal nostro server a OpenAI, che la tratta per conto nostro. Quello che viene inviato dipende dalla funzione:",
          {
            list: [
              "Foto: la foto e la lingua dell’app.",
              "Testo: quello che hai scritto e la lingua dell’app.",
              "Idee per i pasti: il pasto, le calorie e i nutrienti rimasti per la giornata, fino a otto alimenti mangiati di recente, le idee già mostrate e il paese impostato sul telefono.",
              "Commento a un pasto: nome, ora, contenuto e valori del pasto, i tuoi traguardi e il tipo di obiettivo, e la media di calorie, proteine e grassi di quel pasto nelle ultime due settimane.",
              "Commento alla giornata: nomi, orari, contenuto e valori dei pasti del giorno, l’acqua del giorno, i tuoi traguardi e il tipo di obiettivo, e le medie degli ultimi sette giorni senza nomi di alimenti.",
              "Valutazione di un periodo (Premium): medie del periodo e di ogni settimana, distribuzione delle calorie tra i pasti, i tuoi traguardi, acqua, il tuo peso all’inizio, per settimana e alla fine, e il tipo di obiettivo. Nessun nome di alimento.",
            ],
          },
          "A queste richieste non aggiungiamo il tuo nome, la tua email o l’identificativo dell’account. Quello che scrivi o fotografi può comunque contenere informazioni personali: lascia fuori ciò che non vuoi inviare.",
          "OpenAI dichiara che, per impostazione predefinita, non usa i dati inviati in questo modo per addestrare i suoi modelli e che conserva i registri fino a 30 giorni per individuare abusi, o più a lungo se la legge lo richiede. Vedi [la pagina di OpenAI sui dati](openaiData).",
          "Il nostro server conserva la risposta e una traccia tecnica della richiesta (tipo, ora, modello, dimensione, eventuale errore e un’impronta non reversibile), così una richiesta ripetuta non viene contata due volte. Foto e testo non finiscono lì. La traccia scade dopo 30 minuti e viene eliminata la prossima volta che usi l’IA o quando elimini l’account. Contiamo anche quante volte usi l’IA, per applicare i limiti.",
          "Se segnali un risultato dell’IA, riceviamo il motivo, la tua nota, una parte del testo dell’IA, la funzione da cui proviene, la lingua e la versione dell’app, ma nessuna foto. Usiamo le segnalazioni per correggere gli errori e le eliminiamo dopo 12 mesi, o quando elimini il tuo account.",
        ],
      },
      {
        id: "barcode",
        heading: "Codici a barre",
        body: [
          "Quando scansioni o scrivi un codice, il telefono invia il numero a [Open Food Facts](openFoodFacts), un database alimentare pubblico, per trovare il prodotto. Come ogni sito web, può vedere il tuo indirizzo IP.",
          "L’immagine della fotocamera viene letta sul telefono da ML Kit di Google; noi non la inviamo da nessuna parte. Secondo Google, ML Kit raccoglie informazioni sul dispositivo e sull’app, un identificativo di installazione e dati sulle prestazioni per diagnostica e analisi dell’uso. Vedi [la pagina di Google su ML Kit](mlkit).",
        ],
      },
      {
        id: "premium",
        heading: "Acquisto di Premium",
        body: [
          "Il pagamento lo gestisce Google Play e noi non vediamo mai i dati della carta. Per attivare Premium riceviamo e conserviamo il token di acquisto, il prodotto, lo stato dell’abbonamento e la data di rinnovo o di fine, e li verifichiamo con Google.",
        ],
      },
      {
        id: "permissions",
        heading: "Autorizzazioni sul telefono",
        body: [
          {
            list: [
              "Fotocamera: per fotografare i pasti e scansionare i codici a barre.",
              "Notifiche, vibrazione e avvio con il telefono: per i promemoria che attivi. Vengono programmati sul telefono, non inviati dal nostro server.",
              "Internet e stato della rete: per accedere, salvare il diario e usare l’IA.",
              "Fatturazione di Google Play: per Premium.",
            ],
          },
          "Nel pacchetto dell’app compaiono anche autorizzazioni per l’impronta digitale, che arrivano con una libreria di Android. Notura non usa la tua impronta.",
        ],
      },
      {
        id: "where",
        heading: "Dove si trovano i tuoi dati e chi li tratta",
        body: [
          "Il tuo account e il tuo diario sono su server in Irlanda, nell’Unione europea. Queste aziende trattano dati per far funzionare l’app:",
          {
            list: [
              "[Supabase](supabase): accesso, database e archiviazione delle foto.",
              "[OpenAI](openai): richieste all’IA.",
              "[Google](google): accesso, pagamenti su Google Play e lettore di codici a barre.",
              "[Open Food Facts](openFoodFacts): ricerca dei prodotti.",
            ],
          },
          "Possono trattare dati anche in altri paesi, compresi gli Stati Uniti. Comunichiamo dati anche quando la legge ce lo impone.",
          "In Notura non c’è pubblicità e non abbiamo inserito strumenti pubblicitari o di analisi dell’uso. Non vendiamo i tuoi dati.",
        ],
      },
      {
        id: "phone",
        heading: "Cosa resta sul telefono",
        body: [
          "L’app tiene una copia del diario sul telefono. Quando esci dall’account viene cancellata, insieme alle copie delle foto dei pasti. I report PDF restano finché non li elimini nell’app o non elimini l’account.",
          "I dati di Notura non finiscono nei backup di Android né nel trasferimento da un telefono all’altro. Il diario torna quando accedi.",
        ],
      },
      {
        id: "retention",
        heading: "Per quanto tempo li conserviamo",
        body: [
          "Conserviamo i tuoi dati finché l’account è aperto. Puoi eliminare in qualsiasi momento singoli pasti e voci di acqua e peso.",
          "Quando elimini l’account, cancelliamo dal nostro server l’account, tutto ciò che vi è collegato e le foto. I backup e i registri tecnici del nostro fornitore di hosting possono contenerne ancora una parte finché non vengono sovrascritti o eliminati. Vedi [come eliminare l’account](delete).",
        ],
      },
      {
        id: "rights",
        heading: "Le tue scelte e i tuoi diritti",
        body: [
          "Nell’app puoi correggere il profilo e le voci, esportarle da **Profilo** → **Dati e privacy** → **Esporta i tuoi dati** ed eliminare l’account.",
          "A seconda di dove vivi, leggi come il GDPR, il GDPR del Regno Unito, la KVKK in Turchia o la LGPD in Brasile possono darti il diritto di vedere i tuoi dati, farli correggere o cancellare, riceverne una copia, limitarne l’uso od opporti. Scrivi a [email](email). Puoi anche presentare un reclamo all’autorità per la protezione dei dati del tuo paese.",
        ],
      },
      {
        id: "age",
        heading: "Età",
        body: ["Notura è per chi ha almeno 18 anni; l’app chiede l’anno di nascita. Se pensi che una persona più giovane abbia un account, scrivici: controlleremo e lo elimineremo."],
      },
      {
        id: "security",
        heading: "Sicurezza",
        body: ["Le connessioni sono cifrate, ogni account raggiunge solo le proprie voci e i link alle foto scadono dopo un’ora. Nessun servizio è del tutto sicuro. Se noti un problema, scrivici."],
      },
      {
        id: "website",
        heading: "Questo sito",
        body: ["Le pagine di Notura non usano cookie e non misurano le visite. Cloudflare, che ospita il sito, tratta normali dati di connessione, come l’indirizzo IP, per mostrartele, e aggiunge un piccolo script che nasconde la nostra email ai bot."],
      },
      {
        id: "changes",
        heading: "Modifiche",
        body: ["Se l’app inizierà a raccogliere o usare i dati in modo diverso, aggiorneremo questa pagina e la data in alto."],
      },
    ],
  },
  terms: {
    meta: {
      title: "Condizioni d’uso di Notura",
      description: "Le regole per usare Notura: età, salute, stime dell’IA, piano gratuito, Premium e disdetta.",
    },
    heading: "Condizioni d’uso",
    intro: "Queste sono le regole per usare Notura. Usando l’app le accetti.",
    sections: [
      {
        id: "service",
        heading: "Cos’è Notura",
        body: ["Notura è un diario di pasti, acqua e peso, con obiettivi, idee per i pasti e report sui progressi. È pubblicata da Sarper Studios."],
      },
      {
        id: "account",
        heading: "Chi può usarla",
        body: ["Devi avere almeno 18 anni e accedere con il tuo account Google. Proteggilo: sei responsabile di quello che viene fatto con il tuo account Notura."],
      },
      {
        id: "health",
        heading: "Non è un consiglio medico",
        body: [
          "Notura dà informazioni generali. Non è un dispositivo medico, non fa diagnosi e non cura nulla. I tuoi obiettivi nascono da formule generali che non conoscono il tuo stato di salute.",
          "Parla con il medico o il dietista prima di cambiare alimentazione, soprattutto se sei in gravidanza, hai una malattia come il diabete, prendi farmaci o hai avuto un disturbo alimentare.",
          "Notura non controlla gli allergeni. Leggi sempre l’etichetta.",
        ],
      },
      {
        id: "estimates",
        heading: "I valori sono stime",
        body: ["L’IA può sbagliare alimento, quantità o calorie. I dati dei prodotti arrivano da Open Food Facts, gli altri valori da database alimentari e ricette tipiche; anche questi possono essere sbagliati o superati. Controlla il risultato prima di salvarlo."],
      },
      {
        id: "content",
        heading: "Quello che aggiungi resta tuo",
        body: ["Le tue voci e le tue foto appartengono a te. Ci permetti di conservarle e trattarle solo per far funzionare l’app per te. Usa solo foto che hai il diritto di usare."],
      },
      {
        id: "fair-use",
        heading: "Uso corretto",
        body: ["Non cercare di entrare negli account altrui, aggirare i limiti, sovraccaricare il servizio o usare Notura per scopi illegali. Possiamo limitare o chiudere gli account che lo fanno."],
      },
      {
        id: "plans",
        heading: "Gratis e Premium",
        body: [
          "Il piano gratuito comprende 15 utilizzi dell’IA al giorno, fino a 100 al mese, e due report PDF al mese di 7 giorni ciascuno.",
          "Premium comprende 30 utilizzi dell’IA al giorno, fino a 500 al mese, report PDF da 1 a 60 giorni con il diario alimentare e valutazioni di un periodo con l’IA.",
          "Gli utilizzi si rinnovano ogni giorno e ogni mese solare secondo l’ora UTC. Quelli non usati non si accumulano.",
        ],
      },
      {
        id: "billing",
        heading: "Abbonamento e pagamento",
        body: [
          "Premium è un abbonamento mensile o annuale venduto su Google Play. Google Play ti mostra il prezzo del tuo paese prima del pagamento. L’abbonamento si rinnova da solo finché non lo disdici.",
          "Puoi disdirlo su Google Play quando vuoi e tenere Premium fino alla fine del periodo pagato. I rimborsi seguono le regole di Google Play e la legge del posto in cui vivi.",
          "Disinstallare l’app o eliminare l’account Notura non disdice l’abbonamento. Disdicilo prima su Google Play.",
        ],
      },
      {
        id: "leaving",
        heading: "Lasciare Notura",
        body: ["Puoi smettere di usare Notura quando vuoi ed [eliminare l’account](delete)."],
      },
      {
        id: "availability",
        heading: "Disponibilità",
        body: ["Lavoriamo perché Notura funzioni, ma non possiamo promettere che sia sempre disponibile o priva di errori. Le funzioni possono cambiare o essere rimosse."],
      },
      {
        id: "liability",
        heading: "La nostra responsabilità",
        body: ["Nei limiti consentiti dalla legge, non rispondiamo di perdite dovute all’aver fatto affidamento su stime o a interruzioni. Nulla qui ti toglie i diritti che la legge ti riconosce come consumatore, né limita la responsabilità che la legge non permette di limitare."],
      },
      {
        id: "changes",
        heading: "Modifiche e contatti",
        body: ["Se queste condizioni cambiano, aggiorneremo questa pagina e la data in alto. Come trattiamo i tuoi dati è scritto nell’[informativa sulla privacy](privacy). Per qualsiasi domanda scrivi a [email](email)."],
      },
    ],
  },
  deletion: {
    meta: {
      title: "Eliminare l’account Notura",
      description: "Come eliminare l’account Notura nell’app o via email, cosa viene eliminato e cosa no.",
    },
    heading: "Elimina il tuo account Notura",
    intro: "Puoi eliminare l’account e i suoi dati nell’app. Se non riesci a entrare, scrivici e lo facciamo noi.",
    sections: [
      {
        id: "in-app",
        heading: "Nell’app",
        body: [
          {
            steps: [
              "Apri Notura e tocca **Profilo**.",
              "Tocca il tuo nome in alto per aprire **Account**.",
              "Sotto **Gestione dell’account** tocca **Elimina account**.",
              "Tocca **Continua** e poi **Elimina definitivamente**.",
            ],
          },
          "L’account viene eliminato subito e non si può recuperare. Se vuoi tenere le tue voci, usa prima **Esporta i tuoi dati** in **Profilo**.",
          "Stai ancora configurando l’app? L’icona dell’account in alto apre la stessa schermata.",
        ],
      },
      {
        id: "by-email",
        heading: "Se non riesci a entrare nell’app",
        body: [
          "Scrivi a [email](email) con oggetto “Eliminare il mio account Notura”, se possibile dall’indirizzo che usi per Notura. Se scrivi da un altro indirizzo, indicaci quello dell’account.",
          "Prima di eliminare qualcosa verificheremo che l’account sia tuo. Lo elimineremo entro 30 giorni da quando riceviamo la tua richiesta. Non inviare password, codici di accesso, foto dei pasti o informazioni sulla salute.",
        ],
      },
      {
        id: "deleted",
        heading: "Cosa viene eliminato",
        body: [
          {
            list: [
              "Dal nostro server: account e dati di accesso, profilo, obiettivi, pasti, preferiti, voci di acqua e peso, foto dei pasti, tracce e contatori dell’IA, contatori dei report e dati di Premium.",
              "Dal telefono su cui lo elimini: la copia del diario, le copie delle foto dei pasti, i report PDF salvati e le impostazioni dei promemoria.",
            ],
          },
          "Non conserviamo una copia del tuo diario. I backup e i registri tecnici del nostro fornitore di hosting possono contenere ancora alcuni dati, come l’identificativo dell’account, finché non vengono sovrascritti o eliminati.",
        ],
      },
      {
        id: "not-deleted",
        heading: "Cosa devi togliere tu",
        body: [
          {
            list: [
              "Un abbonamento Premium: disdicilo su Google Play in **Pagamenti e abbonamenti**, altrimenti continuerà a rinnovarsi. Google Play conserva un proprio storico degli acquisti.",
              "I file che hai esportato o condiviso.",
            ],
          },
          "Il tuo account Google non viene toccato.",
        ],
      },
      {
        id: "without-account",
        heading: "Eliminare solo una parte dei dati",
        body: ["Per questo non serve chiudere l’account. Nell’app puoi eliminare uno per uno i pasti, le voci di acqua e peso e i report PDF salvati. Se elimini un pasto, si elimina anche la sua foto dal nostro server."],
      },
    ],
    mailSubject: "Eliminare il mio account Notura",
    mailButton: "Scrivici",
  },
};
