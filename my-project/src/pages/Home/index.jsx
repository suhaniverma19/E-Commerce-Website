import React from "react";
import products from "../../assets/products.json";
import Footer from "../../components/Footer";

const categories = [
  "Mobiles",
  "Fashion",
  "Electronics",
  "Home",
  "Accessories",
  "Sports"
];

export default function Home() {
  const [visibleProducts, setVisibleProducts] = React.useState({});

  React.useEffect(() => {
    // Stagger animation on mount
    let delay = 0;
    products.forEach((product, index) => {
      setTimeout(() => {
        setVisibleProducts((prev) => ({
          ...prev,
          [product._id]: true,
        }));
      }, delay);
      delay += 50; // 50ms stagger between each product
    });
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen">
      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .product-card-animated {
          animation: slideUp 0.6s ease-out forwards;
          opacity: 0;
        }

        .product-card-animated:hover {
          transform: translateY(-8px) scale(1.02);
        }

        .price-tag {
          animation: scaleIn 0.8s ease-out forwards;
        }

        .discount-badge {
          animation: fadeIn 1s ease-out forwards;
          animation-delay: 0.2s;
        }
      `}</style>

      {/* Banner */}
      <img
        src="images/banner.jpg"
        className="w-full h-[260px] object-cover"
      />

      {/* Category Sections */}
      {categories.map((cat) => {
        const filtered = products.filter(
          (item) => item.category === cat
        );

        if (filtered.length === 0) return null;

        return (
          <div key={cat} className="mt-6 px-4">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Top Deals on {cat}
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {filtered.map((item, index) => (
                <div
                  key={item._id}
                  className="product-card-animated bg-white p-3 shadow hover:shadow-2xl transition-all duration-300 rounded-lg cursor-pointer transform"
                  style={{
                    animationDelay: `${index * 50}ms`,
                  }}
                >
                  {/* Image Container */}
                  <div className="relative overflow-hidden rounded-md bg-gray-50 h-40 flex items-center justify-center group">
                    <img
                      src={item.images && item.images[0] ? item.images[0] : '/images/placeholder.png'}
                      className="h-40 object-contain group-hover:scale-110 transition-transform duration-300"
                      onError={(e) => {e.target.src = '/images/placeholder.png'}}
                    />
                  </div>

                  {/* Product Name */}
                  <h3 className="text-sm mt-3 line-clamp-2 font-medium text-gray-800 hover:text-blue-600 transition">
                    {item.name}
                  </h3>

                  {/* Price Section */}
                  <div className="flex items-center gap-2 mt-2 price-tag">
                    <span className="font-bold text-lg text-gray-900">
                      ₹{item.price}
                    </span>
                    <span className="line-through text-gray-400 text-xs">
                      ₹{item.originalPrice}
                    </span>
                  </div>

                  {/* Discount Badge */}
                  <div className="discount-badge">
                    <p className="text-green-600 font-semibold text-sm bg-green-50 inline-block px-2 py-1 rounded">
                      {item.discount}% OFF
                    </p>
                  </div>

                  {/* Rating */}
                  <p className="text-xs text-gray-600 mt-2 flex items-center gap-1">
                    <span>⭐</span>
                    <span className="font-medium">{item.rating}</span>
                    <span className="text-gray-400">(Reviews)</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {/* Footer */}
      <Footer />
    </div>
  );
}
