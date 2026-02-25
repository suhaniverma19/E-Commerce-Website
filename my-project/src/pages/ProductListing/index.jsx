import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import ProductsJSON from "../../assets/products.json";

export default function ProductListing() {
  const { keyword, category } = useParams();

  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(category || "");
  const [loading, setLoading] = useState(true);

  const categories = [
    "Mobiles",
    "Electronics",
    "Fashion",
    "Home",
    "Accessories",
    "Sports"
  ];

  // Fetch products from API, fallback to JSON
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get('/api/products', { timeout: 3000 });
        
        // If API returns data, use it; otherwise use JSON
        if (data && Array.isArray(data) && data.length > 0) {
          setProducts(data);
        } else {
          console.log('API returned no data, using JSON fallback');
          setProducts(ProductsJSON || []);
        }
      } catch (error) {
        console.log('API error, using JSON:', error.message);
        // Use JSON file as fallback
        setProducts(ProductsJSON || []);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Filter products based on search and category
  useEffect(() => {
    let filtered = products;

    // 🔍 Search filter
    if (keyword) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(keyword.toLowerCase()) ||
        p.description.toLowerCase().includes(keyword.toLowerCase())
      );
    }

    // 📂 Category filter
    if (selectedCategory !== "") {
      filtered = filtered.filter(
        p => p.category === selectedCategory
      );
    }

    setFilteredProducts(filtered);
  }, [keyword, selectedCategory, products]);

  const handleAddToCart = (product) => {
    window.location.href = `/product/${product._id}`;
  };

  return (
    <div className="bg-gray-100 min-h-screen py-6 px-4">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6">

        {/* Sidebar */}
        <div className="lg:w-1/4 bg-white p-5 rounded shadow">
          <h3 className="font-semibold text-lg mb-4">Filters</h3>

          <p className="font-medium mb-2">Categories</p>

          <div className="space-y-2">
            {categories.map(cat => (
              <label
                key={cat}
                className={`flex items-center gap-2 cursor-pointer ${
                  selectedCategory === cat
                    ? "font-semibold text-blue-600"
                    : ""
                }`}
              >
                <input
                  type="radio"
                  name="category"
                  value={cat}
                  checked={selectedCategory === cat}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                />
                {cat}
              </label>
            ))}

            <button
              onClick={() => setSelectedCategory("")}
              className="text-blue-600 text-sm mt-2"
            >
              Clear Filter
            </button>
          </div>
        </div>

        {/* Products */}
        <div className="lg:w-3/4">

          <h2 className="text-2xl font-semibold mb-4">
            {keyword ? `Search: ${keyword}` : "All Products"}
          </h2>

          {loading ? (
            <p className="text-gray-500">Loading products...</p>
          ) : filteredProducts.length === 0 ? (
            <p className="text-gray-500">No products found.</p>
          ) : (
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
              {filteredProducts.map(product => (
                <div
                  key={product._id}
                  className="bg-white rounded shadow-sm hover:shadow-lg transition p-3 relative"
                >
                  <span className="absolute top-2 left-2 bg-green-600 text-white text-xs px-2 py-1 rounded">
                    {product.discount}% OFF
                  </span>

                  <button className="absolute top-2 right-2 text-gray-400 hover:text-red-500">
                    ❤
                  </button>

                  <Link to={`/product/${product._id}`}>
                    <img
                      src={product.images && product.images.length > 0 ? product.images[0] : '/images/placeholder.png'}
                      alt={product.name}
                      className="h-40 w-full object-contain mb-2 bg-white"
                      onError={(e) => {e.target.src = '/images/placeholder.png'}}
                    />
                  </Link>

                  <Link to={`/product/${product._id}`}>
                    <h3 className="text-sm font-medium hover:text-blue-600 line-clamp-2">
                      {product.name}
                    </h3>
                  </Link>

                  <div className="flex items-center gap-1 mt-1">
                    <span className="bg-green-600 text-white text-xs px-1.5 rounded">
                      {product.rating} ★
                    </span>
                    <span className="text-xs text-gray-500">(120)</span>
                  </div>

                  <div className="mt-1">
                    <span className="text-lg font-semibold">
                      ₹{product.price}
                    </span>
                    <span className="line-through text-sm text-gray-400 ml-2">
                      ₹{product.originalPrice}
                    </span>
                  </div>

                  <p className="text-xs text-green-700 font-semibold">
                    Bank Offer Available
                  </p>

                  <button
                    onClick={() => handleAddToCart(product)}
                    className="mt-2 w-full bg-yellow-400 hover:bg-yellow-500 font-semibold py-1.5 rounded text-sm"
                  >
                    ADD TO CART
                  </button>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
