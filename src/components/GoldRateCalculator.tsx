import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { formatINR, generateWhatsAppLink } from '../utils/pricing';
import { MetalPurity } from '../types';
import { Calculator, Sparkles, MessageCircle, ArrowRight, ShieldCheck, Info } from 'lucide-react';

export const GoldRateCalculator: React.FC = () => {
  const { goldRates, storeInfo } = useStore();

  const [purity, setPurity] = useState<MetalPurity>('22KT');
  const [weight, setWeight] = useState<number>(10);
  const [makingChargePercent, setMakingChargePercent] = useState<number>(12);
  const [customMakingCharge, setCustomMakingCharge] = useState<boolean>(false);

  // Rate per gram based on selection
  const getRate = () => {
    switch (purity) {
      case '24KT': return goldRates.gold24kPerGram;
      case '22KT': return goldRates.gold22kPerGram;
      case '18KT': return goldRates.gold18kPerGram;
      case 'Silver 925': return goldRates.silverPerGram;
    }
  };

  const ratePerGram = getRate();
  const bullionCost = Math.round(ratePerGram * weight);
  const makingCharges = Math.round(bullionCost * (makingChargePercent / 100));
  const subtotal = bullionCost + makingCharges;
  const gst = Math.round(subtotal * 0.03);
  const totalAmount = subtotal + gst;

  const quickWeights = [5, 8, 10, 16, 20, 32, 50];

  const whatsAppEnquiryMessage = `Namaste New Madras Jewellers,\nI calculated an estimate on your website for:\n• Metal: ${purity}\n• Weight: ${weight} grams\n• Bullion Cost: ${formatINR(bullionCost)}\n• Making Charge: ${makingChargePercent}%\n• Estimated Total with GST: ${formatINR(totalAmount)}\n\nCan I discuss custom designs or place an order with these specifications?`;

  const whatsAppLink = generateWhatsAppLink(storeInfo.phone, whatsAppEnquiryMessage);

  return (
    <div className="bg-[#FCFAF6] border border-[#D4AF65]/35 rounded-lg p-6 sm:p-8 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#D4AF65]/20">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4AF65]">
            <Calculator className="w-4 h-4 text-[#D4AF65]" />
            <span>Interactive Tool</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-[#173D35] font-serif mt-1">
            Live Gold Price & Making Charge Calculator
          </h3>
          <p className="text-xs text-gray-600 mt-1">
            Calculate exact transparent estimates based on live Mumbai spot rates, your desired gram weight, and craftsmanship charges.
          </p>
        </div>
        <div className="text-right shrink-0 bg-[#173D35]/5 px-4 py-2.5 rounded-md border border-[#D4AF65]/30">
          <span className="text-[10px] text-gray-500 uppercase block font-semibold">Today's Benchmark</span>
          <span className="text-base font-bold text-[#173D35] font-mono">
            {purity}: {formatINR(ratePerGram)}/g
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
        {/* Input Parameters (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Metal Purity Selector */}
          <div>
            <label className="text-xs font-semibold text-[#173D35] block mb-2">
              1. Select Metal Purity:
            </label>
            <div className="grid grid-cols-4 gap-2">
              {(['22KT', '24KT', '18KT', 'Silver 925'] as MetalPurity[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPurity(p)}
                  className={`py-2 px-3 text-xs font-semibold rounded-md border transition-all text-center ${purity === p ? 'bg-[#173D35] text-[#D4AF65] border-[#173D35] shadow-xs' : 'bg-white text-gray-700 border-gray-300 hover:border-[#D4AF65]'}`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Weight in Grams */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold text-[#173D35]">
                2. Weight in Grams:
              </label>
              <span className="text-sm font-bold text-[#173D35] font-mono">
                {weight} g
              </span>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="range"
                min="1"
                max="100"
                step="0.5"
                value={weight}
                onChange={(e) => setWeight(parseFloat(e.target.value) || 1)}
                className="w-full accent-[#173D35] cursor-pointer"
              />
              <div className="relative w-24 shrink-0">
                <input
                  type="number"
                  min="0.1"
                  step="0.1"
                  value={weight}
                  onChange={(e) => setWeight(Math.max(0.1, parseFloat(e.target.value) || 0))}
                  className="w-full text-xs font-mono font-bold p-2 bg-white border border-gray-300 rounded-md text-right focus:border-[#173D35] focus:outline-hidden"
                />
                <span className="absolute right-2.5 top-2 text-xs text-gray-400 pointer-events-none">g</span>
              </div>
            </div>

            {/* Quick Weight Presets */}
            <div className="flex items-center gap-1.5 mt-2 flex-wrap text-[11px]">
              <span className="text-gray-400">Quick:</span>
              {quickWeights.map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setWeight(w)}
                  className={`px-2 py-0.5 rounded-xs border transition-colors font-mono ${weight === w ? 'bg-[#D4AF65]/20 border-[#D4AF65] text-[#173D35] font-semibold' : 'bg-white border-gray-200 text-gray-600 hover:border-gray-400'}`}
                >
                  {w}g
                </button>
              ))}
            </div>
          </div>

          {/* Making Charges */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold text-[#173D35]">
                3. Making & Craftsmanship Charge:
              </label>
              <span className="text-xs font-mono text-[#D4AF65] font-semibold">
                {makingChargePercent}%
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2 text-xs">
              <button
                type="button"
                onClick={() => { setMakingChargePercent(8); setCustomMakingCharge(false); }}
                className={`p-2 rounded-md border text-center transition-all ${makingChargePercent === 8 && !customMakingCharge ? 'bg-[#173D35] text-white border-[#173D35]' : 'bg-white border-gray-300 text-gray-700'}`}
              >
                <span className="block font-bold">8%</span>
                <span className="text-[10px] text-gray-400 block">Plain / Coins</span>
              </button>

              <button
                type="button"
                onClick={() => { setMakingChargePercent(12); setCustomMakingCharge(false); }}
                className={`p-2 rounded-md border text-center transition-all ${makingChargePercent === 12 && !customMakingCharge ? 'bg-[#173D35] text-white border-[#173D35]' : 'bg-white border-gray-300 text-gray-700'}`}
              >
                <span className="block font-bold">12%</span>
                <span className="text-[10px] text-gray-400 block">Chains / Bangles</span>
              </button>

              <button
                type="button"
                onClick={() => { setMakingChargePercent(15); setCustomMakingCharge(false); }}
                className={`p-2 rounded-md border text-center transition-all ${makingChargePercent === 15 && !customMakingCharge ? 'bg-[#173D35] text-white border-[#173D35]' : 'bg-white border-gray-300 text-gray-700'}`}
              >
                <span className="block font-bold">15%</span>
                <span className="text-[10px] text-gray-400 block">Temple / Antique</span>
              </button>

              <button
                type="button"
                onClick={() => setCustomMakingCharge(true)}
                className={`p-2 rounded-md border text-center transition-all ${customMakingCharge ? 'bg-[#173D35] text-white border-[#173D35]' : 'bg-white border-gray-300 text-gray-700'}`}
              >
                <span className="block font-bold">Custom</span>
                <span className="text-[10px] text-gray-400 block">Enter %</span>
              </button>
            </div>

            {customMakingCharge && (
              <div className="mt-2.5 flex items-center gap-2">
                <input
                  type="number"
                  min="1"
                  max="40"
                  value={makingChargePercent}
                  onChange={(e) => setMakingChargePercent(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-24 text-xs font-mono p-2 bg-white border border-gray-300 rounded-md"
                />
                <span className="text-xs text-gray-500">% artisan making charges</span>
              </div>
            )}
          </div>
        </div>

        {/* Calculation Result Summary (5 cols) */}
        <div className="lg:col-span-5 bg-[#173D35] text-[#F8F5EF] p-6 rounded-md border border-[#D4AF65] flex flex-col justify-between shadow-md">
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#D4AF65]/30">
              <span className="text-xs font-semibold text-[#D4AF65] uppercase tracking-wider">
                Transparent Quotation
              </span>
              <span className="text-xs text-white/60">
                GST Included
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-white/80">
                <span>Spot Bullion Rate ({purity}):</span>
                <span className="font-mono tabular-nums text-white">{formatINR(ratePerGram)} / gram</span>
              </div>
              <div className="flex justify-between text-white/80">
                <span>Pure Metal Cost ({weight}g):</span>
                <span className="font-mono tabular-nums text-white">{formatINR(bullionCost)}</span>
              </div>
              <div className="flex justify-between text-white/80">
                <span>Making Charges ({makingChargePercent}%):</span>
                <span className="font-mono tabular-nums text-white">{formatINR(makingCharges)}</span>
              </div>
              <div className="flex justify-between text-[#D4AF65]/80 text-[11px]">
                <span>GST (3% Indian Standard):</span>
                <span className="font-mono tabular-nums text-[#D4AF65]">{formatINR(gst)}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#D4AF65]/40">
              <span className="text-[11px] uppercase tracking-wider text-[#D4AF65] block font-semibold">
                Estimated Net Payable
              </span>
              <div className="text-2xl sm:text-3xl font-bold font-mono text-white mt-1">
                {formatINR(totalAmount)}
              </div>
              <p className="text-[10px] text-white/60 mt-1 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-[#D4AF65]" />
                Includes official tax invoice & BIS Hallmarked certificate.
              </p>
            </div>
          </div>

          <div className="pt-6 space-y-2.5">
            <a
              href={whatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 text-xs font-semibold text-[#173D35] bg-[#D4AF65] hover:bg-[#b89345] rounded-xs transition-colors flex items-center justify-center gap-2 shadow-xs"
            >
              <MessageCircle className="w-4 h-4 text-[#173D35]" />
              <span>Enquire This Quote on WhatsApp</span>
            </a>
            <p className="text-[10px] text-white/50 text-center">
              Our Dharavi store karigars can customize design within this budget.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
