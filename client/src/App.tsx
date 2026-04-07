import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import FeaturedProperties from './components/FeaturedProperties';
import PropertyExplorer from './components/PropertyExplorer';
import AboutSection from './components/AboutSection';
import NewsSection from './components/NewsSection';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import QuoteModal from './components/QuoteModal';
import SavedPropertiesModal from './components/SavedPropertiesModal';
import QuickContact from './components/QuickContact';
import ChatBox from './components/ChatBox';
import { WishlistProvider } from './context/WishlistContext';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import CartModal from './components/CartModal';
import { motion, useScroll, useSpring } from 'motion/react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [authModal, setAuthModal] = useState<{ isOpen: boolean; mode: 'login' | 'register' }>({
    isOpen: false,
    mode: 'login'
  });

  const [quoteModal, setQuoteModal] = useState<{ isOpen: boolean; propertyName?: string }>({
    isOpen: false,
    propertyName: undefined
  });

  const [isSavedModalOpen, setIsSavedModalOpen] = useState(false);
  const [isCartModalOpen, setIsCartModalOpen] = useState(false);

  // Expose modal controls to window for global access (simple way for this demo)
  useEffect(() => {
    (window as any).openAuthModal = (mode: 'login' | 'register') => {
      setAuthModal({ isOpen: true, mode });
    };
    (window as any).openQuoteModal = (propertyName?: string) => {
      setQuoteModal({ isOpen: true, propertyName });
    };
    (window as any).openSavedModal = () => {
      setIsSavedModalOpen(true);
    };
    (window as any).openCartModal = () => {
      setIsCartModalOpen(true);
    };
  }, []);

  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <div className="relative min-h-screen">
        {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-accent z-[60] origin-left"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main>
        <Hero />
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <Categories />
        </motion.div>

        <FeaturedProperties />

        <AboutSection />

        <PropertyExplorer />

        {/* Stats Section */}
        <section className="py-20 bg-primary text-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl md:text-5xl font-bold text-accent mb-2">10k+</div>
                <div className="text-slate-400 uppercase tracking-widest text-xs font-bold">Listed Projects</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-accent mb-2">5k+</div>
                <div className="text-slate-400 uppercase tracking-widest text-xs font-bold">Happy Customers</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-accent mb-2">15+</div>
                <div className="text-slate-400 uppercase tracking-widest text-xs font-bold">Years Experience</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-accent mb-2">500+</div>
                <div className="text-slate-400 uppercase tracking-widest text-xs font-bold">Expert Consultants</div>
              </div>
            </div>
          </div>
        </section>

        <NewsSection />

        <ContactForm />
      </main>

      <Footer />

      {/* Modals */}
      <AuthModal 
        isOpen={authModal.isOpen} 
        onClose={() => setAuthModal({ ...authModal, isOpen: false })} 
        initialMode={authModal.mode}
      />
      <QuoteModal 
        isOpen={quoteModal.isOpen} 
        onClose={() => setQuoteModal({ ...quoteModal, isOpen: false })} 
        propertyName={quoteModal.propertyName}
      />
      <SavedPropertiesModal 
        isOpen={isSavedModalOpen} 
        onClose={() => setIsSavedModalOpen(false)} 
      />
      <CartModal 
        isOpen={isCartModalOpen} 
        onClose={() => setIsCartModalOpen(false)} 
      />

      <QuickContact />
      <ChatBox />
    </div>
    </WishlistProvider>
    </CartProvider>
    </AuthProvider>
  );
}
