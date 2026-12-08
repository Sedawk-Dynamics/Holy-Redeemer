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
export const newsletter = origin + "/files/hrf-newsletter-2026-09.pdf";
export const social = {
  Website: oldSite + "/",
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
      "A talk show for older adults navigating a new stage of life, with space to reflect on changing roles, relationships and the years ahead.",
  },
  {
    slug: "heart-to-heart-cafe",
    title: "Heart to Heart Café",
    audience: "For young people",
    description:
      "A conversation space where young people can explore questions about identity, purpose, relationships and the choices in front of them.",
  },
];
export const channels = [
  {
    title: "Holy Redeemer TV",
    icon: "tv",
    text: "Watch programmes and faith-filled video on demand.",
    url: origin + "/tv",
  },
  {
    title: "Holy Redeemer Voice",
    icon: "audio",
    text: "Listen to talks, devotional audio and conversations.",
    url: origin + "/listen/",
  },
  {
    title: "Holy Redeemer Prayer",
    icon: "faith",
    text: "Find a space for prayer and share a prayer request.",
    url: origin + "/prayer/",
  },
];
export const pathFor = (item) => "/our-work/" + item.slug;
