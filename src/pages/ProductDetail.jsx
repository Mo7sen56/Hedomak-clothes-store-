import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart, ShoppingCart, Minus, Plus, ArrowLeft, Star } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import { useAuth } from '../contexts/AuthContext';
import { getProduct, getCategoryNameById } from '../lib/mockData';
import Loading from '../components/Common/Loading';
import toast from 'react-hot-toast';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [imageLoading, setImageLoading] = useState(true);
  const [categoryName, setCategoryName] = useState('');

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    setLoading(true);
    const data = await getProduct(id);
    if (data) {
      setProduct(data);
      setSelectedSize(data.available_sizes?.[0] || '');
      const catName = await getCategoryNameById(data.category_id);
      if (catName) setCategoryName(catName);
    }
    setLoading(false);
  };

  const getStockForSize = (size) => {
    if (!product) return 0;
    
    const stockMap = {
      'XS': product.stock_xs,
      'S': product.stock_s,
      'M': product.stock_m,
      'L': product.stock_l,
      'XL': product.stock_xl,
      'XXL': product.stock_xxl
    };
    
    return stockMap[size] || 0;
  };

  const getTotalStock = () => {
    if (!product) return 0;
    return product.stock_xs + product.stock_s + product.stock_m + 
           product.stock_l + product.stock_xl + product.stock_xxl;
  };

  const handleAddToCart = () => {
    if (!user) {
      toast.error('Please login to add items to cart');
      return;
    }

    if (!selectedSize) {
      toast.error('Please select a size');
      return;
    }

    const sizeStock = getStockForSize(selectedSize);
    if (sizeStock < quantity) {
      toast.error(`Only ${sizeStock} items available in size ${selectedSize}`);
      return;
    }

    addToCart(product.id, selectedSize, quantity);
  };

  const handleWishlistToggle = () => {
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

  const updateQuantity = (change) => {
    const newQuantity = quantity + change;
    const maxStock = getStockForSize(selectedSize);
    
    if (newQuantity >= 1 && newQuantity <= maxStock) {
      setQuantity(newQuantity);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading size="large" />
      </div>
    );
  }

  if (!product) {
    return null;
  }

  const isOutOfStock = getTotalStock() === 0;
  const selectedSizeStock = getStockForSize(selectedSize);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back</span>
      </button>

      <div className="lg:grid lg:grid-cols-2 lg:gap-12 lg:items-start">
        {/* Product Image */}
        <div className="relative">
          <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
            {imageLoading && (
              <div className="absolute inset-0 flex items-center justify-center">
                <Loading size="large" />
              </div>
            )}
            <img
              src={product.image_url}
              alt={product.title}
              className="w-full h-full object-cover"
              onLoad={() => setImageLoading(false)}
            />
            
      {product.is_featured && (
              <div className="absolute top-4 left-4">
        <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                  Featured
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Product Info */}
        <div className="mt-8 lg:mt-0 space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{product.title}</h1>
            {categoryName && (
              <p className="text-lg text-gray-600 mt-2">{categoryName}</p>
            )}
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-3xl font-bold text-gray-900">
              ${product.price}
            </span>
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < 4 ? 'text-yellow-400 fill-current' : 'text-gray-300'
                  }`}
                />
              ))}
              <span className="text-gray-600 ml-2">(4.0)</span>
            </div>
          </div>

          <div className="prose prose-gray">
            <p>{product.description}</p>
          </div>

          {/* Size Selection */}
          {product.available_sizes && product.available_sizes.length > 0 && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-3">Size</h3>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {product.available_sizes.map((size) => {
                  const sizeStock = getStockForSize(size);
                  const isSelected = selectedSize === size;
                  const isDisabled = sizeStock === 0;
                  
                  return (
                    <button
                      key={size}
                      onClick={() => {
                        if (!isDisabled) {
                          setSelectedSize(size);
                          setQuantity(1);
                        }
                      }}
                      disabled={isDisabled}
                      className={`py-3 px-4 text-sm font-medium rounded-lg border transition-colors ${
                        isSelected
                          ? 'border-primary bg-primary/10 text-primary'
                          : isDisabled
                          ? 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
                          : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                      }`}
                    >
                      <div>{size}</div>
                      {isDisabled && (
                        <div className="text-xs text-red-500 mt-1">Out of Stock</div>
                      )}
                    </button>
                  );
                })}
              </div>
              
              {selectedSize && (
                <p className="text-sm text-gray-600 mt-2">
                  {selectedSizeStock} in stock for size {selectedSize}
                </p>
              )}
            </div>
          )}

          {/* Quantity Selection */}
          {!isOutOfStock && selectedSize && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-3">Quantity</h3>
              <div className="flex items-center space-x-4">
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => updateQuantity(-1)}
                    disabled={quantity <= 1}
                    className="p-2 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-2 font-medium">{quantity}</span>
                  <button
                    onClick={() => updateQuantity(1)}
                    disabled={quantity >= selectedSizeStock}
                    className="p-2 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <span className="text-sm text-gray-600">
                  Max: {selectedSizeStock}
                </span>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex space-x-4">
            <button
              onClick={handleAddToCart}
              disabled={isOutOfStock || !selectedSize || selectedSizeStock === 0}
        className={`flex-1 flex items-center justify-center space-x-2 py-3 px-6 rounded-lg font-medium transition-colors ${
                isOutOfStock || !selectedSize || selectedSizeStock === 0
                  ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
          : 'btn-primary'
              }`}
            >
              <ShoppingCart className="w-5 h-5" />
              <span>
                {isOutOfStock 
                  ? 'Out of Stock' 
                  : !selectedSize 
                  ? 'Select Size' 
                  : selectedSizeStock === 0
                  ? 'Size Out of Stock'
                  : 'Add to Cart'
                }
              </span>
            </button>

            <button
              onClick={handleWishlistToggle}
              className={`p-3 rounded-lg border transition-colors ${
                isInWishlist(product.id)
                  ? 'bg-red-50 border-red-200 text-red-600'
                  : 'bg-white border-gray-300 text-gray-600 hover:border-red-300 hover:text-red-500'
              }`}
            >
              <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Product Features */}
          <div className="border-t border-gray-200 pt-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-gray-700">Free shipping on orders over $50</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-gray-700">30-day return policy</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-gray-700">Premium cotton material</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;