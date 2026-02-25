const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { protect, admin } = require('../middleware/auth');


// GET all products
router.get('/', async (req, res) => {
  try {

    const products = await Product.find();

    res.json(products);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


// GET single product
router.get('/:id', async (req, res) => {
  try {

    const product = await Product.findById(req.params.id);

    if (product) {
      res.json(product);
    } else {
      res.status(404).json({
        message: "Product not found"
      });
    }

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


// CREATE product
router.post('/', protect, admin, async (req, res) => {
  try {
    const { name, price, originalPrice, category, unit, discount, description, countInStock, images } = req.body;

    // Use request body if provided, otherwise use defaults
    const product = new Product({
      name: name || "Sample Product",
      price: price || 100,
      originalPrice: originalPrice || 120,
      images: images || ['/images/placeholder.png'],
      category: category || "Sample category",
      unit: unit || "piece",
      discount: discount || 0,
      description: description || "Sample description",
      countInStock: countInStock || 10,
    });

    const createdProduct = await product.save();

    res.status(201).json(createdProduct);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


// UPDATE product
router.put('/:id', protect, admin, async (req, res) => {
  try {

    const product = await Product.findById(req.params.id);

    if (product) {

      product.name = req.body.name || product.name;
      product.price = req.body.price || product.price;
      product.originalPrice = req.body.originalPrice || product.originalPrice;
      product.category = req.body.category || product.category;
      product.unit = req.body.unit || product.unit;
      product.discount = req.body.discount !== undefined ? req.body.discount : product.discount;
      product.description = req.body.description || product.description;
      product.countInStock = req.body.countInStock !== undefined ? req.body.countInStock : product.countInStock;
      if (req.body.images) {
        product.images = req.body.images;
      }

      const updatedProduct = await product.save();

      res.json(updatedProduct);

    } else {
      res.status(404).json({
        message: "Product not found"
      });
    }

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


// DELETE product
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "Product ID is required" });
    }

    const deletedProduct = await Product.findByIdAndDelete(id);

    if (deletedProduct) {
      res.json({ message: "Product removed successfully" });
    } else {
      res.status(404).json({ message: "Product not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


module.exports = router;
