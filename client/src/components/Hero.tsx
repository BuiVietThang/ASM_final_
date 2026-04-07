import React, { useState } from 'react';
import { Search, MapPin, Home, DollarSign } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  const [location, setLocation] = useState('');

  const handleSearch = () => {
    if ((window as any).setGlobalSearch) {
      (window as any).setGlobalSearch(location);
    } else {
      // Fallback if explorer isn't mounted yet
      document.getElementById('explorer')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&q=80&w=2000"
          alt="Vietnam Real Estate"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center text-white">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
        >
          Viet Thang Real Estate <br />
          <span className="text-2xl md:text-4xl lg:text-5xl text-accent italic font-medium block mt-2">Find Your Dream Home</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl mb-12 max-w-2xl mx-auto font-light text-slate-200"
        >
          Buy & Sell • Rent • Invest - Comprehensive real estate solutions in Vietnam
        </motion.p>

        {/* Search Bar */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="max-w-4xl mx-auto glass-card p-2 rounded-2xl md:rounded-full flex flex-col md:flex-row items-center gap-2 shadow-2xl"
        >
          <div className="flex-1 flex items-center gap-3 px-6 py-3 w-full border-b md:border-b-0 md:border-r border-slate-200">
            <MapPin className="text-accent w-5 h-5" />
            <input 
              type="text" 
              placeholder="Location, Province/City..." 
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="bg-transparent border-none focus:ring-0 text-slate-800 w-full placeholder:text-slate-400 font-medium"
            />
          </div>
          
          <div className="flex-1 flex items-center gap-3 px-6 py-3 w-full border-b md:border-b-0 md:border-r border-slate-200">
            <Home className="text-accent w-5 h-5" />
            <select className="bg-transparent border-none focus:ring-0 text-slate-800 w-full cursor-pointer font-medium">
              <option>Type</option>
              <option>Apartment</option>
              <option>Townhouse</option>
              <option>Land</option>
              <option>Villa</option>
            </select>
          </div>

          <div className="flex-1 flex items-center gap-3 px-6 py-3 w-full">
            <DollarSign className="text-accent w-5 h-5" />
            <select className="bg-transparent border-none focus:ring-0 text-slate-800 w-full cursor-pointer font-medium">
              <option>Price Range</option>
              <option>Under 2 billion</option>
              <option>2 - 5 billion</option>
              <option>5 - 10 billion</option>
              <option>Over 10 billion</option>
            </select>
          </div>

          <button 
            onClick={handleSearch}
            className="bg-primary hover:bg-primary/90 text-white px-10 py-4 rounded-full flex items-center justify-center gap-2 transition-all w-full md:w-auto font-bold shadow-lg shadow-primary/20 active:scale-95"
          >
            <Search className="w-5 h-5" />
            Search
          </button>
        </motion.div>
      </div>
    </section>
  );
}
