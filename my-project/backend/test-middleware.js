const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(async () => {
  console.log('✅ MongoDB connected\n');
  
  // Get admin user
  const admin = await User.findOne({ email: 'admin12@gmail.com' });
  console.log('=== ADMIN USER ===');
  console.log('isAdmin in database:', admin.isAdmin);
  console.log('Type:', typeof admin.isAdmin);
  
  // Create a JWT token like login would
  const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
  console.log('\n=== TOKEN CREATED ===');
  console.log('Token:', token.substring(0, 50) + '...');
  
  // Simulate protect middleware
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const req_user = await User.findById(decoded.id).select("-password");
  
  console.log('\n=== AFTER PROTECT MIDDLEWARE ===');
  console.log('req.user found:', !!req_user);
  console.log('req.user._id:', req_user._id);
  console.log('req.user.email:', req_user.email);
  console.log('req.user.isAdmin:', req_user.isAdmin);
  console.log('req.user.isAdmin type:', typeof req_user.isAdmin);
  console.log('req.user.isAdmin === true:', req_user.isAdmin === true);
  console.log('req.user.isAdmin == true:', req_user.isAdmin == true);
  
  // Check if admin middleware would pass
  console.log('\n=== ADMIN MIDDLEWARE CHECK ===');
  if (req_user && req_user.isAdmin) {
    console.log('✅ WOULD PASS - Admin access granted');
  } else {
    console.log('❌ WOULD FAIL - Not authorized as admin');
    console.log('  req.user:', !!req_user);
    console.log('  req.user.isAdmin:', req_user?.isAdmin);
  }
  
  process.exit(0);
})
.catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
