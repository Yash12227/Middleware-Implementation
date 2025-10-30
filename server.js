const express = require('express');
const app = express();

// ==============================
// 1️⃣ Logging Middleware
// ==============================
const loggerMiddleware = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next(); // Pass control to next middleware or route
};

// Apply logger globally to all routes
app.use(loggerMiddleware);

// ==============================
// 2️⃣ Bearer Token Authentication Middleware
// ==============================
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers['authorization'];

  // Check if Authorization header exists
  if (!authHeader) {
    return res.status(401).json({ success: false, message: 'Missing Authorization header' });
  }

  // Format: "Bearer mysecrettoken"
  const token = authHeader.split(' ')[1];

  if (token !== 'mysecrettoken') {
    return res.status(403).json({ success: false, message: 'Invalid or missing token' });
  }

  // Token valid → proceed
  next();
};

// ==============================
// 3️⃣ Routes
// ==============================

// Public route
app.get('/public', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to the public route — no authentication required.'
  });
});

// Protected route
app.get('/protected', authMiddleware, (req, res) => {
  res.json({
    success: true,
    message: 'Access granted to the protected route. Valid token provided!'
  });
});

// ==============================
// 4️⃣ Start the server
// ==============================
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
