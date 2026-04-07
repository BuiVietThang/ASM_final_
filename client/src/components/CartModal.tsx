import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingCart, Trash2, CreditCard, ArrowRight, MapPin, BedDouble, Bath, Square, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Property } from '../types';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartModal({ isOpen, onClose }: CartModalProps) {
  const { cartItems, removeFromCart, clearCart, checkout, totalPrice } = useCart();
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePurchase = async () => {
    setIsPurchasing(true);
    setError(null);
    try {
      await checkout();
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 3000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Checkout failed. Please try again.');
    } finally {
      setIsPurchasing(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-2xl bg-white rounded-[32px] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent/10 text-accent rounded-xl flex items-center justify-center">
                  <ShoppingCart size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-primary font-serif">Property Cart</h2>
                  <p className="text-xs text-slate-500 font-medium">{cartItems.length} items selected</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-slate-100 rounded-full transition-colors"
              >
                <X size={20} className="text-slate-500" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {isSuccess ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                  <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 size={48} />
                  </div>
                  <h2 className="text-3xl font-bold text-primary font-serif">Purchase Successful!</h2>
                  <p className="text-slate-500 max-w-sm">
                    Thank you for your interest. Our expert consultants will contact you shortly to finalize the transaction.
                  </p>
                </div>
              ) : cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                  <div className="w-20 h-20 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mb-4">
                    <ShoppingCart size={40} />
                  </div>
                  <h3 className="text-xl font-bold text-primary font-serif">Your cart is empty</h3>
                  <p className="text-slate-500 max-w-xs">
                    Explore our featured properties and add them to your cart to start your investment journey.
                  </p>
                  <button 
                    onClick={onClose}
                    className="bg-primary text-white px-6 py-3 rounded-xl font-bold hover:bg-primary/90 transition-all"
                  >
                    Browse Properties
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {cartItems.map((item) => (
                    <motion.div 
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="flex flex-col md:flex-row gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-accent/30 transition-all"
                    >
                      <div className="w-full md:w-32 h-24 rounded-xl overflow-hidden shrink-0">
                        <img 
                          src={item.image} 
                          alt={item.title} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-bold text-primary truncate group-hover:text-accent transition-colors">{item.title}</h4>
                            <button 
                              onClick={() => removeFromCart(item.id)}
                              className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                              title="Remove item"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                          <div className="flex items-center gap-1 text-slate-500 text-xs mt-1">
                            <MapPin size={12} className="text-accent" />
                            <span className="truncate">{item.location}</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                            <span className="flex items-center gap-1"><BedDouble size={12} className="text-accent" /> {item.beds}</span>
                            <span className="flex items-center gap-1"><Bath size={12} className="text-accent" /> {item.baths}</span>
                            <span className="flex items-center gap-1"><Square size={12} className="text-accent" /> {item.sqft}</span>
                          </div>
                          <div className="text-accent font-bold">{item.price}</div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {!isSuccess && cartItems.length > 0 && (
              <div className="p-6 bg-slate-50 border-t border-slate-100">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-sm text-slate-500 font-medium">Total Investment</p>
                    <p className="text-2xl font-bold text-primary font-serif">
                      ${totalPrice.toLocaleString()}
                    </p>
                  </div>
                  <button 
                    onClick={clearCart}
                    className="text-sm font-bold text-slate-400 hover:text-red-500 transition-colors"
                  >
                    Clear All
                  </button>
                </div>

                {error && (
                  <p className="text-red-500 text-xs font-medium mb-4 text-center">{error}</p>
                )}

                <button 
                  onClick={handlePurchase}
                  disabled={isPurchasing}
                  className="w-full bg-primary text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-3 hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isPurchasing ? (
                    <div className="flex items-center gap-2">
                      <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <CreditCard size={20} />
                      </motion.div>
                      Processing Transaction...
                    </div>
                  ) : (
                    <>
                      <CreditCard size={20} />
                      Proceed to Purchase
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
                <p className="text-[10px] text-center text-slate-400 mt-4 uppercase tracking-widest font-bold">
                  Secure checkout powered by Viet Thang Real Estate
                </p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
