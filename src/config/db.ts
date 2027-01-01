import { Pool } from 'pg';
import { env } from './env';

export const pool = new Pool({
  connectionString: env.DATABASE_URL,
  // Neon serves a certificate signed by a public CA, so normal verification
  // works. sslmode=require in the connection string turns SSL on.
  ssl: true,
});

export const connectDB = async (): Promise<void> => {
  const client = await pool.connect();
  try {
    await client.query('SELECT 1');
    console.log('Database connected');
  } finally {
    client.release();
  }
};
