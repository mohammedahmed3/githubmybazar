import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const CategoryDetails = () => {
  const { slug } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get(
          `https://dummyjson.com/products/category/${encodeURIComponent(slug)}`
        );
        setProducts(data.products);
      } catch (err) {
        console.error("Error loading products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [slug]);

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen text-lg font-semibold">
        Loading products...
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6 md:px-16">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold capitalize text-gray-800">
          {slug.replace(/-/g, " ")}
        </h1>
        <Link
          to="/"
          className="text-indigo-600 hover:underline font-medium"
        >
          ← Back to Categories
        </Link>
      </div>

      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-transform duration-300"
          >
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="font-semibold text-gray-800 mb-2 truncate">
                {product.title}
              </h2>
              <p className="text-gray-600 text-sm line-clamp-2 mb-2">
                {product.description}
              </p>
              <p className="font-bold text-indigo-600">${product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryDetails;
