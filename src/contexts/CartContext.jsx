import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';
import { getProduct } from '../lib/mockData';

const CartContext = createContext({});

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load cart items when user changes
  useEffect(() => {
    // Mock: Empty cart
    setCartItems([]);
  }, [user]);

  const loadCartItems = async () => {
    // In-memory only for now
    setCartItems([]);
    setLoading(false);
  };

  const addToCart = async (productId, size, quantity = 1) => {
    const product = await getProduct(productId);
    if (!product) {
      toast.error('Product not found');
      return;
    }
    setCartItems(prev => {
      // If same product+size exists, increment quantity
      const idx = prev.findIndex(
        (it) => it.products?.id === productId && it.size === size
      );
      if (idx !== -1) {
        const clone = [...prev];
        clone[idx] = { ...clone[idx], quantity: clone[idx].quantity + quantity };
        return clone;
      }
      const id = `cid_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      return [...prev, { id, products: product, size, quantity }];
    });
    toast.success('Added to cart!');
  };

  const updateQuantity = async (itemId, quantity) => {
    if (quantity < 1) {
      removeItem(itemId);
      return;
    }
    setCartItems(prev => prev.map(it => it.id === itemId ? { ...it, quantity } : it));
  };

  const removeItem = async (itemId) => {
    setCartItems(prev => prev.filter(item => item.id !== itemId));
    toast.success('Item removed from cart');
  };

  const clearCart = async () => {
    setCartItems([]);
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + ((item.products?.price || 0) * item.quantity), 0);
  };

  const getCartCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  const value = {
    cartItems,
    loading,
    addToCart,
    updateQuantity,
    removeItem,
    clearCart,
    getCartTotal,
    getCartCount,
    refreshCart: loadCartItems
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};