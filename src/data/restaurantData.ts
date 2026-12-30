export type PageId = 'home' | 'menu' | 'gallery' | 'about' | 'contact';

export const RESTAURANT_IMAGES = {
  hero: '/src/assets/images/hero_heritage_dining_1798644028038.jpg',
  seafood: '/src/assets/images/dish_goan_seafood_platter_1798644028714.jpg',
  cafreal: '/src/assets/images/dish_chicken_cafreal_tandoor_1798644030754.jpg',
  biryani: '/src/assets/images/dish_biryani_thali_feast_1798644029162.jpg',
  exterior: '/src/assets/images/exterior_verna_heritage_1798644029420.jpg',
  events: '/src/assets/images/event_courtyard_dining_1798644029572.jpg',
} as const;

export const RESTAURANT_INFO = {
  name: 'Antique Mardol Restaurant',
  shortName: 'Antique Mardol',
  tagline: 'Coastal Goan flavours & warm heritage dining along Verna’s highway bypass.',
  address: 'Panaji - Farmagudi - Margao Hwy Bypass Rd, Verna, Panjim, Verna, Goa 403722',
  shortAddress: 'Hwy Bypass Rd, Verna, Goa 403722',
  phoneDisplay: '097649 95298',
  phoneHref: 'tel:+919764995298',
  whatsappNumber: '919764995298',
  whatsappHref:
    'https://wa.me/919764995298?text=' +
    encodeURIComponent(
      'Hello Antique Mardol Restaurant, I would like to inquire about dining or reserve a table.'
    ),
  coordinates: {
    lat: 15.3738995,
    lng: 73.9260713,
    label: '15.3738995, 73.9260713',
  },
  rating: 4.1,
  reviewCountLabel: '1.9K',
  reviewCountNumeric: 1900,
  satelliteMapEmbedUrl:
    'https://maps.google.com/maps?q=15.3738995,73.9260713&t=k&z=20&ie=UTF8&iwloc=&output=embed',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=15.3738995,73.9260713',
  writeReviewUrl:
    'https://www.google.com/maps/search/?api=1&query=Antique+Mardol+Restaurant+15.3738995,73.9260713',
} as const;

export interface DayHours {
  id: string;
  label: string;
  lunch: string;
  dinner: string;
  lunchStart: string;
  lunchEnd: string;
  dinnerStart: string;
  dinnerEnd: string;
  note?: string;
}

export const SPLIT_HOURS: DayHours[] = [
  {
    id: 'mon',
    label: 'Monday',
    lunch: '12:30 PM – 4:00 PM',
    dinner: '7:00 PM – 10:30 PM',
    lunchStart: '12:30',
    lunchEnd: '16:00',
    dinnerStart: '19:00',
    dinnerEnd: '22:30',
    note: 'Slightly later lunch opening on Mondays.',
  },
  {
    id: 'tue-sat',
    label: 'Tuesday – Saturday',
    lunch: '12:00 PM – 4:00 PM',
    dinner: '7:00 PM – 10:30 PM',
    lunchStart: '12:00',
    lunchEnd: '16:00',
    dinnerStart: '19:00',
    dinnerEnd: '22:30',
  },
  {
    id: 'sun',
    label: 'Sunday',
    lunch: '12:00 PM – 4:00 PM',
    dinner: '7:00 PM – 11:30 PM',
    lunchStart: '12:00',
    lunchEnd: '16:00',
    dinnerStart: '19:00',
    dinnerEnd: '23:30',
    note: 'Extended dinner service until 11:30 PM.',
  },
];

export type MenuCategory =
  | 'Starters'
  | 'Goan Specialties'
  | 'Indian Mains'
  | 'Tandoor & Breads'
  | 'Rice & Biryanis'
  | 'Seafood'
  | 'Beverages';

export const MENU_CATEGORIES: MenuCategory[] = [
  'Starters',
  'Goan Specialties',
  'Indian Mains',
  'Tandoor & Breads',
  'Rice & Biryanis',
  'Seafood',
  'Beverages',
];

export type DietaryType = 'Veg' | 'Non-Veg' | 'Seafood';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  defaultPrice: number;
  dietary: DietaryType;
  signature?: boolean;
  image?: string;
}

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 'st-cafreal-wings',
    name: 'Chicken Cafreal Bites',
    category: 'Starters',
    description: 'Fresh coriander, green chilli, and whole spice marinated chicken seared crisp.',
    defaultPrice: 360,
    dietary: 'Non-Veg',
    signature: true,
    image: RESTAURANT_IMAGES.cafreal,
  },
  {
    id: 'st-paneer-ghee',
    name: 'Goan Paneer Recheado',
    category: 'Starters',
    description: 'Soft cottage cheese tossed in tangy house-ground red recheado masala and curry leaf.',
    defaultPrice: 310,
    dietary: 'Veg',
  },
  {
    id: 'st-calamari-rava',
    name: 'Crispy Calamari Rava Fry',
    category: 'Starters',
    description: 'Tender squid rings dusted with spiced semolina and fried golden with lime wedges.',
    defaultPrice: 390,
    dietary: 'Seafood',
  },
  {
    id: 'st-chilli-mushroom',
    name: 'Garlic Butter Mushrooms',
    category: 'Starters',
    description: 'Button mushrooms sautéed with crushed garlic, black pepper, and toasted herbs.',
    defaultPrice: 280,
    dietary: 'Veg',
  },
  {
    id: 'st-chicken-lollipop',
    name: 'Spiced Coastal Chicken Skewers',
    category: 'Starters',
    description: 'Charred tender morsels glazed with mild Kashmiri chilli and toasted coriander.',
    defaultPrice: 340,
    dietary: 'Non-Veg',
  },

  // Goan Specialties
  {
    id: 'go-fish-thali',
    name: 'Classic Goan Fish Thali',
    category: 'Goan Specialties',
    description: 'Seasonal fish curry, rava-fried catch, kismur, solkadhi, steamed rice, and vegetable bhaji.',
    defaultPrice: 350,
    dietary: 'Seafood',
    signature: true,
    image: RESTAURANT_IMAGES.seafood,
  },
  {
    id: 'go-chicken-xacuti',
    name: 'Chicken Xacuti',
    category: 'Goan Specialties',
    description: 'Slow-cooked in roasted coconut, poppy seed, star anise, and coastal red chillies.',
    defaultPrice: 410,
    dietary: 'Non-Veg',
    signature: true,
    image: RESTAURANT_IMAGES.cafreal,
  },
  {
    id: 'go-prawn-balchao',
    name: 'Prawn Balchao',
    category: 'Goan Specialties',
    description: 'Fiery, tangy pickled prawn preparation crafted with traditional Goan toddy vinegar notes.',
    defaultPrice: 480,
    dietary: 'Seafood',
  },
  {
    id: 'go-veg-xacuti',
    name: 'Mushroom & Vegetable Xacuti',
    category: 'Goan Specialties',
    description: 'Garden vegetables and mushrooms simmered in aromatic roasted coconut and warm spice gravy.',
    defaultPrice: 330,
    dietary: 'Veg',
  },
  {
    id: 'go-sorpotel',
    name: 'Traditional Goan Vindaloo',
    category: 'Goan Specialties',
    description: 'Bold slow-braised curry finished with garlic, cinnamon, and bright vinegar warmth.',
    defaultPrice: 430,
    dietary: 'Non-Veg',
  },

  // Indian Mains
  {
    id: 'in-butter-chicken',
    name: 'Heritage Butter Chicken',
    category: 'Indian Mains',
    description: 'Char-grilled chicken simmered in velvety tomato-cashew gravy finished with butter.',
    defaultPrice: 420,
    dietary: 'Non-Veg',
    signature: true,
    image: RESTAURANT_IMAGES.biryani,
  },
  {
    id: 'in-paneer-kadai',
    name: 'Kadai Paneer',
    category: 'Indian Mains',
    description: 'Cottage cheese and bell peppers tossed with freshly pounded coriander and cumin.',
    defaultPrice: 340,
    dietary: 'Veg',
  },
  {
    id: 'in-dal-makhani',
    name: 'Slow-Simmered Dal Makhani',
    category: 'Indian Mains',
    description: 'Whole black lentils cooked gently over low flame with cream and gentle smoke.',
    defaultPrice: 290,
    dietary: 'Veg',
  },
  {
    id: 'in-mutton-rogan',
    name: 'Kashmiri Mutton Curry',
    category: 'Indian Mains',
    description: 'Tender bone-in mutton braised in deep red Kashmiri chilli and whole spice broth.',
    defaultPrice: 520,
    dietary: 'Non-Veg',
  },
  {
    id: 'in-veg-kolhapuri',
    name: 'Mixed Vegetable Handi',
    category: 'Indian Mains',
    description: 'Seasonal vegetables folded into a rich, lightly spiced onion-tomato masala.',
    defaultPrice: 295,
    dietary: 'Veg',
  },

  // Tandoor & Breads
  {
    id: 'tb-chicken-tikka',
    name: 'Charred Chicken Tikka Platter',
    category: 'Tandoor & Breads',
    description: 'Yogurt and Kashmiri spice marinated boneless chicken roasted over clay-oven embers.',
    defaultPrice: 390,
    dietary: 'Non-Veg',
    image: RESTAURANT_IMAGES.cafreal,
  },
  {
    id: 'tb-paneer-tikka',
    name: 'Ajwaini Paneer Tikka',
    category: 'Tandoor & Breads',
    description: 'Carom-spiced cottage cheese skewers grilled beside charred onions and peppers.',
    defaultPrice: 340,
    dietary: 'Veg',
  },
  {
    id: 'tb-garlic-naan',
    name: 'Butter Garlic Naan',
    category: 'Tandoor & Breads',
    description: 'Blistered clay-oven flatbread brushed generously with roasted garlic and melted butter.',
    defaultPrice: 85,
    dietary: 'Veg',
  },
  {
    id: 'tb-malabar-parotta',
    name: 'Flaky Layered Parotta',
    category: 'Tandoor & Breads',
    description: 'Crisp multi-layered griddle flatbread ideal for soaking up Goan and Indian curries.',
    defaultPrice: 70,
    dietary: 'Veg',
  },
  {
    id: 'tb-tandoori-roti',
    name: 'Whole Wheat Tandoori Roti',
    category: 'Tandoor & Breads',
    description: 'Lightly charred whole wheat bread served plain or brushed with ghee.',
    defaultPrice: 45,
    dietary: 'Veg',
  },

  // Rice & Biryanis
  {
    id: 'rb-chicken-dum',
    name: 'Copper-Handi Chicken Dum Biryani',
    category: 'Rice & Biryanis',
    description: 'Long-grain saffron basmati layered with spiced chicken, caramelized onion, and mint raita.',
    defaultPrice: 410,
    dietary: 'Non-Veg',
    signature: true,
    image: RESTAURANT_IMAGES.biryani,
  },
  {
    id: 'rb-prawn-biryani',
    name: 'Coastal Prawn Biryani',
    category: 'Rice & Biryanis',
    description: 'Fragrant spiced basmati steamed with juicy Goan prawns, herbs, and roasted cashews.',
    defaultPrice: 490,
    dietary: 'Seafood',
  },
  {
    id: 'rb-veg-biryani',
    name: 'Subz Saffron Dum Biryani',
    category: 'Rice & Biryanis',
    description: 'Seasonal vegetables and paneer sealed under aromatic saffron rice, served with raita.',
    defaultPrice: 340,
    dietary: 'Veg',
  },
  {
    id: 'rb-jeera-rice',
    name: 'Ghee Jeera Basmati Rice',
    category: 'Rice & Biryanis',
    description: 'Fluffy steamed basmati tempered with toasted cumin seeds and a touch of clarified butter.',
    defaultPrice: 210,
    dietary: 'Veg',
  },
  {
    id: 'rb-goan-rice',
    name: 'Steamed Goan Ukde Rice',
    category: 'Rice & Biryanis',
    description: 'Traditional unpolished red-husk coastal rice that pairs naturally with fish curry.',
    defaultPrice: 130,
    dietary: 'Veg',
  },

  // Seafood
  {
    id: 'sf-kingfish-rava',
    name: 'Kingfish (Visvon) Rava Fry',
    category: 'Seafood',
    description: 'Fresh-sliced kingfish coated in masala and crisp semolina, pan-seared to golden crunch.',
    defaultPrice: 560,
    dietary: 'Seafood',
    signature: true,
    image: RESTAURANT_IMAGES.seafood,
  },
  {
    id: 'sf-tiger-prawns',
    name: 'Masala Tiger Prawns',
    category: 'Seafood',
    description: 'Jumbo coastal prawns finished on a banana leaf with crushed garlic and red masala.',
    defaultPrice: 640,
    dietary: 'Seafood',
    image: RESTAURANT_IMAGES.seafood,
  },
  {
    id: 'sf-fish-curry',
    name: 'Clay-Pot Goan Fish Curry',
    category: 'Seafood',
    description: 'Day-boat fish gently simmered in freshly grated coconut, kokum, and teppal.',
    defaultPrice: 490,
    dietary: 'Seafood',
  },
  {
    id: 'sf-pomfret-recheado',
    name: 'Whole Pomfret Recheado',
    category: 'Seafood',
    description: 'Market-size pomfret stuffed with tangy house recheado paste and griddled whole.',
    defaultPrice: 680,
    dietary: 'Seafood',
  },
  {
    id: 'sf-crab-masala',
    name: 'Goan Coastal Crab Masala',
    category: 'Seafood',
    description: 'Sweet local crab simmered in aromatic roasted coconut and whole pepper gravy.',
    defaultPrice: 720,
    dietary: 'Seafood',
  },

  // Beverages
  {
    id: 'bv-solkadhi',
    name: 'Chilled House Solkadhi',
    category: 'Beverages',
    description: 'Cooling coastal digestif crafted from kokum extract, fresh coconut milk, and coriander.',
    defaultPrice: 110,
    dietary: 'Veg',
  },
  {
    id: 'bv-kokum-fizz',
    name: 'Spiced Kokum Sharbat',
    category: 'Beverages',
    description: 'Tangy sweet-and-salt Goan kokum refresher served over ice with roasted cumin.',
    defaultPrice: 120,
    dietary: 'Veg',
  },
  {
    id: 'bv-fresh-lime',
    name: 'Fresh Lime Soda (Sweet / Salt)',
    category: 'Beverages',
    description: 'Crisp sparkling lime cooler balanced to your preference.',
    defaultPrice: 95,
    dietary: 'Veg',
  },
  {
    id: 'bv-mango-lassi',
    name: 'Chilled Mango Lassi',
    category: 'Beverages',
    description: 'Thick churned yogurt blended with ripe Konkan-style mango pulp and cardamom.',
    defaultPrice: 150,
    dietary: 'Veg',
  },
  {
    id: 'bv-masala-chai',
    name: 'Ginger Cardamom Masala Chai',
    category: 'Beverages',
    description: 'Steaming house-brewed Assam tea infused with crushed ginger and green cardamom.',
    defaultPrice: 65,
    dietary: 'Veg',
  },
];

export interface ReviewItem {
  id: string;
  author: string;
  context: string;
  rating: number;
  dateLabel: string;
  quote: string;
}

export const SAMPLE_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Rohan Desai',
    context: 'Family lunch · Margao to Panaji drive',
    rating: 5,
    dateLabel: 'Sample review',
    quote:
      'Stopped along the Verna bypass on our way back from Panaji. The rava-fried kingfish and clay-pot Goan curry were fresh and crisp, and service was calm even during peak Sunday lunch.',
  },
  {
    id: 'rev-2',
    author: 'Meera & Nikhil Kulkarni',
    context: 'Dinner table for four',
    rating: 4,
    dateLabel: 'Sample review',
    quote:
      'Warm ambience with plenty of parking right off the highway. We shared the chicken cafreal, garlic butter naan, and copper-handi biryani—generous portions and balanced spice.',
  },
  {
    id: 'rev-3',
    author: 'Savio Fernandes',
    context: 'Local regular · Verna',
    rating: 4,
    dateLabel: 'Sample review',
    quote:
      'A reliable family spot in Verna when you want proper coastal seafood alongside North Indian classics for everyone at the table. Chilled solkadhi is a must after dinner.',
  },
  {
    id: 'rev-4',
    author: 'Ananya Sharma',
    context: 'Weekend visitors · South Goa',
    rating: 5,
    dateLabel: 'Sample review',
    quote:
      'Loved the warm lantern lighting and relaxed pace during the evening shift. Everything from the masala tiger prawns to the layered parotta arrived hot and thoughtfully plated.',
  },
];

export interface OwnerProfile {
  name: string;
  role: string;
  sinceYear: string;
  welcomeHeadline: string;
  welcomeNote: string;
  storyParagraphs: string[];
  quote: string;
  photoDataUrl: string | null;
}

export const DEFAULT_OWNER_PROFILE: OwnerProfile = {
  name: 'Owner Name (Editable Placeholder)',
  role: 'Founder & Host · Antique Mardol Restaurant',
  sinceYear: 'Est. Year Placeholder',
  welcomeHeadline: 'Welcome to our table along the Verna highway.',
  welcomeNote:
    'Replace this welcome note with your personal message to guests—highlighting family recipes, daily coastal catches, and the warm Goan hospitality waiting inside Antique Mardol Restaurant.',
  storyParagraphs: [
    'Use this editable section to share how Antique Mardol Restaurant began in Verna, Goa—from the inspiration behind the heritage name and clay-pot recipes to the generations or culinary team shaping the kitchen today.',
    'Highlight what matters most to your guests: sourcing fresh fish for lunch and dinner service, grinding Goan spices in-house, and welcoming families, office groups, and travellers along the Panaji–Farmagudi–Margao Highway Bypass.',
  ],
  quote:
    '“Good Goan hospitality is never rushed—come hungry, share a warm clay pot at the table, and leave feeling at home.”',
  photoDataUrl: null,
};

export interface ShiftNotices {
  lunchNotice: string;
  dinnerNotice: string;
  generalNotice: string;
}

export const DEFAULT_SHIFT_NOTICES: ShiftNotices = {
  lunchNotice: 'Last lunch order typically taken 30 minutes before 4:00 PM close (editable notice).',
  dinnerNotice:
    'Dinner service resumes at 7:00 PM sharp; Sunday dinner runs until 11:30 PM (editable notice).',
  generalNotice:
    'Split-shift notice placeholder: Update this banner with holiday closures, seasonal catches, or live music evenings.',
};

export type GalleryCategory = 'Dining' | 'Dishes' | 'Exterior' | 'Events';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  image: string;
  objectPosition?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-dining-hall',
    title: 'Main Heritage Dining Hall',
    category: 'Dining',
    caption:
      'Terracotta walls, teakwood arches, and warm brass pendant lanterns set the evening mood.',
    image: RESTAURANT_IMAGES.hero,
    objectPosition: 'center center',
  },
  {
    id: 'gal-seafood-feast',
    title: 'Goan Coastal Seafood Spread',
    category: 'Dishes',
    caption:
      'Rava-fried kingfish, masala tiger prawns on banana leaf, and clay-pot coconut fish curry.',
    image: RESTAURANT_IMAGES.seafood,
    objectPosition: 'center center',
  },
  {
    id: 'gal-exterior-dusk',
    title: 'Verna Highway Bypass Facade',
    category: 'Exterior',
    caption:
      'Laterite courtyard with convenient guest parking just off the Panaji–Farmagudi–Margao Hwy Bypass Rd.',
    image: RESTAURANT_IMAGES.exterior,
    objectPosition: 'center center',
  },
  {
    id: 'gal-cafreal-tandoor',
    title: 'Cafreal & Tandoor Starters',
    category: 'Dishes',
    caption:
      'Herb-marinated chicken cafreal, smoky clay-oven skewers, blistered garlic naan, and house chutneys.',
    image: RESTAURANT_IMAGES.cafreal,
    objectPosition: 'center center',
  },
  {
    id: 'gal-events-courtyard',
    title: 'Family Celebration Table',
    category: 'Events',
    caption:
      'Long-table arrangements with warm oil lamps and floral accents for anniversaries and group dinners.',
    image: RESTAURANT_IMAGES.events,
    objectPosition: 'center center',
  },
  {
    id: 'gal-biryani-handi',
    title: 'Copper-Handi Dum Biryani',
    category: 'Dishes',
    caption:
      'Saffron-infused basmati biryani paired with rich tomato masala, flaky parotta, and cucumber raita.',
    image: RESTAURANT_IMAGES.biryani,
    objectPosition: 'center center',
  },
  {
    id: 'gal-veranda-glow',
    title: 'Arched Windows & Tropical Courtyard',
    category: 'Dining',
    caption:
      'Natural daylight during lunch gives way to candlelit courtyard views during dinner service.',
    image: RESTAURANT_IMAGES.hero,
    objectPosition: '85% center',
  },
  {
    id: 'gal-evening-parking',
    title: 'Dusk Arrival & Veranda Lighting',
    category: 'Exterior',
    caption:
      'Warm brass sconces welcome travellers arriving from Panaji, Ponda, or Margao.',
    image: RESTAURANT_IMAGES.exterior,
    objectPosition: '20% center',
  },
  {
    id: 'gal-festive-gathering',
    title: 'Intimate Veranda Gatherings',
    category: 'Events',
    caption:
      'Reserve ahead for birthdays, festive lunches, and team dinners during either split shift.',
    image: RESTAURANT_IMAGES.events,
    objectPosition: '70% 40%',
  },
];

export const RATING_BREAKDOWN = [
  {stars: 5, percent: 54},
  {stars: 4, percent: 24},
  {stars: 3, percent: 11},
  {stars: 2, percent: 5},
  {stars: 1, percent: 6},
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
