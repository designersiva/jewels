import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { generateWhatsAppLink } from '../utils/pricing';
import { 
  Sparkles, 
  Scale, 
  RotateCcw, 
  ShieldCheck, 
  Award, 
  MessageCircle, 
  CheckCircle2, 
  Calendar,
  Send,
  Check
} from 'lucide-react';

export const ServicesPage: React.FC = () => {
  const { storeInfo, submitEnquiry } = useStore();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [serviceType, setServiceType] = useState('Custom Goldsmith Design');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const servicesList = [
    {
      title: 'Bespoke Goldsmith & Custom Designing',
      desc: 'Bring your family heirlooms, sketches, or reference photos. Our in-house karigars craft 22KT gold ornaments tailored to your exact weight and aesthetic.',
      highlights: ['Custom CAD modeling', 'Handcrafted filigree & temple art', 'Progress photos shared on WhatsApp'],
      icon: Sparkles
    },
    {
      title: '100% Transparent Old Gold Exchange',
      desc: 'Exchange your old hallmarked or non-hallmarked jewellery for brand-new designs. We melt and test gold in your presence using digital spectrometers with zero hidden deductions.',
      highlights: ['Spot bullion market rates', 'Zero melting bias', 'Upgrade to 22KT BIS 916'],
      icon: Scale
    },
    {
      title: 'Jewellery Polishing & Ultrasonic Restoration',
      desc: 'Bring your dulled antique pieces or daily wear chains back to their original showroom luster. Fast same-day service available at our Dharavi shop.',
      highlights: ['Ultrasonic deep cleaning', 'Rhodium & antique matte plating', 'Prong tightening & stone replacement'],
      icon: RotateCcw
    },
    {
      title: 'Bridal Trousseau Consultation',
      desc: 'Comprehensive bridal suites designed to complement regional wedding traditions — South Indian, Maharashtrian, Gujarati, and North Indian bridal wear.',
      highlights: ['Private trial suite', 'Complete sets (Haar, Jhumkas, Bangles, Maang Tikka)', 'Budget-tailored gram weight planning'],
      icon: Award
    },
    {
      title: 'Gold Purity Assay & Valuation',
      desc: 'Need certified purity evaluation for gold holdings, wills, or wealth records? We provide verified weight and karat valuation certificates.',
      highlights: ['Computerized XRF spectrometer test', 'Printed valuation statement', 'Government BIS standards compliance'],
      icon: ShieldCheck
    },
    {
      title: 'Auspicious & Corporate Coin Gifting',
      desc: 'Order certified 24KT pure gold (999.9) and 999 fine silver coins for Akshaya Tritiya, Diwali Laxmi Pooja, weddings, and corporate milestones.',
      highlights: ['Tamper-proof Certicard packaging', '1g to 50g denominations', 'Custom corporate logo embossing on bulk'],
      icon: Calendar
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone) return;

    submitEnquiry({
      customerName,
      phone: customerPhone,
      productName: `Service Request: ${serviceType}`,
      message: `Customer requested service: ${serviceType}. Notes: ${notes || 'None'}`,
      enquiryType: serviceType.includes('Custom') ? 'Custom Jewellery' : serviceType.includes('Exchange') ? 'Old Gold Exchange' : 'Store Visit Appointment',
      preferredContact: 'WhatsApp',
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setNotes('');
    }, 3000);
  };

  const directServiceWhatsApp = generateWhatsAppLink(
    storeInfo.phone,
    `Namaste New Madras Jewellers, I would like to enquire about your services (Custom Designing / Old Gold Exchange / Restoration).`
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-16">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF65]">
          Certified Artisanal Services
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#173D35] font-serif">
          Our Store Services
        </h1>
        <p className="text-xs sm:text-sm text-gray-600">
          More than a jewellery showroom — New Madras Jewellers is your trusted partner for custom crafting, ethical gold valuation, and lifelong ornament maintenance in Dharavi, Mumbai.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {servicesList.map((srv, idx) => {
          const Icon = srv.icon;
          return (
            <div
              key={idx}
              className="bg-white p-6 rounded-md border border-[#D4AF65]/30 hover:border-[#173D35] hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-sm bg-[#173D35] text-[#D4AF65] flex items-center justify-center border border-[#D4AF65]/40">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#173D35] font-serif">
                  {srv.title}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {srv.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-gray-100 space-y-1.5 text-xs">
                {srv.highlights.map((h, hIdx) => (
                  <div key={hIdx} className="flex items-center gap-2 text-gray-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF65] shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Service Enquiry Form + WhatsApp CTA Banner */}
      <div className="bg-[#FAF8F3] border-2 border-[#D4AF65] rounded-lg p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-md">
        <div className="lg:col-span-6 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF65]">
            Consult Our Master Craftsmen
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#173D35] font-serif">
            Book a Service Consultation
          </h2>
          <p className="text-xs text-gray-600 leading-relaxed">
            Whether you want to re-melt antique family ornaments into modern wearable bangles, or schedule a bridal trial room, we invite you to connect directly with our Dharavi store.
          </p>

          <div className="pt-2">
            <a
              href={directServiceWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#173D35] hover:bg-[#12312a] rounded-sm transition-colors shadow-xs"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>Discuss on WhatsApp (098924 18916)</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white p-6 rounded-md border border-gray-200 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-semibold text-gray-700 block mb-1">Your Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Anjali Mehta"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-xs"
                />
              </div>

              <div>
                <label className="font-semibold text-gray-700 block mb-1">Contact Phone</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 9892418916"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-xs"
                />
              </div>
            </div>

            <div>
              <label className="font-semibold text-gray-700 block mb-1">Service Needed</label>
              <select
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-xs bg-white"
              >
                <option value="Custom Goldsmith Design">Custom Goldsmith & CAD Design</option>
                <option value="Old Gold Exchange">100% Old Gold Exchange & Melt Valuation</option>
                <option value="Jewellery Polishing & Repair">Jewellery Polishing & Restoration</option>
                <option value="Bridal Trousseau Consultation">Bridal Trousseau Trial Consultation</option>
                <option value="Bullion & Coin Gifting">24KT Gold & Silver Bullion Coins</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-gray-700 block mb-1">Details / Notes</label>
              <textarea
                rows={3}
                placeholder="Mention expected gram weight, occasion date, or old jewellery details..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-xs"
              />
            </div>

            {submitted ? (
              <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xs text-xs font-medium text-center flex items-center justify-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Service request sent! Our store will call or WhatsApp you shortly.</span>
              </div>
            ) : (
              <button
                type="submit"
                className="w-full py-2.5 text-xs font-semibold text-white bg-[#173D35] hover:bg-[#12312a] rounded-xs transition-colors flex items-center justify-center gap-1.5 shadow-xs"
              >
                <Send className="w-3.5 h-3.5 text-[#D4AF65]" />
                <span>Submit Service Enquiry</span>
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};
