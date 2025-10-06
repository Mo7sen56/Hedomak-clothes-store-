import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Grid } from 'lucide-react';
import { useWishlist } from '../contexts/WishlistContext';
import { getProductsByIds } from '../lib/mockData';
import ProductCard from '../components/Common/ProductCard';
import Loading from '../components/Common/Loading';

const Wishlist = () => {
  const { wishlistItems } = useWishlist();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const ids = wishlistItems.map(w => w.product_id);
      const data = await getProductsByIds(ids);
      setProducts(data || []);
      setLoading(false);
    })();
  }, [wishlistItems]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Wishlist</h1>
          <p className="text-gray-600">Your favorite t-shirts in one place</p>
        </div>
      </div>

      {loading ? (
        <Loading size="large" className="py-12" />
      ) : products.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="text-gray-400 mb-4">
            <Heart className="w-12 h-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Your wishlist is empty</h3>
          <p className="text-gray-500 mb-6">Browse products and add your favorites.</p>
          <Link
            to="/products"
            className="inline-flex items-center space-x-2 btn-primary px-6 py-3"
          >
            <span>Shop T-Shirts</span>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Wishlist;
