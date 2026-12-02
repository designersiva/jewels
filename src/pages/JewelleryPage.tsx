import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { JewelleryCategory, MetalPurity, Product } from '../types';
import { calculatePriceBreakdown } from '../utils/pricing';
import { Filter, Search, RotateCcw, Sparkles } from 'lucide-react';

export const JewelleryPage: React.FC = () => {
  const { 
    products, 
    selectedCategory, 
    setSelectedCategory, 
    searchQuery, 
    setSearchQuery,
    goldRates
  } = useStore();

  const [selectedPurity, setSelectedPurity] = useState<string>('All');
  const [selectedOccasion, setSelectedOccasion] = useState<string>('All');
  const [maxWeight, setMaxWeight] = useState<number>(100);
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'weight-low' | 'weight-high'>('featured');

  const categories: (JewelleryCategory | 'All')[] = [
    'All',
    'Bridal Jewellery',
    'Necklaces',
    'Earrings',
    'Bangles',
    'Chains',
    'Rings',
    'Mangalsutra',
    'Coins & Bars'
  ];

  const purities = ['All', '22KT', '24KT', '18KT', 'Silver 925'];
  const occasions = ['All', 'Bridal & Wedding', 'Festive & Festive Occasions', 'Daily Wear & Special Occasion', 'Investment & Akshaya Tritiya'];

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchCategory = selectedCategory === 'All' || p.category === selectedCategory;
        const matchPurity = selectedPurity === 'All' || p.purity === selectedPurity;
        const matchWeight = p.weightGrams <= maxWeight;
        const matchOccasion = selectedOccasion === 'All' || (p.occasion && p.occasion.includes(selectedOccasion));
        const matchSearch = searchQuery === '' || 
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.craftsmanshipStyle.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.purity.toLowerCase().includes(searchQuery.toLowerCase());

        return matchCategory && matchPurity && matchWeight && matchOccasion && matchSearch;
      })
      .sort((a, b) => {
        const priceA = calculatePriceBreakdown(a, goldRates).totalPrice;
        const priceB = calculatePriceBreakdown(b, goldRates).totalPrice;

        switch (sortBy) {
          case 'price-low':
            return priceA - priceB;
          case 'price-high':
            return priceB - priceA;
          case 'weight-low':
            return a.weightGrams - b.weightGrams;
          case 'weight-high':
            return b.weightGrams - a.weightGrams;
          case 'featured':
          default:
            return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
        }
      });
  }, [products, selectedCategory, selectedPurity, maxWeight, selectedOccasion, searchQuery, sortBy, goldRates]);

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedPurity('All');
    setSelectedOccasion('All');
    setMaxWeight(100);
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-8">
      {/* Page Title & Breadcrumb */}
      <div className="border-b border-[#D4AF65]/30 pb-6">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF65]">
          Certified Gold & Silver Catalogue
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#173D35] font-serif mt-1">
          {selectedCategory === 'All' ? 'Jewellery Collection' : selectedCategory}
        </h1>
        <p className="text-xs text-gray-600 mt-1 max-w-2xl">
          Browse our exquisite ornaments verified with BIS 916 hallmarks. Instant WhatsApp enquiries and appointments available for physical trial at our Dharavi showroom.
        </p>
      </div>

      {/* Category Pills Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-sm whitespace-nowrap transition-all ${selectedCategory === cat ? 'bg-[#173D35] text-[#D4AF65] shadow-xs' : 'bg-white text-gray-700 border border-gray-300 hover:border-[#D4AF65]'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Filter & Search Toolbar */}
      <div className="bg-white p-4 rounded-md border border-[#D4AF65]/30 shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        {/* Search */}
        <div>
          <label className="text-gray-500 font-semibold block mb-1">Search Collection</label>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-2.5" />
            <input
              type="text"
              placeholder="e.g. Temple, Jhumka, 22KT..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 border border-gray-300 rounded-xs focus:outline-hidden focus:border-[#173D35]"
            />
          </div>
        </div>

        {/* Metal Purity */}
        <div>
          <label className="text-gray-500 font-semibold block mb-1">Metal Purity</label>
          <select
            value={selectedPurity}
            onChange={(e) => setSelectedPurity(e.target.value)}
            className="w-full p-1.5 border border-gray-300 rounded-xs bg-white"
          >
            {purities.map((pur) => (
              <option key={pur} value={pur}>{pur}</option>
            ))}
          </select>
        </div>

        {/* Max Weight Filter */}
        <div>
          <div className="flex justify-between text-gray-500 font-semibold mb-1">
            <span>Max Weight:</span>
            <span className="font-mono text-[#173D35]">{maxWeight}g</span>
          </div>
          <input
            type="range"
            min="2"
            max="100"
            step="2"
            value={maxWeight}
            onChange={(e) => setMaxWeight(parseInt(e.target.value))}
            className="w-full accent-[#173D35]"
          />
        </div>

        {/* Sort By */}
        <div>
          <label className="text-gray-500 font-semibold block mb-1">Sort By</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="w-full p-1.5 border border-gray-300 rounded-xs bg-white"
          >
            <option value="featured">Featured First</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="weight-low">Weight: Light to Heavy</option>
            <option value="weight-high">Weight: Heavy to Light</option>
          </select>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-gray-600">
        <span>
          Showing <strong>{filteredProducts.length}</strong> jewellery designs
          {selectedCategory !== 'All' && ` in ${selectedCategory}`}
        </span>

        {(selectedCategory !== 'All' || selectedPurity !== 'All' || maxWeight < 100 || searchQuery) && (
          <button
            onClick={resetFilters}
            className="text-red-700 hover:underline flex items-center gap-1 font-medium"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Clear all filters</span>
          </button>
        )}
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="p-16 text-center bg-white rounded-md border border-gray-200 space-y-4">
          <div className="w-14 h-14 rounded-full bg-[#173D35]/5 border border-[#D4AF65]/30 flex items-center justify-center text-[#D4AF65] mx-auto">
            <Sparkles className="w-7 h-7 text-[#D4AF65]" />
          </div>
          <h3 className="text-base font-semibold text-[#173D35]">No Designs Match Your Criteria</h3>
          <p className="text-xs text-gray-500 max-w-sm mx-auto">
            Try adjusting your weight slider, metal purity or search query, or contact us directly on WhatsApp to order a bespoke piece.
          </p>
          <button
            onClick={resetFilters}
            className="px-4 py-2 text-xs font-semibold text-[#173D35] bg-[#D4AF65] rounded-xs"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
