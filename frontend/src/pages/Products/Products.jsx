import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Products.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [cart, setCart] = useState([]);
  const productsPerPage = 12;
  
  const navigate = useNavigate();

  // Mock product data
  const mockProducts = [
    {
      id: 1,
      title: "Wireless Bluetooth Headphones",
      description: "High-quality wireless headphones with noise cancellation and 30-hour battery life.",
      price: 79.99,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
      category: "electronics",
      rating: 4.5
    },
    {
      id: 2,
      title: "Smart Fitness Watch",
      description: "Track your heart rate, steps, and sleep with this advanced smartwatch.",
      price: 199.99,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
      category: "electronics",
      rating: 4.3
    },
    {
      id: 3,
      title: "Organic Cotton T-Shirt",
      description: "Comfortable and sustainable organic cotton t-shirt in various colors.",
      price: 24.99,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
      category: "clothing",
      rating: 4.2
    },
    {
      id: 4,
      title: "Stainless Steel Water Bottle",
      description: "Keep your drinks hot or cold for hours with this insulated water bottle.",
      price: 29.99,
      image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400",
      category: "home",
      rating: 4.7
    },
    {
      id: 5,
      title: "Professional Camera DSLR",
      description: "Capture stunning photos with this professional-grade DSLR camera.",
      price: 899.99,
      image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400",
      category: "electronics",
      rating: 4.8
    },
    {
      id: 6,
      title: "Yoga Mat Premium",
      description: "Non-slip yoga mat with extra cushioning for comfortable workouts.",
      price: 39.99,
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400",
      category: "sports",
      rating: 4.4
    },
    {
      id: 7,
      title: "Designer Leather Handbag",
      description: "Elegant leather handbag with multiple compartments and premium finish.",
      price: 149.99,
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400",
      category: "fashion",
      rating: 4.6
    },
    {
      id: 8,
      title: "Wireless Phone Charger",
      description: "Fast wireless charging pad compatible with all Qi-enabled devices.",
      price: 34.99,
      image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400",
      category: "electronics",
      rating: 4.1
    },
    {
      id: 9,
      title: "Running Shoes",
      description: "Lightweight running shoes with advanced cushioning technology.",
      price: 89.99,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
      category: "sports",
      rating: 4.5
    },
    {
      id: 10,
      title: "Ceramic Coffee Mug Set",
      description: "Set of 4 beautiful ceramic mugs perfect for your morning coffee.",
      price: 32.99,
      image: "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=400",
      category: "home",
      rating: 4.3
    },
    {
      id: 11,
      title: "Men's Casual Blazer",
      description: "Classic fit blazer perfect for business casual occasions.",
      price: 129.99,
      image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400",
      category: "clothing",
      rating: 4.4
    },
    {
      id: 12,
      title: "Portable Bluetooth Speaker",
      description: "Waterproof speaker with 360° sound and 12-hour battery life.",
      price: 59.99,
      image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400",
      category: "electronics",
      rating: 4.6
    },
    {
      id: 13,
      title: "Stainless Steel Cookware Set",
      description: "10-piece cookware set with even heat distribution.",
      price: 299.99,
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400",
      category: "home",
      rating: 4.7
    },
    {
      id: 14,
      title: "Women's Running Shorts",
      description: "Breathable and comfortable running shorts with moisture-wicking fabric.",
      price: 34.99,
      image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400",
      category: "sports",
      rating: 4.2
    },
    {
      id: 15,
      title: "Laptop Backpack",
      description: "Durable backpack with laptop compartment and multiple pockets.",
      price: 49.99,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
      category: "accessories",
      rating: 4.5
    }
  ];

  const categories = [
    { id: 'all', name: 'All Categories' },
    { id: 'electronics', name: 'Electronics' },
    { id: 'clothing', name: 'Clothing' },
    { id: 'home', name: 'Home & Kitchen' },
    { id: 'sports', name: 'Sports & Fitness' },
    { id: 'fashion', name: 'Fashion' },
    { id: 'accessories', name: 'Accessories' }
  ];

  useEffect(() => {
    setProducts(mockProducts);
    setFilteredProducts(mockProducts);
  }, []);

  useEffect(() => {
    filterProducts();
  }, [searchTerm, selectedCategory, products]);

  const filterProducts = () => {
    let filtered = products;

    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    setFilteredProducts(filtered);
    setCurrentPage(1);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const handleAddToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
    alert(`${product.title} added to cart!`);
  };

  const handleNavigation = (page) => {
    navigate(`/${page}`);
  };

  // Pagination logic
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const renderStars = (rating) => {
    return (
      <div className="product-rating">
        {'★'.repeat(Math.floor(rating))}
        {'☆'.repeat(5 - Math.floor(rating))}
        <span className="rating-text">({rating})</span>
      </div>
    );
  };

  return (
    <div className="products-page">
      {/* Sticky Header */}
      <header className="products-header">
        <div className="header-content">
          <div className="logo" onClick={() => handleNavigation('')}>
            <span className="logo-text">Big Bazzar</span>
          </div>
          
          <nav className="navigation">
            <button onClick={() => handleNavigation('')}>Home</button>
            <button className="active">Shop</button>
            <button onClick={() => handleNavigation('contact')}>Contact</button>
            <button className="cart-button" onClick={() => alert(`Cart items: ${cart.length}`)}>
              🛒 Cart ({cart.length})
            </button>
            <button onClick={() => handleNavigation('login')}>Login</button>
          </nav>
        </div>
      </header>

      <div className="products-container">
        {/* Sidebar Filters */}
        <aside className="filters-sidebar">
          <div className="filters-section">
            <h3>Categories</h3>
            <ul className="category-list">
              {categories.map(category => (
                <li key={category.id}>
                  <button
                    className={selectedCategory === category.id ? 'active' : ''}
                    onClick={() => handleCategoryChange(category.id)}
                  >
                    {category.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="filters-section">
            <h3>Price Range</h3>
            <div className="price-filter">
              <input type="range" min="0" max="1000" className="price-slider" />
              <div className="price-labels">
                <span>$0</span>
                <span>$1000</span>
              </div>
            </div>
          </div>

          <div className="filters-section">
            <h3>Rating</h3>
            <div className="rating-filter">
              {[4, 3, 2, 1].map(rating => (
                <label key={rating} className="rating-option">
                  <input type="checkbox" />
                  {'★'.repeat(rating)}{'☆'.repeat(5 - rating)} & up
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="products-main">
          {/* Search Bar */}
          <div className="search-section">
            <div className="search-bar">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={handleSearch}
                className="search-input"
              />
              <button className="search-button">🔍</button>
            </div>
            <div className="results-info">
              Showing {currentProducts.length} of {filteredProducts.length} products
            </div>
          </div>

          {/* Products Grid */}
          <div className="products-grid">
            {currentProducts.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  <img src={product.image} alt={product.title} />
                  <div className="product-badge">New</div>
                </div>
                <div className="product-info">
                  <h3 className="product-title">{product.title}</h3>
                  <p className="product-description">{product.description}</p>
                  {renderStars(product.rating)}
                  <div className="product-price">${product.price}</div>
                  <button 
                    className="add-to-cart-btn"
                    onClick={() => handleAddToCart(product)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pagination">
              <button
                className="pagination-btn"
                disabled={currentPage === 1}
                onClick={() => paginate(currentPage - 1)}
              >
                ← Previous
              </button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  className={`pagination-btn ${currentPage === page ? 'active' : ''}`}
                  onClick={() => paginate(page)}
                >
                  {page}
                </button>
              ))}
              
              <button
                className="pagination-btn"
                disabled={currentPage === totalPages}
                onClick={() => paginate(currentPage + 1)}
              >
                Next →
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Products;

