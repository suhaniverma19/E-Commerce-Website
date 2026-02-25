const mongoose = require("mongoose");

const cartSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    productId: String,
    name: String,
    price: Number,
    image: String,
    quantity: Number,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Cart", cartSchema);
