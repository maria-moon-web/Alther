import dotenv from 'dotenv';

dotenv.config({ path: './.env' });

const base = 'http://127.0.0.1:3000/api/v1/auth';
const user = {
  username: 'testuser',
  email: 'testuser@cbtis258.edu.mx',
  password: 'Secret123',
  nombreCompleto: 'Test User'
};

try {
  const reg = await fetch(`${base}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(user)
  });
  const regData = await reg.json();
  console.log('REGISTER status', reg.status, regData);

  const login = await fetch(`${base}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: user.email, password: user.password })
  });
  const loginData = await login.json();
  console.log('LOGIN status', login.status, loginData);
} catch (err) {
  console.error('ERROR', err.message);
}
