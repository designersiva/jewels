import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Product, JewelleryCategory, MetalPurity, CustomerEnquiry } from '../types';
import { formatINR, generateWhatsAppLink } from '../utils/pricing';
import { 
  Package, 
  MessageSquare, 
  TrendingUp, 
  Settings, 
  Plus, 
  Trash2, 
  Edit, 
  Check, 
  X, 
  ExternalLink, 
  Phone, 
  Clock, 
  RotateCcw,
  Sparkles,
  ShieldCheck,
  Search,
  MessageCircle
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { 
    products, 
    addProduct, 
    updateProduct, 
    deleteProduct, 
    enquiries, 
    updateEnquiryStatus, 
    deleteEnquiry,
    goldRates, 
    updateGoldRates, 
    storeInfo, 
    updateStoreInfo,
    resetToDefaults,
    setCurrentPage
  } = useStore();

  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'enquiries' | 'rates' | 'settings'>('overview');
  
  // Product Edit / Add State
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [productForm, setProductForm] = useState<Omit<Product, 'id'>>({
    name: '',
    category: 'Rings',
    purity: '22KT',
    weightGrams: 10,
    makingChargesPercent: 12,
    priceType: 'calculated',
    description: '',
    craftsmanshipStyle: 'Temple Jewellery',
    hallmark: 'BIS 916 Hallmarked',
    images: [''],
    inStock: true,
    featured: false,
    occasion: 'Festive & Bridal'
  });

  // Rates local state
  const [rateForm, setRateForm] = useState({
    gold24k: goldRates.gold24kPerGram,
    gold22k: goldRates.gold22kPerGram,
    gold18k: goldRates.gold18kPerGram,
    silver: goldRates.silverPerGram,
  });
  const [ratesSaved, setRatesSaved] = useState(false);

  // Store settings local state
  const [storeForm, setStoreForm] = useState({
    name: storeInfo.name,
    tagline: storeInfo.tagline,
    phone: storeInfo.phone,
    whatsapp: storeInfo.whatsapp,
    address: storeInfo.address,
    landmark: storeInfo.landmark,
    openingHours: storeInfo.openingHours,
    workingDays: storeInfo.workingDays,
  });
  const [storeSaved, setStoreSaved] = useState(false);

  // Filter for products tab
  const [prodSearch, setProdSearch] = useState('');
  const [prodCategoryFilter, setProdCategoryFilter] = useState<string>('All');

  // Enquiries filter
  const [enqStatusFilter, setEnqStatusFilter] = useState<string>('All');

  const categories: JewelleryCategory[] = [
    'Rings',
    'Earrings',
    'Necklaces',
    'Chains',
    'Bangles',
    'Bridal Jewellery',
    'Mangalsutra',
    'Coins & Bars'
  ];

  const handleSaveRates = (e: React.FormEvent) => {
    e.preventDefault();
    updateGoldRates({
      gold24kPerGram: rateForm.gold24k,
      gold22kPerGram: rateForm.gold22k,
      gold18kPerGram: rateForm.gold18k,
      silverPerGram: rateForm.silver,
    });
    setRatesSaved(true);
    setTimeout(() => setRatesSaved(false), 2500);
  };

  const handleSaveStoreInfo = (e: React.FormEvent) => {
    e.preventDefault();
    updateStoreInfo(storeForm);
    setStoreSaved(true);
    setTimeout(() => setStoreSaved(false), 2500);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      updateProduct(editingProduct.id, productForm);
      setEditingProduct(null);
    } else {
      addProduct(productForm);
      setIsAddingProduct(false);
    }
  };

  const startEditProduct = (prod: Product) => {
    setEditingProduct(prod);
    setProductForm({
      name: prod.name,
      category: prod.category,
      purity: prod.purity,
      weightGrams: prod.weightGrams,
      makingChargesPercent: prod.makingChargesPercent,
      priceType: prod.priceType,
      fixedPrice: prod.fixedPrice,
      description: prod.description,
      craftsmanshipStyle: prod.craftsmanshipStyle,
      hallmark: prod.hallmark,
      images: prod.images,
      inStock: prod.inStock,
      featured: prod.featured,
      occasion: prod.occasion
    });
  };

  const startNewProduct = () => {
    setEditingProduct(null);
    setProductForm({
      name: '',
      category: 'Necklaces',
      purity: '22KT',
      weightGrams: 15,
      makingChargesPercent: 12,
      priceType: 'calculated',
      description: 'Handcrafted with BIS 916 hallmarked pure gold, created by master Mumbai karigars.',
      craftsmanshipStyle: 'Temple Jewellery',
      hallmark: 'BIS 916 Hallmarked',
      images: ['https://images.openai.com/static-rsc-4/V9aRGUMGKg3lDPUCMqttM-c08ahsWkY6xL1AvNKvGl8vR72VRfEUKkQZnrqFu7gd6WD9DFY3-CxMY0g6FvZ3WiJ7CZCAa157JTQYlb4-CO2veCCh_ChZwZLMXFwrfSGs5ms6h70IloCTeITm3-CxjC3hCb6K9Q20Pdciigwqss0?purpose=inline'],
      inStock: true,
      featured: true,
      occasion: 'Bridal & Festive'
    });
    setIsAddingProduct(true);
  };

  // Filtered products
  const filteredProducts = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(prodSearch.toLowerCase()) || p.id.toLowerCase().includes(prodSearch.toLowerCase());
    const matchCat = prodCategoryFilter === 'All' || p.category === prodCategoryFilter;
    return matchSearch && matchCat;
  });

  // Filtered enquiries
  const filteredEnquiries = enquiries.filter(e => {
    return enqStatusFilter === 'All' || e.status === enqStatusFilter;
  });

  const newEnquiriesCount = enquiries.filter(e => e.status === 'New').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
      {/* Top Admin Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#D4AF65]/30 gap-4">
        <div>
          <span className="text-xs uppercase font-bold tracking-widest text-[#D4AF65]">
            Store Owner Control Center
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#173D35] font-serif">
            New Madras Jewellers Admin
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Manage your jewellery catalogue, update spot bullion rates, process customer WhatsApp enquiries & manage Dharavi store settings.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setCurrentPage('home')}
            className="px-3.5 py-1.5 text-xs font-semibold text-[#173D35] bg-[#F8F5EF] border border-[#D4AF65]/40 hover:bg-[#D4AF65]/10 rounded-sm transition-colors flex items-center gap-1.5"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Public Store</span>
          </button>
          <button
            onClick={resetToDefaults}
            className="px-3 py-1.5 text-xs text-gray-500 hover:text-red-700 hover:bg-red-50 border border-gray-200 rounded-sm transition-colors flex items-center gap-1"
            title="Reset demo data"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset Demo</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto border-b border-[#D4AF65]/20 my-6 no-scrollbar pb-1">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 text-xs font-semibold rounded-t-sm transition-all flex items-center gap-2 shrink-0 ${activeTab === 'overview' ? 'bg-[#173D35] text-[#D4AF65] border-t-2 border-[#D4AF65]' : 'text-gray-600 hover:text-[#173D35] hover:bg-gray-100'}`}
        >
          <TrendingUp className="w-3.5 h-3.5" />
          <span>Dashboard Overview</span>
        </button>

        <button
          onClick={() => setActiveTab('products')}
          className={`px-4 py-2 text-xs font-semibold rounded-t-sm transition-all flex items-center gap-2 shrink-0 ${activeTab === 'products' ? 'bg-[#173D35] text-[#D4AF65] border-t-2 border-[#D4AF65]' : 'text-gray-600 hover:text-[#173D35] hover:bg-gray-100'}`}
        >
          <Package className="w-3.5 h-3.5" />
          <span>Products ({products.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('enquiries')}
          className={`px-4 py-2 text-xs font-semibold rounded-t-sm transition-all flex items-center gap-2 shrink-0 relative ${activeTab === 'enquiries' ? 'bg-[#173D35] text-[#D4AF65] border-t-2 border-[#D4AF65]' : 'text-gray-600 hover:text-[#173D35] hover:bg-gray-100'}`}
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Enquiries</span>
          {newEnquiriesCount > 0 && (
            <span className="w-4 h-4 bg-[#D4AF65] text-[#173D35] text-[10px] font-bold rounded-full flex items-center justify-center font-mono">
              {newEnquiriesCount}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('rates')}
          className={`px-4 py-2 text-xs font-semibold rounded-t-sm transition-all flex items-center gap-2 shrink-0 ${activeTab === 'rates' ? 'bg-[#173D35] text-[#D4AF65] border-t-2 border-[#D4AF65]' : 'text-gray-600 hover:text-[#173D35] hover:bg-gray-100'}`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Daily Gold Rates</span>
        </button>

        <button
          onClick={() => setActiveTab('settings')}
          className={`px-4 py-2 text-xs font-semibold rounded-t-sm transition-all flex items-center gap-2 shrink-0 ${activeTab === 'settings' ? 'bg-[#173D35] text-[#D4AF65] border-t-2 border-[#D4AF65]' : 'text-gray-600 hover:text-[#173D35] hover:bg-gray-100'}`}
        >
          <Settings className="w-3.5 h-3.5" />
          <span>Website & Store Details</span>
        </button>
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-8 animate-in fade-in duration-150">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 bg-white rounded-md border border-[#D4AF65]/30 shadow-xs">
              <span className="text-[11px] uppercase tracking-wider text-gray-500 font-semibold block">
                Total Products Listed
              </span>
              <div className="text-3xl font-bold font-mono text-[#173D35] mt-1">
                {products.length}
              </div>
              <span className="text-xs text-gray-500 mt-1 block">
                Across {categories.length} categories
              </span>
            </div>

            <div className="p-5 bg-white rounded-md border border-[#D4AF65]/30 shadow-xs">
              <span className="text-[11px] uppercase tracking-wider text-gray-500 font-semibold block">
                Customer Enquiries
              </span>
              <div className="text-3xl font-bold font-mono text-[#173D35] mt-1 flex items-baseline gap-2">
                <span>{enquiries.length}</span>
                {newEnquiriesCount > 0 && (
                  <span className="text-xs text-[#D4AF65] bg-[#173D35] px-2 py-0.5 rounded-full font-sans">
                    {newEnquiriesCount} new
                  </span>
                )}
              </div>
              <span className="text-xs text-gray-500 mt-1 block">
                WhatsApp & store trial leads
              </span>
            </div>

            <div className="p-5 bg-white rounded-md border border-[#D4AF65]/30 shadow-xs">
              <span className="text-[11px] uppercase tracking-wider text-gray-500 font-semibold block">
                Today's 22KT Gold
              </span>
              <div className="text-3xl font-bold font-mono text-[#173D35] mt-1">
                {formatINR(goldRates.gold22kPerGram)}
              </div>
              <span className="text-xs text-gray-500 mt-1 block font-mono">
                / gram · {goldRates.lastUpdated}
              </span>
            </div>

            <div className="p-5 bg-white rounded-md border border-[#D4AF65]/30 shadow-xs">
              <span className="text-[11px] uppercase tracking-wider text-gray-500 font-semibold block">
                Store Location
              </span>
              <div className="text-base font-bold text-[#173D35] mt-1">
                Dharavi, Mumbai
              </div>
              <span className="text-xs text-gray-500 mt-1 block">
                Open today until 9:00 PM
              </span>
            </div>
          </div>

          {/* Quick Rate Adjustment Banner */}
          <div className="p-5 bg-[#173D35] text-white rounded-md border border-[#D4AF65] flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold font-serif text-[#D4AF65] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#D4AF65]" />
                Daily Mumbai Bullion Rate Sync
              </h3>
              <p className="text-xs text-white/80 mt-1">
                Updating your 22KT or 24KT rate automatically recalculates prices for all {products.length} products on the website in real time.
              </p>
            </div>
            <button
              onClick={() => setActiveTab('rates')}
              className="px-4 py-2 text-xs font-semibold text-[#173D35] bg-[#D4AF65] hover:bg-[#b89345] rounded-xs transition-colors shrink-0"
            >
              Update Today's Rates
            </button>
          </div>

          {/* Recent Inquiries Quick Table */}
          <div className="bg-white rounded-md border border-[#D4AF65]/30 p-5 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-[#173D35] font-serif">
                Recent Customer Leads & Enquiries
              </h3>
              <button
                onClick={() => setActiveTab('enquiries')}
                className="text-xs text-[#173D35] hover:underline font-semibold"
              >
                View all ({enquiries.length}) →
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-500">
                    <th className="pb-2 font-medium">Customer</th>
                    <th className="pb-2 font-medium">Phone</th>
                    <th className="pb-2 font-medium">Interest</th>
                    <th className="pb-2 font-medium">Status</th>
                    <th className="pb-2 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {enquiries.slice(0, 4).map((enq) => {
                    const waLink = generateWhatsAppLink(
                      enq.phone,
                      `Namaste ${enq.customerName}, this is New Madras Jewellers regarding your enquiry for ${enq.productName || 'jewellery'}. How can we assist you?`
                    );
                    return (
                      <tr key={enq.id} className="hover:bg-gray-50">
                        <td className="py-2.5 font-medium text-gray-900">{enq.customerName}</td>
                        <td className="py-2.5 font-mono text-gray-600">{enq.phone}</td>
                        <td className="py-2.5 text-gray-700 truncate max-w-xs">{enq.productName || enq.enquiryType}</td>
                        <td className="py-2.5">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${enq.status === 'New' ? 'bg-amber-100 text-amber-800' : enq.status === 'Store Visit Scheduled' ? 'bg-purple-100 text-purple-800' : 'bg-emerald-100 text-emerald-800'}`}>
                            {enq.status}
                          </span>
                        </td>
                        <td className="py-2.5 text-right">
                          <a
                            href={waLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 hover:underline"
                          >
                            <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                            <span>Reply</span>
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PRODUCTS MANAGEMENT */}
      {activeTab === 'products' && (
        <div className="space-y-6 animate-in fade-in duration-150">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Search & Category Filter */}
            <div className="flex items-center gap-3 flex-1 max-w-md">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={prodSearch}
                  onChange={(e) => setProdSearch(e.target.value)}
                  className="w-full text-xs pl-9 pr-3 py-2 bg-white border border-gray-300 rounded-md focus:outline-hidden focus:border-[#173D35]"
                />
              </div>
              <select
                value={prodCategoryFilter}
                onChange={(e) => setProdCategoryFilter(e.target.value)}
                className="text-xs p-2 bg-white border border-gray-300 rounded-md"
              >
                <option value="All">All Categories</option>
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <button
              onClick={startNewProduct}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#173D35] hover:bg-[#12312a] rounded-sm transition-colors flex items-center gap-1.5 self-start sm:self-auto"
            >
              <Plus className="w-4 h-4 text-[#D4AF65]" />
              <span>Add New Jewellery Piece</span>
            </button>
          </div>

          {/* Product Form Modal (Add / Edit) */}
          {(isAddingProduct || editingProduct) && (
            <div className="p-6 bg-white border-2 border-[#D4AF65] rounded-md shadow-lg space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-gray-200">
                <h3 className="text-base font-bold text-[#173D35] font-serif">
                  {editingProduct ? `Edit Piece: ${editingProduct.name}` : 'Add New Jewellery Item'}
                </h3>
                <button
                  onClick={() => { setIsAddingProduct(false); setEditingProduct(null); }}
                  className="text-gray-400 hover:text-gray-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveProduct} className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="md:col-span-2 space-y-3">
                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">Product Title</label>
                    <input
                      type="text"
                      required
                      value={productForm.name}
                      onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                      placeholder="e.g. Traditional Antique Gold Jhumka Earrings"
                      className="w-full p-2 border border-gray-300 rounded-xs"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-semibold text-gray-700 block mb-1">Category</label>
                      <select
                        value={productForm.category}
                        onChange={(e) => setProductForm({ ...productForm, category: e.target.value as JewelleryCategory })}
                        className="w-full p-2 border border-gray-300 rounded-xs bg-white"
                      >
                        {categories.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="font-semibold text-gray-700 block mb-1">Metal & Purity</label>
                      <select
                        value={productForm.purity}
                        onChange={(e) => setProductForm({ ...productForm, purity: e.target.value as MetalPurity })}
                        className="w-full p-2 border border-gray-300 rounded-xs bg-white"
                      >
                        <option value="22KT">22KT Gold (BIS 916)</option>
                        <option value="24KT">24KT Gold (999 Purity)</option>
                        <option value="18KT">18KT Gold (Diamond Jewellery)</option>
                        <option value="Silver 925">Silver 925 Sterling</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="font-semibold text-gray-700 block mb-1">Gross Weight (grams)</label>
                      <input
                        type="number"
                        step="0.01"
                        required
                        value={productForm.weightGrams}
                        onChange={(e) => setProductForm({ ...productForm, weightGrams: parseFloat(e.target.value) || 0 })}
                        className="w-full p-2 border border-gray-300 rounded-xs font-mono"
                      />
                    </div>

                    <div>
                      <label className="font-semibold text-gray-700 block mb-1">Making Charge (%)</label>
                      <input
                        type="number"
                        step="0.5"
                        required
                        value={productForm.makingChargesPercent}
                        onChange={(e) => setProductForm({ ...productForm, makingChargesPercent: parseFloat(e.target.value) || 0 })}
                        className="w-full p-2 border border-gray-300 rounded-xs font-mono"
                      />
                    </div>

                    <div>
                      <label className="font-semibold text-gray-700 block mb-1">Craftsmanship</label>
                      <select
                        value={productForm.craftsmanshipStyle}
                        onChange={(e) => setProductForm({ ...productForm, craftsmanshipStyle: e.target.value as any })}
                        className="w-full p-2 border border-gray-300 rounded-xs bg-white"
                      >
                        <option value="Temple Jewellery">Temple Jewellery</option>
                        <option value="Antique Gold">Antique Gold</option>
                        <option value="Kundan & Polki">Kundan & Polki</option>
                        <option value="Filigree">Filigree</option>
                        <option value="Contemporary">Contemporary</option>
                        <option value="Plain Gold">Plain Gold</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">Description & Details</label>
                    <textarea
                      rows={3}
                      value={productForm.description}
                      onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                      className="w-full p-2 border border-gray-300 rounded-xs"
                    />
                  </div>
                </div>

                <div className="space-y-3 bg-[#FAF8F3] p-4 rounded-xs border border-gray-200">
                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">Image URL</label>
                    <input
                      type="url"
                      value={productForm.images[0] || ''}
                      onChange={(e) => setProductForm({ ...productForm, images: [e.target.value] })}
                      placeholder="https://..."
                      className="w-full p-2 border border-gray-300 rounded-xs bg-white"
                    />
                    <span className="text-[10px] text-gray-500 mt-1 block">
                      Supports direct photo URLs or image uploads.
                    </span>
                  </div>

                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">Hallmark / Certification</label>
                    <input
                      type="text"
                      value={productForm.hallmark}
                      onChange={(e) => setProductForm({ ...productForm, hallmark: e.target.value })}
                      placeholder="e.g. BIS 916 Hallmarked"
                      className="w-full p-2 border border-gray-300 rounded-xs bg-white"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">Occasion / Collection</label>
                    <input
                      type="text"
                      value={productForm.occasion || ''}
                      onChange={(e) => setProductForm({ ...productForm, occasion: e.target.value })}
                      placeholder="e.g. Bridal & Wedding / Daily"
                      className="w-full p-2 border border-gray-300 rounded-xs bg-white"
                    />
                  </div>

                  <div className="pt-2 space-y-2 border-t border-gray-200">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={productForm.inStock}
                        onChange={(e) => setProductForm({ ...productForm, inStock: e.target.checked })}
                        className="rounded-xs text-[#173D35]"
                      />
                      <span>In Stock at Dharavi Showroom</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={productForm.featured}
                        onChange={(e) => setProductForm({ ...productForm, featured: e.target.checked })}
                        className="rounded-xs text-[#173D35]"
                      />
                      <span>Feature on Homepage Showcase</span>
                    </label>
                  </div>

                  <div className="pt-4 flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => { setIsAddingProduct(false); setEditingProduct(null); }}
                      className="px-3 py-1.5 border border-gray-300 rounded-xs"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 bg-[#173D35] text-white font-semibold rounded-xs shadow-xs"
                    >
                      Save Product
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* Product Table */}
          <div className="bg-white rounded-md border border-[#D4AF65]/30 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-[#FAF8F3] border-b border-[#D4AF65]/20 text-[#173D35] font-semibold">
                    <th className="p-3">Piece Details</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Purity & Hallmark</th>
                    <th className="p-3">Gross Weight</th>
                    <th className="p-3">Making %</th>
                    <th className="p-3">Availability</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredProducts.map((p) => (
                    <tr key={p.id} className="hover:bg-gray-50/80 transition-colors">
                      <td className="p-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xs overflow-hidden bg-gray-100 shrink-0 border border-gray-200">
                            <img
                              src={p.images[0]}
                              alt=""
                              className="w-full h-full object-cover"
                              onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
                            />
                          </div>
                          <div>
                            <span className="font-semibold text-gray-900 block font-serif text-sm">
                              {p.name}
                            </span>
                            <span className="text-[10px] text-gray-400 font-mono">
                              ID: {p.id}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="p-3 text-gray-700">{p.category}</td>
                      <td className="p-3">
                        <span className="font-semibold text-[#173D35]">{p.purity}</span>
                        <span className="text-[10px] text-gray-500 block">{p.hallmark}</span>
                      </td>
                      <td className="p-3 font-mono tabular-nums font-semibold text-gray-800">
                        {p.weightGrams.toFixed(2)} g
                      </td>
                      <td className="p-3 font-mono tabular-nums text-gray-600">
                        {p.makingChargesPercent}%
                      </td>
                      <td className="p-3">
                        <button
                          onClick={() => updateProduct(p.id, { inStock: !p.inStock })}
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${p.inStock ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}
                        >
                          {p.inStock ? 'In Stock' : 'Out of Stock'}
                        </button>
                      </td>
                      <td className="p-3 text-right space-x-2">
                        <button
                          onClick={() => startEditProduct(p)}
                          className="p-1 text-gray-600 hover:text-[#173D35] transition-colors"
                          title="Edit Piece"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Are you sure you want to delete ${p.name}?`)) {
                              deleteProduct(p.id);
                            }
                          }}
                          className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: ENQUIRIES */}
      {activeTab === 'enquiries' && (
        <div className="space-y-6 animate-in fade-in duration-150">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs">
              <span className="text-gray-500 font-medium">Filter by Status:</span>
              {(['All', 'New', 'Contacted', 'Store Visit Scheduled', 'Completed'] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => setEnqStatusFilter(st)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${enqStatusFilter === st ? 'bg-[#173D35] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                  {st}
                </button>
              ))}
            </div>

            <span className="text-xs text-gray-500">
              Showing {filteredEnquiries.length} enquiry leads
            </span>
          </div>

          <div className="space-y-3">
            {filteredEnquiries.length === 0 ? (
              <div className="p-12 text-center text-gray-400 bg-white rounded-md border border-gray-200">
                No customer enquiries in this filter.
              </div>
            ) : (
              filteredEnquiries.map((enq) => {
                const replyWaLink = generateWhatsAppLink(
                  enq.phone,
                  `Namaste ${enq.customerName}, thank you for contacting New Madras Jewellers (Dharavi, Mumbai) regarding: "${enq.productName || enq.enquiryType}". How can we help you?`
                );

                return (
                  <div key={enq.id} className="p-5 bg-white rounded-md border border-[#D4AF65]/30 shadow-xs space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-gray-100">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-[#173D35]">{enq.customerName}</span>
                          <span className="text-gray-300">·</span>
                          <span className="text-xs font-mono text-gray-600">{enq.phone}</span>
                          {enq.email && <span className="text-xs text-gray-400">({enq.email})</span>}
                        </div>
                        <span className="text-[11px] text-gray-500 font-medium">
                          Type: {enq.enquiryType} · Preferred: {enq.preferredContact}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          value={enq.status}
                          onChange={(e) => updateEnquiryStatus(enq.id, e.target.value as any)}
                          className={`text-xs font-semibold px-2 py-1 rounded-sm border ${enq.status === 'New' ? 'bg-amber-50 text-amber-900 border-amber-300' : enq.status === 'Store Visit Scheduled' ? 'bg-purple-50 text-purple-900 border-purple-300' : 'bg-emerald-50 text-emerald-900 border-emerald-300'}`}
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Store Visit Scheduled">Store Visit Scheduled</option>
                          <option value="Completed">Completed</option>
                        </select>

                        <a
                          href={replyWaLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1 text-xs font-semibold text-white bg-[#173D35] hover:bg-[#12312a] rounded-sm transition-colors flex items-center gap-1.5"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                          <span>Chat WhatsApp</span>
                        </a>

                        <button
                          onClick={() => deleteEnquiry(enq.id)}
                          className="p-1 text-gray-400 hover:text-red-600"
                          title="Delete enquiry"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="text-xs text-gray-700 bg-[#FAF8F3] p-3 rounded-xs border border-gray-100">
                      <strong className="text-[#173D35] block mb-1">
                        Interested In: {enq.productName || 'General Enquiry'}
                      </strong>
                      <p className="whitespace-pre-line leading-relaxed text-gray-600">
                        {enq.message}
                      </p>
                    </div>

                    {enq.adminNotes && (
                      <div className="text-[11px] text-[#173D35] bg-emerald-50/70 p-2 rounded-xs border border-emerald-200">
                        <strong>Internal Staff Notes:</strong> {enq.adminNotes}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* TAB 4: DAILY SPOT GOLD RATES */}
      {activeTab === 'rates' && (
        <div className="max-w-2xl bg-white rounded-md border border-[#D4AF65]/35 p-6 shadow-xs animate-in fade-in duration-150 space-y-6">
          <div>
            <h3 className="text-lg font-bold text-[#173D35] font-serif">
              Daily Mumbai Spot Bullion Rates
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              Set today's market benchmark prices. All jewellery prices on the website will instantly recalculate using these numbers.
            </p>
          </div>

          <form onSubmit={handleSaveRates} className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="font-semibold text-gray-700 block mb-1">
                  24KT Gold (₹ / gram)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-gray-400 font-mono">₹</span>
                  <input
                    type="number"
                    required
                    value={rateForm.gold24k}
                    onChange={(e) => setRateForm({ ...rateForm, gold24k: parseInt(e.target.value) || 0 })}
                    className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-xs font-mono font-bold text-sm text-[#173D35]"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-gray-700 block mb-1">
                  22KT Gold (₹ / gram) - BIS 916
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-gray-400 font-mono">₹</span>
                  <input
                    type="number"
                    required
                    value={rateForm.gold22k}
                    onChange={(e) => setRateForm({ ...rateForm, gold22k: parseInt(e.target.value) || 0 })}
                    className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-xs font-mono font-bold text-sm text-[#173D35]"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="font-semibold text-gray-700 block mb-1">
                  18KT Gold (₹ / gram)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-gray-400 font-mono">₹</span>
                  <input
                    type="number"
                    required
                    value={rateForm.gold18k}
                    onChange={(e) => setRateForm({ ...rateForm, gold18k: parseInt(e.target.value) || 0 })}
                    className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-xs font-mono font-bold text-sm text-[#173D35]"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-gray-700 block mb-1">
                  Silver 925 (₹ / gram)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-gray-400 font-mono">₹</span>
                  <input
                    type="number"
                    required
                    value={rateForm.silver}
                    onChange={(e) => setRateForm({ ...rateForm, silver: parseInt(e.target.value) || 0 })}
                    className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-xs font-mono font-bold text-sm text-[#173D35]"
                  />
                </div>
              </div>
            </div>

            {ratesSaved && (
              <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xs text-xs font-medium flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Gold rates updated successfully! All product estimates are updated.</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 text-xs font-bold text-white bg-[#173D35] hover:bg-[#12312a] rounded-xs shadow-xs transition-colors"
            >
              Publish Today's Rates
            </button>
          </form>
        </div>
      )}

      {/* TAB 5: WEBSITE & STORE SETTINGS */}
      {activeTab === 'settings' && (
        <div className="max-w-2xl bg-white rounded-md border border-[#D4AF65]/35 p-6 shadow-xs animate-in fade-in duration-150 space-y-6">
          <div>
            <h3 className="text-lg font-bold text-[#173D35] font-serif">
              Store Information & Website Configuration
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              Edit the physical store address, contact numbers, and operating schedule.
            </p>
          </div>

          <form onSubmit={handleSaveStoreInfo} className="space-y-4 text-xs">
            <div>
              <label className="font-semibold text-gray-700 block mb-1">Brand Name</label>
              <input
                type="text"
                value={storeForm.name}
                onChange={(e) => setStoreForm({ ...storeForm, name: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-xs"
              />
            </div>

            <div>
              <label className="font-semibold text-gray-700 block mb-1">Tagline</label>
              <input
                type="text"
                value={storeForm.tagline}
                onChange={(e) => setStoreForm({ ...storeForm, tagline: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="font-semibold text-gray-700 block mb-1">Store Phone Number</label>
                <input
                  type="text"
                  value={storeForm.phone}
                  onChange={(e) => setStoreForm({ ...storeForm, phone: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-xs"
                />
              </div>

              <div>
                <label className="font-semibold text-gray-700 block mb-1">WhatsApp Order Number</label>
                <input
                  type="text"
                  value={storeForm.whatsapp}
                  onChange={(e) => setStoreForm({ ...storeForm, whatsapp: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-xs"
                />
              </div>
            </div>

            <div>
              <label className="font-semibold text-gray-700 block mb-1">Address</label>
              <input
                type="text"
                value={storeForm.address}
                onChange={(e) => setStoreForm({ ...storeForm, address: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-xs"
              />
            </div>

            <div>
              <label className="font-semibold text-gray-700 block mb-1">Landmark</label>
              <input
                type="text"
                value={storeForm.landmark}
                onChange={(e) => setStoreForm({ ...storeForm, landmark: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="font-semibold text-gray-700 block mb-1">Opening Hours</label>
                <input
                  type="text"
                  value={storeForm.openingHours}
                  onChange={(e) => setStoreForm({ ...storeForm, openingHours: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-xs"
                />
              </div>

              <div>
                <label className="font-semibold text-gray-700 block mb-1">Working Days</label>
                <input
                  type="text"
                  value={storeForm.workingDays}
                  onChange={(e) => setStoreForm({ ...storeForm, workingDays: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-xs"
                />
              </div>
            </div>

            {storeSaved && (
              <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xs text-xs font-medium flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Store details saved successfully!</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 text-xs font-bold text-white bg-[#173D35] hover:bg-[#12312a] rounded-xs shadow-xs transition-colors"
            >
              Save Store Details
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
