import React from 'react';
import Footer from '../../components/Footer';

const TrackOrder = () => {
  const [orderId, setOrderId] = React.useState('');
  const [orderData, setOrderData] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (!orderId.trim()) {
      setError('Please enter an Order ID');
      return;
    }

    setLoading(true);
    setError('');
    
    // Simulated order tracking - in real app, fetch from API
    setTimeout(() => {
      const mockOrder = {
        _id: orderId,
        orderDate: '2026-02-15',
        totalPrice: 5999,
        status: 'In Transit',
        items: [
          { name: 'iPhone 14', quantity: 1, price: 59999 },
        ],
        shippingAddress: '123 Main Street, Delhi 110001',
        estimatedDelivery: '2026-02-24',
        trackingNumber: 'TRK-' + orderId.slice(0, 8).toUpperCase(),
      };

      setOrderData(mockOrder);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Track Your Order</h1>
          <p className="text-gray-600 text-lg">Enter your Order ID to track your shipment</p>
        </div>

        {/* Search Form */}
        <div className="bg-white rounded-lg shadow p-8 mb-8">
          <form onSubmit={handleSearch} className="flex gap-4">
            <input
              type="text"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="Enter Order ID (e.g., 123abc456def)"
              className="flex-1 border-2 border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
            >
              {loading ? 'Searching...' : 'Track Order'}
            </button>
          </form>

          {error && (
            <div className="mt-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}
        </div>

        {/* Order Details */}
        {orderData && (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            {/* Order Summary */}
            <div className="px-8 py-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Order Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-gray-600 text-sm">Order ID</p>
                  <p className="font-semibold text-gray-800">{orderData._id.slice(0, 12)}...</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Order Date</p>
                  <p className="font-semibold text-gray-800">{new Date(orderData.orderDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Total Amount</p>
                  <p className="font-semibold text-gray-800">₹{orderData.totalPrice.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Status</p>
                  <p className="font-semibold text-blue-600">{orderData.status}</p>
                </div>
              </div>
            </div>

            {/* Tracking Timeline */}
            <div className="px-8 py-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800 mb-6">Tracking Status</h3>
              <div className="space-y-4">
                {[
                  { status: 'Order Placed', date: orderData.orderDate, completed: true },
                  { status: 'Confirmed', date: '2026-02-16', completed: true },
                  { status: 'Processing', date: '2026-02-17', completed: true },
                  { status: 'In Transit', date: '2026-02-19', completed: true },
                  { status: 'Out for Delivery', date: '2026-02-24', completed: false },
                  { status: 'Delivered', date: '2026-02-24', completed: false },
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                      item.completed ? 'bg-green-500' : 'bg-gray-300'
                    }`}>
                      {item.completed ? '✓' : index + 1}
                    </div>
                    <div className="flex-1">
                      <p className={`font-semibold ${item.completed ? 'text-gray-800' : 'text-gray-600'}`}>
                        {item.status}
                      </p>
                      <p className="text-sm text-gray-500">{item.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Details */}
            <div className="px-8 py-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Shipping Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-gray-600 text-sm mb-1">Tracking Number</p>
                  <p className="font-semibold text-gray-800">{orderData.trackingNumber}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm mb-1">Estimated Delivery</p>
                  <p className="font-semibold text-gray-800">{new Date(orderData.estimatedDelivery).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-gray-600 text-sm mb-1">Delivery Address</p>
                <p className="text-gray-800">{orderData.shippingAddress}</p>
              </div>
            </div>

            {/* Order Items */}
            <div className="px-8 py-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Order Items</h3>
              <div className="space-y-3">
                {orderData.items.map((item, index) => (
                  <div key={index} className="flex justify-between items-center pb-3 border-b border-gray-200 last:border-b-0">
                    <div>
                      <p className="font-medium text-gray-800">{item.name}</p>
                      <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                    </div>
                    <p className="font-semibold text-gray-800">₹{item.price.toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Help Section */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="font-semibold text-gray-800 mb-2">Need help with your order?</h3>
          <p className="text-gray-600 mb-4">
            If you have any questions about your order, check our help center or contact our support team.
          </p>
          <div className="flex gap-4">
            <a href="/help" className="text-blue-600 hover:text-blue-800 font-semibold">
              Help Center →
            </a>
            <a href="/contact" className="text-blue-600 hover:text-blue-800 font-semibold">
              Contact Support →
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default TrackOrder;
