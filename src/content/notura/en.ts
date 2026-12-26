import type { NoturaCopy } from "./types";

export const en: NoturaCopy = {
  ui: {
    skip: "Skip to content",
    language: "Language",
    menu: "Notura",
    footer: "Notura pages",
    nav: { how: "How it works", explore: "Meal ideas", plans: "Free and Premium", privacy: "Privacy" },
    privacy: "Privacy policy",
    terms: "Terms of use",
    deleteAccount: "Delete account",
    studio: "All Sarper Studios apps",
    updated: "Last updated: 26 December 2026",
    contents: "On this page",
    tagline: "A calorie counter and food diary for Android.",
  },
  home: {
    meta: {
      title: "Notura: photo calorie counter and food diary for Android",
      description:
        "Snap your plate, type what you ate or scan a barcode. Notura estimates calories, protein, carbs and fat. Coming soon to Google Play.",
    },
    hero: {
      question: "What did you eat?",
      lead: "Notura is a calorie counter and food diary for Android, made by Sarper Studios. Take a photo of your plate or describe it in your own words. The AI estimates the calories, protein, carbs and fat; you check the result and add it to your day.",
      soon: "Coming soon to Google Play",
      how: "See how it works",
    },
    shots: {
      today: "Notura’s Today screen: calories left, protein, carbs and fat, then breakfast and lunch with their photos",
      explore: "Notura’s Explore screen: a dinner idea with its photo, calories and protein",
      progress: "Notura’s Progress screen: calories over the last seven days and the daily average",
      account: "Notura’s Account screen, with Delete account at the bottom",
      note: "Screens from the app with sample data. The meal pictures were made with AI.",
    },
    ways: {
      heading: "Answer however suits you.",
      intro: "Every meal is different, so there’s more than one way in.",
      items: [
        { name: "Take a photo", text: "Photograph your plate or pick a picture you already have. The AI names the foods and estimates how much there is." },
        { name: "Say it in words", text: "“A bowl of oats and a banana” is enough. Write it the way you’d say it." },
        { name: "Scan the barcode", text: "For packaged food. The product details come from Open Food Facts, a public database." },
        { name: "Search", text: "Look the food up in your language and choose the portion." },
        { name: "Pick from your foods", text: "Favourites, recent meals and the things you eat often are one tap away." },
        { name: "Type the numbers", text: "Got the label in front of you? Enter the values yourself." },
      ],
      after: "With photos and text you see the result first. Change an amount or remove a food, then add it to your day.",
    },
    explore: {
      heading: "What could I eat now?",
      intro: "Explore suggests meals that fit what’s left of your day. It starts with food people cook where you live and has more than 300 meals, each with its calories and protein.",
      more: "Want something more personal? Ask the AI for ideas based on what’s left today.",
      protein: (grams) => `${grams} g protein`,
      note: "Values are for one standard portion in the app. The meal pictures were made with AI.",
    },
    progress: {
      heading: "See how your week went.",
      intro: "Daily, weekly and monthly views put your entries next to your goals. A day you didn’t log stays empty; it never counts as zero.",
      items: [
        { name: "Water and weight", text: "Log both in the same place and watch the trend." },
        { name: "Reminders", text: "For meals, water or weighing in, on the days and times you choose." },
        { name: "PDF report", text: "Turn a period into a document you can keep or show to your dietitian." },
      ],
    },
    estimate: {
      heading: "An estimate is an estimate.",
      body: [
        "A photo can’t show how much oil went into the pan. The AI can mistake a food, a portion or a calorie value, so look at the result before you save it.",
        "Notura is a diary, not a doctor. It doesn’t give medical advice. If you have a health condition, are pregnant or have had an eating disorder, talk to a doctor or dietitian first.",
      ],
    },
    plans: {
      heading: "Free, with Premium if you want more.",
      intro: "The diary, water, weight, reminders and meal ideas are free.",
      feature: "Feature",
      free: "Free",
      premium: "Premium",
      rows: [
        { feature: "Meals, water, weight and reminders", free: "yes", premium: "yes" },
        { feature: "Meal ideas in Explore", free: "yes", premium: "yes" },
        { feature: "AI uses", free: "15 a day, 100 a month", premium: "30 a day, 500 a month" },
        { feature: "PDF reports", free: "2 a month, 7 days each", premium: "1 to 60 days, no monthly limit" },
        { feature: "Food diary in the report", free: "no", premium: "yes" },
        { feature: "AI review of a period", free: "no", premium: "yes" },
      ],
      included: "Included",
      notIncluded: "Not included",
      notes: [
        "Photo, text, AI meal ideas and meal feedback share the same AI allowance.",
        "Premium is a monthly or yearly subscription. Prices differ by country; Google Play shows yours before you buy.",
      ],
    },
    data: {
      heading: "Your diary is yours.",
      intro: "The short version. The privacy policy has the rest.",
      items: [
        { name: "No ads", text: "There are no ads in Notura and we don’t sell your data." },
        { name: "AI only when you ask", text: "A photo or text goes to the AI when you send it for analysis. Your name and email don’t go with it." },
        { name: "Take it with you", text: "Export your records as a file whenever you like." },
        { name: "Delete it", text: "Delete your account in the app and everything in it goes from our server too." },
      ],
    },
    questions: {
      heading: "Common questions",
      items: [
        { name: "Can you count calories from a photo?", text: "Yes, as an estimate. You take a photo of your plate, and Notura’s AI names the foods and estimates their amounts and calories. You can change an amount or remove a food before you save." },
        { name: "How accurate is it?", text: "It’s an estimate. Oil, sauces and portion sizes that a photo doesn’t show change the result. For packaged food, go by the label: barcode details come from a public database and can be out of date." },
        { name: "Is Notura free?", text: "The diary, barcode scanner, water and weight tracking are free. On the free plan you can use the AI 15 times a day, up to 100 times a month. Premium raises those limits." },
        { name: "Is there an iPhone app?", text: "No. Notura is only for Android." },
      ],
    },
    facts: {
      heading: "Good to know",
      rows: [
        { label: "Phone", value: "Android" },
        { label: "Availability", value: "Coming soon to Google Play" },
        { label: "Sign-in", value: "With a Google account" },
        { label: "Internet", value: "Needed to save meals and use AI" },
        { label: "Age", value: "18 and over" },
        { label: "Languages", value: "English, Turkish, German, Spanish, French, Italian, Brazilian Portuguese" },
        { label: "Publisher", value: "Sarper Studios" },
        { label: "Contact", value: "[email](email)" },
      ],
    },
  },
  privacy: {
    meta: {
      title: "Notura privacy policy",
      description: "What Notura collects, what the AI receives, where your data is kept and how to delete it.",
    },
    heading: "Privacy policy",
    intro:
      "Notura is a meal, water and weight diary for Android. This page explains what the app collects, why, who processes it and how you can delete it. It covers version 1 of Notura.",
    glance: {
      heading: "At a glance",
      what: "What",
      where: "Where it goes",
      rows: [
        { what: "Name, email and profile picture address from Google", where: "Our server" },
        { what: "IP address and device information", where: "Our server" },
        { what: "Profile, goals, meals, water and weight", where: "Your phone and our server" },
        { what: "Meal photos you save", where: "Your phone and private storage on our server" },
        { what: "Photo or text you send for analysis", where: "OpenAI, through our server" },
        { what: "Barcode number", where: "Open Food Facts" },
        { what: "Reminders and saved PDF reports", where: "Only your phone" },
        { what: "Card details", where: "Google Play; we never see them" },
      ],
    },
    sections: [
      {
        id: "responsible",
        heading: "Who is responsible",
        body: ["Notura is published by Sarper Studios. For any question or request about your data, write to [email](email)."],
      },
      {
        id: "sign-in",
        heading: "Signing in with Google",
        body: [
          "You sign in with your Google account. Google gives us your email address, your name, the address of your profile picture and an identifier for your account. We use them to create your Notura account and to recognise you when you come back.",
          "When you sign in, our server saves your IP address and technical information about your app or device in the session record. This keeps you signed in and helps protect your account. These records are deleted with your account.",
          "We don’t receive your Google password, and we can’t see your Gmail, contacts or files.",
        ],
      },
      {
        id: "diary",
        heading: "What you enter",
        body: [
          {
            list: [
              "Profile: gender, birth year, height and activity level.",
              "Goals: goal type, target weight, weekly pace, and your calorie, nutrient and water targets. We also keep your earlier calorie targets.",
              "Meals: name, amount, calories, protein, carbs, fat, time and how you added them. For packaged food, the barcode too.",
              "Water and weight entries, and the foods you mark as favourites.",
              "Settings: your language and units.",
            ],
          },
          "Some of this says something about your health. We use it to run the app for you: to calculate your goals, show your diary and progress, and bring your records back when you sign in on another phone.",
        ],
      },
      {
        id: "photos",
        heading: "Meal photos",
        body: [
          "You can take a photo or choose one from your gallery. The app makes it smaller before sending it for analysis.",
          "If you add the meal to your diary, the photo is saved with it: one copy on your phone and one in private storage on our server that only your account can open. Deleting the meal also deletes the copy on our server. The copy on your phone is cleared the next time you open the app, or a day later if the photo is new.",
          "Please keep people and documents out of the picture.",
        ],
      },
      {
        id: "ai",
        heading: "What the AI receives",
        body: [
          "AI works only when you ask for it. The request goes through our server to OpenAI, which processes it for us. What is sent depends on the feature:",
          {
            list: [
              "Photo: the photo and your app language.",
              "Text: what you wrote and your app language.",
              "Meal ideas: the meal, the calories and nutrients left for the day, up to eight foods you ate recently, ideas already shown and the country your phone is set to.",
              "Meal feedback: the meal’s name, time, contents and values, your targets and your goal type, and the average calories, protein and fat of that meal over the last two weeks.",
              "Day feedback: the names, times, contents and values of the day’s meals, the day’s water, your targets and your goal type, and averages of your last seven days without food names.",
              "Period review (Premium): averages for the period and for each week, how your calories split between meals, your targets, water, weight at the start, by week and at the end, and your goal type. No food names.",
            ],
          },
          "We don’t add your name, email address or account identifier to these requests. What you write or photograph can still contain personal information, so leave out anything you don’t want to send.",
          "OpenAI says that it doesn’t use data sent this way to train its models by default, and that it keeps logs for up to 30 days to detect abuse, or longer if the law requires it. See [OpenAI’s data page](openaiData).",
          "Our server keeps the answer and a technical record of the request (type, time, model, size, any error and a one-way fingerprint), so that a repeated request isn’t counted twice. It doesn’t store the photo or text there. This record expires after 30 minutes and is removed the next time you use AI or when you delete your account. We also count how often you use AI, to apply the limits.",
          "If you report an AI result, we receive your reason, your note, part of the AI text, the feature it came from, your app language and the app version, but no photo. We use reports to fix mistakes and delete them after 12 months, or when you delete your account.",
        ],
      },
      {
        id: "barcode",
        heading: "Barcodes",
        body: [
          "When you scan or type a barcode, your phone sends the number to [Open Food Facts](openFoodFacts), a public food database, to find the product. Like any website, it can see your IP address.",
          "The camera image is read on your phone by Google’s ML Kit; we don’t send it anywhere. According to Google, ML Kit collects device and app information, an installation identifier and performance data for diagnostics and usage analytics. See [Google’s ML Kit page](mlkit).",
        ],
      },
      {
        id: "premium",
        heading: "Premium purchases",
        body: [
          "Google Play takes the payment, and we never see your card details. To open Premium we receive and store the purchase token, the product, the subscription status and the renewal or end date, and we check them with Google.",
        ],
      },
      {
        id: "permissions",
        heading: "Permissions on your phone",
        body: [
          {
            list: [
              "Camera: to photograph meals and scan barcodes.",
              "Notifications, vibration and starting with the phone: for the reminders you switch on. They are planned on your phone, not sent from our server.",
              "Internet and network state: to sign in, save your diary and use AI.",
              "Google Play billing: for Premium.",
            ],
          },
          "The app package also lists fingerprint permissions that come with an Android library. Notura doesn’t use your fingerprint.",
        ],
      },
      {
        id: "where",
        heading: "Where your data is kept and who processes it",
        body: [
          "Your account and diary are on servers in Ireland, in the European Union. These companies process data so that the app can work:",
          {
            list: [
              "[Supabase](supabase): sign-in, database and photo storage.",
              "[OpenAI](openai): AI requests.",
              "[Google](google): sign-in, Google Play payments and the barcode reader.",
              "[Open Food Facts](openFoodFacts): product lookup.",
            ],
          },
          "They may process data in other countries, including the United States. We also share data if the law requires us to.",
          "There are no ads in Notura, and we haven’t added any advertising or usage analytics tool. We don’t sell your data.",
        ],
      },
      {
        id: "phone",
        heading: "What stays on your phone",
        body: [
          "The app keeps a copy of your diary on your phone. Signing out clears it, along with the copies of your meal photos. PDF reports stay until you delete them in the app or delete your account.",
          "Notura’s data isn’t included in Android backups or in transfers from one phone to another. Your diary comes back when you sign in.",
        ],
      },
      {
        id: "retention",
        heading: "How long we keep it",
        body: [
          "We keep your data while your account is open. You can delete single meals, water and weight entries at any time.",
          "When you delete your account, we delete the account, everything linked to it and your photos from our server. Our hosting provider’s backups and technical logs can still contain some of it until they are overwritten or deleted. See [how to delete your account](delete).",
        ],
      },
      {
        id: "rights",
        heading: "Your choices and rights",
        body: [
          "In the app you can correct your profile and entries, export your records under **Profile** → **Data and privacy** → **Export your data**, and delete your account.",
          "Depending on where you live, laws such as the GDPR, the UK GDPR, the KVKK in Türkiye or the LGPD in Brazil may give you the right to see your data, have it corrected or deleted, receive a copy, or restrict or object to its use. Write to [email](email). You can also complain to your data protection authority.",
        ],
      },
      {
        id: "age",
        heading: "Age",
        body: ["Notura is for people aged 18 and over; the app asks for your birth year. If you think someone younger has an account, write to us and we’ll look into it and delete it."],
      },
      {
        id: "security",
        heading: "Security",
        body: ["Connections are encrypted, each account can reach only its own records, and links to photos expire after an hour. No service is completely safe. If you notice a problem, please write to us."],
      },
      {
        id: "website",
        heading: "This website",
        body: ["Notura’s web pages set no cookies and don’t measure visits. Our web host, Cloudflare, processes ordinary connection data such as your IP address to deliver them, and adds a small script that hides our email address from bots."],
      },
      {
        id: "changes",
        heading: "Changes",
        body: ["If the app starts to collect or use data differently, we’ll update this page and the date at the top."],
      },
    ],
  },
  terms: {
    meta: {
      title: "Notura terms of use",
      description: "The rules for using Notura: age, health information, AI estimates, the free plan, Premium and cancellation.",
    },
    heading: "Terms of use",
    intro: "These are the rules for using Notura. By using the app, you accept them.",
    sections: [
      {
        id: "service",
        heading: "What Notura is",
        body: ["Notura is a diary for meals, water and weight, with goals, meal ideas and progress reports. It is published by Sarper Studios."],
      },
      {
        id: "account",
        heading: "Who can use it",
        body: ["You must be 18 or over and sign in with your own Google account. Keep that account safe: you are responsible for what is done with your Notura account."],
      },
      {
        id: "health",
        heading: "Not medical advice",
        body: [
          "Notura gives general information. It is not a medical device and doesn’t diagnose or treat anything. Your goals come from general formulas that don’t know your state of health.",
          "Talk to a doctor or dietitian before you change how you eat, above all if you are pregnant, have a condition such as diabetes, take medicine or have had an eating disorder.",
          "Notura doesn’t check for allergens. Always read the label.",
        ],
      },
      {
        id: "estimates",
        heading: "Values are estimates",
        body: ["The AI can mistake a food, an amount or a calorie value. Product details come from Open Food Facts, other values from food databases and typical recipes, and these can be wrong or out of date too. Check the result before you save it."],
      },
      {
        id: "content",
        heading: "What you add stays yours",
        body: ["Your entries and photos belong to you. You allow us to store and process them only to run the app for you. Use only photos you have the right to use."],
      },
      {
        id: "fair-use",
        heading: "Fair use",
        body: ["Don’t try to get into other people’s accounts, get around the limits, overload the service or use Notura for anything unlawful. We may restrict or close an account that does."],
      },
      {
        id: "plans",
        heading: "Free and Premium",
        body: [
          "The free plan includes 15 AI uses a day, up to 100 a month, and two PDF reports a month covering 7 days each.",
          "Premium includes 30 AI uses a day, up to 500 a month, PDF reports of 1 to 60 days with the food diary, and AI reviews of a period.",
          "Allowances renew by the day and the calendar month in UTC. Unused ones don’t carry over.",
        ],
      },
      {
        id: "billing",
        heading: "Subscription and payment",
        body: [
          "Premium is a monthly or yearly subscription sold through Google Play. Google Play shows the price in your country before you pay. The subscription renews automatically until you cancel it.",
          "You can cancel in Google Play at any time and keep Premium until the end of the period you paid for. Refunds follow Google Play’s rules and the law where you live.",
          "Uninstalling the app or deleting your Notura account doesn’t cancel the subscription. Cancel it in Google Play first.",
        ],
      },
      {
        id: "leaving",
        heading: "Leaving Notura",
        body: ["You can stop using Notura at any time and [delete your account](delete)."],
      },
      {
        id: "availability",
        heading: "Availability",
        body: ["We work to keep Notura running, but we can’t promise that it will always be available or free of errors. Features can change or end."],
      },
      {
        id: "liability",
        heading: "Our responsibility",
        body: ["As far as the law allows, we are not liable for losses caused by relying on estimates or by interruptions. Nothing here takes away rights the law gives you as a consumer, or limits liability that can’t be limited by law."],
      },
      {
        id: "changes",
        heading: "Changes and contact",
        body: ["If these terms change, we’ll update this page and the date at the top. For how we handle your data, see the [privacy policy](privacy). For questions, write to [email](email)."],
      },
    ],
  },
  deletion: {
    meta: {
      title: "Delete your Notura account",
      description: "How to delete your Notura account in the app or by email, what is deleted and what isn’t.",
    },
    heading: "Delete your Notura account",
    intro: "You can delete your account and its data in the app. If you can’t get into the app, write to us and we’ll do it for you.",
    sections: [
      {
        id: "in-app",
        heading: "In the app",
        body: [
          {
            steps: [
              "Open Notura and tap **Profile**.",
              "Tap your name at the top to open **Account**.",
              "Under **Account management**, tap **Delete account**.",
              "Tap **Continue**, then **Delete permanently**.",
            ],
          },
          "Your account is deleted straight away and can’t be restored. If you want to keep your records, use **Export your data** in **Profile** first.",
          "Still setting up? The account icon at the top of the setup screens opens the same page.",
        ],
      },
      {
        id: "by-email",
        heading: "If you can’t open the app",
        body: [
          "Write to [email](email) with the subject “Delete my Notura account”, if possible from the email address you use for Notura. If you write from another address, tell us which one the account uses.",
          "Before deleting anything we’ll check that the account is yours. We’ll delete it within 30 days of receiving your request. Don’t send passwords, sign-in codes, meal photos or health information.",
        ],
      },
      {
        id: "deleted",
        heading: "What is deleted",
        body: [
          {
            list: [
              "From our server: your account and sign-in record, profile, goals, meals, favourites, water and weight entries, meal photos, AI records and counters, report counters and the Premium record.",
              "From the phone you delete it on: the copy of your diary, copies of your meal photos, saved PDF reports and reminder settings.",
            ],
          },
          "We don’t keep a copy of your diary. Our hosting provider’s backups and technical logs can still contain some data, such as your account identifier, until they are overwritten or deleted.",
        ],
      },
      {
        id: "not-deleted",
        heading: "What you need to remove yourself",
        body: [
          {
            list: [
              "A Premium subscription: cancel it in Google Play under **Payments & subscriptions**, or it will keep renewing. Google Play keeps its own purchase history.",
              "Files you exported or shared.",
            ],
          },
          "Your Google account itself isn’t affected.",
        ],
      },
      {
        id: "without-account",
        heading: "Deleting only some of your data",
        body: ["You don’t have to close your account for this. In the app you can delete single meals, water and weight entries and saved PDF reports. Deleting a meal also deletes its photo from our server."],
      },
    ],
    mailSubject: "Delete my Notura account",
    mailButton: "Write to us",
  },
};
