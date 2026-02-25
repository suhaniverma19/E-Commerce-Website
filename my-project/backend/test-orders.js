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
    
    if (token) {
      options.headers.Authorization = `Bearer ${token}`;
    }
    
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          resolve({
            status: res.statusCode,
            body: JSON.parse(data),
            headers: res.headers
          });
        } catch (e) {
          resolve({
            status: res.statusCode,
            body: data,
            headers: res.headers
          });
        }
      });
    });
    
    req.on('error', reject);
    
    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

async function test() {
  console.log('=== TESTING ORDERS ENDPOINT ===\n');
  
  // Step 1: Login as admin
  console.log('Step 1: Login as admin12@gmail.com...');
  const loginRes = await request('POST', '/api/auth/login', {
    email: 'admin12@gmail.com',
    password: 'admin123'
  });
  
  if (loginRes.status !== 200) {
    console.error('❌ Login failed:', loginRes.body);
    process.exit(1);
  }
  
  const { token, isAdmin } = loginRes.body;
  console.log('✅ Login successful');
  console.log('   isAdmin in response:', isAdmin);
  
  // Step 2: Get admin orders list
  console.log('\nStep 2: Get /api/admin/orders...');
  const ordersRes = await request('GET', '/api/admin/orders', null, token);
  
  console.log('Status:', ordersRes.status);
  if (ordersRes.status === 200) {
    console.log('✅ Orders fetch successful');
    console.log('   Total orders:', Array.isArray(ordersRes.body) ? ordersRes.body.length : 'ERROR');
    console.log('   Orders:', ordersRes.body);
  } else {
    console.log('❌ Orders fetch failed');
    console.log('   Response:', ordersRes.body);
  }
  
  process.exit(0);
}

test().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
