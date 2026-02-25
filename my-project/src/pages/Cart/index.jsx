import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const userInfo = localStorage.getItem("userInfo");

      if (!userInfo) {
        setError("Please login to view your cart");
        setLoading(false);
        return;
      }

      const user = JSON.parse(userInfo);
      
      const { data } = await axios.get(
        "/api/cart",
        {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        }
      );

      setCartItems(data && Array.isArray(data) ? data : []);
      setError(null);
    } catch (err) {
      console.error("Error fetching cart:", err);
      setError("Failed to load cart. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const removeItem = async (id) => {
    try {
      const userInfo = localStorage.getItem("userInfo");
      if (!userInfo) {
        alert("Please login to remove items from cart");
        return;
      }

      const user = JSON.parse(userInfo);

      await axios.delete(
        `/api/cart/${id}`,
        {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        }
      );

      fetchCart();
    } catch (err) {
      console.error("Error removing item:", err);
      alert("Failed to remove item");
    }
  };

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (loading) {
    return (
      <div className="text-center mt-20">
        <div className="text-xl">Loading cart...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center mt-20">
        <div className="text-xl text-red-500 mb-4">{error}</div>
        <Link to="/login" className="text-blue-500 hover:underline">
          Login to view cart
        </Link>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="text-center mt-20">
        <div className="text-xl mb-4">Your cart is empty</div>
        <Link to="/products" className="text-blue-500 hover:underline">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map(item => (
              <div key={item._id} className="bg-white rounded-lg shadow p-6 flex gap-4">
                <img src={item.image} className="w-24 h-24 object-cover rounded" alt={item.name} />
                
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                  <p className="text-gray-600 mt-1">₹{item.price.toLocaleString()}</p>
                  <p className="text-sm text-gray-500 mt-2">Quantity: {item.quantity}</p>
                </div>

                <div className="text-right">
                  <p className="text-lg font-bold text-gray-900">₹{(item.price * item.quantity).toLocaleString()}</p>
                  <button
                    onClick={() => removeItem(item._id)}
                    className="text-red-500 hover:text-red-700 text-sm mt-4 font-medium"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Cart Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6 sticky top-4">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal:</span>
                  <span>₹{total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Shipping:</span>
                  <span>₹{(total > 999 ? 0 : 40).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Tax (10%):</span>
                  <span>₹{(total * 0.1).toLocaleString()}</span>
                </div>

                <div className="border-t pt-4 flex justify-between text-xl font-bold text-gray-900">
                  <span>Total:</span>
                  <span>₹{(total + (total > 999 ? 0 : 40) + total * 0.1).toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg mt-6 transition"
              >
                Proceed to Checkout
              </button>

              <Link
                to="/products"
                className="block text-center text-blue-600 hover:text-blue-700 mt-4 text-sm font-medium"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
