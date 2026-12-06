import type { ImageMetadata } from "astro";

import saucesCondiments from "../assets/shop/sauces-condiments.jpg";
import leafyGreens from "../assets/shop/leafy-greens.jpg";
import thaiBasil from "../assets/shop/thai-basil.jpg";
import phoSpices from "../assets/shop/pho-spices.jpg";
import saigonSpices from "../assets/shop/saigon-spices.jpg";
import phoBowl from "../assets/shop/pho-bowl.jpg";
import riceNoodles from "../assets/shop/rice-noodles.jpg";
import springRolls from "../assets/shop/spring-rolls.jpg";
import freshKimchi from "../assets/shop/fresh-kimchi.jpg";
import vietnameseCoffee from "../assets/shop/vietnamese-coffee.jpg";

export const SHOP_IMAGES = {
  heroTable: saucesCondiments,
  leafyGreens,
  thaiBasil,
  phoSpices,
  saigonSpices,
  phoBowl,
  riceNoodles,
  springRolls,
  freshKimchi,
  vietnameseCoffee,
};

export const BUSINESS = {
  name: "Saigon Market",
  shortName: "Saigon Market",
  tagline: "Family-Owned Vietnamese & Pan-Asian Grocery",
  category: "Vietnamese & Asian Grocery Store",
  phoneDisplay: "(540) 562-8550",
  phoneHref: "tel:+15405628550",
  phoneE164: "+15405628550",
  street: "2501 Williamson Rd NE",
  city: "Roanoke",
  state: "VA",
  zip: "24012",
  fullAddress: "2501 Williamson Rd NE, Roanoke, VA 24012",
  corridor: "Williamson Road International Corridor",
  lat: 37.2952577,
  lng: -79.9361593,
  rating: "4.5",
  reviewCount: 95,
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Saigon+Market+2501+Williamson+Rd+NE+Roanoke+VA+24012",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=2501+Williamson+Rd+NE,+Roanoke,+VA+24012",
  osmEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=-79.9425%2C37.2915%2C-79.9298%2C37.2990&layer=mapnik&marker=37.2952577%2C-79.9361593",
};

export interface HoursRow {
  dayIndex: number;
  label: string;
  hours: string;
  note?: string;
  closed?: boolean;
}

export const HOURS_ROWS: HoursRow[] = [
  { dayIndex: 1, label: "Monday", hours: "10:00 AM – 9:00 PM" },
  { dayIndex: 2, label: "Tuesday", hours: "Closed", closed: true },
  { dayIndex: 3, label: "Wednesday", hours: "10:00 AM – 9:00 PM" },
  { dayIndex: 4, label: "Thursday", hours: "10:00 AM – 9:00 PM" },
  {
    dayIndex: 5,
    label: "Friday",
    hours: "3:00 PM – 10:00 PM",
    note: "Fresh Restock Day",
  },
  { dayIndex: 6, label: "Saturday", hours: "10:00 AM – 9:00 PM" },
  { dayIndex: 0, label: "Sunday", hours: "10:00 AM – 7:00 PM" },
];

export interface SpecialtyPillar {
  index: string;
  kicker: string;
  title: string;
  text: string;
  image: ImageMetadata;
  alt: string;
}

export const SPECIALTY_PILLARS: SpecialtyPillar[] = [
  {
    index: "01",
    kicker: "Rau Thơm & Produce",
    title: "Fresh Vietnamese Herbs & Greens",
    text: "Fragrant Thai sweet basil (húng quế), mint, culantro, lemongrass, pandan leaves, bean sprouts, bok choy, and crisp seasonal Asian vegetables.",
    image: leafyGreens,
    alt: "Fresh bundles of leafy Southeast Asian market greens wrapped in banana leaf",
  },
  {
    index: "02",
    kicker: "Gia Vị Phở",
    title: "Authentic Phở & Broth Essentials",
    text: "Everything for a deep, slow-simmered pot at home: whole star anise, cassia cinnamon, black cardamom, rock sugar, spice sachets, and flat bánh phở noodles.",
    image: phoSpices,
    alt: "Whole star anise resting on fragrant cassia cinnamon sticks for Vietnamese pho broth",
  },
  {
    index: "03",
    kicker: "Nước Mắm & Pantry",
    title: "Traditional Sauces & Seasonings",
    text: "First-press Vietnamese fish sauces, dark and light soy sauces, hoisin, oyster sauce, toasted sesame oil, chili crisp, tamarind, and curry pastes.",
    image: saucesCondiments,
    alt: "Amber glass bottles of fish sauce, dark soy sauce, sesame oil, and jars of chili crisp on cedar shelves",
  },
  {
    index: "04",
    kicker: "Bún, Mì & Gạo",
    title: "Noodles, Rice & Chilled Favorites",
    text: "Fragrant jasmine rice bags, rice vermicelli (bún), rice paper rounds (bánh tráng), ramen, banana-leaf chả lụa, fresh kimchi, and Vietnamese coffee.",
    image: riceNoodles,
    alt: "Coiled Asian rice vermicelli noodles presented on a dark lacquer tray over bamboo",
  },
];

export interface DepartmentItem {
  categories: string;
  tag: string;
  highlight?: boolean;
  name: string;
  vietnameseName: string;
  desc: string;
  staples: string[];
  inquiryValue: string;
}

export const DEPARTMENTS: DepartmentItem[] = [
  {
    categories: "produce pho",
    tag: "Fresh Weekly",
    highlight: true,
    name: "Specialty Herbs & Fresh Produce",
    vietnameseName: "Rau Thơm & Rau Củ",
    desc: "Vibrant Southeast Asian aromatics and greens that standard supermarkets rarely carry—stocked fresh with peak arrivals on Friday afternoons.",
    staples: ["Thai Basil & Mint", "Lemongrass & Galangal", "Bok Choy & Gai Lan", "Bean Sprouts & Limes"],
    inquiryValue: "Fresh Herbs & Asian Produce",
  },
  {
    categories: "pho",
    tag: "House Specialty",
    highlight: true,
    name: "Phở & Soup Broth Essentials",
    vietnameseName: "Nguyên Liệu Phở",
    desc: "Build restaurant-quality phở bò, bún bò Huế, or hot pot from scratch with whole warming spices, traditional soup pastes, and tender noodle cuts.",
    staples: ["Star Anise & Cassia Bark", "Phở Spice Packs & Bases", "Bánh Phở Rice Noodles", "Beef & Pork Cuts"],
    inquiryValue: "Pho & Hot Pot Essentials",
  },
  {
    categories: "sauces",
    tag: "Pantry Core",
    name: "Sauces, Oils & Condiments",
    vietnameseName: "Nước Mắm & Gia Vị",
    desc: "Shelves lined with regional Vietnamese, Thai, Chinese, Korean, and Japanese bottles—from rich umami fish sauces to fiery chili oils.",
    staples: ["Vietnamese Nước Mắm", "Hoisin & Oyster Sauce", "Chili Crisp & Sriracha", "Sesame Oil & Tamarind"],
    inquiryValue: "Sauces, Oils & Seasonings",
  },
  {
    categories: "noodles",
    tag: "Everyday Staples",
    name: "Noodles, Jasmine Rice & Dry Goods",
    vietnameseName: "Bún, Mì & Gạo Thơm",
    desc: "Bulk and family-size jasmine and sticky rice alongside dozens of dried rice noodles, glass noodles, spring roll wrappers, and dried mushrooms.",
    staples: ["Jasmine & Sticky Rice", "Bánh Tráng Rice Paper", "Vermicelli & Ramen", "Dried Shiitake & Wood Ear"],
    inquiryValue: "Noodles, Rice & Dry Goods",
  },
  {
    categories: "chilled",
    tag: "Roanoke Favorites",
    name: "Chilled, Frozen & Delicacies",
    vietnameseName: "Đồ Lạnh & Đặc Sản",
    desc: "Hard-to-find chilled and frozen classics prized by Roanoke home cooks—including banana-leaf wrapped Vietnamese pork roll, kimchi, and seafood.",
    staples: ["Chả Lụa (Pork Roll)", "Fresh Kimchi & Tofu", "Pork Belly & Dumplings", "Frozen Seafood & Herbs"],
    inquiryValue: "Chilled, Frozen & Specialty Cuts",
  },
  {
    categories: "snacks",
    tag: "Treats & Brews",
    name: "Pan-Asian Snacks, Teas & Coffee",
    vietnameseName: "Cà Phê, Trà & Bánh Kẹo",
    desc: "Dark-roast Vietnamese coffee for cà phê sữa đá, stainless phin drippers, fragrant jasmine and lotus teas, pandan sweets, and imported snacks.",
    staples: ["Vietnamese Coffee & Phin", "Jasmine & Oolong Teas", "Pandan & Sesame Treats", "Seaweed & Crispy Snacks"],
    inquiryValue: "Vietnamese Coffee, Teas & Snacks",
  },
];

export interface GalleryPhoto {
  category: "herbs" | "pho" | "pantry" | "delicacies";
  label: string;
  caption: string;
  alt: string;
  image: ImageMetadata;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    category: "pantry",
    label: "Fish Sauce, Soy & Chili Oils",
    caption: "Pantry Cornerstones — Fish sauce, soy, toasted sesame oil, and chili crisp staples stocked in our aisles",
    alt: "Amber bottles of fish sauce, soy sauce, and chili crisp jars on wooden pantry shelves",
    image: saucesCondiments,
  },
  {
    category: "herbs",
    label: "Leafy Market Greens",
    caption: "Fresh Greens — Crisp Southeast Asian leafy greens bundled for stir-fries, broths, and table platters",
    alt: "Fresh bundles of bright green Southeast Asian vegetables wrapped in banana leaf",
    image: leafyGreens,
  },
  {
    category: "pho",
    label: "Star Anise & Cassia Bark",
    caption: "Warming Broth Spices — Whole star anise and cinnamon bark for fragrant homemade phở",
    alt: "Close-up of whole star anise resting on cassia cinnamon sticks",
    image: phoSpices,
  },
  {
    category: "pho",
    label: "Homemade Phở Bò",
    caption: "From Our Aisles to Your Bowl — Aromatic beef phở finished with crisp sprouts and fresh herbs",
    alt: "Bowl of aromatic Vietnamese beef pho with rice noodles, bean sprouts, and fresh cilantro",
    image: phoBowl,
  },
  {
    category: "herbs",
    label: "Fresh Thai Sweet Basil",
    caption: "Húng Quế (Thai Basil) — Signature licorice-kissed herb essential for phở and curries",
    alt: "Fresh purple-stemmed Thai sweet basil leaves with blossoms in sunlight",
    image: thaiBasil,
  },
  {
    category: "pantry",
    label: "Whole Spices & Dry Goods",
    caption: "Traditional Spice Heritage — Cassia quills, black cardamom, star anise, and dried aromatics",
    alt: "Bins of whole cassia cinnamon bark, black cardamom pods, star anise, and dried market goods",
    image: saigonSpices,
  },
  {
    category: "pantry",
    label: "Rice Vermicelli & Noodles",
    caption: "Noodle Aisle — Rice vermicelli (bún), wide phở noodles, and gluten-free rice strands",
    alt: "Coiled Asian rice vermicelli noodles on a black and vermilion lacquer tray",
    image: riceNoodles,
  },
  {
    category: "delicacies",
    label: "Gỏi Cuốn Fresh Rolls",
    caption: "Rice Paper Wraps — Translucent bánh tráng paired with vermicelli, herbs, and dipping sauce",
    alt: "Fresh Vietnamese rice-paper spring rolls filled with crisp greens and herbs",
    image: springRolls,
  },
  {
    category: "delicacies",
    label: "Fresh Baechu Kimchi",
    caption: "Chilled Favorites — Rich, crisp kimchi frequently praised by Roanoke regulars",
    alt: "Vibrant whole-leaf napa cabbage kimchi plated in a ceramic dish",
    image: freshKimchi,
  },
  {
    category: "delicacies",
    label: "Cà Phê Sữa Đá",
    caption: "Vietnamese Iced Coffee — Bold dark roast dripped over sweetened condensed milk and ice",
    alt: "Glass of layered Vietnamese iced coffee with sweetened condensed milk",
    image: vietnameseCoffee,
  },
];

export interface CommunityHighlight {
  badge: string;
  theme: string;
  quote: string;
  attribution: string;
  meta: string;
}

export const COMMUNITY_HIGHLIGHTS: CommunityHighlight[] = [
  {
    badge: "Personal Sourcing",
    theme: "They Go the Extra Mile",
    quote:
      "Roanoke regulars love that the family makes regular regional stock trips—including up to Northern Virginia & the D.C. metro area—and gladly takes requests if you are hunting for a specific ingredient.",
    attribution: "Roanoke r/roanoke & Neighborhood Regulars",
    meta: "Special Order Sourcing · Helpful Family Owners",
  },
  {
    badge: "Friday Restock Tip",
    theme: "Peak Fresh Produce & Arrivals",
    quote:
      "Local cooks recommend dropping in Friday afternoons when fresh herbs, leafy Asian vegetables, and specialty chilled shipments hit the shelves right before weekend cooking.",
    attribution: "Williamson Road Home Cooks",
    meta: "Friday Hours 3:00 PM – 10:00 PM · Fresh Inventory",
  },
  {
    badge: "Dense Selection",
    theme: "Compact Footprint, Mighty Aisles",
    quote:
      "Shoppers consistently note how well-stocked every aisle is for a cozy neighborhood store—from sauces, noodles, and snacks to pork belly, seafood, kimchi, and banana-leaf wrapped chả lụa.",
    attribution: "Roanoke Directory & Local Guide Feedback",
    meta: "~4.5★ Community Reputation · 95+ Local Reviews",
  },
  {
    badge: "Warm Welcome",
    theme: "Friendly Guidance for Every Cook",
    quote:
      "Whether you grew up cooking Vietnamese meals or are making your first pot of phở from scratch, the staff is genuinely patient, warm, and ready to point you to the right bottle or spice pack.",
    attribution: "Roanoke Valley Shoppers",
    meta: "Family-Owned · 2501 Williamson Rd NE",
  },
];

export const MARKET_PROMISES = [
  {
    title: "Family-Owned on Williamson Rd",
    text: "Serving Roanoke's Vietnamese, Pan-Asian, and adventurous home-cooking community with personal hospitality.",
  },
  {
    title: "Regional Restock Trips",
    text: "Fresh shipments brought in weekly—ask at the counter if you need a hard-to-find regional brand or herb.",
  },
  {
    title: "One-Stop Phở & Pantry Shop",
    text: "Pick up bones, spices, noodles, fresh herbs, fish sauce, and sriracha in a single five-minute stop.",
  },
  {
    title: "Convenient NE Roanoke Parking",
    text: "Easy pull-in parking right on Williamson Road NE, just minutes from Downtown Roanoke and Hollins.",
  },
];
