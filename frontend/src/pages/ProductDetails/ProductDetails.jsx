import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { supabase } from "../../services/supabase-client"; 
import { useCart } from "../../context/CartContext";
import { 
  Star, 
  ArrowLeft, 
  ShoppingBag, 
  Heart, 
  Share2, 
  Truck, 
  Shield, 
  RotateCcw,
  Plus,
  Minus,
  CheckCircle,
  AlertCircle,
  Store
} from "lucide-react";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, isInCart, getItemQuantity } = useCart();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [cartStatus, setCartStatus] = useState({ 
    loading: false, 
    success: false, 
    error: null 
  });
  const [storeInfo, setStoreInfo] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        // Fetch product without the problematic stores join
        const { data: productData, error } = await supabase
          .from("products")
          .select("*")
          .eq("id", id)
          .single();
          
        if (error) throw error;
        if (!productData) throw new Error("Product not found");

        // Fetch store info separately if store_id exists
        if (productData.store_id) {
          const { data: store, error: storeError } = await supabase
            .from("stores")
            .select("name, domain")
            .eq("id", productData.store_id)
            .single();
          
          if (!storeError && store) {
            setStoreInfo(store);
          }
        }

        // If images are stored in bucket, generate public URLs
        let images = [];
        if (productData.images && productData.images.length > 0) {
          images = productData.images.map((img) => {
            const { publicURL } = supabase.storage
              .from("product-images")
              .getPublicUrl(img);
            return publicURL || "https://via.placeholder.com/300";
          });
        }

        // Set main thumbnail if no images array
        const thumbnail = images[0] || productData.thumbnail || "https://via.placeholder.com/300";

        setProduct({ ...productData, images, thumbnail });
      } catch (err) {
        console.error("Error loading product:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // Enhanced add to cart with proper error handling and loading states
  const handleAddToCart = async () => {
    if (!product) return;
    
    setCartStatus({ loading: true, success: false, error: null });
    
    try {
      const success = await addToCart(product.id, quantity, product);
      
      if (success) {
        setCartStatus({ 
          loading: false, 
          success: true, 
          error: null 
        });
        
        // Auto-hide success message after 3 seconds
        setTimeout(() => {
          setCartStatus(prev => ({ ...prev, success: false }));
        }, 3000);
      }
    } catch (error) {
      console.error("Error adding to cart:", error);
      setCartStatus({ 
        loading: false, 
        success: false, 
        error: "An unexpected error occurred" 
      });
    }
  };

  const handleBuyNow = async () => {
    // First add to cart, then navigate to checkout
    await handleAddToCart();
    if (cartStatus.success) {
      navigate("/checkout");
    }
  };

  // Get current cart quantity for this product
  const currentCartQuantity = getItemQuantity(product?.id);

  const renderStars = (rating) => {
    const actualRating = rating || 4.5;
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={18}
            className={i < Math.floor(actualRating) ? "fill-amber-400 text-amber-400" : "text-gray-300"}
          />
        ))}
        <span className="text-gray-600 ml-2">({actualRating})</span>
      </div>
    );
  };

  // Status message component
  const StatusMessage = () => {
    if (cartStatus.loading) {
      return (
        <div className="flex items-center gap-2 text-blue-600 bg-blue-50 p-3 rounded-lg">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
          Adding to cart...
        </div>
      );
    }
    
    if (cartStatus.success) {
      return (
        <div className="flex items-center gap-2 text-green-600 bg-green-50 p-3 rounded-lg">
          <CheckCircle size={18} />
          Added to cart successfully!
        </div>
      );
    }
    
    if (cartStatus.error) {
      return (
        <div className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg">
          <AlertCircle size={18} />
          {cartStatus.error}
        </div>
      );
    }
    
    return null;
  };

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-teal-50 to-blue-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading product details...</p>
        </div>
      </div>
    );

  if (!product)
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-teal-50 to-blue-50">
        <div className="text-center">
          <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Product Not Found</h3>
          <p className="text-gray-500 mb-6">The product you're looking for doesn't exist.</p>
          <Link
            to="/categories"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-500 to-blue-500 text-white px-6 py-3 rounded-xl hover:from-teal-600 hover:to-blue-600 transition-all duration-300 font-medium"
          >
            <ArrowLeft size={18} />
            Continue Shopping
          </Link>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-blue-50 to-white py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Navigation */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-teal-600 hover:text-teal-700 font-medium transition-colors group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            Back
          </button>
          <span className="text-gray-400">/</span>
          <Link to="/categories" className="text-teal-600 hover:text-teal-700 transition-colors">
            Categories
          </Link>
          <span className="text-gray-400">/</span>
          <span className="text-gray-600 capitalize">
            {product.category_id || 'Product'}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg overflow-hidden border border-white/40">
              <img
                src={product.images?.[selectedImage] || product.thumbnail}
                alt={product.name}
                className="w-full h-96 object-cover"
              />
            </div>

            {/* Thumbnail Gallery */}
            {product.images && product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                      selectedImage === index 
                        ? 'border-teal-500 shadow-lg' 
                        : 'border-gray-200 hover:border-teal-300'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Header with Store Info */}
            <div>
              {storeInfo && (
                <div className="flex items-center gap-2 mb-3">
                  <Store size={16} className="text-teal-600" />
                  <span className="text-teal-600 font-medium">{storeInfo.name}</span>
                </div>
              )}
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
                {product.name}
              </h1>
              <div className="flex items-center gap-4 mb-4">
                {renderStars(product.rating)}
                <span className="text-gray-500">•</span>
                <span className="text-gray-600">{product.review_count || 124} reviews</span>
                <span className="text-gray-500">•</span>
                <span className="text-green-600 font-medium">
                  In Stock
                </span>
              </div>
              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Price Section */}
            <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/40">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-3xl font-bold text-teal-600">
                  ${product.price}
                </span>
                {product.discount_percentage > 0 && (
                  <>
                    <span className="text-xl text-gray-500 line-through">
                      ${(product.price / (1 - product.discount_percentage / 100)).toFixed(2)}
                    </span>
                    <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                      Save {Math.round(product.discount_percentage)}%
                    </span>
                  </>
                )}
              </div>

              {/* Status Messages */}
              <div className="mb-4">
                <StatusMessage />
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center gap-4 mb-6">
                <span className="font-medium text-gray-700">Quantity:</span>
                <div className="flex items-center gap-3 bg-gray-100 rounded-xl px-3 py-2">
                  <button
                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                    disabled={cartStatus.loading}
                    className="p-1 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="font-semibold text-gray-800 w-8 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(prev => prev + 1)}
                    disabled={cartStatus.loading}
                    className="p-1 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                
                {/* Show current cart quantity */}
                {currentCartQuantity > 0 && (
                  <span className="text-sm text-teal-600 font-medium">
                    ({currentCartQuantity} in cart)
                  </span>
                )}
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={handleAddToCart}
                  disabled={cartStatus.loading}
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-teal-500 to-blue-500 text-white py-4 rounded-xl hover:from-teal-600 hover:to-blue-600 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ShoppingBag size={20} />
                  {cartStatus.loading ? 'Adding...' : 'Add to Cart'}
                </button>
                <button
                  onClick={handleBuyNow}
                  disabled={cartStatus.loading}
                  className="flex items-center justify-center gap-2 bg-white border-2 border-teal-500 text-teal-600 py-4 rounded-xl hover:bg-teal-50 transition-all duration-300 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Buy Now
                </button>
              </div>

              {/* Wishlist & Share */}
              <div className="flex gap-4 mt-4">
                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  disabled={cartStatus.loading}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all disabled:opacity-50 ${
                    isWishlisted 
                      ? 'bg-red-50 text-red-600 border border-red-200' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <Heart size={18} className={isWishlisted ? 'fill-red-600' : ''} />
                  {isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}
                </button>
                <button 
                  className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
                  disabled={cartStatus.loading}
                >
                  <Share2 size={18} />
                  Share
                </button>
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white/80 backdrop-blur-md rounded-xl p-4 text-center border border-white/40">
                <Truck className="w-8 h-8 text-teal-500 mx-auto mb-2" />
                <p className="font-medium text-gray-800">Free Shipping</p>
                <p className="text-sm text-gray-600">On orders over $50</p>
              </div>
              <div className="bg-white/80 backdrop-blur-md rounded-xl p-4 text-center border border-white/40">
                <RotateCcw className="w-8 h-8 text-teal-500 mx-auto mb-2" />
                <p className="font-medium text-gray-800">30-Day Returns</p>
                <p className="text-sm text-gray-600">Easy returns</p>
              </div>
              <div className="bg-white/80 backdrop-blur-md rounded-xl p-4 text-center border border-white/40">
                <Shield className="w-8 h-8 text-teal-500 mx-auto mb-2" />
                <p className="font-medium text-gray-800">2-Year Warranty</p>
                <p className="text-sm text-gray-600">Full protection</p>
              </div>
            </div>

            {/* Additional Info */}
            <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/40">
              <h3 className="font-semibold text-gray-800 mb-4">Product Details</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">SKU:</span>
                  <span className="font-medium ml-2">{product.sku || product.id}</span>
                </div>
                <div>
                  <span className="text-gray-600">Category:</span>
                  <span className="font-medium ml-2 capitalize">{product.category_id || 'General'}</span>
                </div>
                {storeInfo && (
                  <div className="col-span-2">
                    <span className="text-gray-600">Sold by:</span>
                    <span className="font-medium ml-2">{storeInfo.name}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;