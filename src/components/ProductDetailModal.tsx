import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { calculatePriceBreakdown, formatINR, generateWhatsAppLink } from '../utils/pricing';
import { 
  X, 
  MessageCircle, 
  Calendar, 
  ShieldCheck, 
  Sparkles, 
  Scale, 
  Heart, 
  Check, 
  MapPin, 
  ChevronRight,
  Info
} from 'lucide-react';

export const ProductDetailModal: React.FC = () => {
  const { 
    activeProductModal, 
    setActiveProductModal, 
    goldRates, 
    storeInfo,
    toggleWishlist,
    isInWishlist,
    addToEnquiryTray,
    isInEnquiryTray,
    submitEnquiry
  } = useStore();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('14:00');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  if (!activeProductModal) return null;

  const product = activeProductModal;
  const breakdown = calculatePriceBreakdown(product, goldRates);
  const inWishlist = isInWishlist(product.id);
  const inEnquiry = isInEnquiryTray(product.id);

  const whatsAppMessage = `Namaste New Madras Jewellers,\nI would like to enquire about this piece:\n*${product.name}*\n• Code: ${product.id}\n• Metal: ${product.purity} (${product.hallmark})\n• Gross Weight: ~${product.weightGrams.toFixed(2)} grams\n• Craftsmanship: ${product.craftsmanshipStyle}\n• Est. Price: ${formatINR(breakdown.totalPrice)}\n\nCould you please let me know if it is available for trial at your Dharavi store or if it can be customized?`;

  const whatsAppLink = generateWhatsAppLink(storeInfo.phone, whatsAppMessage);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone) return;

    submitEnquiry({
      customerName,
      phone: customerPhone,
      productName: product.name,
      productId: product.id,
      category: product.category,
      message: `Requested trial appointment for ${product.name} on ${bookingDate || 'upcoming weekend'} at ${bookingTime}.`,
      enquiryType: 'Store Visit Appointment',
      preferredContact: 'WhatsApp',
    });

    setBookingSubmitted(true);
    setTimeout(() => {
      setBookingSubmitted(false);
      setShowBookingForm(false);
    }, 2800);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div 
        className="bg-[#FCFAF6] border border-[#D4AF65]/40 rounded-lg max-w-4xl w-full overflow-hidden shadow-2xl relative my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Close Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#D4AF65]/20 bg-[#F8F5EF]">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[#173D35] uppercase tracking-wider">
              {product.category}
            </span>
            <span className="text-gray-300">·</span>
            <span className="text-xs text-gray-500 font-mono">
              Item #{product.id}
            </span>
          </div>
          <button
            onClick={() => setActiveProductModal(null)}
            className="p-1.5 rounded-full text-gray-500 hover:text-gray-900 hover:bg-gray-200 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="grid grid-cols-1 md:grid-cols-2 max-h-[85vh] overflow-y-auto">
          {/* Left Column: Image & Thumbnails */}
          <div className="p-6 bg-[#F3EFE6]/50 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#D4AF65]/20">
            <div>
              <div className="relative aspect-4/3 rounded-md overflow-hidden bg-[#EAE5D9] border border-[#D4AF65]/30 shadow-inner flex items-center justify-center">
                <img
                  src={product.images[activeImageIndex] || product.images[0]}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
                <div className="absolute top-3 left-3 bg-[#173D35] text-[#D4AF65] text-xs font-semibold px-2.5 py-1 rounded-xs border border-[#D4AF65]/50 flex items-center gap-1.5 shadow-xs">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {product.hallmark}
                </div>
              </div>

              {/* Thumbnails if multiple images */}
              {product.images.length > 1 && (
                <div className="flex items-center gap-2 mt-3 overflow-x-auto">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`w-14 h-14 rounded-xs overflow-hidden border-2 transition-all shrink-0 ${activeImageIndex === idx ? 'border-[#173D35] scale-105' : 'border-transparent opacity-70 hover:opacity-100'}`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Store Trial Assurance */}
            <div className="mt-6 p-3.5 bg-white rounded-md border border-[#D4AF65]/30 text-xs text-gray-700 space-y-2">
              <div className="flex items-center gap-2 text-[#173D35] font-semibold">
                <MapPin className="w-4 h-4 text-[#D4AF65]" />
                <span>Available for Physical Inspection & Trial</span>
              </div>
              <p className="text-[11px] text-gray-600 leading-relaxed">
                Visit New Madras Jewellers in Dharavi, Mumbai to try this piece. We verify net weight & purity using our digital spectrometer in your presence.
              </p>
            </div>
          </div>

          {/* Right Column: Specifications, Breakdown & Actions */}
          <div className="p-6 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-[#173D35] font-serif leading-tight">
                    {product.name}
                  </h2>
                  <p className="text-xs text-[#5e5e5e] mt-1 flex items-center gap-2">
                    <span>{product.craftsmanshipStyle}</span>
                    <span>·</span>
                    <span>{product.occasion || 'Traditional & Auspicious'}</span>
                  </p>
                </div>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-2 rounded-full border transition-all ${inWishlist ? 'bg-red-50 text-red-600 border-red-200' : 'text-gray-400 border-gray-200 hover:text-red-500 hover:bg-red-50'}`}
                  aria-label="Wishlist"
                >
                  <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Description */}
              <p className="text-xs text-[#444444] mt-3 leading-relaxed">
                {product.description}
              </p>

              {/* Key Specifications Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mt-5">
                <div className="p-2.5 bg-[#FAF8F3] rounded-sm border border-[#D4AF65]/20">
                  <span className="text-[10px] text-gray-500 uppercase block font-medium">Purity</span>
                  <span className="text-sm font-bold text-[#173D35]">{product.purity}</span>
                </div>
                <div className="p-2.5 bg-[#FAF8F3] rounded-sm border border-[#D4AF65]/20">
                  <span className="text-[10px] text-gray-500 uppercase block font-medium">Gross Weight</span>
                  <span className="text-sm font-bold text-[#173D35] font-mono tabular-nums">
                    {product.weightGrams.toFixed(2)} g
                  </span>
                </div>
                <div className="p-2.5 bg-[#FAF8F3] rounded-sm border border-[#D4AF65]/20">
                  <span className="text-[10px] text-gray-500 uppercase block font-medium">Making Charge</span>
                  <span className="text-sm font-bold text-[#173D35] font-mono tabular-nums">
                    {product.makingChargesPercent}%
                  </span>
                </div>
              </div>

              {/* Transparent Price Calculation Box */}
              <div className="mt-5 p-3.5 bg-[#173D35]/5 rounded-md border border-[#D4AF65]/35">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-[#173D35] flex items-center gap-1">
                    <Scale className="w-3.5 h-3.5 text-[#D4AF65]" />
                    Transparent Price Breakdown
                  </span>
                  <span className="text-[11px] text-[#5e5e5e]">
                    Rate: {formatINR(breakdown.goldPricePerGram)}/g
                  </span>
                </div>
                <div className="space-y-1 text-xs text-gray-600">
                  <div className="flex justify-between">
                    <span>Gold Bullion Cost ({product.weightGrams}g × {formatINR(breakdown.goldPricePerGram)}):</span>
                    <span className="font-mono tabular-nums">{formatINR(breakdown.bullionCost)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Artisan Making Charges ({breakdown.makingChargesPercent}%):</span>
                    <span className="font-mono tabular-nums">{formatINR(breakdown.makingCharges)}</span>
                  </div>
                  <div className="flex justify-between text-gray-500 text-[11px]">
                    <span>GST (3% Indian Standard):</span>
                    <span className="font-mono tabular-nums">{formatINR(breakdown.gstAmount)}</span>
                  </div>
                  <div className="pt-2 mt-1 border-t border-[#D4AF65]/30 flex justify-between items-baseline font-bold text-[#173D35]">
                    <span className="text-sm">Total Estimated Value:</span>
                    <span className="text-xl font-bold font-mono tabular-nums text-[#173D35]">
                      {formatINR(breakdown.totalPrice)}
                    </span>
                  </div>
                </div>
                <div className="mt-2 text-[10px] text-gray-500 flex items-center gap-1">
                  <Info className="w-3 h-3 text-[#D4AF65]" />
                  <span>Final billing reflects exact spot bullion rate on purchase date.</span>
                </div>
              </div>
            </div>

            {/* Trial Booking Subform or Actions */}
            {showBookingForm ? (
              <form onSubmit={handleBookingSubmit} className="p-4 bg-white rounded-md border border-[#D4AF65] space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-[#173D35] uppercase tracking-wider">
                    Schedule Trial at Dharavi Showroom
                  </h4>
                  <button
                    type="button"
                    onClick={() => setShowBookingForm(false)}
                    className="text-xs text-gray-400 hover:text-gray-700"
                  >
                    Cancel
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full text-xs p-2 border border-gray-300 rounded-xs focus:border-[#173D35] focus:outline-hidden"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone (e.g. 9892418916)"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full text-xs p-2 border border-gray-300 rounded-xs focus:border-[#173D35] focus:outline-hidden"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] text-gray-500 block mb-0.5">Preferred Date</label>
                    <input
                      type="date"
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full text-xs p-1.5 border border-gray-300 rounded-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-500 block mb-0.5">Preferred Time</label>
                    <select
                      value={bookingTime}
                      onChange={(e) => setBookingTime(e.target.value)}
                      className="w-full text-xs p-1.5 border border-gray-300 rounded-xs"
                    >
                      <option value="11:30 AM">Morning (11:30 AM)</option>
                      <option value="02:30 PM">Afternoon (02:30 PM)</option>
                      <option value="05:30 PM">Evening (05:30 PM)</option>
                      <option value="07:30 PM">Night (07:30 PM)</option>
                    </select>
                  </div>
                </div>

                {bookingSubmitted ? (
                  <div className="p-2 bg-emerald-50 text-emerald-800 text-xs text-center font-medium rounded-xs">
                    Appointment requested! Our store staff will confirm shortly via WhatsApp.
                  </div>
                ) : (
                  <button
                    type="submit"
                    className="w-full py-2 text-xs font-semibold text-white bg-[#173D35] hover:bg-[#12312a] rounded-xs shadow-xs"
                  >
                    Confirm Store Visit
                  </button>
                )}
              </form>
            ) : (
              <div className="space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={whatsAppLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-[#173D35] hover:bg-[#12312a] rounded-sm transition-all flex items-center justify-center gap-2 shadow-sm text-center"
                  >
                    <MessageCircle className="w-4 h-4 text-[#25D366]" />
                    <span>Enquire on WhatsApp</span>
                  </a>

                  <button
                    onClick={() => {
                      if (!inEnquiry) {
                        addToEnquiryTray(product);
                      }
                    }}
                    className={`w-full py-2.5 px-4 text-xs font-medium rounded-sm border transition-colors flex items-center justify-center gap-2 ${inEnquiry ? 'bg-[#D4AF65]/20 border-[#D4AF65] text-[#173D35]' : 'bg-white border-[#D4AF65] text-[#173D35] hover:bg-[#FAF8F3]'}`}
                  >
                    {inEnquiry ? (
                      <>
                        <Check className="w-4 h-4 text-[#173D35]" />
                        <span>Added to Enquiry Tray</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 text-[#D4AF65]" />
                        <span>Add to Enquiry List</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  onClick={() => setShowBookingForm(true)}
                  className="w-full py-2 text-xs font-medium text-[#173D35] hover:text-black border border-gray-300 hover:border-gray-400 rounded-sm bg-white transition-colors flex items-center justify-center gap-1.5"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#D4AF65]" />
                  <span>Book In-Store Trial Appointment (Dharavi)</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
