import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin, Trash2, ExternalLink } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { Property } from '../types';

interface SavedPropertiesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SavedPropertiesModal({ isOpen, onClose }: SavedPropertiesModalProps) {
  const { wishlist, removeFromWishlist } = useWishlist();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-2xl bg-white rounded-[32px] shadow-2xl overflow-hidden"
          >
            <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div>
                <h2 className="text-2xl font-bold text-primary">Saved Properties</h2>
                <p className="text-slate-500 text-sm">You have {wishlist.length} items in your wishlist</p>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-white rounded-full transition-colors text-slate-400 hover:text-primary"
              >
                <X size={24} />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-6">
              {wishlist.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MapPin size={32} className="text-slate-300" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">Your wishlist is empty</h3>
                  <p className="text-slate-500 mb-6">Start exploring and save your favorite properties!</p>
                  <button 
                    onClick={onClose}
                    className="bg-accent text-primary font-bold px-8 py-3 rounded-xl hover:bg-accent/90 transition-all"
                  >
                    Explore Now
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {wishlist.map((prop) => (
                    <div 
                      key={prop.id}
                      className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-accent/30 transition-all"
                    >
                      <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                        <img 
                          src={prop.image} 
                          alt={prop.title} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-slate-800 truncate">{prop.title}</h4>
                        <p className="text-slate-500 text-xs flex items-center gap-1 mb-2">
                          <MapPin size={12} className="text-accent" />
                          {prop.location}
                        </p>
                        <div className="text-primary font-bold text-sm">
                          {prop.price}
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <button 
                          onClick={() => removeFromWishlist(prop.id)}
                          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                          title="Remove from wishlist"
                        >
                          <Trash2 size={18} />
                        </button>
                        <button 
                          onClick={() => {
                            onClose();
                            (window as any).openQuoteModal?.(prop.title);
                          }}
                          className="p-2 text-slate-400 hover:text-accent hover:bg-accent/10 rounded-lg transition-all"
                          title="Get Quote"
                        >
                          <ExternalLink size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end gap-4">
              <button 
                onClick={onClose}
                className="px-6 py-2.5 font-bold text-slate-600 hover:text-primary transition-colors"
              >
                Close
              </button>
              {wishlist.length > 0 && (
                <button 
                  onClick={() => {
                    onClose();
                    // Scroll to contact form or something
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-primary text-white font-bold px-8 py-2.5 rounded-xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
                >
                  Contact Agent
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
