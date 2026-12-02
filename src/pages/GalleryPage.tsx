import React, { useState } from 'react';
import { Sparkles, Eye, X } from 'lucide-react';

export const GalleryPage: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'showroom' | 'bridal' | 'craftsmanship'>('all');
  const [activeModalImage, setActiveModalImage] = useState<{ url: string; title: string; desc: string } | null>(null);

  const galleryItems = [
    {
      url: "https://images.openai.com/static-rsc-4/R1A-kuwLfKEoLcR7ddTwAN-JrgZ71G-G3aM6GZdT1OhhxveamLMS6bB-GZvowT7_gSPGmFsbiaFwgyIzCkb0MEfPAUIzTNgg7HBXrbY3xdowYV_1nCLq8Uyak9VmdKDNo8wBBZ70iN49elz3VelB6-3a1gqab7QHSWXkt_aAkz4?purpose=inline",
      title: "New Madras Jewellers Showroom Interior",
      desc: "Our welcoming jewellery showroom counters on Jasmine Mill Road, Dharavi.",
      category: "showroom"
    },
    {
      url: "https://images.openai.com/static-rsc-4/V9aRGUMGKg3lDPUCMqttM-c08ahsWkY6xL1AvNKvGl8vR72VRfEUKkQZnrqFu7gd6WD9DFY3-CxMY0g6FvZ3WiJ7CZCAa157JTQYlb4-CO2veCCh_ChZwZLMXFwrfSGs5ms6h70IloCTeITm3-CxjC3hCb6K9Q20Pdciigwqss0?purpose=inline",
      title: "Royal Mayura Bridal Suite",
      desc: "Complete 22KT South Indian antique gold temple bridal necklace and jhumka set.",
      category: "bridal"
    },
    {
      url: "https://images.openai.com/static-rsc-4/-v7LyBISZOCoacKGftp6jh7qj1VFs_-MLe1VpnQML4gUdxP4r_USja1XwYLAAPJ9-UJj3tidNfuM7kZhMlFnG76-9ObirPSYHNzC-lQwyLD4WHFgD2RJVvX23Z0VW5-ZWefXEUPiYvQEwpiN7vAIk69kaavP1fFZkDiQ7EDxKG0?purpose=inline",
      title: "Traditional Karigar Goldsmithing",
      desc: "Master craftsman hand-chasing delicate 22KT gold filigree motifs in our Mumbai atelier.",
      category: "craftsmanship"
    },
    {
      url: "https://images.openai.com/static-rsc-4/jwkbhyOZM8M-PtLwdKUtz0ChrNeUyOwxSXFkrHYh0_D2r4pPO8zQ2prNhdMJCCgxu_T97puHzI4l2xlp_9vLMQxS9IbEWYKU-We5Ye-uML0HQraTewmv-uEJahVuKQGGFdq8gniJJPS6s8nPbdZ6P81OShEHQPhpIjTLfUbeJ6s?purpose=inline",
      title: "Heritage Jali Jhumkas",
      desc: "Pure 22KT traditional bell jhumkas with authentic pearl drops and fine filigree wirework.",
      category: "bridal"
    },
    {
      url: "https://images.openai.com/static-rsc-4/LDmBsuO6lGA0hZ7rgSElQ_yPUwF7_y8BuiUVwmrDZjr7oM8xe5dNYoVNODM6nLHhaoE0ZCjfmdTRkXz_7Z5qKFHcnrUuM3m9QA1scmzTH6_IKGmaCmvM9mZaNGKhOEUlGYrdL1YZqCFp1P7g9ErLIsbyJSDiLpse6Q-JXJwi3zE?purpose=inline",
      title: "Auspicious Akshaya Tritiya Bangles",
      desc: "Goddess Lakshmi embossed antique kadas prepared for festive poojas.",
      category: "craftsmanship"
    },
    {
      url: "https://images.openai.com/static-rsc-4/TwLA6TiLOrasFhtnR1lIOZwfzfz71QnjWWcrcBQ4nLDJ_ohGcWlnPbPXYkSQznyYu96MqYyhDd7VSM_JuX5ShpJgwWTWHGnhLaisKW0ys3vL5g76yc5GF3G9fa9GAGJKMuS2HbHWF3sRqsW6IxSBA23dsEr-erhcYxULmaCIwFs?purpose=inline",
      title: "Antique Haar Showcase",
      desc: "Multi-layered gold bridal haar with matte finish and ruby emerald highlights.",
      category: "bridal"
    }
  ];

  const filtered = galleryItems.filter(item => filter === 'all' || item.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF65]">
          Visual Showcase
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#173D35] font-serif">
          Showroom & Craftsmanship Gallery
        </h1>
        <p className="text-xs sm:text-sm text-gray-600">
          A glimpse into our Dharavi showroom, authentic gold ornaments, and the dedicated master karigars behind each creation.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-center gap-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-1.5 text-xs font-semibold rounded-sm transition-all ${filter === 'all' ? 'bg-[#173D35] text-[#D4AF65]' : 'bg-white text-gray-700 border border-gray-300'}`}
        >
          All Photos
        </button>
        <button
          onClick={() => setFilter('showroom')}
          className={`px-4 py-1.5 text-xs font-semibold rounded-sm transition-all ${filter === 'showroom' ? 'bg-[#173D35] text-[#D4AF65]' : 'bg-white text-gray-700 border border-gray-300'}`}
        >
          Showroom
        </button>
        <button
          onClick={() => setFilter('bridal')}
          className={`px-4 py-1.5 text-xs font-semibold rounded-sm transition-all ${filter === 'bridal' ? 'bg-[#173D35] text-[#D4AF65]' : 'bg-white text-gray-700 border border-gray-300'}`}
        >
          Bridal Sets
        </button>
        <button
          onClick={() => setFilter('craftsmanship')}
          className={`px-4 py-1.5 text-xs font-semibold rounded-sm transition-all ${filter === 'craftsmanship' ? 'bg-[#173D35] text-[#D4AF65]' : 'bg-white text-gray-700 border border-gray-300'}`}
        >
          Artisans & Karigars
        </button>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item, index) => (
          <div
            key={index}
            onClick={() => setActiveModalImage(item)}
            className="group bg-white rounded-md border border-[#D4AF65]/30 overflow-hidden cursor-pointer hover:shadow-lg hover:border-[#173D35] transition-all"
          >
            <div className="aspect-4/3 bg-gray-100 overflow-hidden relative">
              <img
                src={item.url}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                <span className="p-2 bg-white/20 backdrop-blur-xs rounded-full">
                  <Eye className="w-5 h-5 text-white" />
                </span>
              </div>
            </div>
            <div className="p-4 bg-[#FAF8F3]">
              <h3 className="text-sm font-bold text-[#173D35] font-serif">
                {item.title}
              </h3>
              <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeModalImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveModalImage(null)}
        >
          <div 
            className="max-w-3xl w-full bg-[#FCFAF6] rounded-md overflow-hidden border-2 border-[#D4AF65] shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveModalImage(null)}
              className="absolute top-3 right-3 p-1.5 rounded-full bg-black/60 text-white hover:bg-black z-10"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-16/9 bg-black flex items-center justify-center">
              <img
                src={activeModalImage.url}
                alt={activeModalImage.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="p-5 bg-[#FAF8F3]">
              <h3 className="text-lg font-bold text-[#173D35] font-serif">
                {activeModalImage.title}
              </h3>
              <p className="text-xs text-gray-600 mt-1">
                {activeModalImage.desc}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
