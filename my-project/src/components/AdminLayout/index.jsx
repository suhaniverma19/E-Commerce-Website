import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const AdminLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
  };

  const isActive = (path) => {
    return location.pathname === path ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100';
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-white shadow-lg transition-all duration-300 flex flex-col fixed h-screen`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between p-6 border-b">
          <h1 className={`font-bold text-xl ${sidebarOpen ? 'block' : 'hidden'}`}>
            Admin Panel
          </h1>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1 rounded hover:bg-gray-100 text-2xl"
          >
            {sidebarOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-4 space-y-2">
          <Link
            to="/admin"
            className={`flex items-center space-x-3 p-3 rounded transition ${isActive(
              '/admin'
            )}`}
          >
            <span className="text-xl">🏠</span>
            <span className={`${sidebarOpen ? 'block' : 'hidden'}`}>Dashboard</span>
          </Link>

          <Link
            to="/admin/products"
            className={`flex items-center space-x-3 p-3 rounded transition ${isActive(
              '/admin/products'
            )}`}
          >
            <span className="text-xl">📦</span>
            <span className={`${sidebarOpen ? 'block' : 'hidden'}`}>Products</span>
          </Link>

          <Link
            to="/admin/users"
            className={`flex items-center space-x-3 p-3 rounded transition ${isActive(
              '/admin/users'
            )}`}
          >
            <span className="text-xl">👥</span>
            <span className={`${sidebarOpen ? 'block' : 'hidden'}`}>Users</span>
          </Link>

          <Link
            to="/admin/orders"
            className={`flex items-center space-x-3 p-3 rounded transition ${isActive(
              '/admin/orders'
            )}`}
          >
            <span className="text-xl">🛒</span>
            <span className={`${sidebarOpen ? 'block' : 'hidden'}`}>Orders</span>
          </Link>
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t">
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 p-3 rounded bg-red-50 text-red-600 hover:bg-red-100 transition"
          >
            <span className="text-xl">🚪</span>
            <span className={`${sidebarOpen ? 'block' : 'hidden'}`}>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className={`${sidebarOpen ? 'ml-64' : 'ml-20'} flex-1 overflow-auto transition-all duration-300`}>
        {/* Content */}
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

export default AdminLayout;
