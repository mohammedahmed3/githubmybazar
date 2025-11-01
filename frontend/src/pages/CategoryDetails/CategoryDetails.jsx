import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { supabase } from '../../services/supabase-client'
import { Star, ArrowLeft, ShoppingBag } from "lucide-react";


const CategoryDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoryName, setCategoryName] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Get category info
        const { data: categoryData, error: catErr } = await supabase
          .from("categories")
          .select("*")
          .ilike("name", slug.replace(/-/g, " "));
        if (catErr) throw catErr;
        if (!categoryData || categoryData.length === 0) throw new Error("Category not found");

        const categoryId = categoryData[0].id;
        setCategoryName(categoryData[0].name);

        // Fetch products in this category
        const { data: productsData, error: prodErr } = await supabase
          .from("products")
          .select("*")
          .eq("category_id", categoryId);
        if (prodErr) throw prodErr;

        // Add bucket image URLs
        const productsWithImages = productsData.map((p) => {
          const { publicURL } = supabase.storage
            .from("product-images")
            .getPublicUrl(p.image_url); // assuming image_url stores filename in bucket
          return { ...p, thumbnail: publicURL || "https://picsum.photos/300" };
        });

        console.log("Fetched products:", productsWithImages);


        setProducts(productsWithImages);
      } catch (err) {
        console.error("Error loading products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [slug]);

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  const renderStars = (rating) => {
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={14}
            className={i < Math.floor(rating) ? "fill-amber-400 text-amber-400" : "text-gray-300"}
          />
        ))}
        <span className="text-sm text-gray-500 ml-1">({rating})</span>
      </div>
    );
  };

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-teal-50 to-blue-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading amazing products...</p>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-blue-50 to-white py-8 px-4 md:px-8">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <Link
              to="/categories"
              className="inline-flex items-center gap-2 text-teal-600 hover:text-teal-700 font-medium mb-2 transition-colors group"
            >
              <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
              Back to Categories
            </Link>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent capitalize">
              {categoryName}
            </h1>
            <p className="text-gray-600 mt-2">
              Discover {products.length} amazing products in this category
            </p>
          </div>
          
          <div className="bg-white/80 backdrop-blur-md rounded-xl px-4 py-3 shadow-lg border border-white/40">
            <p className="text-sm text-gray-600">
              <span className="font-semibold text-teal-600">{products.length}</span> products available
            </p>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <div
              key={product.id}
              onClick={() => handleProductClick(product.id)}
              className="cursor-pointer bg-white/80 backdrop-blur-md rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:scale-105 transition-all duration-300 border border-white/40 group"
            >
              {/* Product Image */}
              <div className="relative overflow-hidden">
                <img
                  src={product.thumbnail}
                  alt={product.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Discount Badge */}
                {product.discountPercentage > 0 && (
                  <div className="absolute top-3 left-3 bg-gradient-to-r from-red-500 to-pink-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                    {Math.round(product.discountPercentage)}% OFF
                  </div>
                )}
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              {/* Product Info */}
              <div className="p-5">
                <div className="mb-3">
                  <h2 className="font-semibold text-gray-800 line-clamp-2 group-hover:text-teal-600 transition-colors duration-300 mb-2">
                    {product.name}
                  </h2>
                  <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                    {product.description}
                  </p>
                </div>

                {/* Rating */}
                {renderStars(product.rating)}

                {/* Price and Action */}
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-teal-600">
                      ${product.price}
                    </span>
                    {product.discountPercentage > 0 && (
                      <span className="text-sm text-gray-500 line-through">
                        ${(product.price / (1 - product.discountPercentage / 100)).toFixed(2)}
                      </span>
                    )}
                  </div>
                  
                  <button 
                    onClick={(e) => {
                      e.stopPropagation(); // Prevent navigation when clicking cart button
                      console.log(`Added ${product.name} to cart`);
                      alert(`Added ${product.name} to cart!`);
                    }}
                    className="bg-gradient-to-r from-teal-500 to-blue-500 text-white p-2 rounded-xl hover:from-teal-600 hover:to-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    <ShoppingBag size={18} />
                  </button>
                </div>

                {/* Stock Status */}
                <div className="mt-3 flex justify-between items-center text-xs">
                  <span className={`px-2 py-1 rounded-full ${
                    product.stock > 10 
                      ? 'bg-green-100 text-green-800'
                      : product.stock > 0
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {product.stock > 10 ? 'In Stock' : product.stock > 0 ? 'Low Stock' : 'Out of Stock'}
                  </span>
                  <span className="text-gray-500">{product.stock} left</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {products.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No products found</h3>
            <p className="text-gray-500 max-w-md mx-auto mb-6">
              We couldn't find any products in this category at the moment.
            </p>
            <Link
              to="/categories"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-500 to-blue-500 text-white px-6 py-3 rounded-xl hover:from-teal-600 hover:to-blue-600 transition-all duration-300 font-medium shadow-lg hover:shadow-xl"
            >
              <ArrowLeft size={18} />
              Browse Other Categories
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryDetails;