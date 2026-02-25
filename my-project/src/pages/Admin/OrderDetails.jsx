import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import AdminLayout from '../../components/AdminLayout';

const OrderDetails = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
  const config = {
    headers: {
      Authorization: `Bearer ${userInfo.token}`,
      'Content-Type': 'application/json',
    },
  };

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`/api/admin/orders/${id}`, config);
        setOrder(res.data);
        setError('');
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch order');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  const getStatusBadge = (order) => {
    const status = order?.status || 'Pending';
    switch (status) {
      case 'Delivered':
        return 'bg-green-100 text-green-800';
      case 'Shipped':
        return 'bg-blue-100 text-blue-800';
      case 'Processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) return (
    <AdminLayout>
      <div className="p-6">Loading...</div>
    </AdminLayout>
  );

  if (error) return (
    <AdminLayout>
      <div className="p-6 text-red-600">{error}</div>
    </AdminLayout>
  );

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Order Details</h2>
          <Link to="/admin/orders" className="text-blue-600">← Back to orders</Link>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <p className="text-sm text-gray-600">Order ID</p>
              <p className="text-lg font-semibold text-gray-900">{order._id}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Customer</p>
              <p className="text-lg font-semibold text-gray-900">{order.user?.name || '—'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Email</p>
              <p className="text-lg font-semibold text-gray-900">{order.user?.email || '—'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Date</p>
              <p className="text-lg font-semibold text-gray-900">{new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
          </div>

          <div className="mb-6 pb-6 border-b">
            <h4 className="font-semibold text-gray-800 mb-2">Shipping Address</h4>
            <p className="text-gray-600">{order.shippingAddress?.address}</p>
            <p className="text-gray-600">{order.shippingAddress?.city}, {order.shippingAddress?.postalCode}</p>
            <p className="text-gray-600">{order.shippingAddress?.country}</p>
          </div>

          <div className="mb-6 pb-6 border-b">
            <h4 className="font-semibold text-gray-800 mb-3">Order Items</h4>
            <div className="space-y-3">
              {order.orderItems?.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center bg-gray-50 p-3 rounded">
                  <div>
                    <p className="font-medium text-gray-900">{item.name}</p>
                    <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                  </div>
                  <p className="font-semibold text-gray-900">₹{(item.price * item.quantity).toLocaleString()}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2 mb-6">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal:</span>
              <span>₹{(order.totalPrice - (order.shippingPrice || 0) - (order.taxPrice || 0)).toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Shipping:</span>
              <span>₹{(order.shippingPrice || 0).toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Tax:</span>
              <span>₹{(order.taxPrice || 0).toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-lg font-semibold text-gray-900 border-t pt-2">
              <span>Total:</span>
              <span>₹{(order.totalPrice || 0).toLocaleString()}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Payment Status</p>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${order.isPaid ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                {order.isPaid ? 'Paid' : 'Pending'}
              </span>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Order Status</p>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadge(order)}`}>
                {order.status || 'Pending'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default OrderDetails;
