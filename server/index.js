import fs from 'node:fs';
import path from 'node:path';
import { randomInt } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';
import jwt from 'jsonwebtoken';
import { initializeApp, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { pool } from './db.js';
import { requireAuth } from './middleware/auth.js';
import adminRouter from './routes/admin.js';

const serverDirectory = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(serverDirectory, '.env') });

const app = express();

if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET wajib diatur di server/.env.');
}
if (!process.env.FIREBASE_SERVICE_ACCOUNT_PATH) {
  throw new Error('FIREBASE_SERVICE_ACCOUNT_PATH wajib diatur di server/.env.');
}
if (!process.env.STATIC_QRIS_IMAGE_URL) {
  throw new Error('STATIC_QRIS_IMAGE_URL wajib diatur di server/.env.');
}

const serviceAccountPath = path.resolve(serverDirectory, process.env.FIREBASE_SERVICE_ACCOUNT_PATH);
const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'));

initializeApp({
  credential: cert(serviceAccount),
});

const DISPLAY_SECONDS = Number(process.env.QRIS_DISPLAY_SECONDS || 60);
const COOLDOWN_SECONDS = Number(process.env.QRIS_COOLDOWN_SECONDS || 120);

const allowedOrigins = (process.env.ALLOWED_ORIGIN || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

function isLocalDevelopmentOrigin(origin) {
  if (process.env.NODE_ENV === 'production') {
    return false;
  }

  try {
    const url = new URL(origin);
    return (
      url.protocol === 'http:' &&
      ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
    );
  } catch {
    return false;
  }
}

app.use(
  cors({
    origin(origin, callback) {
      if (
        !origin ||
        allowedOrigins.length === 0 ||
        allowedOrigins.includes(origin) ||
        isLocalDevelopmentOrigin(origin)
      ) {
        return callback(null, true);
      }
      return callback(new Error('Origin tidak diizinkan oleh CORS'));
    },
    credentials: true,
  })
);
app.use(express.json());
app.use('/api/admin', adminRouter);

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

const qrisLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  message: { message: 'Terlalu banyak permintaan QRIS, coba beberapa saat lagi.' },
});

function generateOrderCode() {
  const random = randomInt(1000, 10000);
  return `BND-${Date.now().toString().slice(-6)}-${random}`;
}

function computeQrisTiming(order) {
  const now = Date.now();
  const expiresMs = order.qris_expires_at ? new Date(order.qris_expires_at).getTime() : 0;
  const cooldownMs = order.qris_cooldown_until ? new Date(order.qris_cooldown_until).getTime() : 0;

  if (expiresMs > now) {
    return {
      state: 'ACTIVE',
      remainingSeconds: Math.ceil((expiresMs - now) / 1000),
      cooldownRemainingSeconds: 0,
      expiresAt: new Date(expiresMs).toISOString(),
      cooldownUntil: cooldownMs ? new Date(cooldownMs).toISOString() : null,
    };
  }

  if (cooldownMs > now) {
    return {
      state: 'COOLDOWN',
      remainingSeconds: 0,
      cooldownRemainingSeconds: Math.ceil((cooldownMs - now) / 1000),
      expiresAt: null,
      cooldownUntil: new Date(cooldownMs).toISOString(),
    };
  }

  return {
    state: 'READY',
    remainingSeconds: 0,
    cooldownRemainingSeconds: 0,
    expiresAt: null,
    cooldownUntil: null,
  };
}

// 1. LOGIN GOOGLE VIA FIREBASE ID TOKEN
app.post(
  '/api/auth/google',
  asyncHandler(async (req, res) => {
    const { idToken } = req.body;
    if (!idToken) {
      return res.status(400).json({ message: 'Firebase ID token tidak ditemukan.' });
    }

    const decoded = await getAuth().verifyIdToken(idToken);
    const { uid, email, name, picture } = decoded;

    if (!uid || !email) {
      return res.status(401).json({ message: 'Token Firebase tidak valid.' });
    }

    const displayName = name || email.split('@')[0];
    const avatarUrl = picture || null;

    await pool.execute(
      `INSERT INTO users (google_sub, email, name, avatar_url)
       VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         email = VALUES(email),
         name = VALUES(name),
         avatar_url = VALUES(avatar_url)`,
      [uid, email, displayName, avatarUrl]
    );

    const [rows] = await pool.execute(
      'SELECT id, google_sub, email, name, avatar_url FROM users WHERE google_sub = ?',
      [uid]
    );
    const user = rows[0];

    const token = jwt.sign(
      {
        id: user.id,
        googleSub: user.google_sub,
        email: user.email,
        name: user.name,
        avatarUrl: user.avatar_url,
      },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({ token, user });
  })
);

// 2. CEK PROFIL USER AKTIF
app.get(
  '/api/auth/me',
  requireAuth,
  asyncHandler(async (req, res) => {
    const [rows] = await pool.execute(
      'SELECT id, google_sub, email, name, avatar_url, created_at FROM users WHERE id = ?',
      [req.user.id]
    );
    if (!rows.length) {
      return res.status(404).json({ message: 'User tidak ditemukan.' });
    }
    res.json({ user: rows[0] });
  })
);

// 3. DASHBOARD: AMBIL RINGKASAN & RIWAYAT PESANAN USER
app.get(
  '/api/orders',
  requireAuth,
  asyncHandler(async (req, res) => {
    const { status } = req.query;
    const validStatuses = [
      'PENDING_PAYMENT',
      'QRIS_EXPIRED',
      'WAITING_VERIFICATION',
      'IN_PROGRESS',
      'COMPLETED',
      'CANCELLED',
    ];
    if (status && status !== 'ALL' && !validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Filter status tidak valid.' });
    }

    const [orders] = await pool.execute(
      'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.id]
    );

    const formatted = [];
    for (const order of orders) {
      const timing = computeQrisTiming(order);
      let currentStatus = order.status;

      if (currentStatus === 'PENDING_PAYMENT' && timing.state !== 'ACTIVE' && order.qris_expires_at) {
        currentStatus = 'QRIS_EXPIRED';
        await pool.execute('UPDATE orders SET status = ? WHERE id = ?', ['QRIS_EXPIRED', order.id]);
      }

      formatted.push({
        ...order,
        status: currentStatus,
        qrisTiming: timing,
      });
    }

    const summary = {
      total: formatted.length,
      active: formatted.filter((o) =>
        ['PENDING_PAYMENT', 'QRIS_EXPIRED', 'WAITING_VERIFICATION', 'IN_PROGRESS'].includes(o.status)
      ).length,
      completed: formatted.filter((o) => o.status === 'COMPLETED').length,
    };

    res.json({
      summary,
      orders: status && status !== 'ALL'
        ? formatted.filter((order) => order.status === status)
        : formatted,
    });
  })
);

// 4. BUAT PESANAN BARU + SESI QRIS 60 DETIK
app.post(
  '/api/orders',
  requireAuth,
  qrisLimiter,
  asyncHandler(async (req, res) => {
    const { serviceName, packageName = null, notes = null, amount } = req.body;
    const numericAmount = Number(amount);

    if (!serviceName || !Number.isFinite(numericAmount) || numericAmount <= 0) {
      return res.status(400).json({ message: 'Data pesanan atau nominal tidak valid.' });
    }

    const orderCode = generateOrderCode();
    const [result] = await pool.execute(
      `INSERT INTO orders
        (order_code, user_id, service_name, package_name, notes, amount, status, qris_expires_at, qris_cooldown_until)
       VALUES (?, ?, ?, ?, ?, ?, 'PENDING_PAYMENT', NULL, NULL)`,
      [orderCode, req.user.id, serviceName, packageName, notes, numericAmount]
    );

    const orderId = result.insertId;

    res.status(201).json({
      order: {
        id: orderId,
        order_code: orderCode,
        service_name: serviceName,
        package_name: packageName,
        amount: numericAmount,
        status: 'PENDING_PAYMENT',
      },
    });
  })
);

// 5. TAMPILKAN ULANG QRIS (CEK COOLDOWN 2 MENIT)
app.post(
  '/api/orders/:orderCode/qris-session',
  requireAuth,
  qrisLimiter,
  asyncHandler(async (req, res) => {
    const { orderCode } = req.params;

    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();
      const [rows] = await connection.execute(
        'SELECT * FROM orders WHERE order_code = ? AND user_id = ? FOR UPDATE',
        [orderCode, req.user.id]
      );

      if (!rows.length) {
        await connection.rollback();
        return res.status(404).json({ message: 'Pesanan tidak ditemukan.' });
      }

      const order = rows[0];
      if (!['PENDING_PAYMENT', 'QRIS_EXPIRED'].includes(order.status)) {
        await connection.rollback();
        return res.status(400).json({ message: 'Pesanan ini tidak memerlukan pembayaran QRIS lagi.' });
      }

      const timing = computeQrisTiming(order);
      if (timing.state === 'ACTIVE') {
        await connection.commit();
        return res.json({
          order,
          qris: {
            imageUrl: process.env.STATIC_QRIS_IMAGE_URL,
            remainingSeconds: timing.remainingSeconds,
            expiresAt: timing.expiresAt,
            cooldownUntil: timing.cooldownUntil,
          },
        });
      }

      if (timing.state === 'COOLDOWN') {
        if (order.status === 'PENDING_PAYMENT') {
          await connection.execute(
            "UPDATE orders SET status = 'QRIS_EXPIRED' WHERE id = ?",
            [order.id]
          );
        }
        await connection.commit();
        return res.status(429).json({
          message: `QRIS sebelumnya sudah overtime. Tunggu ${timing.cooldownRemainingSeconds} detik lagi untuk menampilkan ulang.`,
          cooldownRemainingSeconds: timing.cooldownRemainingSeconds,
          cooldownUntil: timing.cooldownUntil,
        });
      }

      const now = new Date();
      const expiresAt = new Date(now.getTime() + DISPLAY_SECONDS * 1000);
      const cooldownUntil = new Date(expiresAt.getTime() + COOLDOWN_SECONDS * 1000);

      await connection.execute(
        `UPDATE orders
         SET status = 'PENDING_PAYMENT', qris_expires_at = ?, qris_cooldown_until = ?
         WHERE id = ?`,
        [expiresAt, cooldownUntil, order.id]
      );
      await connection.execute(
        `INSERT INTO qris_sessions (order_id, user_id, shown_at, expires_at, cooldown_until, ip_address)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [order.id, req.user.id, now, expiresAt, cooldownUntil, req.ip]
      );
      await connection.commit();

      res.json({
        order: { ...order, status: 'PENDING_PAYMENT' },
        qris: {
          imageUrl: process.env.STATIC_QRIS_IMAGE_URL,
          remainingSeconds: DISPLAY_SECONDS,
          expiresAt: expiresAt.toISOString(),
          cooldownUntil: cooldownUntil.toISOString(),
        },
      });
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  })
);

// 6. KONFIRMASI USER SUDAH BAYAR
app.post(
  '/api/orders/:orderCode/confirm-payment',
  requireAuth,
  asyncHandler(async (req, res) => {
    const { orderCode } = req.params;

    const [rows] = await pool.execute(
      'SELECT * FROM orders WHERE order_code = ? AND user_id = ?',
      [orderCode, req.user.id]
    );

    if (!rows.length) {
      return res.status(404).json({ message: 'Pesanan tidak ditemukan.' });
    }

    const order = rows[0];
    if (!['PENDING_PAYMENT', 'QRIS_EXPIRED'].includes(order.status)) {
      return res.status(400).json({ message: 'Status pesanan sudah diperbarui sebelumnya.' });
    }

    await pool.execute(
      `UPDATE orders
       SET status = 'WAITING_VERIFICATION',
           payment_confirmed_at = ?,
           qris_expires_at = NULL,
           qris_cooldown_until = NULL
       WHERE id = ?`,
      [new Date(), order.id]
    );

    res.json({ message: 'Konfirmasi pembayaran diterima. Admin akan memverifikasi mutasi QRIS kamu.' });
  })
);

// Error handler terpusat
app.use((err, req, res, next) => {
  console.error('Server Error:', err);
  if (err.message?.includes('CORS')) {
    return res.status(403).json({ message: err.message });
  }
  if (err.code === 'ECONNREFUSED' || err.code === 'ETIMEDOUT') {
    return res.status(503).json({
      message: 'MySQL tidak dapat dijangkau. Jalankan server MySQL dan periksa DB_HOST/DB_PORT di server/.env.',
    });
  }
  if (err.code === 'ER_ACCESS_DENIED_ERROR') {
    return res.status(503).json({
      message: 'Akses MySQL ditolak. Periksa DB_USER dan DB_PASSWORD di server/.env.',
    });
  }
  if (err.code === 'ER_BAD_DB_ERROR') {
    return res.status(503).json({
      message: 'Database belum tersedia. Buat database sesuai DB_NAME di server/.env.',
    });
  }
  if (err.code === 'ER_NO_SUCH_TABLE') {
    return res.status(503).json({
      message: 'Tabel aplikasi belum dibuat. Jalankan server/schema.sql pada database yang dikonfigurasi.',
    });
  }
  if (
    ['HANDSHAKE_SSL_ERROR', 'CERT_HAS_EXPIRED', 'ERR_TLS_CERT_ALTNAME_INVALID', 'SELF_SIGNED_CERT_IN_CHAIN', 'UNABLE_TO_VERIFY_LEAF_SIGNATURE'].includes(err.code)
  ) {
    return res.status(503).json({
      message: 'Sertifikat TLS MySQL tidak dapat diverifikasi. Atur DB_SSL_CA_PATH ke CA certificate dari penyedia database.',
    });
  }
  const statusCode = err.code?.startsWith?.('auth/') ? 401 : 500;
  res.status(statusCode).json({
    message: statusCode === 401 ? 'Token autentikasi Firebase tidak valid.' : 'Terjadi kesalahan internal server.',
  });
});

app.listen(process.env.PORT || 4000, () => {
  console.log(`Server berjalan di port ${process.env.PORT || 4000}`);
});