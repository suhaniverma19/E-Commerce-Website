import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import Search from "../Search";

const Header = () => {
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    // Get user from localStorage
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      setUser(JSON.parse(userInfo));
    }
  }, []);

  useEffect(() => {
    // Get cart count from API if user is logged in
    const fetchCartCount = async () => {
      const userInfo = localStorage.getItem('userInfo');
      if (userInfo) {
        try {
          const config = {
            headers: {
              Authorization: `Bearer ${JSON.parse(userInfo).token}`,
            },
          };
          const { data } = await axios.get('/api/cart', config);
          if (data && Array.isArray(data)) {
            setCartCount(data.reduce((total, item) => total + item.quantity, 0));
          } else {
            setCartCount(0);
          }
        } catch (error) {
          console.error('Error fetching cart count:', error);
          setCartCount(0);
        }
      }
    };

    fetchCartCount();
  }, [user]);

  const logoutHandler = () => {
    localStorage.removeItem('userInfo');
    localStorage.removeItem('cart');
    setUser(null);
    setCartCount(0);
    navigate('/');
    window.location.reload();
  };

  return (
    <header className="bg-white shadow-md">
      {/* Top strip */}
      <div className="bg-blue-600 text-white py-2">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <p className="text-sm font-medium">🎉 Get up to 50% off new season styles, limited time only</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-gray-100 border-b">
        <div className="container mx-auto px-4">
          <nav className="flex items-center justify-between py-2">
            <div className="flex items-center gap-6">
              <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium">Home</Link>
              <Link to="/products" className="text-gray-700 hover:text-blue-600 font-medium">Products</Link>
              <Link to="/about" className="text-gray-700 hover:text-blue-600 font-medium">About</Link>
              <Link to="/contact" className="text-gray-700 hover:text-blue-600 font-medium">Contact</Link>
              <Link to="/help" className="text-gray-700 hover:text-blue-600 font-medium">Help Center</Link>
              <Link to="/track-order" className="text-gray-700 hover:text-blue-600 font-medium">Order Tracking</Link>
            </div>
          </nav>
        </div>
      </div>

      {/* Main header */}
      <div className="py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex-1">
              <Link to="/" className="text-2xl font-bold text-blue-600">
                Flipkart Clone
              </Link>
            </div>

            {/* Search */}
            <div className="flex-1 max-w-md mx-4">
              <Search />
            </div>

            {/* User actions */}
            <div className="flex items-center gap-6">
              {user ? (
                <>
                  <div className="relative group">
                    <button className="flex items-center gap-2 text-gray-700 hover:text-blue-600">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      <span className="text-sm font-medium">{user.name}</span>
                    </button>
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10 hidden group-hover:block">
                      <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Profile</Link>
                      <Link to="/orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">My Orders</Link>
                      <Link to="/track-order" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Track Orders</Link>
                      {user.isAdmin && (
                        <Link to="/admin" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Admin Panel</Link>
                      )}
                    </div>
                  </div>

                  {/* Cart */}
                  <Link to="/cart" className="relative flex items-center gap-2 text-gray-700 hover:text-blue-600 px-3 py-2 rounded hover:bg-gray-100">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5H19M7 13l-1.1 5M7 13h10m0 0v8a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2z" />
                    </svg>
                    <span className="text-sm font-medium">Cart</span>
                    {cartCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                        {cartCount}
                      </span>
                    )}
                  </Link>

                  {/* Logout Button */}
                  <button 
                    onClick={logoutHandler}
                    className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded text-sm font-medium hover:bg-red-600 transition"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Logout
                  </button>
                </>
              ) : (
                <div className="flex items-center gap-4">
                  <Link to="/login" className="text-gray-700 hover:text-blue-600 text-sm font-medium">Login</Link>
                  <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-700">Register</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
