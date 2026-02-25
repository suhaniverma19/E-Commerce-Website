import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Checkout = () => {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);
  const [userInfo, setUserInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  const [shippingAddress, setShippingAddress] = useState({
    address: "",
    city: "",
    postalCode: "",
    country: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentDone, setPaymentDone] = useState(false);

  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardHolderName: "",
  });

  // ✅ LOAD CART DATA
  useEffect(() => {
    const loadCart = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("userInfo"));

        if (!user || !user.token) {
          navigate("/login");
          return;
        }

        setUserInfo(user);

        const { data } = await axios.get(
          "/api/cart",
          {
            headers: { Authorization: `Bearer ${user.token}` },
          }
        );

        // ❗ IMPORTANT FIX: allow empty cart
        setCartItems(data || []);
        setLoading(false);

      } catch (err) {
        console.log(err);
        alert("Unable to load cart");
        setLoading(false);
      }
    };

    loadCart();
  }, [navigate]);

  const getTotalPrice = () =>
    cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const getTotalItems = () =>
    cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const validateAddress = () => {
    const { address, city, postalCode, country } = shippingAddress;
    return address && city && postalCode && country;
  };

  // ✅ PLACE ORDER
  const placeOrderHandler = async () => {
    if (cartItems.length === 0) {
      alert("Cart is empty");
      return;
    }

    if (!validateAddress()) {
      alert("Please fill shipping address");
      return;
    }

    if (paymentMethod === "Online Payment" && !paymentDone) {
      alert("Complete payment first");
      return;
    }

    try {
      setProcessing(true);

      const orderData = {
        orderItems: cartItems.map(item => ({
          product: item.productId,
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          image: item.image,
        })),
        shippingAddress,
        paymentMethod,
        itemsPrice: getTotalPrice(),
        taxPrice: getTotalPrice() * 0.1,
        shippingPrice: getTotalPrice() > 999 ? 0 : 40,
        totalPrice:
          getTotalPrice() * 1.1 +
          (getTotalPrice() > 999 ? 0 : 40),
      };

      const config = {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      };

      const { data } = await axios.post(
        "/api/orders",
        orderData,
        config
      );

      if (data && data._id) {
        // Order created successfully, now clear cart
        try {
          await axios.delete("/api/cart", config);
        } catch (cartError) {
          console.log("Cart clear warning (order already created):", cartError);
        }
        navigate(`/order-success/${data._id}`);
      } else {
        throw new Error('Invalid order response');
      }
    } catch (error) {
      console.log('Order error:', error.response?.data || error.message);
      alert(`Order failed: ${error.response?.data?.message || error.message}`);
    } finally {
      setProcessing(false);
    }
  };

  if (loading) return <h2 className="text-center mt-10">Loading...</h2>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>

      {/* ADDRESS */}
      <div className="mb-6">
        <h2 className="font-bold mb-2">Shipping Address</h2>

        {["address", "city", "postalCode", "country"].map((field) => (
          <input
            key={field}
            placeholder={field}
            className="border p-2 w-full mb-2"
            value={shippingAddress[field]}
            onChange={(e) =>
              setShippingAddress({
                ...shippingAddress,
                [field]: e.target.value,
              })
            }
          />
        ))}
      </div>

      {/* PAYMENT */}
      <div className="mb-6">
        <h2 className="font-bold mb-2">Payment Method</h2>

        <label className="mr-4">
          <input
            type="radio"
            checked={paymentMethod === "Cash on Delivery"}
            onChange={() => setPaymentMethod("Cash on Delivery")}
          />
          COD
        </label>

        <label>
          <input
            type="radio"
            checked={paymentMethod === "Online Payment"}
            onChange={() => {
              setPaymentMethod("Online Payment");
              setShowPaymentModal(true);
            }}
          />
          Online Payment
        </label>
      </div>

      {/* SUMMARY */}
      <div className="border p-4 rounded">
        {cartItems.length === 0 ? (
          <p className="text-red-500">Your cart is empty</p>
        ) : (
          cartItems.map((item) => (
            <div key={item._id} className="flex justify-between mb-2">
              <span>{item.name} x {item.quantity}</span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))
        )}

        <hr className="my-2" />

        <p>Total Items: {getTotalItems()}</p>

        <p className="font-bold text-lg">
          Total: ₹
          {(getTotalPrice() * 1.1 + (getTotalPrice() > 999 ? 0 : 40)).toFixed(2)}
        </p>

        <button
          onClick={placeOrderHandler}
          disabled={processing}
          className="bg-blue-600 text-white px-6 py-2 mt-4 rounded w-full"
        >
          {processing ? "Processing..." : "Place Order"}
        </button>
      </div>

      {/* PAYMENT MODAL */}
      {showPaymentModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white p-6 rounded w-80">
            <h2 className="font-bold mb-3">Card Details</h2>

            {["cardNumber","cardHolderName","expiryDate","cvv"].map(field => (
              <input
                key={field}
                placeholder={field}
                className="border p-2 w-full mb-2"
                onChange={(e)=>
                  setPaymentDetails({...paymentDetails,[field]:e.target.value})
                }
              />
            ))}

            <button
              className="bg-green-600 text-white px-4 py-2 w-full rounded"
              onClick={() => {
                if (
                  !paymentDetails.cardNumber ||
                  !paymentDetails.cardHolderName ||
                  !paymentDetails.expiryDate ||
                  !paymentDetails.cvv
                ) {
                  alert("Fill all details");
                  return;
                }

                setPaymentDone(true);
                setShowPaymentModal(false);
                alert("Payment Successful ✅");
              }}
            >
              Pay Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;
