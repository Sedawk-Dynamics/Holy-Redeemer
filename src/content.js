export const origin = "https://theholyredeemer.org";
export const oldSite = "https://hrf.theholyredeemer.com";
export const email = "hrfinfo@theholyredeemer.org";
export const enquire = (subject, body = "") =>
  "mailto:" +
  email +
  "?subject=" +
  encodeURIComponent(subject) +
  "&body=" +
  encodeURIComponent(body);
const zohoBilling =
  "https://billing.zohosecure.in/subscribe/d203f1fbda51b58d486c1f55cedccb8023ace53fdbde860edbde1ccf1c7a189d";
// Working services that stay on their current systems (DBTS and Zoho) when
// theholyredeemer.org becomes the main entrance. Apps, QR codes and printed
// material point at these exact URLs, so keep them unchanged at switchover.
// scripts/check-links.mjs tests every entry.
export const services = {
  tv: origin + "/tv",
  voice: origin + "/listen/",
  radio: origin + "/listen/radio",
  podcasts: origin + "/listen/podcast",
  prayer: origin + "/prayer/",
  store: origin + "/store/",
  subscription: origin + "/liguorian-subscription",
  magazine: origin + "/files/liguorian-international-2026-06-07.pdf",
  newsletter: origin + "/files/hrf-newsletter-2026-09.pdf",
  privacy: origin + "/privacy-policy",
  terms: origin + "/terms-and-conditions",
  refunds: origin + "/refund-policy",
  massIntention: oldSite + "/mass-intention",
  // Not linked from the new pages, but apps and existing links rely on them.
  signIn: origin + "/login",
  signUp: origin + "/signup",
  mobileSignIn: origin + "/mobile-login",
  newUser: origin + "/new-user",
  tvApproval: origin + "/authorize-tv-login",
  magazinePage: origin + "/liguorian-magazine",
  magazinePublicationPage: origin + "/publications/liguorian-magazine",
  oneTimeGifts:
    "https://forms.zohopublic.in/info381/form/ContributionsHRF/formperma/PSxMQg0nAwy8EaaVqHGwFAv5IXta2-O9WcN7J7LASjo",
  // Monthly plans DON200 to DON10000, used by the legacy /donate200 links.
  monthlyCheckout: (amount) => zohoBilling + "/DON" + amount,
};
export const monthlyPlans = [200, 500, 1000, 2000, 5000, 10000];
export const newsletter = services.newsletter;
export const social = {
  YouTube: "https://www.youtube.com/@theHolyRedeemer",
  Instagram: "https://www.instagram.com/theholyredeemerofficial/",
  Facebook: "https://www.facebook.com/rmc.bangalore",
  "WhatsApp Channel": "https://whatsapp.com/channel/0029Vaogeul8PgsD7L2XpS0K",
};
export const phone = { label: "+91 76250 88500", href: "tel:+917625088500" };
export const donateVideo = {
  id: "h6zHUmT_V7w",
  title: "Together, We Can Bring Hope Through Media",
  channel: "Holy Redeemer – Redemptorist Media Center",
};
export const nav = [
  ["About", "/about"],
  ["Our Work", "/our-work"],
  ["Watch & Listen", "/watch-listen"],
  ["Gallery", "/gallery"],
  ["Impact", "/impact"],
  ["Get Involved", "/get-involved"],
];
export const initiatives = [
  {
    slug: "education-and-media-training",
    title: "Education & media training",
    image: "education",
    category: "Education",
    icon: "camera",
    intro:
      "Helping learners turn ideas into stories through education and hands-on media training.",
    people:
      "For learners who want to tell stories through sound, images and video.",
    support:
      "Support helps make teaching time, learning materials and access to media equipment possible.",
  },
  {
    slug: "faith-champs",
    title: "Faith Champs",
    image: "faith",
    category: "Faith formation",
    icon: "spark",
    intro:
      "Giving schoolchildren a place to explore faith and bring Christian values into everyday life.",
    people:
      "For schoolchildren learning about their faith with their school community.",
    support:
      "Support helps prepare age-appropriate resources and bring Faith Champs activities to schools.",
  },
  {
    slug: "book-distribution",
    title: "Books for children",
    image: "books",
    category: "Access to books",
    icon: "book",
    intro:
      "Putting books into the hands of children in under-resourced schools.",
    people:
      "For children whose schools have limited access to reading materials.",
    support:
      "Support helps source books and get them to the schools and children who will use them.",
  },
  {
    slug: "st-gerards-kitchen",
    title: "St. Gerard’s Kitchen",
    image: "meals",
    category: "Community meals",
    icon: "meal",
    intro: "Sharing meals with people who need a nourishing plate of food.",
    people: "For people in the community who need help accessing a meal.",
    support:
      "Support helps provide ingredients and prepare and serve meals through the Kitchen.",
  },
];
export const programmes = [
  {
    slug: "aging-gracefully",
    title: "Aging Gracefully",
    audience: "For older adults",
    description:
      "A talk show for older adults on changing roles, relationships and the years ahead.",
  },
  {
    slug: "heart-to-heart-cafe",
    title: "Heart to Heart Café",
    audience: "For young people",
    description:
      "Young people talk through identity, purpose, relationships and the choices ahead.",
  },
];
export const channels = [
  {
    title: "Holy Redeemer TV",
    icon: "tv",
    text: "Watch programmes and faith-filled video on demand.",
    url: services.tv,
    image: "/images/services/tv.webp",
    service: "the TV app",
  },
  {
    title: "Holy Redeemer Voice",
    icon: "audio",
    text: "Listen to talks, devotional audio and conversations.",
    url: services.voice,
    image: "/images/services/voice.webp",
    service: "the audio app",
  },
  {
    title: "Holy Redeemer Prayer",
    icon: "faith",
    text: "Find a space for prayer and share a prayer request.",
    url: services.prayer,
    image: "/images/services/prayer.webp",
    service: "the prayer app",
  },
];
// The four Holy Redeemer apps, shown with their own icons on the home page.
// They stay on DBTS; the store is run by Sanctus Redemptor.
export const ministryApps = [
  { name: "TV", text: "Faith-filled programmes on demand.", action: "Watch now", url: services.tv, image: "/images/services/tv.webp", tone: "tv" },
  { name: "Store", text: "Books, gifts and essentials.", action: "Shop now", url: services.store, image: "/images/services/store.webp", tone: "store" },
  { name: "Voice", text: "Catholic radio and inspiring talks.", action: "Listen now", url: services.voice, image: "/images/services/voice.webp", tone: "voice" },
  { name: "Prayer", text: "Share a prayer request. We pray with you.", action: "Request prayer", url: services.prayer, image: "/images/services/prayer.webp", tone: "prayer" },
];
export const pathFor = (item) => "/our-work/" + item.slug;
