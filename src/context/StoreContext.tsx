import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, GoldRates, StoreInfo, CustomerEnquiry, JewelleryCategory } from '../types';
import { initialProducts, initialGoldRates, initialStoreInfo, initialEnquiries } from '../data/mockData';

type NavPage = 'home' | 'jewellery' | 'services' | 'about' | 'gallery' | 'contact' | 'admin';

interface StoreContextType {
  currentPage: NavPage;
  setCurrentPage: (page: NavPage) => void;
  selectedCategory: JewelleryCategory | 'All';
  setSelectedCategory: (category: JewelleryCategory | 'All') => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  
  // Data
  products: Product[];
  goldRates: GoldRates;
  storeInfo: StoreInfo;
  enquiries: CustomerEnquiry[];
  wishlist: string[];
  enquiryTray: Product[];
  
  // Modals & Drawers
  activeProductModal: Product | null;
  setActiveProductModal: (product: Product | null) => void;
  isEnquiryTrayOpen: boolean;
  setIsEnquiryTrayOpen: (open: boolean) => void;
  isQuickBookingOpen: boolean;
  setIsQuickBookingOpen: (open: boolean) => void;
  
  // Actions
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  addToEnquiryTray: (product: Product) => void;
  removeFromEnquiryTray: (productId: string) => void;
  clearEnquiryTray: () => void;
  isInEnquiryTray: (productId: string) => boolean;
  
  submitEnquiry: (enquiry: Omit<CustomerEnquiry, 'id' | 'createdAt' | 'status'>) => void;
  updateEnquiryStatus: (id: string, status: CustomerEnquiry['status'], adminNotes?: string) => void;
  deleteEnquiry: (id: string) => void;
  
  // Admin Product Actions
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  
  // Admin Settings Actions
  updateGoldRates: (newRates: Partial<GoldRates>) => void;
  updateStoreInfo: (newInfo: Partial<StoreInfo>) => void;
  resetToDefaults: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<NavPage>('home');
  const [selectedCategory, setSelectedCategory] = useState<JewelleryCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Persistent state with localStorage
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('nmj_products');
    return saved ? JSON.parse(saved) : initialProducts;
  });

  const [goldRates, setGoldRates] = useState<GoldRates>(() => {
    const saved = localStorage.getItem('nmj_gold_rates');
    return saved ? JSON.parse(saved) : initialGoldRates;
  });

  const [storeInfo, setStoreInfo] = useState<StoreInfo>(() => {
    const saved = localStorage.getItem('nmj_store_info');
    return saved ? JSON.parse(saved) : initialStoreInfo;
  });

  const [enquiries, setEnquiries] = useState<CustomerEnquiry[]>(() => {
    const saved = localStorage.getItem('nmj_enquiries');
    return saved ? JSON.parse(saved) : initialEnquiries;
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('nmj_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [enquiryTray, setEnquiryTray] = useState<Product[]>(() => {
    const saved = localStorage.getItem('nmj_enquiry_tray');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeProductModal, setActiveProductModal] = useState<Product | null>(null);
  const [isEnquiryTrayOpen, setIsEnquiryTrayOpen] = useState(false);
  const [isQuickBookingOpen, setIsQuickBookingOpen] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('nmj_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('nmj_gold_rates', JSON.stringify(goldRates));
  }, [goldRates]);

  useEffect(() => {
    localStorage.setItem('nmj_store_info', JSON.stringify(storeInfo));
  }, [storeInfo]);

  useEffect(() => {
    localStorage.setItem('nmj_enquiries', JSON.stringify(enquiries));
  }, [enquiries]);

  useEffect(() => {
    localStorage.setItem('nmj_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('nmj_enquiry_tray', JSON.stringify(enquiryTray));
  }, [enquiryTray]);

  // Wishlist handlers
  const toggleWishlist = (productId: string) => {
    setWishlist(prev => 
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  // Enquiry Tray handlers
  const addToEnquiryTray = (product: Product) => {
    setEnquiryTray(prev => {
      if (prev.some(p => p.id === product.id)) return prev;
      return [...prev, product];
    });
  };

  const removeFromEnquiryTray = (productId: string) => {
    setEnquiryTray(prev => prev.filter(p => p.id !== productId));
  };

  const clearEnquiryTray = () => setEnquiryTray([]);

  const isInEnquiryTray = (productId: string) => enquiryTray.some(p => p.id === productId);

  // Enquiry form submissions
  const submitEnquiry = (enquiryData: Omit<CustomerEnquiry, 'id' | 'createdAt' | 'status'>) => {
    const newEnquiry: CustomerEnquiry = {
      ...enquiryData,
      id: `ENQ-${Math.floor(100 + Math.random() * 900)}`,
      createdAt: new Date().toISOString(),
      status: 'New',
    };
    setEnquiries(prev => [newEnquiry, ...prev]);
  };

  const updateEnquiryStatus = (id: string, status: CustomerEnquiry['status'], adminNotes?: string) => {
    setEnquiries(prev => prev.map(item => {
      if (item.id === id) {
        return {
          ...item,
          status,
          ...(adminNotes !== undefined ? { adminNotes } : {}),
        };
      }
      return item;
    }));
  };

  const deleteEnquiry = (id: string) => {
    setEnquiries(prev => prev.filter(e => e.id !== id));
  };

  // Admin Product Actions
  const addProduct = (productData: Omit<Product, 'id'>) => {
    const prefix = productData.category.substring(0, 2).toUpperCase();
    const newProduct: Product = {
      ...productData,
      id: `NMJ-${prefix}-${Math.floor(100 + Math.random() * 900)}`,
    };
    setProducts(prev => [newProduct, ...prev]);
  };

  const updateProduct = (id: string, updatedFields: Partial<Product>) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updatedFields } : p));
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  // Admin Settings
  const updateGoldRates = (newRates: Partial<GoldRates>) => {
    setGoldRates(prev => ({
      ...prev,
      ...newRates,
      lastUpdated: `Today, ${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`,
    }));
  };

  const updateStoreInfo = (newInfo: Partial<StoreInfo>) => {
    setStoreInfo(prev => ({ ...prev, ...newInfo }));
  };

  const resetToDefaults = () => {
    setProducts(initialProducts);
    setGoldRates(initialGoldRates);
    setStoreInfo(initialStoreInfo);
    setEnquiries(initialEnquiries);
    localStorage.removeItem('nmj_products');
    localStorage.removeItem('nmj_gold_rates');
    localStorage.removeItem('nmj_store_info');
    localStorage.removeItem('nmj_enquiries');
  };

  return (
    <StoreContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        products,
        goldRates,
        storeInfo,
        enquiries,
        wishlist,
        enquiryTray,
        activeProductModal,
        setActiveProductModal,
        isEnquiryTrayOpen,
        setIsEnquiryTrayOpen,
        isQuickBookingOpen,
        setIsQuickBookingOpen,
        toggleWishlist,
        isInWishlist,
        addToEnquiryTray,
        removeFromEnquiryTray,
        clearEnquiryTray,
        isInEnquiryTray,
        submitEnquiry,
        updateEnquiryStatus,
        deleteEnquiry,
        addProduct,
        updateProduct,
        deleteProduct,
        updateGoldRates,
        updateStoreInfo,
        resetToDefaults,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
