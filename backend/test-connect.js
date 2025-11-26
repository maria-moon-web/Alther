import dotenv from 'dotenv';
import connectDB from './config/db.js';

dotenv.config({ path: './.env' });

(async () => {
  try {
    await connectDB();
    console.log('CONEXION_OK');
    process.exit(0);
  } catch (err) {
    console.error('CONEXION_FALLIDA', err.message || err);
    process.exit(1);
  }
})();
