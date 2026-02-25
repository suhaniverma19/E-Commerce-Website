const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(async () => {
  console.log('✅ MongoDB connected');
  
  // Check admin user
  const adminUser = await User.findOne({ email: 'admin12@gmail.com' });
  console.log('\n=== ADMIN USER CHECK ===');
  console.log('Found:', !!adminUser);
  if (adminUser) {
    console.log('ID:', adminUser._id);
    console.log('Email:', adminUser.email);
    console.log('Name:', adminUser.name);
    console.log('isAdmin:', adminUser.isAdmin);
    console.log('isAdmin type:', typeof adminUser.isAdmin);
    console.log('Full admin object:');
    console.log(JSON.stringify(adminUser, null, 2));
  }
  
  // Check all users
  const allUsers = await User.find({});
  console.log('\n=== ALL USERS ===');
  console.log('Total users:', allUsers.length);
  allUsers.forEach((user, i) => {
    console.log(`\nUser ${i + 1}:`);
    console.log('  Email:', user.email);
    console.log('  isAdmin:', user.isAdmin);
    console.log('  isAdmin type:', typeof user.isAdmin);
  });
  
  process.exit(0);
})
.catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
