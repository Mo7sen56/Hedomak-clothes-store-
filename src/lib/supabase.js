import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseKey);

// Auth helpers
export const auth = supabase.auth;

// Database helpers
export const db = {
  // Products
  getProducts: async (filters = {}) => {
    let query = supabase
      .from('products')
      .select(`
        *,
        categories (
          id,
          name,
          slug
        )
      `)
      .eq('is_active', true);

    if (filters.category) {
      query = query.eq('category_id', filters.category);
    }

    if (filters.search) {
      query = query.ilike('title', `%${filters.search}%`);
    }

    if (filters.minPrice) {
      query = query.gte('price', filters.minPrice);
    }

    if (filters.maxPrice) {
      query = query.lte('price', filters.maxPrice);
    }

    if (filters.size) {
      query = query.contains('available_sizes', [filters.size]);
    }

    return query;
  },

  getFeaturedProducts: () => {
    return supabase
      .from('products')
      .select('*')
      .eq('is_featured', true)
      .eq('is_active', true)
      .limit(6);
  },

  getProduct: (id) => {
    return supabase
      .from('products')
      .select(`
        *,
        categories (
          id,
          name,
          slug
        )
      `)
      .eq('id', id)
      .single();
  },

  // Categories
  getCategories: () => {
    return supabase
      .from('categories')
      .select('*')
      .order('name');
  },

  // Cart
  getCartItems: (userId) => {
    return supabase
      .from('cart_items')
      .select(`
        *,
        products (
          id,
          title,
          price,
          image_url
        )
      `)
      .eq('user_id', userId);
  },

  addToCart: (userId, productId, size, quantity) => {
    return supabase
      .from('cart_items')
      .upsert(
        {
          user_id: userId,
          product_id: productId,
          size,
          quantity
        },
        {
          onConflict: 'user_id,product_id,size',
          update: ['quantity', 'updated_at']
        }
      );
  },

  updateCartItem: (id, quantity) => {
    return supabase
      .from('cart_items')
      .update({ quantity })
      .eq('id', id);
  },

  removeCartItem: (id) => {
    return supabase
      .from('cart_items')
      .delete()
      .eq('id', id);
  },

  clearCart: (userId) => {
    return supabase
      .from('cart_items')
      .delete()
      .eq('user_id', userId);
  },

  // Wishlist
  getWishlist: (userId) => {
    return supabase
      .from('wishlists')
      .select(`
        *,
        products (
          id,
          title,
          price,
          image_url
        )
      `)
      .eq('user_id', userId);
  },

  addToWishlist: (userId, productId) => {
    return supabase
      .from('wishlists')
      .insert({
        user_id: userId,
        product_id: productId
      });
  },

  removeFromWishlist: (userId, productId) => {
    return supabase
      .from('wishlists')
      .delete()
      .eq('user_id', userId)
      .eq('product_id', productId);
  },

  // Orders
  createOrder: (orderData) => {
    return supabase
      .from('orders')
      .insert(orderData)
      .select()
      .single();
  },

  createOrderItems: (orderItems) => {
    return supabase
      .from('order_items')
      .insert(orderItems);
  },

  getUserOrders: (userId) => {
    return supabase
      .from('orders')
      .select(`
        *,
        order_items (
          *,
          products (
            id,
            title,
            image_url
          )
        )
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
  },

  // Discount codes
  validateDiscountCode: (code) => {
    return supabase
      .from('discount_codes')
      .select('*')
      .eq('code', code)
      .eq('is_active', true)
      .gte('expires_at', new Date().toISOString())
      .single();
  },

  // Profile
  getProfile: (userId) => {
    return supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
  },

  updateProfile: (userId, updates) => {
    return supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId);
  },

  createProfile: (userId, email, fullName) => {
    return supabase
      .from('profiles')
      .insert({
        id: userId,
        email,
        full_name: fullName
      });
  }
};