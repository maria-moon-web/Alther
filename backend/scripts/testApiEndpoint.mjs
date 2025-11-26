import axios from 'axios';

const backendURL = 'http://localhost:3000';

try {
  const res = await axios.get(`${backendURL}/api/test`);
  console.log('✓ Respuesta del backend:');
  console.log(JSON.stringify(res.data, null, 2));
} catch (err) {
  console.error('✗ Error:', err.message);
  process.exit(1);
}
