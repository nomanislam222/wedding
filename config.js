/* =====================================================================
   WEDDING WEBSITE — EDIT YOUR DETAILS HERE
   ---------------------------------------------------------------------
   • Change only the text inside the quotes "  ".
   • en = English,  bn = বাংলা
   • Times are Bangladesh time, written as  "YYYY-MM-DDTHH:MM"
     (24-hour clock: 13:00 = 1 PM, 16:00 = 4 PM).
   • After editing, press "Commit changes". The website updates at the
     SAME link in about 1–2 minutes:  https://nomanislam222.github.io/wedding/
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

  /* The countdown counts to the next event that has not started yet. */
  events: [
    {
      title:   { en: "Wedding Ceremony", bn: "শুভ বিবাহ" },
      start:   "2027-01-02T13:00",
      end:     "2027-01-02T16:00",
      venue:   { en: "Victoria Convention Hall", bn: "ভিক্টোরিয়া কনভেনশন হল" },
      address: { en: "Terokhadia Cityhut Road, Rajshahi", bn: "তেরখাদিয়া সিটিহাট রোড, রাজশাহী" },
      mapSearch: "Victoria Convention Hall, Rajshahi",
      mapLink: "",          // optional: paste an exact Google Maps pin link here
      picture: "hall"       // "hall" or "home"
    },
    {
      title:   { en: "Walima Reception (Bou-Bhat)", bn: "বৌভাত (ওয়ালিমা)" },
      start:   "2027-01-04T13:00",
      end:     "2027-01-04T15:00",
      venue:   { en: "Groom's Family Residence", bn: "নিজস্ব বাসভবন" },
      address: { en: "Noligram, Godagari, Rajshahi", bn: "নলীগ্রাম, গোদাগাড়ী, রাজশাহী" },
      mapSearch: "Godagari, Rajshahi",
      mapLink: "",
      picture: "home"
    }
  ],

  /* RSVP phone numbers (Bangladesh numbers, 11 digits). */
  rsvp: ["01740654911", "01706129252"],

  quote: {
    en: "As we begin this new chapter of our lives, nothing would mean more to us than having you beside us. Your presence is the most precious gift, and your prayers our greatest blessing.",
    bn: "জীবনের এই নতুন অধ্যায়ের শুরুতে আপনাদের পাশে পাওয়াই আমাদের সবচেয়ে বড় চাওয়া। আপনার উপস্থিতিই সবচেয়ে মূল্যবান উপহার, আর আপনার দোয়াই আমাদের সবচেয়ে বড় আশীর্বাদ।"
  },

  families: {
    en: "The families of Md. Asaduzzaman & MD Tariqul Islam",
    bn: "মোঃ আসাদুজ্জামান ও মোঃ তরিকুল ইসলাম-এর পরিবার"
  },

  /* Invitation card pictures shown on the site (files in the assets folder). */
  cards: ["assets/card-invitation.jpg", "assets/card-wedding.jpg", "assets/card-bouvat.jpg"],

  /* Language the site opens in: "en" or "bn". */
  defaultLanguage: "en",

  /* Optional background music: upload an .mp3 to the assets folder and write
     its name here, e.g. "assets/music.mp3". Leave "" for no music. */
  music: ""
};
