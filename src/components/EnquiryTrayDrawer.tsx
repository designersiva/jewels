import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { calculatePriceBreakdown, formatINR, generateWhatsAppLink } from '../utils/pricing';
import { X, Trash2, ShoppingBag, MessageCircle, Send, Check, Sparkles } from 'lucide-react';

export const EnquiryTrayDrawer: React.FC = () => {
  const { 
    isEnquiryTrayOpen, 
    setIsEnquiryTrayOpen, 
    enquiryTray, 
    removeFromEnquiryTray, 
    clearEnquiryTray,
    goldRates,
    storeInfo,
    submitEnquiry
  } = useStore();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [enquiryNote, setEnquiryNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isEnquiryTrayOpen) return null;

  const totalEstimatedWeight = enquiryTray.reduce((acc, item) => acc + item.weightGrams, 0);
  const totalEstimatedPrice = enquiryTray.reduce((acc, item) => {
    return acc + calculatePriceBreakdown(item, goldRates).totalPrice;
  }, 0);

  // Consolidated WhatsApp message
  const itemsText = enquiryTray
    .map((item, idx) => {
      const b = calculatePriceBreakdown(item, goldRates);
      return `${idx + 1}. *${item.name}* (${item.purity}, ~${item.weightGrams.toFixed(2)}g, Est: ${formatINR(b.totalPrice)})`;
    })
    .join('\n');

  const whatsAppMessage = `Namaste New Madras Jewellers,\nI am interested in enquirying about the following ${enquiryTray.length} piece(s) from your collection:\n\n${itemsText}\n\n• *Total Est. Weight:* ~${totalEstimatedWeight.toFixed(2)} grams\n• *Est. Total Value:* ~${formatINR(totalEstimatedPrice)}\n${customerName ? `• Customer: ${customerName} (${customerPhone})` : ''}\n${enquiryNote ? `• Note: ${enquiryNote}` : ''}\n\nPlease let me know if these pieces are available for viewing at the Dharavi showroom.`;

  const whatsAppLink = generateWhatsAppLink(storeInfo.phone, whatsAppMessage);

  const handleSubmitEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone) return;

    submitEnquiry({
      customerName,
      phone: customerPhone,
      productName: `${enquiryTray.length} Jewellery Items Consolidated`,
      message: `Enquiry tray submitted: \n${itemsText} \nNote: ${enquiryNote || 'No specific note'}`,
      enquiryType: 'Product Enquiry',
      preferredContact: 'WhatsApp',
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      clearEnquiryTray();
      setIsEnquiryTrayOpen(false);
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div 
        className="w-full max-w-md bg-[#FCFAF6] h-full shadow-2xl flex flex-col justify-between border-l border-[#D4AF65]/40"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-[#D4AF65]/30 bg-[#F8F5EF] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#173D35]" />
            <h3 className="text-base font-bold text-[#173D35] font-serif">
              Jewellery Enquiry Tray
            </h3>
            <span className="text-xs bg-[#173D35] text-[#D4AF65] font-bold px-2 py-0.5 rounded-full font-mono">
              {enquiryTray.length}
            </span>
          </div>
          <button
            onClick={() => setIsEnquiryTrayOpen(false)}
            className="p-1 text-gray-500 hover:text-gray-900 rounded-full"
            aria-label="Close tray"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="p-4 sm:p-5 flex-1 overflow-y-auto space-y-4">
          {enquiryTray.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-gray-500 space-y-3">
              <div className="w-16 h-16 rounded-full bg-[#173D35]/5 border border-[#D4AF65]/30 flex items-center justify-center text-[#D4AF65]">
                <Sparkles className="w-8 h-8 text-[#D4AF65]" />
              </div>
              <h4 className="text-sm font-semibold text-[#173D35]">Your Enquiry Tray is Empty</h4>
              <p className="text-xs text-gray-500 max-w-xs leading-relaxed">
                Browse our necklaces, jhumkas, bridal sets, and bangles. Click "Enquire" on any piece to add it here and enquire together!
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-gray-500 pb-1 border-b border-gray-200">
                <span>Selected Items ({enquiryTray.length})</span>
                <button
                  onClick={clearEnquiryTray}
                  className="text-red-600 hover:underline text-[11px]"
                >
                  Clear all
                </button>
              </div>

              {enquiryTray.map((item) => {
                const breakdown = calculatePriceBreakdown(item, goldRates);
                return (
                  <div
                    key={item.id}
                    className="p-3 bg-white rounded-md border border-[#D4AF65]/25 flex items-center gap-3 relative shadow-2xs"
                  >
                    <div className="w-14 h-14 rounded-xs overflow-hidden bg-gray-100 shrink-0 border border-gray-200">
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    </div>
                    <div className="flex-1 min-w-0 pr-6">
                      <h4 className="text-xs font-semibold text-[#173D35] truncate font-serif">
                        {item.name}
                      </h4>
                      <p className="text-[11px] text-gray-500 font-mono">
                        {item.purity} · {item.weightGrams.toFixed(2)}g
                      </p>
                      <p className="text-xs font-bold text-[#173D35] font-mono mt-0.5">
                        {formatINR(breakdown.totalPrice)}
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromEnquiryTray(item.id)}
                      className="absolute top-2 right-2 p-1 text-gray-400 hover:text-red-600 transition-colors"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}

              {/* Summary Box */}
              <div className="p-3.5 bg-[#173D35]/5 rounded-md border border-[#D4AF65]/40 space-y-1.5 text-xs">
                <div className="flex justify-between text-gray-600">
                  <span>Total Approximate Weight:</span>
                  <span className="font-mono font-semibold text-[#173D35]">
                    ~{totalEstimatedWeight.toFixed(2)} grams
                  </span>
                </div>
                <div className="flex justify-between text-[#173D35] font-bold text-sm pt-1 border-t border-[#D4AF65]/30">
                  <span>Estimated Total (Incl. GST):</span>
                  <span className="font-mono">
                    {formatINR(totalEstimatedPrice)}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer Actions */}
        {enquiryTray.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-[#D4AF65]/30 bg-[#F8F5EF] space-y-3">
            {submitted ? (
              <div className="p-3 bg-emerald-100 text-emerald-800 rounded-md text-xs font-medium text-center flex items-center justify-center gap-1.5">
                <Check className="w-4 h-4" />
                <span>Enquiry submitted to New Madras Jewellers! We will reply on WhatsApp.</span>
              </div>
            ) : (
              <>
                {/* 1-Click WhatsApp Enquiry */}
                <a
                  href={whatsAppLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-[#173D35] hover:bg-[#12312a] rounded-sm transition-all flex items-center justify-center gap-2 shadow-sm text-center"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>Send All to WhatsApp (098924 18916)</span>
                </a>

                {/* Direct Submission Form */}
                <form onSubmit={handleSubmitEnquiry} className="space-y-2 pt-2 border-t border-gray-200">
                  <span className="text-[11px] font-semibold text-[#173D35] block">
                    Or leave your contact for an official callback:
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="text-xs p-2 bg-white border border-gray-300 rounded-xs"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Mobile No."
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="text-xs p-2 bg-white border border-gray-300 rounded-xs"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Specific questions / requirements (optional)"
                    value={enquiryNote}
                    onChange={(e) => setEnquiryNote(e.target.value)}
                    className="w-full text-xs p-2 bg-white border border-gray-300 rounded-xs"
                  />
                  <button
                    type="submit"
                    className="w-full py-2 text-xs font-semibold text-[#173D35] bg-[#D4AF65] hover:bg-[#b89345] rounded-xs transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Enquiry Online</span>
                  </button>
                </form>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
