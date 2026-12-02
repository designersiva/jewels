import { Product, GoldRates, MetalPurity } from '../types';

export function getRateForPurity(purity: MetalPurity, rates: GoldRates): number {
  switch (purity) {
    case '24KT':
      return rates.gold24kPerGram;
    case '22KT':
      return rates.gold22kPerGram;
    case '18KT':
      return rates.gold18kPerGram;
    case 'Silver 925':
      return rates.silverPerGram;
    default:
      return rates.gold22kPerGram;
  }
}

export interface PriceBreakdown {
  goldPricePerGram: number;
  bullionCost: number;
  makingCharges: number;
  makingChargesPercent: number;
  gstAmount: number; // 3%
  totalPrice: number;
  weightGrams: number;
  purity: MetalPurity;
}

export function calculatePriceBreakdown(product: Product, rates: GoldRates): PriceBreakdown {
  if (product.priceType === 'fixed' && product.fixedPrice) {
    const gst = Math.round(product.fixedPrice * 0.03);
    return {
      goldPricePerGram: 0,
      bullionCost: product.fixedPrice,
      makingCharges: 0,
      makingChargesPercent: 0,
      gstAmount: gst,
      totalPrice: product.fixedPrice + gst,
      weightGrams: product.weightGrams,
      purity: product.purity,
    };
  }

  const ratePerGram = getRateForPurity(product.purity, rates);
  const bullionCost = Math.round(ratePerGram * product.weightGrams);
  const makingCharges = Math.round(bullionCost * (product.makingChargesPercent / 100));
  const subtotal = bullionCost + makingCharges;
  const gstAmount = Math.round(subtotal * 0.03); // Standard 3% Indian GST on Gold jewellery
  const totalPrice = subtotal + gstAmount;

  return {
    goldPricePerGram: ratePerGram,
    bullionCost,
    makingCharges,
    makingChargesPercent: product.makingChargesPercent,
    gstAmount,
    totalPrice,
    weightGrams: product.weightGrams,
    purity: product.purity,
  };
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function generateWhatsAppLink(phone: string, message: string): string {
  // Clean phone number: remove spaces, dashes, plus, leading zeros
  let cleaned = phone.replace(/\D/g, '');
  if (cleaned.startsWith('0')) {
    cleaned = cleaned.substring(1);
  }
  if (!cleaned.startsWith('91')) {
    cleaned = '91' + cleaned;
  }
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(message)}`;
}
