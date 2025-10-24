import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await axios.get("https://dummyjson.com/products/categories");

        // Handle both string and object types
        const parsedCategories = data.map((cat) => {
          if (typeof cat === "string") return { name: cat, slug: cat };
          if (typeof cat === "object")
            return { name: cat.name || cat.slug, slug: cat.slug || cat.name };
          return { name: String(cat), slug: String(cat) };
        });

        const categoriesWithImages = await Promise.all(
          parsedCategories.map(async (category) => {
            try {
              const { data: catData } = await axios.get(
                `https://dummyjson.com/products/category/${encodeURIComponent(category.slug)}`
              );

              const image =
                catData.products && catData.products.length > 0
                  ? catData.products[0].thumbnail
                  : "https://via.placeholder.com/300";

              return { ...category, image };
            } catch (err) {
              return { ...category, image: "https://via.placeholder.com/300" };
            }
          })
        );

        setCategories(categoriesWithImages);
        setFiltered(categoriesWithImages);
      } catch (err) {
        console.error("Error fetching categories:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    const results = categories.filter((cat) =>
      cat.name.toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(results);
  }, [search, categories]);

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen text-lg font-semibold bg-gradient-to-br from-teal-50 to-blue-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading categories...</p>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-blue-50 to-white py-10 px-6 md:px-16">
      {/* Header Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent mb-4">
          Shop by Category
        </h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Discover amazing products across all categories. Find exactly what you're looking for.
        </p>
      </div>

      {/* Search Input */}
      <div className="flex justify-center mb-12">
        <div className="relative w-full md:w-2/3 lg:w-1/2">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search categories..."
            className="w-full p-4 pl-12 rounded-2xl border border-gray-300 bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent shadow-lg transition-all duration-300"
          />
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Category Grid */}
      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {filtered.map((category, index) => (
          <div
            key={index}
            onClick={() => navigate(`/category/${category.slug}`)}
            className="cursor-pointer bg-white/80 backdrop-blur-md rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:scale-105 transition-all duration-300 border border-white/40 group"
          >
            {/* Image Container */}
            <div className="relative overflow-hidden">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                onError={(e) => (e.target.src = "https://via.placeholder.com/300")}
              />
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            
            {/* Category Info */}
            <div className="p-5 text-center">
              <h2 className="capitalize text-lg font-semibold text-gray-800 group-hover:text-teal-600 transition-colors duration-300">
                {category.name.replace(/-/g, " ")}
              </h2>
              <div className="mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="inline-flex items-center text-sm text-teal-500 font-medium">
                  Explore
                  <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filtered.length === 0 && (
        <div className="text-center mt-16">
          <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No categories found</h3>
          <p className="text-gray-500 max-w-md mx-auto">
            We couldn't find any categories matching "{search}". Try searching for something else.
          </p>
          {search && (
            <button
              onClick={() => setSearch("")}
              className="mt-4 px-6 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors font-medium"
            >
              Clear Search
            </button>
          )}
        </div>
      )}

      {/* Results Count */}
      {filtered.length > 0 && (
        <div className="text-center mt-12">
          <p className="text-gray-600">
            Showing <span className="font-semibold text-teal-600">{filtered.length}</span> categories
            {search && (
              <span> for "<span className="font-semibold text-teal-600">{search}</span>"</span>
            )}
          </p>
        </div>
      )}
    </div>
  );
};

export default Categories;