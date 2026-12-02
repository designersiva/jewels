import React from 'react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { GoldRateCalculator } from '../components/GoldRateCalculator';
import { initialReviews } from '../data/mockData';
import { generateWhatsAppLink, formatINR } from '../utils/pricing';
import { 
  ShieldCheck, 
  Sparkles, 
  Scale, 
  MapPin, 
  Phone, 
  Clock, 
  ArrowRight, 
  MessageCircle, 
  CheckCircle2, 
  Star,
  Award,
  ChevronRight
} from 'lucide-react';
import { JewelleryCategory } from '../types';

export const HomePage: React.FC = () => {
  const { products, setCurrentPage, setSelectedCategory, storeInfo, goldRates } = useStore();

  const featuredProducts = products.filter(p => p.featured).slice(0, 6);

  const categoriesData: { name: JewelleryCategory; subtitle: string; image: string }[] = [
    {
      name: 'Bridal Jewellery',
      subtitle: 'Royal Haars, Chokers & Trousseaus',
      image: 'https://images.openai.com/static-rsc-4/V9aRGUMGKg3lDPUCMqttM-c08ahsWkY6xL1AvNKvGl8vR72VRfEUKkQZnrqFu7gd6WD9DFY3-CxMY0g6FvZ3WiJ7CZCAa157JTQYlb4-CO2veCCh_ChZwZLMXFwrfSGs5ms6h70IloCTeITm3-CxjC3hCb6K9Q20Pdciigwqss0?purpose=inline'
    },
    {
      name: 'Earrings',
      subtitle: 'Antique Jhumkas & Chandbalis',
      image: 'https://images.openai.com/static-rsc-4/jwkbhyOZM8M-PtLwdKUtz0ChrNeUyOwxSXFkrHYh0_D2r4pPO8zQ2prNhdMJCCgxu_T97puHzI4l2xlp_9vLMQxS9IbEWYKU-We5Ye-uML0HQraTewmv-uEJahVuKQGGFdq8gniJJPS6s8nPbdZ6P81OShEHQPhpIjTLfUbeJ6s?purpose=inline'
    },
    {
      name: 'Bangles',
      subtitle: 'Kasu Kadas & Daily Wear Sets',
      image: 'https://images.openai.com/static-rsc-4/LDmBsuO6lGA0hZ7rgSElQ_yPUwF7_y8BuiUVwmrDZjr7oM8xe5dNYoVNODM6nLHhaoE0ZCjfmdTRkXz_7Z5qKFHcnrUuM3m9QA1scmzTH6_IKGmaCmvM9mZaNGKhOEUlGYrdL1YZqCFp1P7g9ErLIsbyJSDiLpse6Q-JXJwi3zE?purpose=inline'
    },
    {
      name: 'Necklaces',
      subtitle: 'Temple Work & Antique Chokers',
      image: 'https://images.openai.com/static-rsc-4/TwLA6TiLOrasFhtnR1lIOZwfzfz71QnjWWcrcBQ4nLDJ_ohGcWlnPbPXYkSQznyYu96MqYyhDd7VSM_JuX5ShpJgwWTWHGnhLaisKW0ys3vL5g76yc5GF3G9fa9GAGJKMuS2HbHWF3sRqsW6IxSBA23dsEr-erhcYxULmaCIwFs?purpose=inline'
    },
    {
      name: 'Chains',
      subtitle: 'Solid 22KT Nawabi & Rope Chains',
      image: 'https://images.openai.com/static-rsc-4/iHkZF9Qhrg4WGXkIj0-3zcggCFK5Nj_I5zsHm0F8lo33auBIXTBTYV3a6T-JP3ECOhabWovuNnVmI21LZOtKafBhmJCUjOEHg02pCxi8eEV5dcE9rvrqP5TIak1HTubosVO0-i1UxYh9TdEylJv3uB7KMc1YlNDf7RyI1o0alr4?purpose=inline'
    },
    {
      name: 'Rings',
      subtitle: 'Solitaire & Floral Cocktail Bands',
      image: 'https://images.openai.com/static-rsc-4/-v7LyBISZOCoacKGftp6jh7qj1VFs_-MLe1VpnQML4gUdxP4r_USja1XwYLAAPJ9-UJj3tidNfuM7kZhMlFnG76-9ObirPSYHNzC-lQwyLD4WHFgD2RJVvX23Z0VW5-ZWefXEUPiYvQEwpiN7vAIk69kaavP1fFZkDiQ7EDxKG0?purpose=inline'
    }
  ];

  const handleCategoryClick = (cat: JewelleryCategory) => {
    setSelectedCategory(cat);
    setCurrentPage('jewellery');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsAppHeroLink = generateWhatsAppLink(
    storeInfo.phone,
    "Namaste New Madras Jewellers, I am browsing your online catalogue and would like to enquire about your bridal and gold collections."
  );

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#173D35] text-[#F8F5EF] overflow-hidden border-b-2 border-[#D4AF65]">
        {/* Subtle patterned gold ambient overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#D4AF65_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Left Text Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0E2721] border border-[#D4AF65]/40 rounded-full text-xs text-[#D4AF65] font-semibold tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF65]" />
              <span>Dharavi’s Heritage Jewellers Since 1988</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-serif leading-[1.1] tracking-tight text-white text-balance">
              Timeless Beauty.<br />
              <span className="text-[#D4AF65]">Trusted Craftsmanship.</span>
            </h1>

            <p className="text-sm sm:text-base text-[#F8F5EF]/85 leading-relaxed max-w-xl">
              Welcome to New Madras Jewellers. For over three decades, we have adorned Mumbai families with authentic 22KT BIS 916 hallmarked gold, pure temple craftsmanship, grand bridal jewellery, and ethical old-gold exchange.
            </p>

            {/* Key Trust Signals */}
            <div className="grid grid-cols-3 gap-4 pt-2 text-xs border-t border-[#D4AF65]/25 max-w-lg">
              <div>
                <span className="text-[#D4AF65] font-bold text-lg font-mono block">100%</span>
                <span className="text-[#F8F5EF]/80">BIS 916 Hallmarked</span>
              </div>
              <div>
                <span className="text-[#D4AF65] font-bold text-lg font-mono block">38+ Yrs</span>
                <span className="text-[#F8F5EF]/80">Local Trust in Mumbai</span>
              </div>
              <div>
                <span className="text-[#D4AF65] font-bold text-lg font-mono block">Zero</span>
                <span className="text-[#F8F5EF]/80">Melting Deduction Bias</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setCurrentPage('jewellery');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-6 py-3 text-xs sm:text-sm font-semibold text-[#173D35] bg-[#D4AF65] hover:bg-[#b89345] rounded-sm transition-all shadow-md flex items-center gap-2"
              >
                <span>Explore Jewellery Collection</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <a
                href={whatsAppHeroLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 text-xs sm:text-sm font-semibold text-white bg-[#0E2721] hover:bg-black/40 border border-[#D4AF65]/50 rounded-sm transition-all flex items-center gap-2 shadow-xs"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>Enquire on WhatsApp</span>
              </a>

              <button
                onClick={() => {
                  setCurrentPage('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-xs text-[#D4AF65] hover:text-white underline underline-offset-4 font-medium transition-colors"
              >
                Visit Dharavi Showroom →
              </button>
            </div>
          </div>

          {/* Right Image Feature Column (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md rounded-md overflow-hidden border-2 border-[#D4AF65] shadow-2xl bg-[#0E2721]">
              <img
                src="https://images.openai.com/static-rsc-4/V9aRGUMGKg3lDPUCMqttM-c08ahsWkY6xL1AvNKvGl8vR72VRfEUKkQZnrqFu7gd6WD9DFY3-CxMY0g6FvZ3WiJ7CZCAa157JTQYlb4-CO2veCCh_ChZwZLMXFwrfSGs5ms6h70IloCTeITm3-CxjC3hCb6K9Q20Pdciigwqss0?purpose=inline"
                alt="Bridal Jewellery Collection New Madras Jewellers"
                referrerPolicy="no-referrer"
                className="w-full aspect-4/3 object-cover object-center"
              />

              {/* Glass Card Floating Badge */}
              <div className="absolute bottom-4 left-4 right-4 bg-[#173D35]/90 backdrop-blur-md p-3.5 rounded-sm border border-[#D4AF65]/40 text-xs">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-[#D4AF65] uppercase font-bold tracking-widest block">
                      Festive & Bridal Showcase
                    </span>
                    <span className="text-white font-serif font-bold text-sm">
                      Royal Mayura Temple Choker Set
                    </span>
                  </div>
                  <span className="text-[#D4AF65] font-mono font-bold text-sm bg-black/40 px-2 py-1 rounded-xs">
                    22KT BIS 916
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SHOP BY CATEGORY SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF65]">
            Curated Ornaments
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#173D35] font-serif">
            Shop by Category
          </h2>
          <p className="text-xs sm:text-sm text-gray-600">
            Handcrafted with devotion. Choose from royal bridal suites, festive temple adornments, or everyday elegant gold.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categoriesData.map((cat) => (
            <div
              key={cat.name}
              onClick={() => handleCategoryClick(cat.name)}
              className="group bg-white rounded-md border border-[#D4AF65]/30 overflow-hidden cursor-pointer hover:border-[#173D35] hover:shadow-md transition-all duration-300 flex flex-col"
            >
              <div className="aspect-square bg-gray-100 overflow-hidden relative">
                <img
                  src={cat.image}
                  alt={cat.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity" />
              </div>
              <div className="p-3 text-center flex-1 flex flex-col justify-center bg-[#FAF8F3]">
                <h3 className="text-xs sm:text-sm font-bold text-[#173D35] font-serif group-hover:text-[#D4AF65] transition-colors leading-tight">
                  {cat.name}
                </h3>
                <span className="text-[10px] text-gray-500 mt-0.5 line-clamp-1">
                  {cat.subtitle}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS COLLECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4 pb-4 border-b border-[#D4AF65]/30">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF65]">
              Handcrafted in Mumbai
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#173D35] font-serif mt-1">
              Featured Jewellery Collection
            </h2>
            <p className="text-xs text-gray-600 mt-1">
              Each piece features certified BIS hallmarking, transparent weight, and direct WhatsApp enquiry.
            </p>
          </div>

          <button
            onClick={() => {
              setSelectedCategory('All');
              setCurrentPage('jewellery');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-xs font-bold text-[#173D35] hover:text-[#D4AF65] flex items-center gap-1.5 transition-colors self-start sm:self-auto"
          >
            <span>View All {products.length} Designs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. LIVE GOLD RATE & MAKING CHARGE CALCULATOR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <GoldRateCalculator />
      </section>

      {/* 5. WHY CHOOSE US (SECTION 05 IN BRIEF) */}
      <section className="bg-[#173D35] text-white py-16 border-t border-b border-[#D4AF65]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF65]">
              Our Promise
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-white">
              Why Dharavi Chooses New Madras Jewellers
            </h2>
            <p className="text-xs sm:text-sm text-white/80">
              In an industry where trust is paramount, here is why our customers have remained loyal across 3 generations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="p-6 bg-[#0E2721] rounded-md border border-[#D4AF65]/40 space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#173D35] border border-[#D4AF65] flex items-center justify-center text-[#D4AF65]">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold font-serif text-white">
                Local Jewellery Store in Dharavi
              </h3>
              <p className="text-xs text-white/70 leading-relaxed">
                Physical showroom located on Jasmine Mill Road. We are always here in person to inspect, resize, and maintain your gold.
              </p>
            </div>

            <div className="p-6 bg-[#0E2721] rounded-md border border-[#D4AF65]/40 space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#173D35] border border-[#D4AF65] flex items-center justify-center text-[#D4AF65]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold font-serif text-white">
                Personal Customer Service
              </h3>
              <p className="text-xs text-white/70 leading-relaxed">
                Sit down with our family for personalized consultations. We take time to understand your budget, custom sketches, and bridal dates.
              </p>
            </div>

            <div className="p-6 bg-[#0E2721] rounded-md border border-[#D4AF65]/40 space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#173D35] border border-[#D4AF65] flex items-center justify-center text-[#D4AF65]">
                <Scale className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold font-serif text-white">
                Product & Price Enquiries
              </h3>
              <p className="text-xs text-white/70 leading-relaxed">
                100% price transparency. Digital weighing scales visible to customers, spot bullion rates, and clear itemized receipts with GST.
              </p>
            </div>

            <div className="p-6 bg-[#0E2721] rounded-md border border-[#D4AF65]/40 space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#173D35] border border-[#D4AF65] flex items-center justify-center text-[#D4AF65]">
                <Phone className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold font-serif text-white">
                Direct Contact With Shop
              </h3>
              <p className="text-xs text-white/70 leading-relaxed">
                No automated bots or customer care queues. Call or message us directly at <strong>098924 18916</strong> anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. REAL CUSTOMER REVIEWS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-xl mx-auto mb-10 space-y-1">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF65]">
            Trusted by Generations
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#173D35] font-serif">
            Words from Our Mumbai Patrons
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {initialReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white p-6 rounded-md border border-[#D4AF65]/30 shadow-xs flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-[#D4AF65]">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-gray-700 italic leading-relaxed">
                  "{rev.review}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs">
                <div>
                  <h4 className="font-bold text-[#173D35]">{rev.name}</h4>
                  <span className="text-[11px] text-gray-400">{rev.location}</span>
                </div>
                <span className="text-[10px] text-[#D4AF65] font-semibold bg-[#173D35]/5 px-2 py-0.5 rounded-xs">
                  {rev.occasion}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. VISIT OUR STORE (SECTION 06 IN BRIEF) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="bg-[#FAF8F3] border-2 border-[#D4AF65] rounded-lg overflow-hidden shadow-md grid grid-cols-1 lg:grid-cols-12">
          {/* Info Side (6 cols) */}
          <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-between space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF65]">
                Physical Showroom
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#173D35] font-serif mt-1">
                Visit Our Store in Dharavi
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
                Step inside our showroom for a warm cup of chai and a relaxed, unhurried jewellery viewing experience. Our team will assist you with trial selections and old gold purity testing.
              </p>
            </div>

            <div className="space-y-3.5 text-xs text-gray-800">
              <div className="flex items-start gap-3">
                <MapPin className="w-4.5 h-4.5 text-[#173D35] shrink-0 mt-0.5" />
                <div>
                  <strong>Address:</strong>
                  <p className="text-gray-600 mt-0.5">
                    {storeInfo.address}, {storeInfo.landmark}, {storeInfo.area}, {storeInfo.city} - {storeInfo.pincode}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="w-4.5 h-4.5 text-[#173D35] shrink-0" />
                <div>
                  <strong>Store Hours:</strong>
                  <span className="text-gray-600 ml-1.5">{storeInfo.openingHours} · {storeInfo.workingDays}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4.5 h-4.5 text-[#173D35] shrink-0" />
                <div>
                  <strong>Phone:</strong>
                  <a href={`tel:${storeInfo.phone}`} className="text-[#173D35] font-bold ml-1.5 hover:underline">
                    {storeInfo.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={storeInfo.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 text-xs font-semibold text-white bg-[#173D35] hover:bg-[#12312a] rounded-sm transition-colors flex items-center gap-2"
              >
                <MapPin className="w-4 h-4 text-[#D4AF65]" />
                <span>Google Maps Directions</span>
              </a>

              <a
                href={generateWhatsAppLink(storeInfo.phone, "Namaste, I want directions to visit your New Madras Jewellers store in Dharavi.")}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 text-xs font-semibold text-[#173D35] bg-white border border-[#D4AF65] hover:bg-[#FAF8F3] rounded-sm transition-colors flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>Ask Location on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Map & Visual Side (6 cols) */}
          <div className="lg:col-span-6 bg-[#0E2721] p-6 flex flex-col justify-between text-white border-t lg:border-t-0 lg:border-l border-[#D4AF65]/40">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-[#D4AF65]/30">
                <span className="text-xs font-bold text-[#D4AF65] uppercase">
                  Dharavi Center Landmark
                </span>
                <span className="text-[11px] text-white/70">
                  Near Matunga Labor Camp / Sion Junction
                </span>
              </div>
              <p className="text-xs text-white/80 mt-3 leading-relaxed">
                Easily accessible from Western Railway (Matunga Rd / Bandra) and Central Railway (Matunga / Sion / Kurla). Dedicated customer parking guidance available on arrival.
              </p>
            </div>

            {/* Embedded interactive map visual / preview */}
            <div className="my-4 rounded-md overflow-hidden border border-[#D4AF65]/50 aspect-16/9 bg-gray-900 relative">
              <iframe
                title="New Madras Jewellers Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15082.721245781313!2d72.8465104443141!3d19.043743817454807!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c92b23a7e589%3A0xb366bc040c5f0b50!2sDharavi%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>

            <div className="text-[11px] text-white/60 flex items-center justify-between">
              <span>Showroom landmark verified</span>
              <span className="text-[#D4AF65]">Phone: 098924 18916</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
