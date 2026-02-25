import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AdminLayout from '../../components/AdminLayout';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalSales: 0,
    recentOrders: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
      const config = {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      };

      const [usersRes, productsRes, ordersRes] = await Promise.all([
        axios.get('/api/admin/users', config).catch(() => ({ data: [] })),
        axios.get('/api/products', config).catch(() => ({ data: [] })),
        axios.get('/api/admin/orders', config).catch(() => ({ data: [] })),
      ]);

      // Calculate total sales from paid orders
      const orders = ordersRes.data || [];
      const totalSales = orders
        .filter(order => order.isPaid)
        .reduce((sum, order) => sum + (order.totalPrice || 0), 0);

      // Determine recent orders: prefer orders from last 7 days, otherwise latest orders
      const now = new Date();
      const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      const ordersSortedDesc = orders.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      let recent = ordersSortedDesc.filter(o => new Date(o.createdAt) >= sevenDaysAgo);
      if (recent.length < 5) {
        // include latest orders to fill up to 5
        const fill = ordersSortedDesc.filter(o => !recent.find(r => r._id === o._id));
        recent = recent.concat(fill).slice(0, 5);
      } else {
        recent = recent.slice(0, 5);
      }

      setStats({
        totalUsers: (usersRes.data || []).length,
        totalProducts: (productsRes.data || []).length,
        totalOrders: orders.length,
        totalSales: totalSales,
        recentOrders: recent,
      });

      setError('');
    } catch (err) {
      console.error('Dashboard error:', err);
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ icon, label, value, color }) => (
    <div className="bg-white rounded-lg shadow p-6 flex items-center space-x-4">
      <div className={`${color} p-4 rounded-lg text-white text-3xl`}>
        {icon}
      </div>
      <div>
        <p className="text-gray-600 text-sm">{label}</p>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
      </div>
    </div>
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-8 shadow-lg">
          <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
          <p className="text-blue-100">Welcome back! Here's your store overview.</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                icon="👥"
                label="Total Users"
                value={stats.totalUsers}
                color="bg-blue-500"
              />
              <StatCard
                icon="📦"
                label="Total Products"
                value={stats.totalProducts}
                color="bg-green-500"
              />
              <StatCard
                icon="🛒"
                label="Total Orders"
                value={stats.totalOrders}
                color="bg-purple-500"
              />
              <StatCard
                icon="💰"
                label="Total Sales"
                value={`₹${stats.totalSales.toLocaleString()}`}
                color="bg-orange-500"
              />
            </div>

            {/* Recent Orders */}
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b bg-gray-50">
                <h3 className="text-lg font-semibold text-gray-800">Recent Orders</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                        Order ID
                      </th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                        User
                      </th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                        Total Price
                      </th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.recentOrders.length > 0 ? (
                      stats.recentOrders.map((order) => (
                        <tr key={order._id} className="border-b hover:bg-gray-50">
                          <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                            {order._id.slice(0, 8)}...
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-900">
                            {order.user?.name || 'N/A'}
                          </td>
                          <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                            ₹{order.totalPrice?.toLocaleString() || 0}
                          </td>
                          <td className="px-6 py-4 text-sm">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                order.isPaid
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-yellow-100 text-yellow-800'
                              }`}
                            >
                              {order.isPaid ? 'Paid' : 'Pending'}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-600">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="px-6 py-4 text-center text-gray-600">
                          No orders found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
