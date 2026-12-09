export type StoreOffer = {
  number: string;
  title: string;
  rate: string;
  unit: string;
  text: string;
};

export const storeProfile = {
  name: "EV Motors",
  foundedYear: 2021,
  location: "Sitio Tambis, Lambusan, Philippines",
  phone: "0088-12345",
  email: "hello@evmotors.com",
  hours: "Mon–Sat, 9am–6pm; Sundays by appointment",
  description:
    "EV Motors is an electric vehicle retailer with a thoughtfully curated range of electric cars. The team helps customers compare models, choose an EV that fits their needs, understand home charging, arrange a test drive, and get comfortable with the buying process.",
};

export const buyingSteps = [
  {
    number: "01",
    title: "Tell us what matters",
    text: "A little adventure? A shorter commute? We'll help you find the electric car that fits your actual life.",
  },
  {
    number: "02",
    title: "Take the better drive",
    text: "Come by, get comfortable and take your favorites for a proper spin. No pressure, just good roads.",
  },
  {
    number: "03",
    title: "Enjoy the new feeling",
    text: "We'll make the details simple, sort the home charging and have you on your way in no time.",
  },
];

export const storeOffers: StoreOffer[] = [
  {
    number: "01",
    title: "A little extra breathing room.",
    rate: "2.9%",
    unit: "APR",
    text: "Thoughtful financing on selected new electric cars. More car, less upfront.",
  },
  {
    number: "02",
    title: "A brighter start at home.",
    rate: "$750",
    unit: "TOWARD CHARGING",
    text: "A little help getting your home charging setup ready for that first plug-in.",
  },
  {
    number: "03",
    title: "An old favorite meets a new one.",
    rate: "$1,000",
    unit: "TRADE-IN BONUS",
    text: "Bring in your current car and take a little more with you toward the next chapter.",
  },
];

export const offerTerms =
  "On select vehicles. Financing is subject to credit approval. Offers are subject to availability, cannot be combined, and may change. Ask EV Motors for full details.";

export const offerCardTerms = "On select vehicles. Subject to availability and approval.";
