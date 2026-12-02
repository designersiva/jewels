import React from 'react';
import { useStore } from '../context/StoreContext';
import { ShieldCheck, Award, Sparkles, Scale, Heart, Users } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { setCurrentPage } = useStore();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-16">
      {/* Brand Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF65]">
            Our Heritage Story
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#173D35] font-serif leading-tight">
            Preserving Purity & Artistry in Dharavi Since 1988
          </h1>
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
            Founded thirty-eight years ago on Jasmine Mill Road in Dharavi, Mumbai, <strong>New Madras Jewellers</strong> began with a single vision: to bring the sacred, meticulous artistry of South Indian temple jewellery and North Indian bridal filigree to the hardworking families of Mumbai with uncompromising honesty.
          </p>
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
            Over the decades, Dharavi transformed into an energetic, globally renowned hub of enterprise and craftsmanship. Through every shift, New Madras Jewellers has remained an anchor of trust — where weddings are celebrated across generations, where daughters wear replicas of their grandmothers' heirlooms, and where every gram of gold is weighed with complete transparency.
          </p>
        </div>

        <div className="lg:col-span-5 relative">
          <div className="rounded-md overflow-hidden border-2 border-[#D4AF65] shadow-lg bg-[#173D35]">
            <img
              src="https://images.openai.com/static-rsc-4/-v7LyBISZOCoacKGftp6jh7qj1VFs_-MLe1VpnQML4gUdxP4r_USja1XwYLAAPJ9-UJj3tidNfuM7kZhMlFnG76-9ObirPSYHNzC-lQwyLD4WHFgD2RJVvX23Z0VW5-ZWefXEUPiYvQEwpiN7vAIk69kaavP1fFZkDiQ7EDxKG0?purpose=inline"
              alt="Craftsmanship behind 22K Gold Pieces New Madras Jewellers"
              referrerPolicy="no-referrer"
              className="w-full aspect-4/3 object-cover"
            />
          </div>
        </div>
      </div>

      {/* Core Values */}
      <div className="bg-[#FAF8F3] border border-[#D4AF65]/35 rounded-lg p-8 sm:p-12">
        <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF65]">
            The Pillars of Our House
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#173D35] font-serif">
            Our Guiding Principles
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center sm:text-left">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-sm bg-[#173D35] text-[#D4AF65] flex items-center justify-center border border-[#D4AF65] mx-auto sm:mx-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#173D35] font-serif">
              Inviolable Purity Standards
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Every gold piece displayed in our showroom is BIS 916 hallmarked with a certified 6-digit HUID code, verifiable on the government BIS Care portal.
            </p>
          </div>

          <div className="space-y-3">
            <div className="w-12 h-12 rounded-sm bg-[#173D35] text-[#D4AF65] flex items-center justify-center border border-[#D4AF65] mx-auto sm:mx-0">
              <Scale className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#173D35] font-serif">
              Fair Old Gold Exchange
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              We never deduct arbitrary percentages when you bring old family gold. We test your piece on computer spectrometers and honor exact melt value against new ornaments.
            </p>
          </div>

          <div className="space-y-3">
            <div className="w-12 h-12 rounded-sm bg-[#173D35] text-[#D4AF65] flex items-center justify-center border border-[#D4AF65] mx-auto sm:mx-0">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#173D35] font-serif">
              Generational Customer Relationships
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              We are not a faceless corporate chain. You deal directly with our experienced proprietors who treat your wedding or celebration with sacred care.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Box */}
      <div className="bg-[#173D35] text-white p-8 sm:p-12 rounded-lg border-2 border-[#D4AF65] text-center space-y-4 shadow-lg">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF65]">
          Experience Our Hospitality
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold font-serif text-white max-w-xl mx-auto">
          Visit Us at Jasmine Mill Road, Dharavi
        </h2>
        <p className="text-xs sm:text-sm text-white/80 max-w-lg mx-auto">
          Let our master artisans guide your family through an auspicious jewellery shopping experience.
        </p>
        <div className="pt-2">
          <button
            onClick={() => {
              setCurrentPage('contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-6 py-2.5 text-xs font-semibold text-[#173D35] bg-[#D4AF65] hover:bg-[#b89345] rounded-sm transition-colors"
          >
            Showroom Hours & Location Details
          </button>
        </div>
      </div>
    </div>
  );
};
