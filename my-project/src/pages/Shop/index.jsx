import React from 'react';
import Footer from '../../components/Footer';

const Shop = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Shop All Products</h1>
          <p className="text-gray-600 text-lg">Browse our complete collection of products</p>
        </div>

        <div className="bg-white rounded-lg shadow p-8 text-center">
          <p className="text-gray-600 mb-4">
            Visit our <a href="/products" className="text-blue-600 hover:text-blue-800 font-semibold">Products Page</a> to explore all available items.
          </p>
          <a href="/products" className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition">
            Browse Products
          </a>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Shop;
