/* =====================================================================
   WEDDING WEBSITE — EDIT YOUR DETAILS HERE
   ---------------------------------------------------------------------
   • Change only the text inside the quotes "  ".
   • en = English,  bn = বাংলা
   • Dates are written "YYYY-MM-DD". Times are Bangladesh time, 24-hour
     clock: "13:00" = 1 PM, "16:00" = 4 PM. Leave a time "" if not fixed yet.
   • After editing, press "Commit changes". The website updates at the
     SAME link in about 1–2 minutes:  https://nomanislam222.github.io/wedding/
   • Personal invitation link for a guest (their name shows on the site):
     https://nomanislam222.github.io/wedding/?to=Karim-Uncle
     (or open  https://nomanislam222.github.io/wedding/make.html  to make one)
   ===================================================================== */

window.WEDDING = {

  bride: {
    name:    { en: "Mst. Asifa Aktar", bn: "মোসাঃ আসিফা আক্তার" },
    short:   { en: "Asifa",            bn: "আসিফা" },
    parents: { en: "Md. Asaduzzaman & Sharifa Khatun", bn: "মোঃ আসাদুজ্জামান ও শরিফা খাতুন" }
  },

  groom: {
    name:    { en: "MD Noman Islam", bn: "মোঃ নোমান ইসলাম" },
    short:   { en: "Noman",          bn: "নোমান" },
    parents: { en: "MD Tariqul Islam & Most Nazmin Khatun", bn: "মোঃ তরিকুল ইসলাম ও মোসাঃ নাজমিন খাতুন" }
  },

  /* ---------------- THE THREE DAYS ----------------
     dress = the colour code guests are invited to wear (name + colour). */
  events: [
    {
      short:   { en: "Wedding", bn: "বিবাহ" },
      title:   { en: "The Wedding Day", bn: "শুভ বিবাহ" },
      date:    "2027-01-01",
      start:   "",            // e.g. "15:00"  (empty = time to be announced)
      end:     "",
      venue:   { en: "", bn: "" },     // empty = "to be announced"
      address: { en: "", bn: "" },
      mapSearch: "",
      mapLink: "",
      picture: "rings",
      dress: [
        { name: { en: "Off-white", bn: "অফ-হোয়াইট" }, color: "#f4eee0" },
        { name: { en: "Red",       bn: "লাল" },        color: "#b3172e" }
      ]
    },
    {
      short:   { en: "Reception I", bn: "সংবর্ধনা ১" },
      title:   { en: "First Reception", bn: "প্রথম সংবর্ধনা" },
      date:    "2027-01-02",
      start:   "13:00",
      end:     "16:00",
      venue:   { en: "Victoria Convention Hall", bn: "ভিক্টোরিয়া কনভেনশন হল" },
      address: { en: "Terokhadia Cityhut Road, Rajshahi", bn: "তেরখাদিয়া সিটিহাট রোড, রাজশাহী" },
      mapSearch: "Victoria Convention Hall, Rajshahi",
      mapLink: "",
      picture: "hall",
      dress: [
        { name: { en: "Sea green / Blue", bn: "সি-গ্রিন / নীল" }, color: "#2a8f86" },
        { name: { en: "Ice blue",         bn: "আইস ব্লু" },       color: "#cfe8f1" }
      ]
    },
    {
      short:   { en: "Reception II", bn: "সংবর্ধনা ২" },
      title:   { en: "Second Reception · At Our Home", bn: "দ্বিতীয় সংবর্ধনা · নিজ বাসভবনে" },
      date:    "2027-01-04",
      start:   "13:00",
      end:     "15:00",
      venue:   { en: "Our Family Residence", bn: "নিজস্ব বাসভবন" },
      address: { en: "Noligram, Godagari, Rajshahi", bn: "নলীগ্রাম, গোদাগাড়ী, রাজশাহী" },
      mapSearch: "Godagari, Rajshahi",
      mapLink: "",          // paste your exact Google Maps pin link here
      picture: "home",
      dress: [
        { name: { en: "Sky blue", bn: "আকাশি নীল" }, color: "#8ccbee" },
        { name: { en: "White",    bn: "সাদা" },      color: "#ffffff" }
      ]
    }
  ],

  /* ---------------- HOW WE MET ---------------- */
  story: [
    {
      icon: "home",
      title: { en: "The Visit", bn: "দেখতে যাওয়া" },
      text:  { en: "My whole family and I went to meet Asifa and her family. It was an arranged marriage — a warm family visit, full of hope and du'a.",
               bn: "আমি ও আমার পরিবারের সবাই মিলে পারিবারিকভাবে আসিফাকে দেখতে গিয়েছিলাম। এটি ছিল একটি অ্যারেঞ্জড ম্যারেজ—আশা আর দোয়ায় ভরা এক পারিবারিক সাক্ষাৎ।" }
    },
    {
      icon: "cake",
      title: { en: "A Beautiful Coincidence", bn: "এক সুন্দর কাকতালীয় দিন" },
      text:  { en: "As Allah would have it, that very day was her birthday. We came to see her, and became part of her celebration. We took it as a sign of barakah.",
               bn: "আল্লাহর ইচ্ছায় সেই দিনটিই ছিল তার জন্মদিন। আমরা গিয়েছিলাম তাকে দেখতে—আর হয়ে গেলাম তার জন্মদিনের আনন্দের অংশ। আমরা একে বরকতের নিদর্শন হিসেবেই দেখি।" }
    },
    {
      icon: "chat",
      title: { en: "Getting to Know Each Other", bn: "কথা বলা শুরু" },
      text:  { en: "In the days that followed we started talking, and slowly two families became one.",
               bn: "এরপর আমাদের কথা হতে থাকে, আর ধীরে ধীরে দুটি পরিবার এক হয়ে যায়।" }
    },
    {
      icon: "rings",
      title: { en: "1 January 2027", bn: "১ জানুয়ারি ২০২৭" },
      text:  { en: "On the first day of the new year, we begin the first day of our married life. Alhamdulillah.",
               bn: "বছরের প্রথম দিনে শুরু হচ্ছে আমাদের দাম্পত্য জীবনের প্রথম দিন। আলহামদুলিল্লাহ।" }
    }
  ],

  note: {
    en: "I made this little website myself, for every one of you. Ours is a story arranged by our families and written by Allah. All we ask of you is your du'a — that He blesses this new beginning and keeps us together in goodness.",
    bn: "এই ছোট্ট ওয়েবসাইটটি আমি নিজ হাতে বানিয়েছি, আপনাদের প্রত্যেকের জন্য। আমাদের গল্পটি পরিবারের আয়োজনে, আল্লাহর লিখে রাখা। আপনাদের কাছে আমাদের একটাই চাওয়া—দোয়া, যেন আল্লাহ এই নতুন শুরুকে বরকতময় করেন এবং আমাদের কল্যাণের সাথে একসাথে রাখেন।"
  },

  /* ---------------- TO OUR GUESTS ---------------- */
  guestMessage: {
    en: "A wedding is not made beautiful by its venue or its decorations — it is made beautiful by the people who come with love in their hearts. You are one of those people. Your presence will honour us, your smile will brighten our day, and your du'a is the most precious gift we could ever receive. Thank you, from the bottom of our hearts, for being part of our story.",
    bn: "একটি বিয়ে সুন্দর হয় তার আয়োজনে বা সাজসজ্জায় নয়—সুন্দর হয় ভালোবাসা নিয়ে আসা মানুষগুলোর উপস্থিতিতে। আপনি সেই মানুষদেরই একজন। আপনার উপস্থিতি আমাদের সম্মানিত করবে, আপনার হাসি আমাদের দিনটিকে আলোকিত করবে, আর আপনার দোয়াই আমাদের জন্য সবচেয়ে মূল্যবান উপহার। আমাদের গল্পের অংশ হওয়ার জন্য হৃদয়ের গভীর থেকে কৃতজ্ঞতা।"
  },

  /* ---------------- QUR'AN & HADITH ----------------
     "meaning" lines are plain-language renderings of the meaning. */
  verses: [
    {
      arabic: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
      meaning: { en: "And among His signs is that He created for you spouses from among yourselves, so that you may find peace in them; and He placed between you love and mercy.",
                 bn: "আর তাঁর নিদর্শনসমূহের মধ্যে একটি হলো—তিনি তোমাদের জন্য তোমাদের মধ্য থেকেই জীবনসঙ্গী সৃষ্টি করেছেন, যাতে তোমরা তাদের কাছে প্রশান্তি পাও; এবং তিনি তোমাদের মাঝে ভালোবাসা ও দয়া সৃষ্টি করেছেন।" },
      source:  { en: "Surah Ar-Rum · 30:21", bn: "সূরা আর-রূম · ৩০:২১" }
    },
    {
      arabic: "وَخَلَقْنَاكُمْ أَزْوَاجًا",
      meaning: { en: "And We created you in pairs.", bn: "আর আমি তোমাদের সৃষ্টি করেছি জোড়ায় জোড়ায়।" },
      source:  { en: "Surah An-Naba · 78:8", bn: "সূরা আন-নাবা · ৭৮:৮" }
    }
  ],

  guestHadith: {
    arabic: "مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيُكْرِمْ ضَيْفَهُ",
    meaning: { en: "Whoever believes in Allah and the Last Day, let him honour his guest.",
               bn: "যে ব্যক্তি আল্লাহ ও পরকালের প্রতি ঈমান রাখে, সে যেন তার অতিথিকে সম্মান করে।" },
    source:  { en: "Sahih al-Bukhari 6018 · Sahih Muslim 47", bn: "সহীহ বুখারি ৬০১৮ · সহীহ মুসলিম ৪৭" }
  },

  dua: {
    arabic: "بَارَكَ اللَّهُ لَكُمَا، وَبَارَكَ عَلَيْكُمَا، وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
    meaning: { en: "May Allah bless you both, shower His blessings upon you, and join you together in goodness.",
               bn: "আল্লাহ তোমাদের দুজনকে বরকত দান করুন, তোমাদের উপর বরকত বর্ষণ করুন এবং কল্যাণের সাথে তোমাদের একত্রে রাখুন।" },
    source:  { en: "The Prophet's ﷺ du'a for newlyweds · Abu Dawud 2130, Tirmidhi 1091",
               bn: "নবদম্পতির জন্য রাসূলুল্লাহ ﷺ-এর দোয়া · আবু দাউদ ২১৩০, তিরমিজি ১০৯১" }
  },

  /* WhatsApp number that receives guests' du'a messages. */
  duaWhatsApp: "01706129252",

  /* RSVP phone numbers (Bangladesh numbers, 11 digits). */
  rsvp: ["01740654911", "01706129252"],

  families: {
    en: "The families of Md. Asaduzzaman & MD Tariqul Islam",
    bn: "মোঃ আসাদুজ্জামান ও মোঃ তরিকুল ইসলাম-এর পরিবার"
  },

  /* Printed invitation cards shown on the site (files in the assets folder). */
  cards: ["assets/card-invitation.jpg", "assets/card-wedding.jpg", "assets/card-bouvat.jpg"],

  /* Language the site opens in: "en" or "bn". */
  defaultLanguage: "en",

  /* Optional background music: upload an .mp3 to the assets folder and write
     its name here, e.g. "assets/music.mp3". Leave "" for no music. */
  music: ""
};
