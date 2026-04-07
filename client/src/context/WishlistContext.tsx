import React, { createContext, useContext, useState, useEffect } from 'react';
import { wishlistService } from '../services/api';
import { useAuth } from './AuthContext';
import { Property } from '../types';

interface WishlistContextType {
  wishlist: Property[];
  addToWishlist: (property: Property) => void;
  removeFromWishlist: (id: number | string) => void;
  isInWishlist: (id: number | string) => boolean;
  toggleWishlist: (property: Property) => void;
  isLoading: boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlist, setWishlist] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  // Load from backend if authenticated, otherwise from localStorage
  useEffect(() => {
    const loadWishlist = async () => {
      if (isAuthenticated) {
        setIsLoading(true);
        try {
          const data = await wishlistService.getWishlist();
          setWishlist(data);
        } catch (error) {
          console.error('Failed to fetch wishlist', error);
        }
        setIsLoading(false);
      } else {
        const saved = localStorage.getItem('vn_real_estate_wishlist');
        if (saved) {
          try {
            setWishlist(JSON.parse(saved));
          } catch (e) {
            console.error('Failed to parse wishlist', e);
          }
        }
      }
    };

    loadWishlist();
  }, [isAuthenticated]);

  // Save to localStorage only if NOT authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      localStorage.setItem('vn_real_estate_wishlist', JSON.stringify(wishlist));
    }
  }, [wishlist, isAuthenticated]);

  const addToWishlist = async (property: Property) => {
    if (isAuthenticated) {
      try {
        await wishlistService.toggle(property.id);
        setWishlist((prev) => [...prev, property]);
      } catch (error) {
        console.error('Failed to add to wishlist', error);
      }
    } else {
      setWishlist((prev) => {
        if (prev.find((p) => p.id === property.id)) return prev;
        return [...prev, property];
      });
    }
  };

  const removeFromWishlist = async (id: number | string) => {
    if (isAuthenticated) {
      try {
        await wishlistService.toggle(id);
        setWishlist((prev) => prev.filter((p) => p.id !== id));
      } catch (error) {
        console.error('Failed to remove from wishlist', error);
      }
    } else {
      setWishlist((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const isInWishlist = (id: number | string) => {
    return wishlist.some((p) => p.id === id);
  };

  const toggleWishlist = (property: Property) => {
    if (isInWishlist(property.id)) {
      removeFromWishlist(property.id);
    } else {
      addToWishlist(property);
    }
  };

  return (
    <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist, isInWishlist, toggleWishlist, isLoading }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
}
