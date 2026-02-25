const http = require('http');

function request(method, path, body = null, token = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 5000,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json',
      }
    };
    if (token) options.headers.Authorization = `Bearer ${token}`;

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, body: JSON.parse(data) });
        } catch (e) {
          resolve({ status: res.statusCode, body: data });
        }
      });
    });
    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

(async () => {
  try {
    console.log('Logging in as admin...');
    const login = await request('POST', '/api/auth/login', { email: 'admin12@gmail.com', password: 'admin123' });
    if (login.status !== 200) return console.error('Login failed', login);
    const token = login.body.token;

    console.log('Fetching products...');
    const products = await request('GET', '/api/products');
    if (products.status !== 200) return console.error('Products fetch failed', products);
    const prodId = products.body[0]._id;
    console.log('Using product id', prodId);

    const orderData = {
      orderItems: [{ product: prodId, name: products.body[0].name, quantity: 1, price: products.body[0].price, image: products.body[0].images?.[0] || '' }],
      shippingAddress: { address: 'Test Address', city: 'City', postalCode: '00000', country: 'Country' },
      paymentMethod: 'Cash on Delivery',
      itemsPrice: products.body[0].price,
      taxPrice: 0,
      shippingPrice: 0,
      totalPrice: products.body[0].price,
    };

    console.log('Creating order...');
    const create = await request('POST', '/api/orders', orderData, token);
    console.log('Create status', create.status);
    console.log('Create body', create.body);

    console.log('Fetching myorders...');
    const myorders = await request('GET', '/api/orders/myorders', null, token);
    console.log('Myorders status', myorders.status);
    console.log('Myorders body length', Array.isArray(myorders.body) ? myorders.body.length : 'N/A');
    if (Array.isArray(myorders.body)) {
      console.log('First order:', myorders.body[0]);
    }
  } catch (err) {
    console.error(err);
  }
})();
