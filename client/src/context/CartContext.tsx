import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { cartService } from '../services/api';
import { useAuth } from './AuthContext';
import { Property } from '../types';

interface CartContextType {
  cartItems: Property[];
  addToCart: (property: Property) => void;
  removeFromCart: (propertyId: number) => void;
  clearCart: () => void;
  checkout: () => Promise<boolean>;
  isInCart: (propertyId: number) => boolean;
  totalPrice: number;
  isLoading: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const normalizeCartItems = (value: unknown): Property[] => {
  if (Array.isArray(value)) {
    return value;
  }

  if (
    value &&
    typeof value === 'object' &&
    Array.isArray((value as { items?: Property[] }).items)
  ) {
    return (value as { items: Property[] }).items;
  }

  return [];
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const loadCart = async () => {
      if (isAuthenticated) {
        setIsLoading(true);
        try {
          const data = await cartService.getCart();
          setCartItems(normalizeCartItems(data));
        } catch (error) {
          console.error('Failed to fetch cart', error);
          setCartItems([]);
        }
        setIsLoading(false);
      } else {
        const savedCart = localStorage.getItem('vietthang_cart');
        if (savedCart) {
          try {
            setCartItems(normalizeCartItems(JSON.parse(savedCart)));
          } catch (error) {
            console.error('Failed to parse saved cart', error);
            setCartItems([]);
          }
        } else {
          setCartItems([]);
        }
      }
    };

    loadCart();
  }, [isAuthenticated]);

  useEffect(() => {
    if (!isAuthenticated) {
      localStorage.setItem('vietthang_cart', JSON.stringify(cartItems));
    }
  }, [cartItems, isAuthenticated]);

  const addToCart = async (property: Property) => {
    if (!isInCart(property.id)) {
      if (isAuthenticated) {
        try {
          await cartService.add(property.id);
          setCartItems(prev => [...prev, property]);
        } catch (error) {
          console.error('Failed to add to cart', error);
        }
      } else {
        setCartItems(prev => [...prev, property]);
      }
    }
  };

  const removeFromCart = async (propertyId: number) => {
    if (isAuthenticated) {
      try {
        await cartService.remove(propertyId);
        setCartItems(prev => prev.filter(item => item.id !== propertyId));
      } catch (error) {
        console.error('Failed to remove from cart', error);
      }
    } else {
      setCartItems(prev => prev.filter(item => item.id !== propertyId));
    }
  };

  const clearCart = async () => {
    if (isAuthenticated) {
      try {
        await cartService.clear();
        setCartItems([]);
      } catch (error) {
        console.error('Failed to clear cart', error);
      }
    } else {
      setCartItems([]);
    }
  };

  const checkout = async () => {
    if (isAuthenticated) {
      try {
        await cartService.checkout();
        setCartItems([]);
        return true;
      } catch (error) {
        console.error('Checkout failed', error);
        throw error;
      }
    } else {
      setCartItems([]);
      return true;
    }
  };

  const isInCart = (propertyId: number) => {
    return cartItems.some(item => item.id === propertyId);
  };

  const totalPrice = cartItems.reduce((total, item) => {
    const numericPrice = parseInt(String(item.price ?? '').replace(/[^0-9]/g, '')) || 0;
    return total + numericPrice;
  }, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart, checkout, isInCart, totalPrice, isLoading }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
