export type JewelleryCategory = 
  | 'Rings'
  | 'Earrings'
  | 'Necklaces'
  | 'Chains'
  | 'Bangles'
  | 'Bridal Jewellery'
  | 'Mangalsutra'
  | 'Coins & Bars';

export type MetalPurity = '22KT' | '18KT' | '24KT' | 'Silver 925';

export interface Product {
  id: string;
  name: string;
  category: JewelleryCategory;
  purity: MetalPurity;
  weightGrams: number;
  makingChargesPercent: number; // e.g. 12%
  priceType: 'calculated' | 'fixed' | 'on_request';
  fixedPrice?: number;
  description: string;
  craftsmanshipStyle: 'Temple Jewellery' | 'Antique Gold' | 'Kundan & Polki' | 'Contemporary' | 'Filigree' | 'Plain Gold';
  hallmark: string; // e.g., "BIS 916 Certified"
  images: string[];
  inStock: boolean;
  featured: boolean;
  isNewArrival?: boolean;
  occasion?: string;
}

export interface GoldRates {
  gold24kPerGram: number;
  gold22kPerGram: number;
  gold18kPerGram: number;
  silverPerGram: number;
  lastUpdated: string;
  marketLocation: string;
}

export interface StoreInfo {
  name: string;
  tagline: string;
  foundedYear: number;
  address: string;
  landmark: string;
  area: string;
  city: string;
  pincode: string;
  phone: string;
  whatsapp: string;
  email: string;
  openingHours: string;
  workingDays: string;
  googleMapsEmbedUrl: string;
  googleMapsDirectionsUrl: string;
}

export interface CustomerEnquiry {
  id: string;
  customerName: string;
  phone: string;
  email?: string;
  productName?: string;
  productId?: string;
  category?: string;
  message: string;
  enquiryType: 'Product Enquiry' | 'Custom Jewellery' | 'Old Gold Exchange' | 'Store Visit Appointment';
  preferredContact: 'WhatsApp' | 'Phone Call';
  status: 'New' | 'Contacted' | 'Store Visit Scheduled' | 'Completed';
  createdAt: string;
  adminNotes?: string;
}

export interface StoreReview {
  id: string;
  name: string;
  location: string;
  rating: number;
  review: string;
  date: string;
  occasion: string;
}
