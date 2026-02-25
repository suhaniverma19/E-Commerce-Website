# Flipkart-Style E-commerce Website

A complete e-commerce website built with React, Node.js, Express, and MongoDB.

## Features

- User authentication (login & signup) using JWT
- Product listing with search and filters
- Product details page
- Shopping cart system
- Checkout and order placement
- User profile and order history
- Admin panel for managing products and orders

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)

## Installation

### Backend

1. Navigate to the backend directory:
```
bash
cd my-project/backend
```

2. Install dependencies:
```
bash
npm install
```

3. Create a `.env` file in the backend directory with the following variables:
```
env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

4. Start the backend server:
```
bash
npm start
```

For development with auto-restart:
```
bash
npm run dev
```

### Frontend

1. Navigate to the project directory:
```
bash
cd my-project
```

2. Install dependencies:
```
bash
npm install
```

3. Start the frontend development server:
```
bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

## Usage

1. Make sure MongoDB is running
2. Start the backend server (port 5000)
3. Start the frontend (port 5173)
4. Register a new user account
5. Login with the account
6. Browse products and add items to cart
7. Proceed to checkout

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register a new user
- POST `/api/auth/login` - Login user
- GET `/api/auth/profile` - Get user profile (protected)

### Products
- GET `/api/products` - Get all products
- GET `/api/products/:id` - Get product by ID

### Cart
- GET `/api/cart` - Get user cart (protected)
- POST `/api/cart` - Add item to cart (protected)
- DELETE `/api/cart/:id` - Remove item from cart (protected)

### Orders
- POST `/api/orders` - Place order (protected)
- GET `/api/orders` - Get user orders (protected)

## Project Structure

```
my-project/
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── server.js
│   └── package.json
├── src/
│   ├── components/
│   ├── pages/
│   ├── assets/
│   ├── App.jsx
│   └── main.jsx
├── public/
├── package.json
└── vite.config.js
```

## License

MIT
