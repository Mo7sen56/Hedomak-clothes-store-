import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShoppingCart, Users, Truck } from 'lucide-react';
import { getFeaturedProducts } from '../lib/mockData';
import ProductCard from '../components/Common/ProductCard';
import Loading from '../components/Common/Loading';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeaturedProducts();
  }, []);

  const loadFeaturedProducts = async () => {
    const data = await getFeaturedProducts();
    setFeaturedProducts(data || []);
    setLoading(false);
  };

  return (
    <div className="min-h-screen">
  {/* Promo card will be shown below the hero */}

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-accent to-primary text-primary-foreground py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-transparent"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                  Premium T-Shirts
                  <span className="block opacity-80">Made for You</span>
                </h1>
                <p className="text-xl lg:text-2xl opacity-90 leading-relaxed">
                  Discover our collection of comfortable, stylish t-shirts crafted with the finest materials and attention to detail.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/products"
                  className="bg-card text-fg px-8 py-4 rounded-lg font-semibold hover:opacity-90 transition-colors flex items-center justify-center space-x-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>Shop Now</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/categories"
                  className="border-2 border-card/70 text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:bg-card hover:text-fg transition-colors text-center"
                >
                  Browse Categories
                </Link>
              </div>

              <div className="flex items-center space-x-8 pt-8">
                <div className="text-center">
                  <div className="text-2xl font-bold">10K+</div>
                  <div className="opacity-90">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">500+</div>
                  <div className="opacity-90">Products</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">4.9</div>
                  <div className="opacity-90 flex items-center">
                    <Star className="w-4 h-4 fill-current mr-1" />
                    Rating
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:block">
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Premium T-Shirts"
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent rounded-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sale Promo Card */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-0 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            {/* Image side - replace SALE_IMAGE_URL with your own photo */}
            <div className="relative">
              <img
                src={
                  // TODO: replace this with your own T‑Shirt promo image URL
                  'https://images.pexels.com/photos/5710152/pexels-photo-5710152.jpeg?auto=compress&cs=tinysrgb&w=1000'
                }
                alt="T‑Shirt Sale"
                className="w-full h-full object-cover md:min-h-[360px]"
              />
              <div className="absolute inset-0 md:hidden bg-gradient-to-t from-black/30 to-transparent" />
            </div>

            {/* Content side */}
            <div className="p-6 sm:p-10 flex flex-col justify-center">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium w-max mb-3">
                Limited time • This week only
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-fg leading-tight">
                Big Sale! Up to 50% off
              </h2>
              <p className="mt-3 text-muted">
                Save big on our best‑selling T‑Shirts. Fresh styles, premium fabrics—don’t miss out.
              </p>
              <div className="mt-6">
                <Link to="/products" className="btn-primary px-6 py-3 inline-flex rounded-xl font-semibold">
                  Shop the Sale
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-fg mb-4">ليه تختار هدومك؟</h2>
            <p className="text-xl text-muted max-w-3xl mx-auto">
              We're committed to providing you with the best shopping experience and highest quality products.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 card hover:shadow-md transition-shadow">
              <div className="bg-primary/15 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-fg mb-2">Premium Quality</h3>
              <p className="text-muted">
                Made from 100% premium cotton with superior craftsmanship and attention to detail.
              </p>
            </div>

            <div className="text-center p-6 card hover:shadow-md transition-shadow">
              <div className="bg-success/15 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-success" />
              </div>
              <h3 className="text-xl font-semibold text-fg mb-2">Fast Shipping</h3>
              <p className="text-muted">
                Free shipping on orders over $50. Get your favorites delivered quickly and safely.
              </p>
            </div>

            <div className="text-center p-6 card hover:shadow-md transition-shadow">
              <div className="bg-accent/15 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-fg mb-2">24/7 Support</h3>
              <p className="text-muted">
                Our dedicated customer service team is here to help you anytime, anywhere.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-fg mb-4">Featured Products</h2>
              <p className="text-xl text-muted">
                Handpicked favorites that our customers love most
              </p>
            </div>
            <Link
              to="/products"
              className="hidden sm:flex items-center space-x-2 text-primary hover:opacity-90 font-medium"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <Loading size="large" className="py-12" />
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link
              to="/products"
              className="inline-flex items-center space-x-2 btn-primary px-8 py-3"
            >
              <span>Explore All Products</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
  <section className="py-16 bg-fg text-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
      <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter and be the first to know about new arrivals, sales, and exclusive offers.
          </p>
          
          <div className="max-w-md mx-auto">
            <form className="flex gap-4">
              <input
                type="email"
                placeholder="Enter your email"
        className="flex-1 px-4 py-3 rounded-lg text-fg focus:ring-2 focus:ring-ring focus:outline-none"
              />
              <button
                type="submit"
        className="btn-accent px-6 py-3 font-medium"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;