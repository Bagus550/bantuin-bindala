import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const serverDirectory = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(serverDirectory, '.env') });

const dbHost = process.env.DB_HOST || '';
const isLoopbackHost = ['localhost', '127.0.0.1', '::1'].includes(dbHost.toLowerCase());
const sslEnabled = process.env.DB_SSL !== 'false';
const allowPublicKeyRetrieval = process.env.DB_ALLOW_PUBLIC_KEY_RETRIEVAL === 'true';

if (allowPublicKeyRetrieval && !isLoopbackHost) {
  throw new Error('DB_ALLOW_PUBLIC_KEY_RETRIEVAL hanya diizinkan untuk MySQL loopback lokal.');
}
if (allowPublicKeyRetrieval && sslEnabled) {
  throw new Error('Untuk pengambilan public key lokal, atur DB_SSL=false.');
}

const ssl = sslEnabled
  ? {
      rejectUnauthorized: true,
      ...(process.env.DB_SSL_CA_PATH
        ? {
            ca: fs.readFileSync(
              path.resolve(serverDirectory, process.env.DB_SSL_CA_PATH),
              'utf8',
            ),
          }
        : {}),
    }
  : undefined;

export const pool = mysql.createPool({
  host: dbHost,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  timezone: 'Z', // Simpan & baca waktu dalam UTC agar selisih timer konsisten
  ...(ssl ? { ssl } : {}),
  ...(allowPublicKeyRetrieval ? { allowPublicKeyRetrieval: true } : {}),
});