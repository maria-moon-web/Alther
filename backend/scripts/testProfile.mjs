import dotenv from 'dotenv';

dotenv.config({ path: './.env' });

const base = 'http://127.0.0.1:3000/api/v1/auth';
const creds = { email: 'testuser@cbtis258.edu.mx', password: 'Secret123' };

try {
  const loginRes = await fetch(`${base}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(creds)
  });
  const loginData = await loginRes.json();
  console.log('LOGIN status', loginRes.status, loginData);

  if (!loginRes.ok) process.exit(1);
  const token = loginData.token;

  const profileRes = await fetch(`${base}/profile`, {
    method: 'GET',
    headers: { 'Authorization': `Bearer ${token}` }
  });
  const profileData = await profileRes.json();
  console.log('PROFILE status', profileRes.status, profileData);
} catch (err) {
  console.error('ERROR', err.message);
  process.exit(1);
}
