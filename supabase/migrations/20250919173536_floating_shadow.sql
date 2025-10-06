/*
# E-commerce Database Schema

1. New Tables
  - `profiles` - User profile information
    - `id` (uuid, references auth.users)
    - `email` (text)
    - `full_name` (text)
    - `avatar_url` (text, optional)
    - `is_admin` (boolean, default false)
    - `created_at` (timestamp)
    - `updated_at` (timestamp)

  - `categories` - Product categories
    - `id` (uuid, primary key)
    - `name` (text)
    - `slug` (text, unique)
    - `description` (text, optional)
    - `created_at` (timestamp)

  - `products` - T-shirt products
    - `id` (uuid, primary key)
    - `title` (text)
    - `description` (text)
    - `price` (decimal)
    - `image_url` (text)
    - `category_id` (uuid, references categories)
    - `available_sizes` (text array)
    - `stock_xs` (integer)
    - `stock_s` (integer)
    - `stock_m` (integer)
    - `stock_l` (integer)
    - `stock_xl` (integer)
    - `stock_xxl` (integer)
    - `is_featured` (boolean, default false)
    - `is_active` (boolean, default true)
    - `created_at` (timestamp)
    - `updated_at` (timestamp)

  - `cart_items` - Shopping cart items
    - `id` (uuid, primary key)
    - `user_id` (uuid, references auth.users)
    - `product_id` (uuid, references products)
    - `size` (text)
    - `quantity` (integer)
    - `created_at` (timestamp)
    - `updated_at` (timestamp)

  - `wishlists` - User wishlists
    - `id` (uuid, primary key)
    - `user_id` (uuid, references auth.users)
    - `product_id` (uuid, references products)
    - `created_at` (timestamp)

  - `orders` - Customer orders
    - `id` (uuid, primary key)
    - `user_id` (uuid, references auth.users)
    - `total_amount` (decimal)
    - `discount_amount` (decimal, default 0)
    - `discount_code` (text, optional)
    - `payment_status` (text, default 'pending')
    - `order_status` (text, default 'processing')
    - `shipping_address` (jsonb)
    - `payment_intent_id` (text, optional)
    - `created_at` (timestamp)
    - `updated_at` (timestamp)

  - `order_items` - Items within orders
    - `id` (uuid, primary key)
    - `order_id` (uuid, references orders)
    - `product_id` (uuid, references products)
    - `size` (text)
    - `quantity` (integer)
    - `price` (decimal)
    - `created_at` (timestamp)

  - `discount_codes` - Promotional discount codes
    - `id` (uuid, primary key)
    - `code` (text, unique)
    - `discount_type` (text) -- 'percentage' or 'fixed'
    - `discount_value` (decimal)
    - `minimum_amount` (decimal, default 0)
    - `max_uses` (integer, optional)
    - `used_count` (integer, default 0)
    - `expires_at` (timestamp, optional)
    - `is_active` (boolean, default true)
    - `created_at` (timestamp)

2. Security
  - Enable RLS on all tables
  - Add policies for user data access and admin operations
  - Secure cart and order data per user

3. Sample Data
  - Create default categories
  - Add sample T-shirt products
  - Create admin user and sample discount codes
*/

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profiles table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  full_name text,
  avatar_url text,
  is_admin boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  price decimal(10,2) NOT NULL CHECK (price > 0),
  image_url text NOT NULL,
  category_id uuid REFERENCES categories(id),
  available_sizes text[] DEFAULT '{}',
  stock_xs integer DEFAULT 0 CHECK (stock_xs >= 0),
  stock_s integer DEFAULT 0 CHECK (stock_s >= 0),
  stock_m integer DEFAULT 0 CHECK (stock_m >= 0),
  stock_l integer DEFAULT 0 CHECK (stock_l >= 0),
  stock_xl integer DEFAULT 0 CHECK (stock_xl >= 0),
  stock_xxl integer DEFAULT 0 CHECK (stock_xxl >= 0),
  is_featured boolean DEFAULT false,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Cart items table
CREATE TABLE IF NOT EXISTS cart_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id uuid REFERENCES products(id) ON DELETE CASCADE,
  size text NOT NULL,
  quantity integer NOT NULL CHECK (quantity > 0),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, product_id, size)
);

ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;

-- Wishlists table
CREATE TABLE IF NOT EXISTS wishlists (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id uuid REFERENCES products(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, product_id)
);

ALTER TABLE wishlists ENABLE ROW LEVEL SECURITY;

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  total_amount decimal(10,2) NOT NULL CHECK (total_amount >= 0),
  discount_amount decimal(10,2) DEFAULT 0 CHECK (discount_amount >= 0),
  discount_code text,
  payment_status text DEFAULT 'pending' CHECK (payment_status IN ('pending', 'completed', 'failed', 'refunded')),
  order_status text DEFAULT 'processing' CHECK (order_status IN ('processing', 'shipped', 'delivered', 'cancelled')),
  shipping_address jsonb,
  payment_intent_id text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Order items table
CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid REFERENCES orders(id) ON DELETE CASCADE,
  product_id uuid REFERENCES products(id),
  size text NOT NULL,
  quantity integer NOT NULL CHECK (quantity > 0),
  price decimal(10,2) NOT NULL CHECK (price > 0),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- Discount codes table
CREATE TABLE IF NOT EXISTS discount_codes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE NOT NULL,
  discount_type text NOT NULL CHECK (discount_type IN ('percentage', 'fixed')),
  discount_value decimal(10,2) NOT NULL CHECK (discount_value > 0),
  minimum_amount decimal(10,2) DEFAULT 0,
  max_uses integer,
  used_count integer DEFAULT 0,
  expires_at timestamptz,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE discount_codes ENABLE ROW LEVEL SECURITY;

-- RLS Policies

-- Profiles policies
CREATE POLICY "Users can view their own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Admins can view all profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );

-- Categories policies (public read, admin write)
CREATE POLICY "Anyone can view categories"
  ON categories FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE POLICY "Only admins can modify categories"
  ON categories FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );

-- Products policies (public read, admin write)
CREATE POLICY "Anyone can view active products"
  ON products FOR SELECT
  TO authenticated, anon
  USING (is_active = true);

CREATE POLICY "Admins can view all products"
  ON products FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );

CREATE POLICY "Only admins can modify products"
  ON products FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );

-- Cart items policies
CREATE POLICY "Users can manage their own cart"
  ON cart_items FOR ALL
  TO authenticated
  USING (auth.uid() = user_id);

-- Wishlists policies
CREATE POLICY "Users can manage their own wishlist"
  ON wishlists FOR ALL
  TO authenticated
  USING (auth.uid() = user_id);

-- Orders policies
CREATE POLICY "Users can view their own orders"
  ON orders FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own orders"
  ON orders FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can view all orders"
  ON orders FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );

CREATE POLICY "Admins can update orders"
  ON orders FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );

-- Order items policies
CREATE POLICY "Users can view their own order items"
  ON order_items FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM orders
      WHERE id = order_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create order items for their orders"
  ON order_items FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM orders
      WHERE id = order_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can view all order items"
  ON order_items FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );

-- Discount codes policies
CREATE POLICY "Anyone can view active discount codes"
  ON discount_codes FOR SELECT
  TO authenticated, anon
  USING (is_active = true AND (expires_at IS NULL OR expires_at > now()));

CREATE POLICY "Only admins can modify discount codes"
  ON discount_codes FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );

-- Insert sample data

-- Categories
INSERT INTO categories (name, slug, description) VALUES
('T-Shirts', 't-shirts', 'Premium quality t-shirts'),
('Hoodies', 'hoodies', 'Comfortable hoodies for all seasons'),
('Tank Tops', 'tank-tops', 'Lightweight tank tops')
ON CONFLICT (slug) DO NOTHING;

-- Sample products
INSERT INTO products (title, description, price, image_url, category_id, available_sizes, stock_xs, stock_s, stock_m, stock_l, stock_xl, stock_xxl, is_featured) VALUES
(
  'Classic White T-Shirt',
  'A timeless classic white t-shirt made from 100% premium cotton. Perfect for everyday wear, this shirt offers exceptional comfort and durability.',
  24.99,
  'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=800',
  (SELECT id FROM categories WHERE slug = 't-shirts'),
  ARRAY['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  10, 15, 20, 25, 15, 5,
  true
),
(
  'Vintage Navy T-Shirt',
  'A vintage-style navy blue t-shirt with a relaxed fit. Made from soft organic cotton with a lived-in feel.',
  27.99,
  'https://images.pexels.com/photos/8532617/pexels-photo-8532617.jpeg?auto=compress&cs=tinysrgb&w=800',
  (SELECT id FROM categories WHERE slug = 't-shirts'),
  ARRAY['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  8, 12, 18, 22, 12, 3,
  true
),
(
  'Forest Green T-Shirt',
  'An earth-tone forest green t-shirt perfect for outdoor enthusiasts. Features moisture-wicking technology.',
  26.99,
  'https://images.pexels.com/photos/8532618/pexels-photo-8532618.jpeg?auto=compress&cs=tinysrgb&w=800',
  (SELECT id FROM categories WHERE slug = 't-shirts'),
  ARRAY['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  12, 18, 24, 28, 16, 6,
  false
),
(
  'Black Premium T-Shirt',
  'A premium black t-shirt with superior quality fabric. Designed for comfort and style with a modern fit.',
  29.99,
  'https://images.pexels.com/photos/8532619/pexels-photo-8532619.jpeg?auto=compress&cs=tinysrgb&w=800',
  (SELECT id FROM categories WHERE slug = 't-shirts'),
  ARRAY['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  15, 20, 25, 30, 20, 8,
  true
),
(
  'Coral Pink T-Shirt',
  'A vibrant coral pink t-shirt that adds a pop of color to your wardrobe. Made with eco-friendly materials.',
  25.99,
  'https://images.pexels.com/photos/8532620/pexels-photo-8532620.jpeg?auto=compress&cs=tinysrgb&w=800',
  (SELECT id FROM categories WHERE slug = 't-shirts'),
  ARRAY['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  10, 16, 22, 26, 14, 4,
  false
),
(
  'Heather Gray T-Shirt',
  'A versatile heather gray t-shirt with a soft texture. Perfect for layering or wearing on its own.',
  23.99,
  'https://images.pexels.com/photos/8532621/pexels-photo-8532621.jpeg?auto=compress&cs=tinysrgb&w=800',
  (SELECT id FROM categories WHERE slug = 't-shirts'),
  ARRAY['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  14, 19, 26, 32, 18, 7,
  true
)
ON CONFLICT DO NOTHING;

-- Sample discount codes
INSERT INTO discount_codes (code, discount_type, discount_value, minimum_amount, max_uses, expires_at) VALUES
('WELCOME10', 'percentage', 10, 25, 100, now() + interval '30 days'),
('SAVE5', 'fixed', 5, 50, 50, now() + interval '15 days'),
('SUMMER20', 'percentage', 20, 100, 200, now() + interval '60 days')
ON CONFLICT (code) DO NOTHING;

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_cart_items_updated_at BEFORE UPDATE ON cart_items FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();