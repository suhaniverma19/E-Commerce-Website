const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();
const fs = require('fs');
const path = require('path');

const seedProducts = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Read products from JSON file
    const jsonPath = path.join(__dirname, '..', 'src', 'assets', 'products.json');
    const productsData = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Transform JSON data to match Product schema
    const transformedProducts = productsData.map((p) => ({
      name: p.name,
      price: p.price,
      originalPrice: p.originalPrice || p.price,
      category: p.category,
      unit: p.unit || 'piece',
      discount: p.discount || 0,
      rating: p.rating || 0,
      description: p.description,
      countInStock: p.stock || p.countInStock || 10,
      images: Array.isArray(p.images) ? p.images : [p.images],
      isActive: true,
    }));

    // Insert products
    const result = await Product.insertMany(transformedProducts);

    console.log(`✅ Successfully seeded ${result.length} products!`);
    console.log('Products imported from JSON file.');

    process.exit();
  } catch (error) {
    console.error('Error seeding products:', error.message);
    process.exit(1);
  }
};

seedProducts();
