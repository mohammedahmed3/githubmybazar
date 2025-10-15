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
      <div className="flex items-center justify-center h-screen text-lg font-semibold">
        Loading categories...
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6 md:px-16">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Shop by Category
      </h1>

      {/* Search Input */}
      <div className="flex justify-center mb-10">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search categories..."
          className="w-full md:w-1/2 p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
        />
      </div>

      {/* Category Grid */}
      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map((category, index) => (
          <div
            key={index}
            onClick={() => navigate(`/category/${category.slug}`)}
            className="cursor-pointer bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl hover:scale-[1.02] transition-transform duration-300"
          >
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-48 object-cover"
              onError={(e) => (e.target.src = "https://via.placeholder.com/300")}
            />
            <div className="p-4 text-center">
              <h2 className="capitalize text-lg font-semibold text-gray-800">
                {category.name.replace(/-/g, " ")}
              </h2>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center mt-10 text-gray-500 text-lg">
          No categories found.
        </p>
      )}
    </div>
  );
};

export default Categories;
