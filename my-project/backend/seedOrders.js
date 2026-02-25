const mongoose = require('mongoose');
const Order = require('./models/Order');
const User = require('./models/User');
const Product = require('./models/Product');
require('dotenv').config();

const seedOrders = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Get or create the test user
    let user = await User.findOne({ email: 'tester@example.com' });
    
    if (!user) {
      console.log('📝 Creating test user for demo orders...');
      user = await User.create({
        name: 'E2E Tester',
        email: 'tester@example.com',
        password: 'password123',
        isAdmin: false,
      });
      console.log('✅ Test user created');
    }

    // Get first 3 products for orders
    const products = await Product.find().limit(3);
    
    if (products.length === 0) {
      console.log('❌ No products found. Run seed:products first!');
      process.exit(1);
    }

    // Delete existing orders for this user
    await Order.deleteMany({ user: user._id });
    console.log('Cleared existing orders for test user');

    // Create demo orders
    const demoOrders = [
      {
        user: user._id,
        orderItems: [
          {
            product: products[0]._id,
            name: products[0].name,
            quantity: 1,
            price: products[0].price,
            image: products[0].images[0] || '/images/default.jpeg',
          },
          {
            product: products[1]._id,
            name: products[1].name,
            quantity: 1,
            price: products[1].price,
            image: products[1].images[0] || '/images/default.jpeg',
          },
        ],
        shippingAddress: {
          address: '123 Main Street',
          city: 'Delhi',
          postalCode: '110001',
          country: 'India',
        },
        paymentMethod: 'Credit Card',
        totalPrice: products[0].price + products[1].price,
        taxPrice: 0,
        shippingPrice: 0,
        isPaid: true,
        paidAt: new Date(),
        status: 'Processing',
      },
      {
        user: user._id,
        orderItems: [
          {
            product: products[2]._id,
            name: products[2].name,
            quantity: 2,
            price: products[2].price,
            image: products[2].images[0] || '/images/default.jpeg',
          },
        ],
        shippingAddress: {
          address: '456 Oak Avenue',
          city: 'Mumbai',
          postalCode: '400001',
          country: 'India',
        },
        paymentMethod: 'Debit Card',
        totalPrice: products[2].price * 2,
        taxPrice: 0,
        shippingPrice: 0,
        isPaid: true,
        paidAt: new Date(),
        status: 'Pending',
      },
      {
        user: user._id,
        orderItems: [
          {
            product: products[0]._id,
            name: products[0].name,
            quantity: 3,
            price: products[0].price,
            image: products[0].images[0] || '/images/default.jpeg',
          },
          {
            product: products[2]._id,
            name: products[2].name,
            quantity: 1,
            price: products[2].price,
            image: products[2].images[0] || '/images/default.jpeg',
          },
        ],
        shippingAddress: {
          address: '789 Pine Road',
          city: 'Bangalore',
          postalCode: '560001',
          country: 'India',
        },
        paymentMethod: 'UPI',
        totalPrice: (products[0].price * 3) + products[2].price,
        taxPrice: 0,
        shippingPrice: 0,
        isPaid: false,
        status: 'Pending',
      },
    ];

    const result = await Order.insertMany(demoOrders);
    console.log(`✅ Successfully created ${result.length} demo orders!`);

    process.exit();
  } catch (error) {
    console.error('Error seeding orders:', error.message);
    process.exit(1);
  }
};

seedOrders();
