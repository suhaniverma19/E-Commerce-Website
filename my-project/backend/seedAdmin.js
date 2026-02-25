const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const seedAdminUser = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Check if admin user already exists
    const adminExists = await User.findOne({ email: 'admin12@gmail.com' });

    if (adminExists) {
      console.log('Admin user already exists');
      process.exit();
    }

    // Create admin user
    const adminUser = await User.create({
      name: 'Admin',
      email: 'admin12@gmail.com',
      password: 'admin123',
      isAdmin: true,
    });

    console.log('Admin user created successfully!');
    console.log('Email: admin12@gmail.com');
    console.log('Password: admin123');

    process.exit();
  } catch (error) {
    console.error('Error seeding admin user:', error.message);
    process.exit(1);
  }
};

seedAdminUser();
