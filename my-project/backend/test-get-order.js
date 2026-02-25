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
    const login = await request('POST', '/api/auth/login', { email: 'admin12@gmail.com', password: 'admin123' });
    if (login.status !== 200) return console.error('Login failed', login);
    const token = login.body.token;
    console.log('Logged in, token present:', !!token);

    // get orders list
    const orders = await request('GET', '/api/admin/orders', null, token);
    if (orders.status !== 200) return console.error('Fetch orders failed', orders);
    const first = orders.body[0];
    console.log('First order id:', first._id);

    const single = await request('GET', `/api/admin/orders/${first._id}`, null, token);
    console.log('Single order status:', single.status);
    console.log('Single order body:', single.body);
  } catch (err) {
    console.error(err);
  }
})();
