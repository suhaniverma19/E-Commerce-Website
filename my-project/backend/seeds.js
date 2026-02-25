const mongoose = require('mongoose');
const User = require('./models/User');
const Product = require('./models/Product');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('MongoDB connected for seeding...');

    // Create admin user
    const adminExists = await User.findOne({ email: 'admin12@gmail.com' });

    if (!adminExists) {
      const admin = await User.create({
        name: 'Admin User',
        email: 'admin12@gmail.com',
        password: 'admin123',
        isAdmin: true,
      });
      console.log('✅ Admin user created successfully');
      console.log('Email: admin12@gmail.com');
      console.log('Password: admin123');
    } else {
      console.log('✅ Admin user already exists');
    }

    // Check if products exist
    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      console.log('📝 No products found. Products will be seeded from the register endpoint.');
    } else {
      console.log(`✅ Database already has ${productCount} products`);
    }

    console.log('✅ Database seeding completed!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  }
};

seedDatabase();
