import axios from 'axios';

const API = 'http://localhost:5000/api';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const run = async () => {
  try {
    console.log('1) Logging in as admin...');
    const adminLogin = await axios.post(`${API}/auth/login`, {
      email: 'admin12@gmail.com',
      password: 'admin123',
    });
    const adminToken = adminLogin.data.token;
    console.log(' -> Admin logged in');

    console.log('2) Creating a sample product as admin...');
    const created = await axios.post(
      `${API}/products`,
      {},
      { headers: { Authorization: `Bearer ${adminToken}` } }
    );
    const product = created.data;
    console.log(' -> Product created:', product._id);

    console.log('3) Registering a test user...');
    const timestamp = Date.now();
    const testEmail = `testuser+${timestamp}@example.com`;
    const reg = await axios.post(`${API}/auth/register`, {
      name: 'E2E Tester',
      email: testEmail,
      password: 'testpass',
    });
    const userToken = reg.data.token;
    console.log(' -> Registered user:', testEmail);

    console.log('4) Adding product to user cart...');
    await axios.post(
      `${API}/cart`,
      {
        productId: product._id,
        name: product.name,
        price: product.price,
        image: (product.images && product.images[0]) || '/images/placeholder.png',
        quantity: 1,
      },
      { headers: { Authorization: `Bearer ${userToken}` } }
    );
    console.log(' -> Added to cart');

    console.log('5) Creating order (checkout) as user...');
    // Get cart items
    const cartRes = await axios.get(`${API}/cart`, { headers: { Authorization: `Bearer ${userToken}` } });
    const cartItems = cartRes.data;
    if (!cartItems || cartItems.length === 0) {
      throw new Error('Cart is empty after adding item');
    }

    const itemsPrice = cartItems.reduce((s, it) => s + it.price * it.quantity, 0);
    const taxPrice = +(itemsPrice * 0.1).toFixed(2);
    const shippingPrice = itemsPrice > 999 ? 0 : 40;
    const totalPrice = +(itemsPrice + taxPrice + shippingPrice).toFixed(2);

    const orderBody = {
      orderItems: cartItems.map((it) => ({
        product: it.productId,
        name: it.name,
        quantity: it.quantity,
        price: it.price,
        image: it.image,
      })),
      shippingAddress: {
        address: '123 Test St',
        city: 'Testville',
        postalCode: '12345',
        country: 'Testland',
      },
      paymentMethod: 'Cash on Delivery',
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
    };

    const orderRes = await axios.post(`${API}/orders`, orderBody, { headers: { Authorization: `Bearer ${userToken}` } });
    const order = orderRes.data;
    console.log(' -> Order created:', order._id);

    console.log('6) Verifying order appears for admin...');
    // allow some time for DB writes
    await wait(500);
    const adminOrders = await axios.get(`${API}/admin/orders`, { headers: { Authorization: `Bearer ${adminToken}` } });
    const found = adminOrders.data.find((o) => o._id === order._id);
    if (found) {
      console.log(' -> Success: Order visible to admin');
    } else {
      console.log(' -> Warning: Order not found in admin list');
    }

    console.log('\nE2E test finished successfully');
  } catch (err) {
    console.error('E2E test failed:', err.response?.data || err.message);
    process.exitCode = 1;
  }
};

run();
