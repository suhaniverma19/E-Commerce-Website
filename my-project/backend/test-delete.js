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
  console.log('=== TESTING ADMIN DELETE FLOW ===\n');
  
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
  console.log('   Token:', token.substring(0, 40) + '...');
  
  // Step 2: Get admin users list
  console.log('\nStep 2: Get users list...');
  const usersRes = await request('GET', '/api/admin/users', null, token);
  
  if (usersRes.status !== 200) {
    console.error('❌ Get users failed:', usersRes.status, usersRes.body);
  } else {
    console.log('✅ Get users successful');
    console.log('   Total users:', usersRes.body.length);
  }
  
  // Step 3: Delete a regular user
  console.log('\nStep 3: Delete a user (divya11@gmail.com)...');
  const userToDelete = '6988d9f54f24777881c1c623'; // divya11@gmail.com
  const deleteRes = await request('DELETE', `/api/admin/users/${userToDelete}`, null, token);
  
  console.log('Status:', deleteRes.status);
  console.log('Response:', deleteRes.body);
  
  if (deleteRes.status === 200) {
    console.log('✅ Delete successful');
  } else {
    console.log('❌ Delete failed');
  }
  
  process.exit(0);
}

test().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
