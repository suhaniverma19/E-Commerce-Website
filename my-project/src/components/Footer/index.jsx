import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-12">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">E-Commerce Pro</h3>
            <p className="text-sm text-gray-400 mb-4">
              Your one-stop shop for all your shopping needs. Quality products, great prices, and excellent customer service.
            </p>
            <div className="flex gap-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-500 transition text-xl">
                f
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition text-xl">
                𝕏
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-pink-500 transition text-xl">
                📷
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-600 transition text-xl">
                in
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-gray-400 hover:text-white transition">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-white transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-white transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/category/electronics" className="text-gray-400 hover:text-white transition">
                  Mobile & Electronics
                </Link>
              </li>
              <li>
                <Link to="/category/fashion" className="text-gray-400 hover:text-white transition">
                  Fashion
                </Link>
              </li>
              <li>
                <Link to="/category/home" className="text-gray-400 hover:text-white transition">
                  Home & Kitchen
                </Link>
              </li>
              <li>
                <Link to="/category/sports" className="text-gray-400 hover:text-white transition">
                  Sports & Outdoors
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-white font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/help" className="text-gray-400 hover:text-white transition">
                  Help Center
                </Link>
              </li>
              <li>
                <Link to="/track-order" className="text-gray-400 hover:text-white transition">
                  Track Order
                </Link>
              </li>
              <li>
                <Link to="/returns" className="text-gray-400 hover:text-white transition">
                  Returns
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-400 hover:text-white transition">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          {/* Payment Methods & Security */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h5 className="text-white font-semibold mb-3 text-sm">Secure Payments</h5>
              <div className="flex gap-3">
                <div className="bg-gray-800 px-3 py-2 rounded text-xs">💳 Credit Card</div>
                <div className="bg-gray-800 px-3 py-2 rounded text-xs">🏧 Debit Card</div>
                <div className="bg-gray-800 px-3 py-2 rounded text-xs">📱 UPI</div>
                <div className="bg-gray-800 px-3 py-2 rounded text-xs">💰 Wallet</div>
              </div>
            </div>

            <div>
              <h5 className="text-white font-semibold mb-3 text-sm">Shipping & Returns</h5>
              <p className="text-gray-400 text-xs">
                Free shipping on orders over ₹500. Easy 30-day returns on most items.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm text-center md:text-left">
            © 2026 E-Commerce Pro. All rights reserved.
          </p>
          <div className="flex gap-4 mt-4 md:mt-0 text-xs text-gray-400">
            <Link to="/terms" className="hover:text-white transition">
              Terms & Conditions
            </Link>
            <span>|</span>
            <Link to="/privacy" className="hover:text-white transition">
              Privacy Policy
            </Link>
            <span>|</span>
            <Link to="/cookies" className="hover:text-white transition">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>

      {/* Top Footer Bar */}
      <div className="bg-gray-950 py-3 text-center border-t border-gray-800">
        <p className="text-gray-400 text-xs">
          📞 Customer Support: 1-800-123-4567 | 📧 Email: support@ecommerce.com
        </p>
      </div>
    </footer>
  );
};

export default Footer;
