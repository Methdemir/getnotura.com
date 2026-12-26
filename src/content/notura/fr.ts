import type { NoturaCopy } from "./types";

export const fr: NoturaCopy = {
  ui: {
    skip: "Aller au contenu",
    language: "Langue",
    menu: "Notura",
    footer: "Pages de Notura",
    nav: { how: "Comment ça marche", explore: "Idées de repas", plans: "Gratuit et Premium", privacy: "Confidentialité" },
    privacy: "Politique de confidentialité",
    terms: "Conditions d’utilisation",
    deleteAccount: "Supprimer le compte",
    studio: "Toutes les applis de Sarper Studios",
    updated: "Dernière mise à jour : 26 décembre 2026",
    contents: "Sur cette page",
    tagline: "Compteur de calories et journal alimentaire pour Android.",
  },
  home: {
    meta: {
      title: "Notura : compteur de calories par photo, journal alimentaire",
      description:
        "Photographiez votre assiette, décrivez-la ou scannez un code-barres : Notura estime calories, protéines, glucides et lipides. Bientôt sur Google Play.",
    },
    hero: {
      question: "Qu’avez-vous mangé ?",
      lead: "Notura est un compteur de calories et un journal alimentaire pour Android, par Sarper Studios. Photographiez votre assiette ou décrivez-la avec vos mots. L’IA estime calories, protéines, glucides et lipides ; vous vérifiez, puis vous ajoutez le repas à votre journée.",
      soon: "Bientôt sur Google Play",
      how: "Voir comment ça marche",
    },
    shots: {
      today: "L’écran Aujourd’hui de Notura : calories restantes, protéines, glucides et lipides, puis le petit-déjeuner et le déjeuner avec leurs photos",
      explore: "L’écran Explorer de Notura : une idée de dîner avec sa photo, ses calories et ses protéines",
      progress: "L’écran Progression de Notura : les calories des sept derniers jours et la moyenne quotidienne",
      account: "L’écran Compte de Notura, avec Supprimer le compte tout en bas",
      note: "Écrans de l’appli avec des données d’exemple. Les images des repas ont été créées par IA.",
    },
    ways: {
      heading: "Répondez comme ça vous arrange.",
      intro: "Les repas ne se ressemblent pas, alors il y a plusieurs façons de les noter.",
      items: [
        { name: "Prenez une photo", text: "Photographiez votre assiette ou choisissez une image existante. L’IA reconnaît les aliments et estime les quantités." },
        { name: "Racontez", text: "« Un bol de flocons d’avoine et une banane » suffit. Écrivez comme vous le diriez à quelqu’un." },
        { name: "Scannez le code-barres", text: "Pour les produits emballés. Les données viennent d’Open Food Facts, une base publique." },
        { name: "Cherchez", text: "Trouvez l’aliment en français et choisissez la portion." },
        { name: "Piochez dans vos aliments", text: "Vos favoris, vos repas récents et ce que vous mangez souvent sont à portée de doigt." },
        { name: "Saisissez les valeurs", text: "Vous avez l’étiquette sous les yeux ? Entrez les chiffres vous-même." },
      ],
      after: "Avec une photo ou un texte, vous voyez d’abord le résultat. Changez une quantité ou retirez un aliment, puis ajoutez-le à votre journée.",
    },
    explore: {
      heading: "Que pourrais-je manger maintenant ?",
      intro: "Explorer propose des repas adaptés à ce qu’il vous reste pour la journée. Il commence par la cuisine de chez vous et compte plus de 300 repas, chacun avec ses calories et ses protéines.",
      more: "Envie d’une idée plus personnelle ? Demandez à l’IA selon ce qu’il vous reste aujourd’hui.",
      protein: (grams) => `${grams} g de protéines`,
      note: "Les valeurs correspondent à une portion standard dans l’appli. Les images des repas ont été créées par IA.",
    },
    progress: {
      heading: "Voyez comment s’est passée votre semaine.",
      intro: "Les vues par jour, semaine et mois placent vos repas à côté de vos objectifs. Un jour sans saisie reste vide : il ne compte jamais pour zéro.",
      items: [
        { name: "Eau et poids", text: "Notez les deux au même endroit et suivez la tendance." },
        { name: "Rappels", text: "Pour les repas, l’eau ou la pesée, aux jours et aux heures de votre choix." },
        { name: "Rapport PDF", text: "Transformez une période en document à garder ou à montrer à votre diététicien." },
      ],
    },
    estimate: {
      heading: "Une estimation reste une estimation.",
      body: [
        "Une photo ne dit pas combien d’huile il y avait dans la poêle. L’IA peut se tromper d’aliment, de portion ou de calories : vérifiez le résultat avant de l’enregistrer.",
        "Notura est un journal, pas un médecin, et ne donne pas d’avis médical. En cas de problème de santé, de grossesse ou d’antécédents de trouble alimentaire, parlez-en d’abord à votre médecin ou à un diététicien.",
      ],
    },
    plans: {
      heading: "Gratuit, et Premium si vous en voulez plus.",
      intro: "Le journal, l’eau, le poids, les rappels et les idées de repas sont gratuits.",
      feature: "Fonction",
      free: "Gratuit",
      premium: "Premium",
      rows: [
        { feature: "Repas, eau, poids et rappels", free: "yes", premium: "yes" },
        { feature: "Idées de repas dans Explorer", free: "yes", premium: "yes" },
        { feature: "Utilisations de l’IA", free: "15 par jour, 100 par mois", premium: "30 par jour, 500 par mois" },
        { feature: "Rapports PDF", free: "2 par mois, de 7 jours", premium: "De 1 à 60 jours, sans limite mensuelle" },
        { feature: "Journal alimentaire dans le rapport", free: "no", premium: "yes" },
        { feature: "Bilan d’une période par l’IA", free: "no", premium: "yes" },
      ],
      included: "Inclus",
      notIncluded: "Non inclus",
      notes: [
        "Photo, texte, idées de l’IA et commentaires sur les repas partagent le même quota.",
        "Premium est un abonnement mensuel ou annuel. Le prix varie selon le pays ; Google Play affiche le vôtre avant l’achat.",
      ],
    },
    data: {
      heading: "Votre journal vous appartient.",
      intro: "Voici l’essentiel. Le reste se trouve dans la politique de confidentialité.",
      items: [
        { name: "Pas de publicité", text: "Il n’y a pas de publicité dans Notura et nous ne vendons pas vos données." },
        { name: "L’IA seulement à votre demande", text: "Une photo ou un texte part vers l’IA quand vous l’envoyez pour analyse. Votre nom et votre e-mail ne partent pas avec." },
        { name: "Emportez-le", text: "Exportez vos données dans un fichier quand vous le souhaitez." },
        { name: "Supprimez-le", text: "Supprimez votre compte dans l’appli et tout son contenu disparaît aussi de notre serveur." },
      ],
    },
    questions: {
      heading: "Questions fréquentes",
      items: [
        { name: "Peut-on compter les calories avec une photo ?", text: "Oui, sous forme d’estimation. Vous photographiez votre assiette, et l’IA de Notura reconnaît les aliments et estime les quantités et les calories. Avant d’enregistrer, vous pouvez changer une quantité ou retirer un aliment." },
        { name: "Est-ce précis ?", text: "C’est une estimation. L’huile, les sauces et les quantités invisibles sur la photo changent le résultat. Pour un produit emballé, fiez-vous à l’étiquette : les données du code-barres viennent d’une base publique et ne sont pas toujours à jour." },
        { name: "Notura est-elle gratuite ?", text: "Le journal, le scanner de codes-barres et le suivi de l’eau et du poids sont gratuits. L’offre gratuite permet d’utiliser l’IA 15 fois par jour, jusqu’à 100 fois par mois ; Premium relève ces limites." },
        { name: "Existe-t-elle sur iPhone ?", text: "Non, Notura est réservée à Android." },
      ],
    },
    facts: {
      heading: "Bon à savoir",
      rows: [
        { label: "Téléphone", value: "Android" },
        { label: "Disponibilité", value: "Bientôt sur Google Play" },
        { label: "Connexion", value: "Avec un compte Google" },
        { label: "Internet", value: "Nécessaire pour enregistrer un repas et utiliser l’IA" },
        { label: "Âge", value: "18 ans et plus" },
        { label: "Langues", value: "Français, anglais, turc, allemand, espagnol, italien, portugais du Brésil" },
        { label: "Éditeur", value: "Sarper Studios" },
        { label: "Contact", value: "[email](email)" },
      ],
    },
  },
  privacy: {
    meta: {
      title: "Politique de confidentialité de Notura",
      description: "Ce que Notura collecte, ce que l’IA reçoit, où vos données sont conservées et comment les supprimer.",
    },
    heading: "Politique de confidentialité",
    intro:
      "Notura est un journal de repas, d’eau et de poids pour Android. Cette page explique quelles données l’appli collecte, pourquoi, qui les traite et comment les supprimer. Elle concerne la version 1 de Notura.",
    glance: {
      heading: "En bref",
      what: "Quoi",
      where: "Où cela va",
      rows: [
        { what: "Nom, e-mail et adresse de votre photo de profil Google", where: "Notre serveur" },
        { what: "Adresse IP et informations sur l’appareil", where: "Notre serveur" },
        { what: "Profil, objectifs, repas, eau et poids", where: "Votre téléphone et notre serveur" },
        { what: "Photos de repas enregistrées", where: "Votre téléphone et un espace privé sur notre serveur" },
        { what: "Photo ou texte envoyé pour analyse", where: "OpenAI, via notre serveur" },
        { what: "Numéro du code-barres", where: "Open Food Facts" },
        { what: "Rappels et rapports PDF enregistrés", where: "Votre téléphone uniquement" },
        { what: "Données de carte bancaire", where: "Google Play ; nous ne les voyons jamais" },
      ],
    },
    sections: [
      {
        id: "responsible",
        heading: "Qui est responsable",
        body: ["Notura est publiée par Sarper Studios. Pour toute question ou demande sur vos données, écrivez à [email](email)."],
      },
      {
        id: "sign-in",
        heading: "Connexion avec Google",
        body: [
          "Vous vous connectez avec votre compte Google. Google nous transmet votre adresse e-mail, votre nom, l’adresse de votre photo de profil et un identifiant de compte. Ils servent à créer votre compte Notura et à vous reconnaître à votre retour.",
          "Quand vous vous connectez, notre serveur enregistre votre adresse IP et des informations techniques sur l’appli ou l’appareil dans les données de session. Elles servent à maintenir votre connexion et à protéger votre compte. Elles sont supprimées avec votre compte.",
          "Nous ne recevons pas votre mot de passe Google et nous ne pouvons voir ni votre Gmail, ni vos contacts, ni vos fichiers.",
        ],
      },
      {
        id: "diary",
        heading: "Ce que vous saisissez",
        body: [
          {
            list: [
              "Profil : genre, année de naissance, taille et niveau d’activité.",
              "Objectifs : type d’objectif, poids visé, rythme hebdomadaire, et vos cibles de calories, de nutriments et d’eau. Vos anciennes cibles de calories sont aussi conservées.",
              "Repas : nom, quantité, calories, protéines, glucides, lipides, heure et façon dont vous les avez ajoutés. Pour les produits emballés, le code-barres aussi.",
              "Eau, poids et aliments ajoutés à vos favoris.",
              "Réglages : votre langue et vos unités.",
            ],
          },
          "Certaines de ces informations en disent un peu sur votre santé. Nous les utilisons pour faire fonctionner l’appli pour vous : calculer vos objectifs, afficher votre journal et votre progression, et retrouver vos données quand vous vous connectez sur un autre téléphone.",
        ],
      },
      {
        id: "photos",
        heading: "Photos de repas",
        body: [
          "Vous pouvez prendre une photo ou en choisir une dans votre galerie. L’appli la réduit avant de l’envoyer pour analyse.",
          "Si vous ajoutez le repas à votre journal, la photo est enregistrée avec lui : une copie sur votre téléphone et une autre dans un espace privé de notre serveur que seul votre compte peut ouvrir. Supprimer le repas supprime aussi la copie sur notre serveur. La copie sur votre téléphone est effacée à la prochaine ouverture de l’appli, ou un jour plus tard si la photo est récente.",
          "Évitez que des personnes ou des documents apparaissent sur l’image.",
        ],
      },
      {
        id: "ai",
        heading: "Ce que l’IA reçoit",
        body: [
          "L’IA ne travaille que lorsque vous l’utilisez. La demande passe par notre serveur, puis par OpenAI, qui la traite pour nous. Ce qui est envoyé dépend de la fonction :",
          {
            list: [
              "Photo : la photo et la langue de votre appli.",
              "Texte : ce que vous avez écrit et la langue de votre appli.",
              "Idées de repas : le repas concerné, les calories et nutriments restants pour la journée, jusqu’à huit aliments mangés récemment, les idées déjà proposées et le pays réglé sur votre téléphone.",
              "Commentaire sur un repas : nom, heure, contenu et valeurs du repas, vos cibles et votre type d’objectif, ainsi que la moyenne de calories, protéines et lipides de ce repas sur les deux dernières semaines.",
              "Commentaire sur une journée : noms, heures, contenu et valeurs des repas du jour, eau du jour, vos cibles et votre type d’objectif, ainsi que des moyennes de vos sept derniers jours, sans nom d’aliment.",
              "Bilan d’une période (Premium) : moyennes de la période et de chaque semaine, répartition des calories entre les repas, vos cibles, eau, votre poids au début, chaque semaine et à la fin, et votre type d’objectif. Aucun nom d’aliment.",
            ],
          },
          "Nous n’ajoutons à ces demandes ni votre nom, ni votre e-mail, ni l’identifiant de votre compte. Votre texte ou votre photo peut tout de même contenir des informations personnelles : laissez de côté ce que vous ne voulez pas envoyer.",
          "OpenAI indique ne pas utiliser par défaut les données envoyées de cette façon pour entraîner ses modèles, et conserver des journaux jusqu’à 30 jours pour repérer les abus, ou plus longtemps si la loi l’exige. Voir [la page d’OpenAI sur les données](openaiData).",
          "Notre serveur garde la réponse et une trace technique de la demande (type, heure, modèle, taille, erreur éventuelle et empreinte irréversible) pour ne pas compter deux fois une demande répétée. La photo et le texte n’y figurent pas. Cette trace expire après 30 minutes et est supprimée à votre prochaine utilisation de l’IA ou à la suppression de votre compte. Nous comptons aussi vos utilisations de l’IA pour appliquer les limites.",
          "Si vous signalez un résultat de l’IA, nous recevons le motif, votre remarque, une partie du texte de l’IA, la fonction dont il provient, la langue et la version de l’application, mais aucune photo. Nous utilisons ces signalements pour corriger les erreurs et les supprimons au bout de 12 mois, ou lorsque vous supprimez votre compte.",
        ],
      },
      {
        id: "barcode",
        heading: "Codes-barres",
        body: [
          "Quand vous scannez ou saisissez un code-barres, votre téléphone envoie le numéro à [Open Food Facts](openFoodFacts), une base alimentaire publique, pour trouver le produit. Comme tout site web, elle peut voir votre adresse IP.",
          "L’image de la caméra est lue sur votre téléphone par ML Kit, un outil de Google ; nous ne l’envoyons nulle part. Selon Google, ML Kit collecte des informations sur l’appareil et l’appli, un identifiant d’installation et des données de performance à des fins de diagnostic et d’analyse d’usage. Voir [la page de Google sur ML Kit](mlkit).",
        ],
      },
      {
        id: "premium",
        heading: "Achat de Premium",
        body: [
          "Google Play encaisse le paiement et nous ne voyons jamais vos données de carte. Pour activer Premium, nous recevons et conservons le jeton d’achat, le produit, l’état de l’abonnement et la date de renouvellement ou de fin, et nous les vérifions auprès de Google.",
        ],
      },
      {
        id: "permissions",
        heading: "Autorisations sur votre téléphone",
        body: [
          {
            list: [
              "Appareil photo : pour photographier les repas et scanner les codes-barres.",
              "Notifications, vibration et démarrage avec le téléphone : pour les rappels que vous activez. Ils sont planifiés sur votre téléphone, pas envoyés par notre serveur.",
              "Internet et état du réseau : pour vous connecter, enregistrer votre journal et utiliser l’IA.",
              "Facturation Google Play : pour Premium.",
            ],
          },
          "Le paquet de l’appli mentionne aussi des autorisations d’empreinte digitale, fournies avec une bibliothèque Android. Notura n’utilise pas votre empreinte.",
        ],
      },
      {
        id: "where",
        heading: "Où sont vos données et qui les traite",
        body: [
          "Votre compte et votre journal se trouvent sur des serveurs en Irlande, dans l’Union européenne. Ces entreprises traitent des données pour que l’appli fonctionne :",
          {
            list: [
              "[Supabase](supabase) : connexion, base de données et stockage des photos.",
              "[OpenAI](openai) : demandes à l’IA.",
              "[Google](google) : connexion, paiements Google Play et lecteur de codes-barres.",
              "[Open Food Facts](openFoodFacts) : recherche de produits.",
            ],
          },
          "Elles peuvent traiter des données dans d’autres pays, dont les États-Unis. Nous communiquons aussi des données si la loi nous y oblige.",
          "Il n’y a pas de publicité dans Notura et nous n’avons intégré aucun outil publicitaire ni de mesure d’usage. Nous ne vendons pas vos données.",
        ],
      },
      {
        id: "phone",
        heading: "Ce qui reste sur votre téléphone",
        body: [
          "L’appli garde une copie de votre journal sur votre téléphone. Elle est effacée quand vous vous déconnectez, avec les copies de vos photos de repas. Les rapports PDF restent jusqu’à ce que vous les supprimiez dans l’appli ou que vous supprimiez votre compte.",
          "Les données de Notura ne sont incluses ni dans les sauvegardes Android, ni dans les transferts d’un téléphone à l’autre. Votre journal revient quand vous vous connectez.",
        ],
      },
      {
        id: "retention",
        heading: "Combien de temps nous les gardons",
        body: [
          "Nous gardons vos données tant que votre compte est ouvert. Vous pouvez supprimer à tout moment un repas, une saisie d’eau ou de poids.",
          "Quand vous supprimez votre compte, nous supprimons de notre serveur le compte, tout ce qui y est lié et vos photos. Les sauvegardes et les journaux techniques de notre hébergeur peuvent encore en contenir une partie jusqu’à ce qu’ils soient écrasés ou supprimés. Voir [comment supprimer votre compte](delete).",
        ],
      },
      {
        id: "rights",
        heading: "Vos choix et vos droits",
        body: [
          "Dans l’appli, vous pouvez corriger votre profil et vos saisies, les exporter depuis **Profil** → **Données et confidentialité** → **Exporter vos données**, et supprimer votre compte.",
          "Selon votre lieu de résidence, des lois comme le RGPD, le UK GDPR, la KVKK en Turquie ou la LGPD au Brésil peuvent vous donner le droit de consulter vos données, de les faire corriger ou supprimer, d’en recevoir une copie, d’en limiter l’usage ou de vous y opposer. Écrivez à [email](email). Vous pouvez aussi saisir l’autorité de protection des données de votre pays.",
        ],
      },
      {
        id: "age",
        heading: "Âge",
        body: ["Notura s’adresse aux personnes de 18 ans et plus ; l’appli demande votre année de naissance. Si vous pensez qu’une personne plus jeune a un compte, écrivez-nous : nous vérifierons et le supprimerons."],
      },
      {
        id: "security",
        heading: "Sécurité",
        body: ["Les connexions sont chiffrées, chaque compte n’accède qu’à ses propres données et les liens vers les photos expirent au bout d’une heure. Aucun service n’est totalement sûr. Si vous remarquez un problème, écrivez-nous."],
      },
      {
        id: "website",
        heading: "Ce site web",
        body: ["Les pages de Notura ne déposent pas de cookies et ne mesurent pas les visites. Cloudflare, qui héberge le site, traite des données de connexion ordinaires, comme votre adresse IP, pour les afficher, et ajoute un petit script qui masque notre adresse e-mail aux robots."],
      },
      {
        id: "changes",
        heading: "Modifications",
        body: ["Si l’appli se met à collecter ou à utiliser les données autrement, nous mettrons à jour cette page et la date en haut."],
      },
    ],
  },
  terms: {
    meta: {
      title: "Conditions d’utilisation de Notura",
      description: "Les règles d’utilisation de Notura : âge, santé, estimations de l’IA, formule gratuite, Premium et résiliation.",
    },
    heading: "Conditions d’utilisation",
    intro: "Voici les règles d’utilisation de Notura. En utilisant l’appli, vous les acceptez.",
    sections: [
      {
        id: "service",
        heading: "Ce qu’est Notura",
        body: ["Notura est un journal de repas, d’eau et de poids, avec des objectifs, des idées de repas et des rapports de progression. Elle est publiée par Sarper Studios."],
      },
      {
        id: "account",
        heading: "Qui peut l’utiliser",
        body: ["Vous devez avoir au moins 18 ans et vous connecter avec votre propre compte Google. Protégez ce compte : vous êtes responsable de ce qui est fait avec votre compte Notura."],
      },
      {
        id: "health",
        heading: "Pas un avis médical",
        body: [
          "Notura donne des informations générales. Ce n’est pas un dispositif médical : elle ne pose pas de diagnostic et ne soigne rien. Vos objectifs viennent de formules générales qui ignorent votre état de santé.",
          "Parlez à votre médecin ou à un diététicien avant de changer votre alimentation, surtout en cas de grossesse, de maladie comme le diabète, de traitement en cours ou d’antécédents de trouble alimentaire.",
          "Notura ne vérifie pas les allergènes. Lisez toujours l’étiquette.",
        ],
      },
      {
        id: "estimates",
        heading: "Les valeurs sont des estimations",
        body: ["L’IA peut se tromper d’aliment, de quantité ou de calories. Les données des produits viennent d’Open Food Facts, les autres valeurs de bases alimentaires et de recettes types ; elles aussi peuvent être fausses ou dépassées. Vérifiez le résultat avant de l’enregistrer."],
      },
      {
        id: "content",
        heading: "Ce que vous ajoutez reste à vous",
        body: ["Vos saisies et vos photos vous appartiennent. Vous nous autorisez à les conserver et à les traiter uniquement pour faire fonctionner l’appli pour vous. N’utilisez que des photos que vous avez le droit d’utiliser."],
      },
      {
        id: "fair-use",
        heading: "Bon usage",
        body: ["N’essayez pas d’accéder au compte d’autrui, de contourner les limites, de surcharger le service ou d’utiliser Notura à des fins illégales. Nous pouvons restreindre ou fermer un compte qui le fait."],
      },
      {
        id: "plans",
        heading: "Gratuit et Premium",
        body: [
          "La formule gratuite comprend 15 utilisations de l’IA par jour, jusqu’à 100 par mois, et deux rapports PDF par mois de 7 jours chacun.",
          "Premium comprend 30 utilisations de l’IA par jour, jusqu’à 500 par mois, des rapports PDF de 1 à 60 jours avec le journal alimentaire et des bilans de période par l’IA.",
          "Les quotas se renouvellent chaque jour et chaque mois civil, à l’heure UTC. Ce qui n’est pas utilisé n’est pas reporté.",
        ],
      },
      {
        id: "billing",
        heading: "Abonnement et paiement",
        body: [
          "Premium est un abonnement mensuel ou annuel vendu sur Google Play. Google Play affiche le prix de votre pays avant le paiement. L’abonnement se renouvelle automatiquement jusqu’à ce que vous le résiliiez.",
          "Vous pouvez le résilier à tout moment dans Google Play et garder Premium jusqu’à la fin de la période payée. Les remboursements suivent les règles de Google Play et la loi de votre lieu de résidence.",
          "Désinstaller l’appli ou supprimer votre compte Notura ne résilie pas l’abonnement. Résiliez-le d’abord dans Google Play.",
        ],
      },
      {
        id: "leaving",
        heading: "Quitter Notura",
        body: ["Vous pouvez cesser d’utiliser Notura à tout moment et [supprimer votre compte](delete)."],
      },
      {
        id: "availability",
        heading: "Disponibilité",
        body: ["Nous faisons notre possible pour que Notura fonctionne, mais nous ne pouvons pas promettre qu’elle sera toujours disponible ou sans erreur. Des fonctions peuvent changer ou disparaître."],
      },
      {
        id: "liability",
        heading: "Notre responsabilité",
        body: ["Dans la mesure permise par la loi, nous ne répondons pas des pertes dues à la confiance accordée à des estimations ou à des interruptions. Rien ici ne vous retire les droits que la loi vous donne en tant que consommateur, ni ne limite une responsabilité que la loi interdit de limiter."],
      },
      {
        id: "changes",
        heading: "Modifications et contact",
        body: ["Si ces conditions changent, nous mettrons à jour cette page et la date en haut. Pour savoir comment nous traitons vos données, lisez la [politique de confidentialité](privacy). Pour toute question, écrivez à [email](email)."],
      },
    ],
  },
  deletion: {
    meta: {
      title: "Supprimer votre compte Notura",
      description: "Comment supprimer votre compte Notura dans l’appli ou par e-mail, ce qui est supprimé et ce qui ne l’est pas.",
    },
    heading: "Supprimer votre compte Notura",
    intro: "Vous pouvez supprimer votre compte et ses données dans l’appli. Si vous n’y avez plus accès, écrivez-nous et nous le ferons pour vous.",
    sections: [
      {
        id: "in-app",
        heading: "Dans l’appli",
        body: [
          {
            steps: [
              "Ouvrez Notura et touchez **Profil**.",
              "Touchez votre nom, en haut, pour ouvrir **Compte**.",
              "Sous **Gestion du compte**, touchez **Supprimer le compte**.",
              "Touchez **Continuer**, puis **Supprimer définitivement**.",
            ],
          },
          "Votre compte est supprimé aussitôt et ne peut pas être restauré. Pour garder vos données, utilisez d’abord **Exporter vos données** dans **Profil**.",
          "Vous êtes encore en train de configurer l’appli ? L’icône de compte en haut ouvre le même écran.",
        ],
      },
      {
        id: "by-email",
        heading: "Si vous n’avez plus accès à l’appli",
        body: [
          "Écrivez à [email](email) avec l’objet « Supprimer mon compte Notura », si possible depuis l’adresse que vous utilisez pour Notura. Si vous écrivez depuis une autre adresse, indiquez-nous celle du compte.",
          "Avant toute suppression, nous vérifierons que le compte est bien le vôtre. Nous le supprimerons au plus tard 30 jours après avoir reçu votre demande. N’envoyez ni mot de passe, ni code de connexion, ni photo de repas, ni information de santé.",
        ],
      },
      {
        id: "deleted",
        heading: "Ce qui est supprimé",
        body: [
          {
            list: [
              "De notre serveur : votre compte et vos données de connexion, votre profil, vos objectifs, vos repas, vos favoris, vos saisies d’eau et de poids, vos photos de repas, les traces et compteurs de l’IA, les compteurs de rapports et les données Premium.",
              "Du téléphone sur lequel vous supprimez le compte : la copie de votre journal, les copies de vos photos de repas, les rapports PDF enregistrés et les réglages des rappels.",
            ],
          },
          "Nous ne gardons pas de copie de votre journal. Les sauvegardes et les journaux techniques de notre hébergeur peuvent encore contenir certaines données, comme l’identifiant de votre compte, jusqu’à ce qu’ils soient écrasés ou supprimés.",
        ],
      },
      {
        id: "not-deleted",
        heading: "Ce que vous devez retirer vous-même",
        body: [
          {
            list: [
              "Un abonnement Premium : résiliez-le dans Google Play, sous **Paiements et abonnements**, sinon il continuera de se renouveler. Google Play conserve son propre historique d’achats.",
              "Les fichiers que vous avez exportés ou partagés.",
            ],
          },
          "Votre compte Google lui-même n’est pas touché.",
        ],
      },
      {
        id: "without-account",
        heading: "Ne supprimer qu’une partie de vos données",
        body: ["Pas besoin de fermer votre compte pour cela. Dans l’appli, vous pouvez supprimer un par un vos repas, vos saisies d’eau et de poids et vos rapports PDF enregistrés. Supprimer un repas supprime aussi sa photo de notre serveur."],
      },
    ],
    mailSubject: "Supprimer mon compte Notura",
    mailButton: "Écrivez-nous",
  },
};
