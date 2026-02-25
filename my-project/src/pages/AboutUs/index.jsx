import React from 'react';
import Footer from '../../components/Footer';

const AboutUs = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">About Us</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Your trusted online shopping destination for quality products at affordable prices
          </p>
        </div>

        {/* About Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          <div className="bg-white rounded-lg shadow p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Who We Are</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              E-Commerce Pro is a leading online marketplace dedicated to bringing you the best shopping experience. 
              Founded in 2024, we've been committed to providing quality products across various categories.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our mission is to make online shopping convenient, affordable, and enjoyable for millions of customers 
              across the country. We believe in delivering excellence in every transaction.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Values</h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-green-600 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800">Quality</h3>
                  <p className="text-sm text-gray-600">We ensure all products meet high quality standards</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800">Trust</h3>
                  <p className="text-sm text-gray-600">Customer trust is our foundation and responsibility</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800">Innovation</h3>
                  <p className="text-sm text-gray-600">We constantly improve our services and technology</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg shadow p-8 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <h3 className="text-3xl font-bold">50K+</h3>
              <p className="text-blue-100">Active Customers</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold">10K+</h3>
              <p className="text-blue-100">Products Available</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold">100K+</h3>
              <p className="text-blue-100">Orders Completed</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold">24/7</h3>
              <p className="text-blue-100">Customer Support</p>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-8">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-4xl mb-4">🚚</div>
              <h3 className="font-semibold text-gray-800 mb-2">Fast Delivery</h3>
              <p className="text-gray-600 text-sm">Quick and reliable shipping to your doorstep</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="font-semibold text-gray-800 mb-2">Best Prices</h3>
              <p className="text-gray-600 text-sm">Competitive pricing with frequent offers</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-4xl mb-4">🛡️</div>
              <h3 className="font-semibold text-gray-800 mb-2">Safe & Secure</h3>
              <p className="text-gray-600 text-sm">Secure payments and data protection</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default AboutUs;
