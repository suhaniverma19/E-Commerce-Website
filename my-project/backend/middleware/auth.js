const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = await User.findById(decoded.id).select("-password");
      
      console.log('Auth Debug - Protected route:', {
        userId: decoded.id,
        userEmail: req.user?.email,
        isAdmin: req.user?.isAdmin,
        user: req.user
      });

      next();
    } catch (error) {
      console.log(error);
      return res.status(401).json({ message: "Not authorized, token failed" });
    }
  }

  if (!token) {
    return res.status(401).json({ message: "No token" });
  }
};

// Admin middleware to check if user is admin
const admin = async (req, res, next) => {
  console.log('Admin check:', { 
    hasUser: !!req.user,
    isAdmin: req.user?.isAdmin,
    email: req.user?.email,
    type: typeof req.user?.isAdmin
  });
  
  if (req.user && req.user.isAdmin) {
    next();
  } else {
    return res.status(403).json({ message: "Not authorized as admin" });
  }
};

module.exports = { protect, admin };
