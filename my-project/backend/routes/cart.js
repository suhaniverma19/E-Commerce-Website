const express = require('express');

const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const { protect } = require('../middleware/auth');

const router = express.Router();

// ➜ ADD TO CART
router.post("/", protect, async (req, res) => {
  try {
    const { productId, name, price, image, quantity } = req.body;

    const userId = req.user._id;

    // check if item already exists
    const existingItem = await Cart.findOne({
      user: userId,
      productId,
    });

    if (existingItem) {
      existingItem.quantity += quantity;
      await existingItem.save();
      return res.json(existingItem);
    }

    const cartItem = await Cart.create({
      user: userId,
      productId,
      name,
      price,
      image,
      quantity,
    });

    res.status(201).json(cartItem);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Cart Error" });
  }
});


// ➜ GET USER CART
router.get("/", protect, async (req, res) => {
  try {
    const cart = await Cart.find({ user: req.user._id });
    res.json(cart || []);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to fetch cart" });
  }
});


// ➜ REMOVE ITEM
router.delete("/:id", protect, async (req, res) => {
  try {
    await Cart.findByIdAndDelete(req.params.id);
    res.json({ message: "Item removed" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to remove item" });
  }
});


// ➜ CLEAR CART
router.delete("/", protect, async (req, res) => {
  try {
    await Cart.deleteMany({ user: req.user._id });
    res.json({ message: "Cart cleared" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to clear cart" });
  }
});

module.exports = router;
