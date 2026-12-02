import { Product, GoldRates, StoreInfo, CustomerEnquiry, StoreReview } from '../types';

export const initialStoreInfo: StoreInfo = {
  name: "New Madras Jewellers",
  tagline: "Timeless Beauty. Trusted Craftsmanship.",
  foundedYear: 1988,
  address: "Shop No. 4, Jasmine Mill Road, Near Dharavi Bus Depot",
  landmark: "Opposite Matunga Labor Camp Junction",
  area: "Dharavi",
  city: "Mumbai",
  pincode: "400017",
  phone: "098924 18916",
  whatsapp: "919892418916",
  email: "contact@newmadrasjewellers.com",
  openingHours: "10:30 AM – 9:00 PM",
  workingDays: "Open All 7 Days (Monday to Sunday)",
  googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15082.721245781313!2d72.8465104443141!3d19.043743817454807!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c92b23a7e589%3A0xb366bc040c5f0b50!2sDharavi%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  googleMapsDirectionsUrl: "https://maps.google.com/?q=New+Madras+Jewellers+Dharavi+Mumbai+400017"
};

export const initialGoldRates: GoldRates = {
  gold24kPerGram: 7540,
  gold22kPerGram: 6915,
  gold18kPerGram: 5655,
  silverPerGram: 92,
  lastUpdated: "Today, 10:15 AM",
  marketLocation: "Mumbai Bullion Association (Zaveri Bazaar Benchmark)"
};

export const initialProducts: Product[] = [
  {
    id: "NMJ-NK-001",
    name: "Royal Mayura 22KT Bridal Temple Necklace",
    category: "Bridal Jewellery",
    purity: "22KT",
    weightGrams: 42.60,
    makingChargesPercent: 12,
    priceType: "calculated",
    description: "Exquisite hand-carved peacock temple motif crafted with pure South Indian gold antique finishing. Accented with natural Burmese ruby droplets and real freshwater seed pearls.",
    craftsmanshipStyle: "Temple Jewellery",
    hallmark: "BIS 916 Hallmarked",
    images: [
      "https://images.openai.com/static-rsc-4/V9aRGUMGKg3lDPUCMqttM-c08ahsWkY6xL1AvNKvGl8vR72VRfEUKkQZnrqFu7gd6WD9DFY3-CxMY0g6FvZ3WiJ7CZCAa157JTQYlb4-CO2veCCh_ChZwZLMXFwrfSGs5ms6h70IloCTeITm3-CxjC3hCb6K9Q20Pdciigwqss0?purpose=inline",
      "https://images.openai.com/static-rsc-4/TwLA6TiLOrasFhtnR1lIOZwfzfz71QnjWWcrcBQ4nLDJ_ohGcWlnPbPXYkSQznyYu96MqYyhDd7VSM_JuX5ShpJgwWTWHGnhLaisKW0ys3vL5g76yc5GF3G9fa9GAGJKMuS2HbHWF3sRqsW6IxSBA23dsEr-erhcYxULmaCIwFs?purpose=inline"
    ],
    inStock: true,
    featured: true,
    isNewArrival: false,
    occasion: "Bridal & Wedding"
  },
  {
    id: "NMJ-ER-002",
    name: "Traditional Jali Work Majestic Gold Jhumkas",
    category: "Earrings",
    purity: "22KT",
    weightGrams: 16.85,
    makingChargesPercent: 14,
    priceType: "calculated",
    description: "Classic multi-tiered gold jhumka earrings featuring meticulous hand-pierced jali lattice work, floral ear tops, and delicate chime drops that sway with grace.",
    craftsmanshipStyle: "Filigree",
    hallmark: "BIS 916 Hallmarked",
    images: [
      "https://images.openai.com/static-rsc-4/jwkbhyOZM8M-PtLwdKUtz0ChrNeUyOwxSXFkrHYh0_D2r4pPO8zQ2prNhdMJCCgxu_T97puHzI4l2xlp_9vLMQxS9IbEWYKU-We5Ye-uML0HQraTewmv-uEJahVuKQGGFdq8gniJJPS6s8nPbdZ6P81OShEHQPhpIjTLfUbeJ6s?purpose=inline"
    ],
    inStock: true,
    featured: true,
    isNewArrival: true,
    occasion: "Festive & Festive Occasions"
  },
  {
    id: "NMJ-BG-003",
    name: "Lakshmi Kasu Embossed Antique Kada Bangles (Pair)",
    category: "Bangles",
    purity: "22KT",
    weightGrams: 36.20,
    makingChargesPercent: 11,
    priceType: "calculated",
    description: "Pair of auspicious Goddess Lakshmi embossed coin kadas with screw-lock security. Handcrafted with traditional matte antique patina finish, perfect for festive poojas.",
    craftsmanshipStyle: "Antique Gold",
    hallmark: "BIS 916 Hallmarked",
    images: [
      "https://images.openai.com/static-rsc-4/LDmBsuO6lGA0hZ7rgSElQ_yPUwF7_y8BuiUVwmrDZjr7oM8xe5dNYoVNODM6nLHhaoE0ZCjfmdTRkXz_7Z5qKFHcnrUuM3m9QA1scmzTH6_IKGmaCmvM9mZaNGKhOEUlGYrdL1YZqCFp1P7g9ErLIsbyJSDiLpse6Q-JXJwi3zE?purpose=inline"
    ],
    inStock: true,
    featured: true,
    isNewArrival: false,
    occasion: "Akshaya Tritiya & Bridal"
  },
  {
    id: "NMJ-RG-004",
    name: "Padma Floral Cluster 22KT Gold Cocktail Ring",
    category: "Rings",
    purity: "22KT",
    weightGrams: 7.40,
    makingChargesPercent: 15,
    priceType: "calculated",
    description: "Statement cocktail ring featuring blooming lotus petal layering with granular filigree center and adjustable comfort band. Designed for daily celebration or gifts.",
    craftsmanshipStyle: "Contemporary",
    hallmark: "BIS 916 Hallmarked",
    images: [
      "https://images.openai.com/static-rsc-4/-v7LyBISZOCoacKGftp6jh7qj1VFs_-MLe1VpnQML4gUdxP4r_USja1XwYLAAPJ9-UJj3tidNfuM7kZhMlFnG76-9ObirPSYHNzC-lQwyLD4WHFgD2RJVvX23Z0VW5-ZWefXEUPiYvQEwpiN7vAIk69kaavP1fFZkDiQ7EDxKG0?purpose=inline"
    ],
    inStock: true,
    featured: false,
    isNewArrival: true,
    occasion: "Festive & Engagement"
  },
  {
    id: "NMJ-CH-005",
    name: "Men's Solid 22KT Royal Nawabi Rope Chain",
    category: "Chains",
    purity: "22KT",
    weightGrams: 28.50,
    makingChargesPercent: 9,
    priceType: "calculated",
    description: "Sturdy and masculine 22KT gold intertwined rope chain with high-polish diamond-cut faceting that catches light subtly. Fitted with heavy-duty lobster clasp.",
    craftsmanshipStyle: "Plain Gold",
    hallmark: "BIS 916 Hallmarked",
    images: [
      "https://images.openai.com/static-rsc-4/iHkZF9Qhrg4WGXkIj0-3zcggCFK5Nj_I5zsHm0F8lo33auBIXTBTYV3a6T-JP3ECOhabWovuNnVmI21LZOtKafBhmJCUjOEHg02pCxi8eEV5dcE9rvrqP5TIak1HTubosVO0-i1UxYh9TdEylJv3uB7KMc1YlNDf7RyI1o0alr4?purpose=inline"
    ],
    inStock: true,
    featured: false,
    isNewArrival: false,
    occasion: "Daily Wear & Special Occasion"
  },
  {
    id: "NMJ-MS-006",
    name: "Aura Sacred 22KT Gold & Black Bead Mangalsutra",
    category: "Mangalsutra",
    purity: "22KT",
    weightGrams: 11.20,
    makingChargesPercent: 13,
    priceType: "calculated",
    description: "Lightweight auspicious double-strand black bead chain with a contemporary circular pendant adorned with 22KT solid gold wirework. Ideal for modern daily working wear.",
    craftsmanshipStyle: "Contemporary",
    hallmark: "BIS 916 Hallmarked",
    images: [
      "https://images.openai.com/static-rsc-4/TwLA6TiLOrasFhtnR1lIOZwfzfz71QnjWWcrcBQ4nLDJ_ohGcWlnPbPXYkSQznyYu96MqYyhDd7VSM_JuX5ShpJgwWTWHGnhLaisKW0ys3vL5g76yc5GF3G9fa9GAGJKMuS2HbHWF3sRqsW6IxSBA23dsEr-erhcYxULmaCIwFs?purpose=inline"
    ],
    inStock: true,
    featured: true,
    isNewArrival: true,
    occasion: "Wedding & Daily Auspicious"
  },
  {
    id: "NMJ-NK-007",
    name: "Choker Haar Kundan & Uncut Polki Bridal Set",
    category: "Necklaces",
    purity: "22KT",
    weightGrams: 54.80,
    makingChargesPercent: 15,
    priceType: "calculated",
    description: "Grand Maharani collar choker necklace handset with hand-cut polki stones, meenakari enamel work on the reverse side, and emerald green bead drop fringes.",
    craftsmanshipStyle: "Kundan & Polki",
    hallmark: "BIS 916 Hallmarked",
    images: [
      "https://images.openai.com/static-rsc-4/V9aRGUMGKg3lDPUCMqttM-c08ahsWkY6xL1AvNKvGl8vR72VRfEUKkQZnrqFu7gd6WD9DFY3-CxMY0g6FvZ3WiJ7CZCAa157JTQYlb4-CO2veCCh_ChZwZLMXFwrfSGs5ms6h70IloCTeITm3-CxjC3hCb6K9Q20Pdciigwqss0?purpose=inline"
    ],
    inStock: true,
    featured: true,
    isNewArrival: false,
    occasion: "Bridal Grand Reception"
  },
  {
    id: "NMJ-CN-008",
    name: "Auspicious 24KT Lakshmi Ganesh Pure Gold Coin (10g)",
    category: "Coins & Bars",
    purity: "24KT",
    weightGrams: 10.00,
    makingChargesPercent: 3,
    priceType: "calculated",
    description: "999.9 pure 24KT bullion gold coin stamped with Goddess Lakshmi and Lord Ganesh blessings. Tamper-proof Certicard packaging with verified assay certificate.",
    craftsmanshipStyle: "Plain Gold",
    hallmark: "BIS 999 Hallmark Assayed",
    images: [
      "https://images.openai.com/static-rsc-4/QLMY6xyB4q3pQGvG5jhyedx7uun7H5N3XHrFcQspqy-Fv7xt-TL0PgwPUsDRiOphbaKplD7QolTEMWABrHiwNGeP4qtRmJdyxEGDZ1yxag4U5X2gXJYsKkge41VA5XEKgLI-upSPvTpIFiOllOPtvoY-0Hrm2cozO2h6TAKKMt0?purpose=inline"
    ],
    inStock: true,
    featured: false,
    isNewArrival: false,
    occasion: "Investment & Akshaya Tritiya"
  },
  {
    id: "NMJ-ER-009",
    name: "Chandbali Moon Drops in 22KT Antique Finish",
    category: "Earrings",
    purity: "22KT",
    weightGrams: 14.10,
    makingChargesPercent: 13,
    priceType: "calculated",
    description: "Regal crescent moon chandbali earrings adorned with clustered golden beads and synthetic ruby highlights. Perfectly balanced for festive comfort.",
    craftsmanshipStyle: "Antique Gold",
    hallmark: "BIS 916 Hallmarked",
    images: [
      "https://images.openai.com/static-rsc-4/jwkbhyOZM8M-PtLwdKUtz0ChrNeUyOwxSXFkrHYh0_D2r4pPO8zQ2prNhdMJCCgxu_T97puHzI4l2xlp_9vLMQxS9IbEWYKU-We5Ye-uML0HQraTewmv-uEJahVuKQGGFdq8gniJJPS6s8nPbdZ6P81OShEHQPhpIjTLfUbeJ6s?purpose=inline"
    ],
    inStock: true,
    featured: false,
    isNewArrival: true,
    occasion: "Diwali & Sangeet"
  },
  {
    id: "NMJ-BG-010",
    name: "Filigree Daily-Wear Sleek Gold Bangle Set (4 Pcs)",
    category: "Bangles",
    purity: "22KT",
    weightGrams: 24.00,
    makingChargesPercent: 10,
    priceType: "calculated",
    description: "Set of 4 lightweight yet durable 22KT daily wear bangles with subtle laser diamond-cut facets. Seamless slip-on comfort with lifetime structural guarantee.",
    craftsmanshipStyle: "Filigree",
    hallmark: "BIS 916 Hallmarked",
    images: [
      "https://images.openai.com/static-rsc-4/LDmBsuO6lGA0hZ7rgSElQ_yPUwF7_y8BuiUVwmrDZjr7oM8xe5dNYoVNODM6nLHhaoE0ZCjfmdTRkXz_7Z5qKFHcnrUuM3m9QA1scmzTH6_IKGmaCmvM9mZaNGKhOEUlGYrdL1YZqCFp1P7g9ErLIsbyJSDiLpse6Q-JXJwi3zE?purpose=inline"
    ],
    inStock: true,
    featured: false,
    isNewArrival: false,
    occasion: "Office & Daily Wear"
  }
];

export const initialEnquiries: CustomerEnquiry[] = [
  {
    id: "ENQ-901",
    customerName: "Pooja Sharma",
    phone: "98201 44521",
    email: "pooja.sharma@gmail.com",
    productName: "Royal Mayura 22KT Bridal Temple Necklace",
    productId: "NMJ-NK-001",
    category: "Bridal Jewellery",
    message: "Planning for my wedding in December. Wanted to inspect this necklace in person and check if matching mathapatti is available.",
    enquiryType: "Store Visit Appointment",
    preferredContact: "WhatsApp",
    status: "Store Visit Scheduled",
    createdAt: "2026-10-12T14:30:00Z",
    adminNotes: "Client visiting store on Saturday 3:30 PM with family. Requested trial room."
  },
  {
    id: "ENQ-902",
    customerName: "Ramesh Patel",
    phone: "98670 99214",
    email: "ramesh.patel@pateltextiles.in",
    productName: "Men's Solid 22KT Royal Nawabi Rope Chain",
    productId: "NMJ-CH-005",
    category: "Chains",
    message: "Can you provide this in 32 grams and 24-inch length? Also want to exchange 18g of old gold chain.",
    enquiryType: "Custom Jewellery",
    preferredContact: "Phone Call",
    status: "Contacted",
    createdAt: "2026-10-13T11:20:00Z",
    adminNotes: "Quoted net difference after old gold melt value. Agreed on 10% making charges."
  },
  {
    id: "ENQ-903",
    customerName: "Sunita Deshmukh",
    phone: "98920 18233",
    email: "sunita.d@rediffmail.com",
    productName: "Traditional Jali Work Majestic Gold Jhumkas",
    productId: "NMJ-ER-002",
    category: "Earrings",
    message: "Is this pair currently in stock at the Dharavi showroom? Would like to come tomorrow after 5 PM.",
    enquiryType: "Product Enquiry",
    preferredContact: "WhatsApp",
    status: "New",
    createdAt: "2026-10-14T08:15:00Z"
  }
];

export const initialReviews: StoreReview[] = [
  {
    id: "REV-1",
    name: "Dr. Arvind Kamble",
    location: "Matunga, Mumbai",
    rating: 5,
    review: "Our family has been purchasing all our gold from New Madras Jewellers since 1995. Their transparency on purity testing and weighing right before our eyes is unmatched anywhere in Mumbai.",
    date: "September 2026",
    occasion: "Daughter's Wedding Jewellery"
  },
  {
    id: "REV-2",
    name: "Meenakshi Sundaram",
    location: "Dharavi, Mumbai",
    rating: 5,
    review: "Authentic South Indian temple craftsmanship! The karigars here crafted an antique Kasu Mala for our daughter exactly as pictured from my grandmother's heirloom design. Truly trusted local jewellers.",
    date: "August 2026",
    occasion: "Custom Heirloom Re-crafting"
  },
  {
    id: "REV-3",
    name: "Imran Qureshi",
    location: "Mahim, Mumbai",
    rating: 5,
    review: "Best gold exchange value in the area. No hidden deductions or melting losses; they tested my old gold on their digital spectrometer and gave full market rate against new 22k bangles.",
    date: "October 2026",
    occasion: "Old Gold Exchange"
  }
];
