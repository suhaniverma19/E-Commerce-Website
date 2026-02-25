import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`/api/products/${id}`);
        setProduct(data);
      } catch (error) {
        console.error('Error fetching product:', error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const [qty, setQty] = useState(1);
  const [imgIndex, setImgIndex] = useState(0);

  if (loading) {
    return (
      <div className="text-center mt-20 text-xl">
        Loading product...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center mt-20 text-xl">
        Product not found
      </div>
    );
  }

  // ✅ ADD TO CART (MongoDB)
  const addToCart = async () => {
    try {
      const userInfo = localStorage.getItem("userInfo");
      
      if (!userInfo) {
        alert("Please login to add items to cart");
        navigate("/login");
        return;
      }

      const user = JSON.parse(userInfo);
      
      const response = await axios.post(
        "/api/cart",
        {
          productId: product._id,
          name: product.name,
          price: product.price,
          image: Array.isArray(product.images) ? product.images[0] : product.images,
          quantity: qty,
        },
        {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        }
      );

      if (response.status === 201 || response.status === 200) {
        alert("Product added to cart ✅");
        navigate("/cart");
      }
    } catch (error) {
      console.log(error);
      if (error.response && error.response.status === 401) {
        alert("Session expired. Please login again.");
        navigate("/login");
      } else {
        alert("Failed to add to cart. Please try again.");
      }
    }
  };

  // ✅ BUY NOW FUNCTION
  const handleBuyNow = () => {
    navigate("/checkout", {
      state: {
        product,
        quantity: qty,
      },
    });
  };

  return (
    <div className="bg-gray-100 min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto bg-white p-6 rounded-lg shadow">
        <div className="grid md:grid-cols-2 gap-10">

          {/* Images */}
          <div>
            <img
              src={product.images[imgIndex]}
              alt={product.name}
              className="w-full h-96 object-contain rounded-lg"
            />

            <div className="flex gap-3 mt-4">
              {product.images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt=""
                  onClick={() => setImgIndex(i)}
                  className={`w-20 h-20 object-contain border rounded cursor-pointer ${
                    imgIndex === i
                      ? "border-blue-500"
                      : "border-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <h1 className="text-2xl font-semibold">
              {product.name}
            </h1>

            <p className="text-green-600 font-medium mt-1">
              ⭐ {product.rating} Rating
            </p>

            <div className="flex items-center gap-3 mt-4">
              <span className="text-3xl font-bold">
                ₹{product.price}
              </span>
              <span className="line-through text-gray-400">
                ₹{product.originalPrice}
              </span>
              <span className="text-green-600 font-semibold">
                {product.discount}% off
              </span>
            </div>

            <p className="mt-2 text-sm text-green-600 font-medium">
              In Stock ({product.stock})
            </p>

            {/* Quantity */}
            <div className="flex items-center gap-4 mt-6">
              <span className="font-medium">Quantity:</span>
              <div className="flex border rounded">
                <button
                  className="px-3"
                  onClick={() => setQty(Math.max(1, qty - 1))}
                >
                  -
                </button>
                <span className="px-4 py-1">{qty}</span>
                <button
                  className="px-3"
                  onClick={() => setQty(qty + 1)}
                >
                  +
                </button>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 mt-6">
              <button
                onClick={addToCart}
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded font-semibold"
              >
                Add to Cart
              </button>

              <button
                onClick={handleBuyNow}
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded font-semibold"
              >
                Buy Now
              </button>
            </div>

            {/* Details */}
            <div className="mt-8">
              <h3 className="font-semibold text-lg mb-2">
                Product Details
              </h3>

              <p className="text-gray-600">
                {product.description}
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
