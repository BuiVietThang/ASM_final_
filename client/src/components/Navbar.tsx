import React, { useState, useEffect } from 'react';
import { Building2, Menu, X, Phone, Heart, LogOut, User as UserIcon, ChevronDown, ShoppingCart } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { wishlist } = useWishlist();
  const { cartItems } = useCart();
  const { user, logout, isAuthenticated } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <div className="relative w-12 h-12 flex items-center justify-center bg-primary rounded-xl shadow-lg border border-accent/20">
            <svg viewBox="0 0 100 100" className="w-8 h-8">
              <defs>
                <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F27D26" />
                  <stop offset="50%" stopColor="#FFD700" />
                  <stop offset="100%" stopColor="#F27D26" />
                </linearGradient>
              </defs>
              <path 
                d="M20 20 L40 80 L60 20" 
                fill="none" 
                stroke="url(#goldGradient)" 
                strokeWidth="8" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
              <path 
                d="M55 35 L85 35 M70 35 L70 80" 
                fill="none" 
                stroke="url(#goldGradient)" 
                strokeWidth="8" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
              <path 
                d="M10 85 L90 85" 
                stroke="url(#goldGradient)" 
                strokeWidth="2" 
                strokeDasharray="4 4"
              />
            </svg>
          </div>
          <span className={`text-xl font-bold font-serif tracking-tight ${isScrolled ? 'text-primary' : 'text-white'}`}>
            Viet Thang <span className="text-accent">Real Estate</span>
          </span>
        </a>

        {/* Desktop Menu */}
        <div className={`hidden lg:flex items-center gap-8 font-medium ${isScrolled ? 'text-slate-600' : 'text-white/90'}`}>
          <a href="#" className="hover:text-accent transition-colors">Home</a>
          <a href="#about" className="hover:text-accent transition-colors">About</a>
          <a href="#explorer" className="hover:text-accent transition-colors">Buy & Sell</a>
          <a href="#explorer" className="hover:text-accent transition-colors">Rent</a>
          <a href="#news" className="hover:text-accent transition-colors">Blog</a>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => (window as any).openSavedModal?.()}
            className={`relative p-2 rounded-full transition-all ${
              isScrolled ? 'text-slate-600 hover:bg-slate-100' : 'text-white/90 hover:bg-white/10'
            }`}
            title="Saved Properties"
          >
            <Heart size={22} className={wishlist.length > 0 ? 'fill-accent text-accent' : ''} />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent text-primary text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                {wishlist.length}
              </span>
            )}
          </button>

          <button 
            onClick={() => (window as any).openCartModal?.()}
            className={`relative p-2 rounded-full transition-all ${
              isScrolled ? 'text-slate-600 hover:bg-slate-100' : 'text-white/90 hover:bg-white/10'
            }`}
            title="Shopping Cart"
          >
            <ShoppingCart size={22} className={cartItems.length > 0 ? 'text-accent' : ''} />
            {cartItems.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent text-primary text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                {cartItems.length}
              </span>
            )}
          </button>

          <div className="hidden md:flex items-center gap-2 mr-2">
            {isAuthenticated ? (
              <div className="relative">
                <button 
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className={`flex items-center gap-2 p-1 pr-3 rounded-full transition-all border ${
                    isScrolled 
                      ? 'bg-slate-50 border-slate-200 hover:bg-slate-100' 
                      : 'bg-white/10 border-white/20 hover:bg-white/20 text-white'
                  }`}
                >
                  <img 
                    src={user?.avatar} 
                    alt={user?.fullName} 
                    className="w-8 h-8 rounded-full border-2 border-accent"
                    referrerPolicy="no-referrer"
                  />
                  <span className="text-sm font-bold truncate max-w-[100px]">{user?.fullName}</span>
                  <ChevronDown size={16} className={`transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {isUserMenuOpen && (
                  <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 animate-in fade-in slide-in-from-top-2">
                    <div className="px-4 py-2 border-b border-slate-50">
                      <p className="text-xs text-slate-400 uppercase font-bold tracking-widest">Signed in as</p>
                      <p className="text-sm font-bold text-primary truncate">{user?.email}</p>
                    </div>
                    <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 transition-colors">
                      <UserIcon size={18} />
                      My Profile
                    </button>
                    <button 
                      onClick={() => { logout(); setIsUserMenuOpen(false); }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
                    >
                      <LogOut size={18} />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <button 
                  onClick={() => (window as any).openAuthModal?.('login')}
                  className={`px-4 py-2 font-semibold transition-colors ${isScrolled ? 'text-slate-600 hover:text-primary' : 'text-white/90 hover:text-white'}`}
                >
                  Login
                </button>
                <button 
                  onClick={() => (window as any).openAuthModal?.('register')}
                  className="bg-accent text-primary px-5 py-2 rounded-full font-bold hover:bg-accent/90 transition-all"
                >
                  Register
                </button>
              </>
            )}
            <button 
              onClick={() => (window as any).openQuoteModal?.()}
              className={`ml-2 px-5 py-2 rounded-full font-bold border-2 transition-all ${
                isScrolled 
                  ? 'border-primary text-primary hover:bg-primary hover:text-white' 
                  : 'border-white/30 text-white hover:bg-white hover:text-primary'
              }`}
            >
              Get Quote
            </button>
          </div>

          <a 
            href="tel:+84788431446" 
            className={`hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full font-bold transition-all ${
              isScrolled 
                ? 'bg-primary text-white hover:bg-primary/90' 
                : 'bg-white/20 text-white backdrop-blur-md hover:bg-white/30'
            }`}
          >
            <Phone size={18} />
            +84 788 431 446
          </a>
          
          <button 
            className={`lg:hidden p-2 rounded-lg ${isScrolled ? 'text-primary' : 'text-white'}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl border-t border-slate-100 p-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4">
          <a href="#" onClick={() => setIsMenuOpen(false)} className="text-lg font-semibold text-slate-800 py-2 border-b border-slate-50">Home</a>
          <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-lg font-semibold text-slate-800 py-2 border-b border-slate-50">About</a>
          <a href="#explorer" onClick={() => setIsMenuOpen(false)} className="text-lg font-semibold text-slate-800 py-2 border-b border-slate-50">Buy & Sell</a>
          <a href="#explorer" onClick={() => setIsMenuOpen(false)} className="text-lg font-semibold text-slate-800 py-2 border-b border-slate-50">Rent</a>
          <a href="#news" onClick={() => setIsMenuOpen(false)} className="text-lg font-semibold text-slate-800 py-2">Blog</a>
          
          {isAuthenticated ? (
            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl mt-2">
              <img 
                src={user?.avatar} 
                alt={user?.fullName} 
                className="w-12 h-12 rounded-full border-2 border-accent"
                referrerPolicy="no-referrer"
              />
              <div className="flex-1 min-w-0">
                <p className="font-bold text-primary truncate">{user?.fullName}</p>
                <p className="text-xs text-slate-500 truncate">{user?.email}</p>
              </div>
              <button 
                onClick={() => { logout(); setIsMenuOpen(false); }}
                className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
              >
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 mt-4">
              <button 
                onClick={() => { setIsMenuOpen(false); (window as any).openAuthModal?.('login'); }}
                className="bg-slate-100 text-slate-800 font-bold py-3 rounded-xl"
              >
                Login
              </button>
              <button 
                onClick={() => { setIsMenuOpen(false); (window as any).openAuthModal?.('register'); }}
                className="bg-accent text-primary font-bold py-3 rounded-xl"
              >
                Register
              </button>
            </div>
          )}
          <button 
            onClick={() => { setIsMenuOpen(false); (window as any).openQuoteModal?.(); }}
            className="bg-primary text-white font-bold py-4 rounded-2xl"
          >
            Get a Quote
          </button>
          <a 
            href="tel:+84788431446"
            className="flex items-center justify-center gap-2 text-primary font-bold py-2"
          >
            <Phone size={18} />
            +84 788 431 446
          </a>
        </div>
      )}
    </nav>
  );
}
