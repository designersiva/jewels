import React, { useState } from 'react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { calculatePriceBreakdown, formatINR, generateWhatsAppLink } from '../utils/pricing';
import { Heart, MessageCircle, Eye, Plus, Check, ShieldCheck, Sparkles } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { 
    goldRates, 
    toggleWishlist, 
    isInWishlist, 
    addToEnquiryTray, 
    removeFromEnquiryTray, 
    isInEnquiryTray, 
    setActiveProductModal,
    storeInfo
  } = useStore();

  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const breakdown = calculatePriceBreakdown(product, goldRates);
  const inWishlist = isInWishlist(product.id);
  const inEnquiry = isInEnquiryTray(product.id);

  const whatsAppMessage = `Namaste New Madras Jewellers,\nI would like to enquire about this piece:\n*${product.name}*\n• Code: ${product.id}\n• Purity: ${product.purity} (${product.hallmark})\n• Gross Weight: ~${product.weightGrams.toFixed(2)}g\n• Estimated Price: ${formatINR(breakdown.totalPrice)}\n\nCould you please share details on availability at your Dharavi store?`;

  const whatsAppLink = generateWhatsAppLink(storeInfo.phone, whatsAppMessage);

  return (
    <div className="group bg-[#FCFAF6] border border-[#D4AF65]/25 rounded-md overflow-hidden flex flex-col hover:border-[#D4AF65] hover:shadow-md transition-all duration-300">
      {/* Image Container with Fallback */}
      <div className="relative aspect-4/3 bg-[#F0EDE6] overflow-hidden flex items-center justify-center">
        {!imageError && product.images.length > 0 ? (
          <img
            src={product.images[0]}
            alt={product.name}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            onLoad={() => setImageLoaded(true)}
            className={`w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          />
        ) : null}

        {/* Resilient Fallback Container */}
        {(imageError || !imageLoaded) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#173D35]/10 via-[#F8F5EF] to-[#D4AF65]/15">
            <div className="w-12 h-12 rounded-full border border-[#D4AF65] flex items-center justify-center text-[#D4AF65] bg-[#173D35]/5 mb-2 shadow-xs">
              <Sparkles className="w-6 h-6 text-[#D4AF65]" />
            </div>
            <span className="text-xs font-serif text-[#173D35] font-semibold tracking-wide">
              {product.name}
            </span>
            <span className="text-[10px] text-gray-500 mt-1 uppercase tracking-wider font-mono">
              {product.purity} · {product.weightGrams.toFixed(2)}g
            </span>
          </div>
        )}

        {/* Top Floating Tags */}
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 z-10">
          <span className="text-[10px] font-semibold text-[#173D35] bg-[#F8F5EF]/95 backdrop-blur-xs px-2 py-0.5 rounded-xs border border-[#D4AF65]/40 shadow-xs flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-[#D4AF65]" />
            {product.purity}
          </span>
          {product.isNewArrival && (
            <span className="text-[10px] font-medium text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-xs border border-emerald-200">
              New Design
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all z-10 ${inWishlist ? 'bg-red-50 text-red-600 shadow-sm' : 'bg-white/80 backdrop-blur-xs text-gray-600 hover:text-red-600 hover:bg-white shadow-xs'}`}
          aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} />
        </button>

        {/* Quick View Overlay Button */}
        <button
          onClick={() => setActiveProductModal(product)}
          className="absolute bottom-2.5 right-2.5 px-2.5 py-1 text-xs font-medium text-[#173D35] bg-white/90 backdrop-blur-xs hover:bg-[#173D35] hover:text-white rounded-xs shadow-xs border border-[#D4AF65]/40 transition-colors flex items-center gap-1 opacity-0 group-hover:opacity-100 duration-200 z-10"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Quick View</span>
        </button>
      </div>

      {/* Card Details */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Category & Craftsmanship */}
          <div className="flex items-center justify-between text-[11px] text-[#6B6B6B] mb-1">
            <span className="uppercase tracking-wider font-medium text-[#173D35]/80">
              {product.category}
            </span>
            <span className="text-gray-500 font-mono tabular-nums">
              Gross: {product.weightGrams.toFixed(2)}g
            </span>
          </div>

          {/* Product Title */}
          <h3 
            onClick={() => setActiveProductModal(product)}
            className="text-base font-semibold text-[#292929] hover:text-[#173D35] cursor-pointer line-clamp-1 transition-colors font-serif leading-snug"
          >
            {product.name}
          </h3>

          {/* Short specification & hallmark */}
          <p className="text-xs text-[#6B6B6B] mt-1 line-clamp-1">
            {product.craftsmanshipStyle} · {product.hallmark}
          </p>
        </div>

        {/* Pricing & CTA Actions */}
        <div className="mt-4 pt-3 border-t border-[#D4AF65]/20">
          <div className="flex items-baseline justify-between mb-3">
            <div>
              <span className="text-[10px] uppercase text-gray-500 block font-medium">
                Est. Price (Incl. GST)
              </span>
              <span className="text-lg font-bold text-[#173D35] font-mono tabular-nums">
                {formatINR(breakdown.totalPrice)}
              </span>
            </div>
            <span className="text-[11px] text-[#D4AF65] font-medium bg-[#173D35]/5 px-1.5 py-0.5 rounded-xs">
              Live Linked
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {/* Ask on WhatsApp */}
            <a
              href={whatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2 px-2 text-xs font-semibold text-white bg-[#173D35] hover:bg-[#12312a] rounded-sm transition-colors flex items-center justify-center gap-1.5 shadow-xs"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
              <span className="truncate">WhatsApp</span>
            </a>

            {/* Add to Enquiry Tray */}
            <button
              onClick={() => {
                if (inEnquiry) {
                  removeFromEnquiryTray(product.id);
                } else {
                  addToEnquiryTray(product);
                }
              }}
              className={`w-full py-2 px-2 text-xs font-medium rounded-sm border transition-colors flex items-center justify-center gap-1 truncate ${inEnquiry ? 'bg-[#D4AF65]/15 border-[#D4AF65] text-[#173D35]' : 'bg-white border-[#D4AF65]/40 text-[#292929] hover:border-[#173D35] hover:text-[#173D35]'}`}
            >
              {inEnquiry ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#173D35]" />
                  <span>In Tray</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5 text-[#D4AF65]" />
                  <span>Enquire</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
