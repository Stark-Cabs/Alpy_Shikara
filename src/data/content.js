// ---------------------------------------------------------------------------
// Demo imagery — real Unsplash photos, free to use under the Unsplash License.
// Swap these for your own shoot whenever you're ready; every place they're
// used just reads a URL string, so replacing them is a find-and-replace.
// ---------------------------------------------------------------------------
const unsplash = (id, w = 1600, h) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=80`;

const IMG = {
  boatForest: "photo-1663480450637-a635e10ac562", // shikara-style boat, backwater forest
  palmSunset: "photo-1632589671596-54411cdf9361", // palms silhouetted at golden hour
  houseboat: "photo-1609828913552-f9138ed9e42d", // traditional boat, Alappuzha backwaters
  boatPalms: "photo-1621787794135-fc81ebc4c724", // boat gliding past palm-lined bank
};

export const media = {
  hero: unsplash(IMG.boatForest, 2000),
  about: unsplash(IMG.houseboat, 1400),
  boatGallery: [unsplash(IMG.boatPalms, 1000, 750), unsplash(IMG.palmSunset, 700, 500), unsplash(IMG.houseboat, 700, 500)],
  // About page
  aboutHero: unsplash(IMG.boatForest, 2000),
  ourStory: [unsplash(IMG.palmSunset, 900, 700), unsplash(IMG.boatPalms, 500, 380), unsplash(IMG.houseboat, 500, 380)],
  captainPhoto: unsplash(IMG.boatForest, 900, 700),
  boatInterior: unsplash(IMG.houseboat, 900, 700),
  comparison: unsplash(IMG.boatPalms, 600, 780),
};

export const captain = {
  name: "Your Captain",
  quote:
    "My goal is simple — to make sure you have the most peaceful and memorable experience on our beautiful backwaters.",
  points: [
    "Friendly & Professional",
    "Expert in Local Routes",
    "Trained in Safety",
    "Passionate about Hospitality",
  ],
};

export const safetyFeatures = [
  { title: "Life Jackets", note: "For All Guests" },
  { title: "Well Maintained", note: "Shikara Boats" },
  { title: "Clean & Hygienic", note: "Environment" },
  { title: "First Aid", note: "Available" },
  { title: "Experienced", note: "Captain" },
  { title: "Safe Routes", note: "& Navigation" },
];

export const comparison = {
  shikara: [
    "Private & intimate experience",
    "Easier access to narrow canals",
    "Closer to nature & local life",
    "Budget friendly",
    "Perfect for couples & small groups",
  ],
  houseboat: [
    "Crowded with other guests",
    "Cannot go through narrow canals",
    "Far from local life",
    "More expensive",
    "Best for large groups only",
  ],
};

export const business = {
  name: 'Alpy Shikara',
  phone: '+91 83300 11901',
  phoneRaw: '918330011901',
  whatsapp: '918330011901',
  altPhone: '+91 7399 200 800',
  email: 'alpyshikara1@gmail.com',
  address: 'Punnamada Lake, Alappuzha, Kerala, India',
  hours: 'Every day, 6:00 AM – 8:00 PM',
  instagram: '@alpyshikara',
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3939.031!2d76.3388!3d9.5085!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sPunnamada+Lake!5e0!3m2!1sen!2sin!4v1700000000000',
};

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Rides & Packages', to: '/rides-and-packages' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export const stats = [
  { value: 15, suffix: '+', label: 'Years on the water' },
  { value: 1000, suffix: '+', label: 'Guests welcomed aboard' },
  { value: 4.9, suffix: '/5', label: 'Average guest rating', decimals: 1 },
  { value: 365, suffix: '', label: 'Days a year we row' },
];

export const packages = [
  {
    id: 'sunrise',
    name: 'Sunrise Cruise',
    duration: '1.5 hours',
    guests: '2 – 4 guests',
    price: 1500,
    tag: 'Best for early risers',
    description:
      'Push off from Punnamada Lake before the village wakes. Mist over the paddy fields, coconut groves turning gold, and a backwater that belongs entirely to you.',
    includes: ['Private shikara & captain', 'Life jackets', 'Coconut water welcome drink'],
    image: unsplash(IMG.palmSunset, 1200, 900),
  },
  {
    id: 'sunset',
    name: 'Sunset Cruise',
    duration: '1.5 hours',
    guests: '2 – 4 guests',
    price: 1500,
    tag: 'Most requested',
    description:
      'Alappuzha\u2019s signature hour — the sky over the backwaters turns amber, then rose, then indigo, while your shikara drifts past palm-lined banks.',
    includes: ['Private shikara & captain', 'Life jackets', 'Coconut water welcome drink'],
    image: unsplash(IMG.boatPalms, 1200, 900),
  },
  {
    id: 'village',
    name: 'Village Cruise',
    duration: '2 hours',
    guests: '2 – 5 guests',
    price: 2000,
    tag: 'For the curious traveller',
    description:
      'A slow pass through canal-side hamlets — coir workers at their looms, toddy tappers at work, children waving from the footbridges. Backwater life, unstaged.',
    includes: ['Private shikara & captain', 'Life jackets', 'Local village stops'],
    image: unsplash(IMG.houseboat, 1200, 900),
  },
  {
    id: 'canal',
    name: 'Canal Cruise',
    duration: '2 hours',
    guests: '2 – 5 guests',
    price: 2000,
    tag: 'Narrow-water route',
    description:
      'Away from the open lake, into the narrow coir-lined canals only a shikara can enter — the greenest, quietest corner of the Alappuzha backwaters.',
    includes: ['Private shikara & captain', 'Life jackets', 'Scenic canal route'],
    image: unsplash(IMG.boatForest, 1200, 900),
  },
  {
    id: 'half-day',
    name: 'Half Day Cruise',
    duration: '4 hours',
    guests: '2 – 6 guests',
    price: 3500,
    tag: 'A proper Kerala afternoon',
    description:
      'Lake, canal and village, unhurried. Long enough to actually arrive somewhere — with a snack stop and time to simply watch the water.',
    includes: ['Private shikara & captain', 'Life jackets', 'Snacks & drinking water'],
    image: unsplash(IMG.palmSunset, 1200, 900),
  },
  {
    id: 'full-day',
    name: 'Full Day Cruise',
    duration: '8 hours',
    guests: '2 – 6 guests',
    price: 6000,
    tag: 'The complete backwater tour',
    description:
      'Sunrise to golden hour on Kerala\u2019s backwaters — village stops, a proper Kerala lunch on board, and every mood the water has to offer in a single day.',
    includes: ['Private shikara & captain', 'Life jackets', 'Lunch & drinking water', 'Multiple stops'],
    image: unsplash(IMG.houseboat, 1200, 900),
  },
];

export const addOns = [
  { name: 'Village Walk Tour', price: 500, image: unsplash(IMG.boatForest, 300, 300) },
  { name: 'Fishing Experience', price: 800, image: unsplash(IMG.boatPalms, 300, 300) },
  { name: 'Kerala Snacks Plate', price: 300, image: unsplash(IMG.houseboat, 300, 300) },
  { name: 'Flower Decoration (Couples)', price: 700, image: unsplash(IMG.palmSunset, 300, 300) },
  { name: 'Birthday / Special Occasions', price: null, note: 'Custom Price', image: unsplash(IMG.boatForest, 300, 300) },
];

export const ridesHeroBadges = [
  { title: 'Private Boat', note: 'Just for you' },
  { title: 'Expert Captain', note: 'Local & experienced' },
  { title: 'Safe & Secure', note: 'Life jackets & safety' },
  { title: 'Best Price', note: 'No hidden charges' },
];

export const packageIncludes = [
  'Comfortable Shikara Boat',
  'Life Jackets for All Guests',
  'Experienced Captain',
  'Drinking Water Provided',
  'Welcome Drink (Coconut Water)',
  'Clean & Hygienic Environment',
  'Photo Stops on Request',
];

export const importantNotes = [
  'Advance booking recommended, especially on weekends & holidays.',
  'Prices may vary on festival days.',
  'Carry sunglasses, hats & sunscreen for daytime rides.',
  'Smoking & loud music not allowed.',
];

export const journey = [
  { time: '06:00', title: 'Boarding', place: 'Punnamada Lake', note: 'Meet your captain at the private jetty.' },
  { time: '06:10', title: 'Welcome drink', place: 'On board', note: 'Fresh coconut water, no rush to leave shore.' },
  { time: '06:25', title: 'Open lake', place: 'Punnamada waters', note: 'Wide water, low light, the day\u2019s first stillness.' },
  { time: '07:00', title: 'Canal route', place: 'Coir-village canals', note: 'Narrow water, close banks, everyday backwater life.' },
  { time: '07:30', title: 'Village stop', place: 'Riverside hamlet', note: 'Step ashore, if you like, and stretch your legs.' },
  { time: '07:55', title: 'Return', place: 'Punnamada Lake', note: 'Back at the jetty, memories that outlast the ride.' },
];

export const whyChoose = [
  {
    title: 'Private, never pooled',
    body: 'One shikara, one party. No sharing your ride — or your view — with strangers.',
  },
  {
    title: 'Captains who grew up here',
    body: 'Local boatmen who know every canal by name, and the stories that go with them.',
  },
  {
    title: 'Built for the water, not the postcard',
    body: 'Traditional teak-and-coir shikaras, well-kept, cushioned, and genuinely comfortable.',
  },
  {
    title: 'Timed to the light',
    body: 'Sunrise and sunset departures planned around Alappuzha\u2019s actual golden hours.',
  },
  {
    title: 'Fair, upfront pricing',
    body: 'One quoted price per boat. No festival surcharge sprung on you at the jetty.',
  },
  {
    title: 'Safety without the fuss',
    body: 'Life jackets for every guest, a maintained boat, and a captain trained for the water.',
  },
];

export const boatFeatures = [
  'Cushioned traditional seating',
  'Woven palm-leaf canopy roof',
  'Life jackets for every guest',
  'Drinking water on board',
  'Open sides for uninterrupted views',
  'Maintained, inspected weekly',
];

export const testimonials = [
  {
    name: 'Priya S.',
    from: 'Mumbai',
    rating: 5,
    quote:
      'One of the best mornings of our whole Kerala trip. Quiet water, a captain who pointed out birds we\u2019d never have noticed, and not another boat in sight.',
  },
  {
    name: 'David K.',
    from: 'Germany',
    rating: 5,
    quote:
      'Peaceful, well organised, and completely unhurried. Very different from the crowded houseboats we saw on the main lake.',
  },
  {
    name: 'Ananya & Rohit',
    from: 'Bengaluru',
    rating: 5,
    quote:
      'The sunset cruise was magical — we\u2019d recommend it to any couple visiting Alappuzha. Booking on WhatsApp was easy too.',
  },
  {
    name: 'Meera T.',
    from: 'Kochi',
    rating: 5,
    quote:
      'Took my parents on the village cruise. The captain slowed down at every stop so my father could take photos. Real hospitality.',
  },
];

export const faqs = [
  {
    q: 'Where does the shikara ride begin?',
    a: 'Every Alpy Shikara ride departs from our private jetty at Punnamada Lake, Alappuzha — a 10–15 minute drive from Alappuzha town, and reachable by car, auto or KSRTC bus.',
  },
  {
    q: 'How many people can join one shikara?',
    a: 'Each boat comfortably seats 2–6 guests depending on the package. Every ride is private — we never combine bookings with other travellers.',
  },
  {
    q: 'Which is better, a shikara or a houseboat?',
    a: 'A houseboat suits overnight stays and larger groups. A private shikara ride is faster to arrange, reaches narrow canals houseboats can\u2019t enter, and is far more budget-friendly for a few hours on the water.',
  },
  {
    q: 'Do you provide life jackets?',
    a: 'Yes — a life jacket is provided for every guest on board, on every ride, at no extra cost.',
  },
  {
    q: 'Can I book a custom ride or celebration?',
    a: 'Yes. Message us on WhatsApp with your occasion — birthdays, anniversaries and proposals are all things we\u2019ve arranged before — and we\u2019ll build a route and add-ons around it.',
  },
  {
    q: 'How far in advance should I book?',
    a: 'We recommend booking at least a day ahead, and earlier still for weekends, holidays and the sunrise or sunset slots, which fill first.',
  },
];

export const galleryCategories = ['All Photos', 'Shikara Rides', 'Sunrise', 'Sunset', 'Nature & Birds', 'Village Life', 'Happy Guests'];

export const galleryImages = [
  { id: 1, cat: 'Shikara Rides', alt: 'Traditional shikara boat gliding through palm-lined backwaters', src: unsplash(IMG.boatForest, 900, 650) },
  { id: 2, cat: 'Sunset', alt: 'Golden sunset reflected on Punnamada Lake backwaters', src: unsplash(IMG.palmSunset, 900, 650) },
  { id: 3, cat: 'Nature & Birds', alt: 'Kingfisher perched on a branch over the backwaters', src: unsplash(IMG.boatForest, 700, 900) },
  { id: 4, cat: 'Happy Guests', alt: 'Couple enjoying a private shikara ride', src: unsplash(IMG.houseboat, 700, 520) },
  { id: 5, cat: 'Village Life', alt: 'Backwater canal lined with coconut palms near a village', src: unsplash(IMG.boatPalms, 700, 520) },
  { id: 6, cat: 'Happy Guests', alt: 'Couple relaxing on cushioned shikara seating', src: unsplash(IMG.houseboat, 700, 900) },
  { id: 7, cat: 'Shikara Rides', alt: 'Row of palms mirrored along a narrow canal', src: unsplash(IMG.palmSunset, 700, 900) },
  { id: 8, cat: 'Shikara Rides', alt: 'View down the canopy of a traditional shikara boat', src: unsplash(IMG.houseboat, 900, 700) },
  { id: 9, cat: 'Nature & Birds', alt: 'White egret standing at the edge of the backwaters', src: unsplash(IMG.boatForest, 700, 900) },
  { id: 10, cat: 'Village Life', alt: 'Aerial view of houseboats along a palm-fringed canal', src: unsplash(IMG.boatPalms, 900, 620) },
  { id: 11, cat: 'Happy Guests', alt: 'Group of friends wearing life jackets on a shikara ride', src: unsplash(IMG.houseboat, 900, 650) },
  { id: 12, cat: 'Sunrise', alt: 'Two shikaras crossing paths at golden hour', src: unsplash(IMG.palmSunset, 900, 700) },
  // { id: 13, cat: 'Sunrise', alt: 'Misty backwaters at sunrise near Alappuzha', src: unsplash(IMG.boatForest, 900, 1100) },
];

export const routeWaypoints = [
  { label: 'Punnamada Lake', x: 8, y: 70 },
  { label: 'Coir canals', x: 34, y: 30 },
  { label: 'Village stop', x: 60, y: 62 },
  { label: 'Sunset point', x: 86, y: 20 },
];