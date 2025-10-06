import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
// Removed db import
import toast from 'react-hot-toast';

const WishlistContext = createContext({});

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};

export const WishlistProvider = ({ children }) => {
  const { user } = useAuth();
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Mock: Empty wishlist
    setWishlistItems([]);
  }, [user]);

  const loadWishlist = async () => {
    // Mock: No wishlist items
    setWishlistItems([]);
    setLoading(false);
  };

  const addToWishlist = async (productId) => {
    setWishlistItems(prev => {
      if (prev.some(it => it.product_id === productId)) return prev;
      return [...prev, { product_id: productId }];
    });
    toast.success('Added to wishlist!');
  };

  const removeFromWishlist = async (productId) => {
    setWishlistItems(prev => prev.filter(item => item.product_id !== productId));
    toast.success('Removed from wishlist');
  };

  const isInWishlist = (productId) => {
    return wishlistItems.some(item => item.product_id === productId);
  };

  const value = {
    wishlistItems,
    loading,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    refreshWishlist: loadWishlist
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};