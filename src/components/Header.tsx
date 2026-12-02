import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { formatINR, generateWhatsAppLink } from '../utils/pricing';
import { 
  Phone, 
  Heart, 
  ShoppingBag, 
  Search, 
  Menu, 
  X, 
  ShieldCheck, 
  Lock, 
  MapPin, 
  Clock, 
  Sparkles,
  MessageCircle
} from 'lucide-react';

export const Header: React.FC = () => {
  const { 
    currentPage, 
    setCurrentPage, 
    goldRates, 
    wishlist, 
    enquiryTray, 
    setIsEnquiryTrayOpen,
    searchQuery,
    setSearchQuery,
    setSelectedCategory,
    storeInfo
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const handleNavClick = (page: any, category?: any) => {
    setCurrentPage(page);
    if (category) {
      setSelectedCategory(category);
    }
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsAppGeneralLink = generateWhatsAppLink(
    storeInfo.phone, 
    `Namaste New Madras Jewellers, I am visiting your website and would like to enquire about jewellery designs and today's gold rate.`
  );

  return (
    <header className="sticky top-0 z-40 bg-[#F8F5EF]/95 backdrop-blur-md border-b border-[#D4AF65]/20 shadow-xs transition-all">
      {/* 1. Live Gold & Silver Rate Ticker Strip */}
      <div className="bg-[#173D35] text-[#F8F5EF] text-xs py-1.5 px-4 sm:px-8 border-b border-[#D4AF65]/30">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-y-1 gap-x-4">
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-0.5 text-[11px] sm:text-xs">
            <span className="font-semibold text-[#D4AF65] tracking-wide flex items-center gap-1 shrink-0">
              <Sparkles className="w-3 h-3 text-[#D4AF65]" />
              MUMBAI LIVE BULLION:
            </span>
            <span className="shrink-0 text-white/90">
              22KT Gold: <strong className="text-[#D4AF65] font-mono tabular-nums">{formatINR(goldRates.gold22kPerGram)}/g</strong>
            </span>
            <span className="text-white/40">·</span>
            <span className="shrink-0 text-white/90">
              24KT Gold: <strong className="text-[#D4AF65] font-mono tabular-nums">{formatINR(goldRates.gold24kPerGram)}/g</strong>
            </span>
            <span className="text-white/40">·</span>
            <span className="shrink-0 text-white/90">
              18KT Gold: <strong className="text-[#D4AF65] font-mono tabular-nums">{formatINR(goldRates.gold18kPerGram)}/g</strong>
            </span>
            <span className="text-white/40">·</span>
            <span className="shrink-0 text-white/90">
              Silver: <strong className="text-[#D4AF65] font-mono tabular-nums">{formatINR(goldRates.silverPerGram)}/g</strong>
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-4 text-[11px] text-[#F8F5EF]/80">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF65]" />
              100% BIS 916 Hallmarked Gold
            </span>
            <span className="text-white/30">|</span>
            <span className="flex items-center gap-1 text-[#D4AF65]">
              <Clock className="w-3 h-3" />
              10:30 AM – 9:00 PM (Daily)
            </span>
            <span className="text-white/30">|</span>
            <a 
              href={`tel:${storeInfo.phone}`}
              className="flex items-center gap-1 hover:text-[#D4AF65] transition-colors font-medium text-white"
            >
              <Phone className="w-3 h-3 text-[#D4AF65]" />
              {storeInfo.phone}
            </a>
          </div>
        </div>
      </div>

      {/* 2. Main Brand & Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between gap-6">
        {/* Brand Zone */}
        <button 
          onClick={() => handleNavClick('home')}
          className="text-left group cursor-pointer focus-visible:outline-hidden"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-sm bg-[#173D35] border border-[#D4AF65] flex items-center justify-center text-[#D4AF65] font-bold text-lg shadow-xs group-hover:bg-[#1f4e44] transition-colors">
              NM
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-bold tracking-tight text-[#173D35] font-display-luxury block leading-none">
                NEW MADRAS JEWELLERS
              </span>
              <span className="text-[10px] sm:text-[11px] tracking-widest text-[#5e5e5e] uppercase font-medium mt-0.5 block">
                Dharavi · Mumbai · Est. 1988
              </span>
            </div>
          </div>
        </button>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#292929]">
          <button 
            onClick={() => handleNavClick('home')}
            className={`transition-colors hover:text-[#173D35] relative py-1 ${currentPage === 'home' ? 'text-[#173D35] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#D4AF65]' : 'text-[#444444]'}`}
          >
            Home
          </button>
          <button 
            onClick={() => handleNavClick('jewellery', 'All')}
            className={`transition-colors hover:text-[#173D35] relative py-1 ${currentPage === 'jewellery' ? 'text-[#173D35] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#D4AF65]' : 'text-[#444444]'}`}
          >
            Jewellery Collection
          </button>
          <button 
            onClick={() => handleNavClick('services')}
            className={`transition-colors hover:text-[#173D35] relative py-1 ${currentPage === 'services' ? 'text-[#173D35] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#D4AF65]' : 'text-[#444444]'}`}
          >
            Our Services
          </button>
          <button 
            onClick={() => handleNavClick('about')}
            className={`transition-colors hover:text-[#173D35] relative py-1 ${currentPage === 'about' ? 'text-[#173D35] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#D4AF65]' : 'text-[#444444]'}`}
          >
            About Us
          </button>
          <button 
            onClick={() => handleNavClick('gallery')}
            className={`transition-colors hover:text-[#173D35] relative py-1 ${currentPage === 'gallery' ? 'text-[#173D35] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#D4AF65]' : 'text-[#444444]'}`}
          >
            Gallery
          </button>
          <button 
            onClick={() => handleNavClick('contact')}
            className={`transition-colors hover:text-[#173D35] relative py-1 ${currentPage === 'contact' ? 'text-[#173D35] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#D4AF65]' : 'text-[#444444]'}`}
          >
            Visit Our Store
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Search Trigger */}
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="p-2 text-[#292929] hover:text-[#173D35] hover:bg-[#D4AF65]/10 rounded-full transition-colors"
            title="Search designs"
            aria-label="Search designs"
          >
            <Search className="w-4.5 h-4.5" />
          </button>

          {/* Wishlist */}
          <button
            onClick={() => handleNavClick('jewellery')}
            className="p-2 text-[#292929] hover:text-[#173D35] hover:bg-[#D4AF65]/10 rounded-full transition-colors relative"
            title="Wishlist"
            aria-label="Wishlist"
          >
            <Heart className="w-4.5 h-4.5" />
            {wishlist.length > 0 && (
              <span className="absolute 0 top-0.5 right-0.5 w-4 h-4 bg-[#D4AF65] text-[#173D35] font-bold text-[10px] rounded-full flex items-center justify-center font-mono">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Enquiry Tray / Bag */}
          <button
            onClick={() => setIsEnquiryTrayOpen(true)}
            className="p-2 text-[#173D35] hover:bg-[#D4AF65]/10 rounded-full transition-colors relative"
            title="Enquiry Tray"
            aria-label="Enquiry Tray"
          >
            <ShoppingBag className="w-4.5 h-4.5" />
            {enquiryTray.length > 0 && (
              <span className="absolute top-0.5 right-0.5 w-4.5 h-4.5 bg-[#173D35] text-[#D4AF65] border border-[#D4AF65] font-bold text-[10px] rounded-full flex items-center justify-center font-mono">
                {enquiryTray.length}
              </span>
            )}
          </button>

          {/* WhatsApp Direct Enquiry Button */}
          <a
            href={whatsAppGeneralLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#173D35] hover:bg-[#12312a] border border-[#D4AF65]/60 rounded-md shadow-xs transition-all hover:scale-[1.02]"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
            <span>WhatsApp Enquiry</span>
          </a>

          {/* Admin Switcher */}
          <button
            onClick={() => handleNavClick('admin')}
            className={`p-1.5 rounded-md text-xs font-medium transition-colors flex items-center gap-1 ${currentPage === 'admin' ? 'bg-[#173D35] text-[#D4AF65]' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-200/60'}`}
            title="Store Owner Dashboard"
          >
            <Lock className="w-3.5 h-3.5" />
            <span className="hidden xl:inline text-[11px]">Admin</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#292929] hover:text-[#173D35]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Search Input Bar (Dropdown) */}
      {searchOpen && (
        <div className="bg-[#FAF8F3] border-t border-b border-[#D4AF65]/20 px-4 py-3 shadow-inner">
          <div className="max-w-3xl mx-auto flex items-center gap-3">
            <Search className="w-5 h-5 text-[#D4AF65]" />
            <input
              type="text"
              placeholder="Search by jewellery type, purity, weight or occasion (e.g. Temple necklace, Jhumka, 22KT, Bangles)..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (currentPage !== 'jewellery') {
                  setCurrentPage('jewellery');
                }
              }}
              autoFocus
              className="w-full bg-transparent border-none text-sm text-[#292929] focus:outline-hidden placeholder:text-gray-400"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="text-xs text-gray-400 hover:text-gray-700 font-medium px-2 py-1"
              >
                Clear
              </button>
            )}
            <button 
              onClick={() => setSearchOpen(false)}
              className="text-xs text-[#173D35] font-semibold hover:underline"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF8F3] border-b border-[#D4AF65]/30 px-6 py-5 shadow-lg space-y-4 animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col space-y-3 text-base font-medium">
            <button 
              onClick={() => handleNavClick('home')}
              className={`text-left py-2 border-b border-gray-100 ${currentPage === 'home' ? 'text-[#173D35] font-bold' : 'text-[#292929]'}`}
            >
              Home
            </button>
            <button 
              onClick={() => handleNavClick('jewellery', 'All')}
              className={`text-left py-2 border-b border-gray-100 ${currentPage === 'jewellery' ? 'text-[#173D35] font-bold' : 'text-[#292929]'}`}
            >
              Jewellery Collection
            </button>
            <button 
              onClick={() => handleNavClick('services')}
              className={`text-left py-2 border-b border-gray-100 ${currentPage === 'services' ? 'text-[#173D35] font-bold' : 'text-[#292929]'}`}
            >
              Our Services
            </button>
            <button 
              onClick={() => handleNavClick('about')}
              className={`text-left py-2 border-b border-gray-100 ${currentPage === 'about' ? 'text-[#173D35] font-bold' : 'text-[#292929]'}`}
            >
              About Us
            </button>
            <button 
              onClick={() => handleNavClick('gallery')}
              className={`text-left py-2 border-b border-gray-100 ${currentPage === 'gallery' ? 'text-[#173D35] font-bold' : 'text-[#292929]'}`}
            >
              Showroom Gallery
            </button>
            <button 
              onClick={() => handleNavClick('contact')}
              className={`text-left py-2 border-b border-gray-100 ${currentPage === 'contact' ? 'text-[#173D35] font-bold' : 'text-[#292929]'}`}
            >
              Visit Store & Directions
            </button>
            <button 
              onClick={() => handleNavClick('admin')}
              className={`text-left py-2 text-sm text-[#173D35] flex items-center gap-2`}
            >
              <Lock className="w-4 h-4 text-[#D4AF65]" />
              Store Owner Dashboard
            </button>
          </nav>

          <div className="pt-2 flex flex-col gap-2.5">
            <a
              href={whatsAppGeneralLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-white bg-[#173D35] rounded-md shadow-xs"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              Chat on WhatsApp
            </a>
            <a
              href={`tel:${storeInfo.phone}`}
              className="w-full flex items-center justify-center gap-2 py-2 text-sm font-medium text-[#173D35] bg-white border border-[#D4AF65]/40 rounded-md"
            >
              <Phone className="w-4 h-4 text-[#D4AF65]" />
              Call Store: {storeInfo.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
