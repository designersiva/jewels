import React from 'react';
import { useStore } from '../context/StoreContext';
import { generateWhatsAppLink } from '../utils/pricing';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Mail, 
  ShieldCheck, 
  Scale, 
  Award, 
  Sparkles,
  MessageCircle,
  Lock
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { setCurrentPage, setSelectedCategory, storeInfo } = useStore();

  const handleNav = (page: any, category?: any) => {
    setCurrentPage(page);
    if (category) {
      setSelectedCategory(category);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsAppLink = generateWhatsAppLink(
    storeInfo.phone, 
    "Hello New Madras Jewellers, I would like to enquire about jewellery designs and visiting your store."
  );

  return (
    <footer className="bg-[#173D35] text-[#F8F5EF] pt-16 pb-12 border-t-2 border-[#D4AF65]">
      {/* Trust Badges Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pb-12 border-b border-[#D4AF65]/25">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-sm bg-[#0E2721] border border-[#D4AF65]/40 text-[#D4AF65] shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white tracking-wide">100% BIS 916 Hallmarked</h4>
              <p className="text-xs text-[#F8F5EF]/70 mt-1 leading-relaxed">
                Govt. certified laser hallmarking on every gold ornament with verified HUID.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-sm bg-[#0E2721] border border-[#D4AF65]/40 text-[#D4AF65] shrink-0">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white tracking-wide">Transparent Digital Weighing</h4>
              <p className="text-xs text-[#F8F5EF]/70 mt-1 leading-relaxed">
                High-precision lab scales in customer view. 100% fair valuation for old gold exchange.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-sm bg-[#0E2721] border border-[#D4AF65]/40 text-[#D4AF65] shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white tracking-wide">Generational Karigars</h4>
              <p className="text-xs text-[#F8F5EF]/70 mt-1 leading-relaxed">
                Master South Indian & Mumbai goldsmiths crafting custom bridal heirlooms and antique jewellery.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-sm bg-[#0E2721] border border-[#D4AF65]/40 text-[#D4AF65] shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white tracking-wide">38+ Years of Trust</h4>
              <p className="text-xs text-[#F8F5EF]/70 mt-1 leading-relaxed">
                Serving generations of families across Dharavi, Dadar, Bandra, Sion, and greater Mumbai since 1988.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Brand Column */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-sm bg-[#0E2721] border border-[#D4AF65] flex items-center justify-center text-[#D4AF65] font-bold text-lg">
              NM
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-white font-display-luxury block">
                NEW MADRAS JEWELLERS
              </span>
              <span className="text-[10px] tracking-widest text-[#D4AF65] uppercase font-semibold">
                Dharavi · Mumbai · Established 1988
              </span>
            </div>
          </div>
          <p className="text-xs text-[#F8F5EF]/80 leading-relaxed max-w-sm">
            Dharavi’s premier heritage gold and silver jeweller. Committed to purity, artistry, and ethical pricing. Discover bridal sets, temple jewellery, daily wear ornaments, and custom goldsmith services.
          </p>
          <div className="pt-2 flex items-center gap-3">
            <a
              href={whatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#173D35] bg-[#D4AF65] hover:bg-[#b89345] rounded-sm transition-all"
            >
              <MessageCircle className="w-4 h-4 text-[#173D35]" />
              WhatsApp: 098924 18916
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-sm font-semibold text-[#D4AF65] tracking-wider uppercase mb-4">
            Collections
          </h4>
          <ul className="space-y-2 text-xs text-[#F8F5EF]/80">
            <li>
              <button onClick={() => handleNav('jewellery', 'Bridal Jewellery')} className="hover:text-[#D4AF65] transition-colors">
                Bridal Sets & Haars
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('jewellery', 'Earrings')} className="hover:text-[#D4AF65] transition-colors">
                Traditional Jhumkas & Chandbalis
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('jewellery', 'Bangles')} className="hover:text-[#D4AF65] transition-colors">
                Kadas & Antique Bangles
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('jewellery', 'Necklaces')} className="hover:text-[#D4AF65] transition-colors">
                Temple & Choker Necklaces
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('jewellery', 'Chains')} className="hover:text-[#D4AF65] transition-colors">
                Men's Chains & Bracelets
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('jewellery', 'Mangalsutra')} className="hover:text-[#D4AF65] transition-colors">
                22KT Auspicious Mangalsutras
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('jewellery', 'Coins & Bars')} className="hover:text-[#D4AF65] transition-colors">
                24KT Bullion Gold Coins (999)
              </button>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-sm font-semibold text-[#D4AF65] tracking-wider uppercase mb-4">
            Services
          </h4>
          <ul className="space-y-2 text-xs text-[#F8F5EF]/80">
            <li>
              <button onClick={() => handleNav('services')} className="hover:text-[#D4AF65] transition-colors">
                Custom Goldsmith & CAD
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('services')} className="hover:text-[#D4AF65] transition-colors">
                100% Old Gold Exchange
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('services')} className="hover:text-[#D4AF65] transition-colors">
                Jewellery Cleaning & Polishing
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('services')} className="hover:text-[#D4AF65] transition-colors">
                Bridal Trousseau Consultation
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('services')} className="hover:text-[#D4AF65] transition-colors">
                Spectrometer Purity Testing
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('services')} className="hover:text-[#D4AF65] transition-colors">
                Corporate & Festive Coin Gifting
              </button>
            </li>
          </ul>
        </div>

        {/* Store Location & Hours */}
        <div>
          <h4 className="text-sm font-semibold text-[#D4AF65] tracking-wider uppercase mb-4">
            Visit Our Store
          </h4>
          <div className="space-y-3 text-xs text-[#F8F5EF]/80">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#D4AF65] shrink-0 mt-0.5" />
              <span>
                {storeInfo.address}, {storeInfo.landmark}, {storeInfo.area}, {storeInfo.city} - {storeInfo.pincode}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#D4AF65] shrink-0" />
              <a href={`tel:${storeInfo.phone}`} className="hover:text-white transition-colors">
                {storeInfo.phone}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-[#D4AF65] shrink-0" />
              <span>{storeInfo.openingHours} (Mon – Sun)</span>
            </div>
            <div className="pt-2">
              <button
                onClick={() => handleNav('contact')}
                className="text-xs text-[#D4AF65] underline hover:text-white transition-colors font-medium flex items-center gap-1"
              >
                <span>View Google Maps & Directions</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-8 border-t border-[#D4AF65]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F8F5EF]/60">
        <p>
          © 1988 – {new Date().getFullYear()} New Madras Jewellers. All rights reserved. Dharavi, Mumbai.
        </p>
        <div className="flex items-center gap-4">
          <span>BIS Hallmarked Standards</span>
          <span>·</span>
          <span>Mumbai Bullion Linked</span>
          <span>·</span>
          <button 
            onClick={() => handleNav('admin')}
            className="text-xs text-[#D4AF65]/70 hover:text-[#D4AF65] flex items-center gap-1 transition-colors"
          >
            <Lock className="w-3 h-3" />
            <span>Owner Portal</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
