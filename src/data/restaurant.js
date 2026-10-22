const photo = (id, width = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`

export function imageSet(url) {
  const srcSet = [640, 960, 1400]
    .map((width) => `${url.replace(/w=\d+/, `w=${width}`)} ${width}w`)
    .join(", ")
  return { src: url, srcSet }
}

export const restaurant = {
  name: "Saffron Table",
  tagline: "Wood fire, bright sauces, and a dining room that stays unhurried.",
  phone: "(503) 555-0148",
  phoneHref: "tel:+15035550148",
  whatsappHref: "https://wa.me/15035550148",
  email: "hello@saffrontable.example",
  emailHref: "mailto:hello@saffrontable.example",
  address: "18 Mercer Street, Portland, OR",
  mapEmbed:
    "https://www.openstreetmap.org/export/embed.html?bbox=-122.694%2C45.524%2C-122.674%2C45.537&layer=mapnik&marker=45.5306%2C-122.684",
  directionsHref: "https://www.google.com/maps/search/?api=1&query=18+Mercer+Street+Portland+OR",
  hours: [
    { days: "Tuesday – Thursday", time: "5:00 pm – 9:30 pm" },
    { days: "Friday – Saturday", time: "5:00 pm – 10:30 pm" },
    { days: "Sunday", time: "4:00 pm – 8:30 pm" },
    { days: "Monday", time: "Closed" },
  ],
  story: [
    "Saffron Table opened on Mercer Street in 2016 with twelve tables and one wood oven. The menu still fits on a single card, and most plates leave the pass with a little char and something bright.",
    "We buy from farms within a morning's drive when the season allows. The wine list stays short on purpose. If you want a recommendation, ask whoever is pouring.",
  ],
  mission:
    "Cook generous food over fire and serve it in a room where a weeknight dinner can still feel like an occasion.",
  vision:
    "A neighborhood dining room people keep on the calendar: familiar plates, a changing market list, and service that knows when to step back.",
}

export const socials = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Facebook", href: "https://facebook.com" },
]

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/menu", label: "Menu" },
  { to: "/offers", label: "Offers" },
  { to: "/gallery", label: "Gallery" },
  { to: "/reservation", label: "Reserve" },
  { to: "/contact", label: "Contact" },
]

export const menu = [
  {
    id: "lentil-fritters",
    name: "Crispy lentil fritters",
    description: "Yogurt, chili oil, and herbs. A small plate meant for sharing.",
    price: 320,
    category: "Starters",
    veg: true,
    image: photo("photo-1601050690597-df0568f70950"),
    featured: true,
  },
  {
    id: "citrus-salad",
    name: "Citrus and fennel salad",
    description: "Orange, shaved fennel, olives, and a lemon dressing.",
    price: 340,
    category: "Starters",
    veg: true,
    image: photo("photo-1512621776951-a57141f2eefd"),
    featured: false,
  },
  {
    id: "grain-bowl",
    name: "Market grain bowl",
    description: "Quinoa, roasted vegetables, and a lemon dressing.",
    price: 380,
    category: "Starters",
    veg: true,
    image: photo("photo-1540189549336-e6e99c3679fe"),
    featured: false,
  },
  {
    id: "wood-salmon",
    name: "Wood-fired salmon",
    description: "Charred lemon, farro, and dill butter.",
    price: 890,
    category: "Mains",
    veg: false,
    image: photo("photo-1467003909585-2f8a72700288"),
    featured: true,
  },
  {
    id: "saffron-chicken",
    name: "Saffron chicken",
    description: "Roasted half chicken, pan juices, and warm chickpeas.",
    price: 720,
    category: "Mains",
    veg: false,
    image: photo("photo-1598103442097-8b74394b95c6"),
    featured: true,
  },
  {
    id: "mushroom-pasta",
    name: "Mushroom tagliatelle",
    description: "Brown butter, thyme, and a heap of parmesan.",
    price: 640,
    category: "Mains",
    veg: true,
    image: photo("photo-1473093295043-cdd812d0e601"),
    featured: false,
  },
  {
    id: "steak",
    name: "Hanger steak",
    description: "Pepper crust, roasted potatoes, and a green sauce.",
    price: 980,
    category: "Mains",
    veg: false,
    image: photo("photo-1600891964092-4316c288032e"),
    featured: false,
  },
  {
    id: "olive-oil-cake",
    name: "Olive oil cake",
    description: "Citrus glaze and a spoon of whipped cream.",
    price: 280,
    category: "Desserts",
    veg: true,
    image: photo("photo-1565958011703-44f9829ba187"),
    featured: true,
  },
  {
    id: "chocolate-pot",
    name: "Dark chocolate pot",
    description: "Sea salt and a shortbread cookie on the side.",
    price: 260,
    category: "Desserts",
    veg: true,
    image: photo("photo-1606313564200-e75d5e30476c"),
    featured: false,
  },
  {
    id: "house-spritz",
    name: "House spritz",
    description: "Bitter orange, sparkling wine, and a strip of peel.",
    price: 420,
    category: "Drinks",
    veg: true,
    image: photo("photo-1514362545857-3bc16c4c7d1b"),
    featured: false,
  },
  {
    id: "mint-cooler",
    name: "Mint cooler",
    description: "Lime, soda, and a lot of mint. No alcohol.",
    price: 180,
    category: "Drinks",
    veg: true,
    image: photo("photo-1497534446932-c925b458314e"),
    featured: false,
  },
]

export const discounts = [
  {
    id: "early",
    badge: "20% off",
    title: "Early table",
    detail: "Twenty percent off starters when you are seated before 6 pm, Tuesday through Thursday.",
    note: "Dine-in only. Tell your server when you order.",
  },
  {
    id: "birthday",
    badge: "On the house",
    title: "Birthday cake",
    detail: "A complimentary olive oil cake for the table when four or more guests celebrate.",
    note: "Mention it when you arrive so the kitchen can plate it.",
  },
  {
    id: "sunday-wine",
    badge: "Half off",
    title: "Sunday glass",
    detail: "House red or white at half price with any main, all Sunday evening.",
    note: "One glass per main. Not combined with the family platter.",
  },
]

export const combos = [
  {
    id: "weeknight",
    badge: "Save ₹250",
    title: "Weeknight two-course",
    detail: "Any starter and any main, Tuesday through Thursday.",
    was: 1100,
    price: 850,
    note: "Choose from the printed menu. Desserts are extra.",
  },
  {
    id: "supper-two",
    badge: "For two",
    title: "Saffron supper",
    detail: "Salad, saffron chicken, and two olive oil cakes.",
    was: 1620,
    price: 1450,
    note: "Available every evening we are open.",
  },
  {
    id: "family",
    badge: "Feeds four",
    title: "Sunday family platter",
    detail: "Whole saffron chicken, citrus salad, bread, and cake.",
    was: 3200,
    price: 2600,
    note: "From 4 pm until the kitchen sells out.",
  },
]

export const testimonials = [
  {
    id: "maya",
    quote: "The salmon has a real char, and the room never feels loud. It is the dinner we plan the week around.",
    name: "Maya Chen",
    detail: "Guest since 2019",
  },
  {
    id: "andre",
    quote: "We come for the weeknight menu and stay because someone always remembers the olive oil cake.",
    name: "Andre Ellis",
    detail: "Tuesday regular",
  },
  {
    id: "priya",
    quote: "Service is calm, the chicken is the plate I send friends for, and the lighting is actually flattering.",
    name: "Priya Shah",
    detail: "Neighborhood guest",
  },
]

export const gallery = [
  { src: photo("photo-1414235077428-338989a2e8c0"), caption: "The dining room before service", wide: true },
  { src: photo("photo-1517248135467-4c7edcad34c4"), caption: "Tables along the front window" },
  { src: photo("photo-1559339352-11d035aa65de"), caption: "A quiet corner for two" },
  { src: photo("photo-1504674900247-0877df9cc836"), caption: "Plates leaving the pass" },
  { src: photo("photo-1550966871-3ed3cdb5ed0c"), caption: "Evening service" },
  { src: photo("photo-1424847651672-bf20a4b0982b"), caption: "Bread and the first pour" },
  { src: photo("photo-1467003909585-2f8a72700288"), caption: "Salmon from the wood oven" },
  { src: photo("photo-1565958011703-44f9829ba187"), caption: "Olive oil cake to finish" },
]

export const aboutImages = [
  { src: photo("photo-1414235077428-338989a2e8c0"), caption: "Service, just before the first seating" },
  { src: photo("photo-1559339352-11d035aa65de"), caption: "The corner tables" },
  { src: photo("photo-1504674900247-0877df9cc836"), caption: "A plate on its way out" },
]

export const heroImage = photo("photo-1414235077428-338989a2e8c0", 1800)

export function formatPrice(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount)
}
