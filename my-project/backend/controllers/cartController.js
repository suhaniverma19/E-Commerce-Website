const Cart = require("../models/Cart");

// ADD TO CART
exports.addToCart = async (req, res) => {
  try {
    const { productId, name, price, image, quantity } = req.body;

    let item = await Cart.findOne({
      user: req.user._id,
      productId,
    });

    if (item) {
      item.quantity += quantity;
      await item.save();
    } else {
      item = new Cart({
        user: req.user._id,
        productId,
        name,
        price,
        image,
        quantity,
      });
      await item.save();
    }

    res.status(201).json(item);

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Cart error" });
  }
};

// GET CART
exports.getCartItems = async (req, res) => {
  const items = await Cart.find({ user: req.user._id });
  res.json(items);
};
