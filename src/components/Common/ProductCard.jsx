import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { useWishlist } from '../../contexts/WishlistContext';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';

const ProductCard = ({ product, showAddToCart = true }) => {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!user) {
      toast.error('Please login to add items to cart');
      return;
    }

    const defaultSize = product.available_sizes?.[0] || 'M';
    addToCart(product.id, defaultSize, 1);
  };

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!user) {
      toast.error('Please login to add to wishlist');
      return;
    }

    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product.id);
    }
  };

  const isOutOfStock = () => {
    return product.stock_xs + product.stock_s + product.stock_m + 
           product.stock_l + product.stock_xl + product.stock_xxl === 0;
  };

  return (
    <div className="group relative card overflow-hidden">
      <Link to={`/products/${product.id}`}>
        <div className="relative aspect-square overflow-hidden bg-bg">
          <img
            src={product.image_url}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          
          <button
            onClick={handleWishlistToggle}
            className={`absolute top-3 right-3 p-2 rounded-full shadow-md transition-colors ${
              isInWishlist(product.id)
                ? 'bg-danger text-white'
                : 'bg-card text-muted hover:text-danger border border-border'
            }`}
          >
            <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
          </button>

          
          {isOutOfStock() && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="bg-danger text-white px-3 py-1 rounded-full text-sm font-medium">
                Out of Stock
              </span>
            </div>
          )}

          
          {product.is_featured && (
            <div className="absolute top-3 left-3">
              <span className="bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-medium">
                Featured
              </span>
            </div>
          )}
        </div>

        <div className="p-4">
          <h3 className="text-lg font-semibold text-fg mb-2 group-hover:text-primary transition-colors">
            {product.title}
          </h3>
          
          <p className="text-muted text-sm mb-3 line-clamp-2">
            {product.description}
          </p>

          <div className="flex items-center justify-between mb-3">
            <span className="text-2xl font-bold text-fg">
              ${product.price}
            </span>
            
            {product.available_sizes && product.available_sizes.length > 0 && (
              <div className="flex space-x-1">
                {product.available_sizes.slice(0, 3).map((size) => (
                  <span
                    key={size}
                    className="text-xs bg-bg text-muted px-2 py-1 rounded border border-border"
                  >
                    {size}
                  </span>
                ))}
                {product.available_sizes.length > 3 && (
                  <span className="text-xs text-muted">+{product.available_sizes.length - 3}</span>
                )}
              </div>
            )}
          </div>

          {showAddToCart && (
            <button
              onClick={handleAddToCart}
              disabled={isOutOfStock()}
              className={`w-full py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2 ${
                isOutOfStock()
                  ? 'bg-muted/20 text-muted cursor-not-allowed'
                  : 'btn-primary'
              }`}
            >
              <ShoppingCart className="w-4 h-4" />
              <span>{isOutOfStock() ? 'Out of Stock' : 'Add to Cart'}</span>
            </button>
          )}
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;