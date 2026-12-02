import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { JewelleryPage } from './pages/JewelleryPage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { AdminDashboard } from './components/AdminDashboard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { EnquiryTrayDrawer } from './components/EnquiryTrayDrawer';
import { generateWhatsAppLink } from './utils/pricing';
import { MessageCircle, ShoppingBag } from 'lucide-react';

const MainContent: React.FC = () => {
  const { currentPage, storeInfo, enquiryTray, setIsEnquiryTrayOpen } = useStore();

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'jewellery':
        return <JewelleryPage />;
      case 'services':
        return <ServicesPage />;
      case 'about':
        return <AboutPage />;
      case 'gallery':
        return <GalleryPage />;
      case 'contact':
        return <ContactPage />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <HomePage />;
    }
  };

  const floatingWhatsApp = generateWhatsAppLink(
    storeInfo.phone,
    "Namaste New Madras Jewellers, I am visiting your website and have an enquiry."
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EF] text-[#292929] relative">
      <Header />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer />

      {/* Global Modals & Drawers */}
      <ProductDetailModal />
      <EnquiryTrayDrawer />

      {/* Floating Sticky Actions (Bottom Right) */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
        {/* Enquiry Tray Bubble if items inside */}
        {enquiryTray.length > 0 && (
          <button
            onClick={() => setIsEnquiryTrayOpen(true)}
            className="flex items-center gap-2 bg-[#173D35] text-[#D4AF65] border border-[#D4AF65] px-3.5 py-2 rounded-full shadow-lg hover:scale-105 transition-all text-xs font-semibold"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Enquiry Tray ({enquiryTray.length})</span>
          </button>
        )}

        {/* Floating WhatsApp Action */}
        <a
          href={floatingWhatsApp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-[#25D366] text-white px-4 py-3 rounded-full shadow-xl hover:bg-[#20ba59] hover:scale-105 transition-all text-xs sm:text-sm font-bold tracking-wide"
          title="Chat with New Madras Jewellers"
          aria-label="Chat with New Madras Jewellers on WhatsApp"
        >
          <MessageCircle className="w-5 h-5 fill-current" />
          <span className="hidden sm:inline">WhatsApp Us</span>
        </a>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <MainContent />
    </StoreProvider>
  );
}
