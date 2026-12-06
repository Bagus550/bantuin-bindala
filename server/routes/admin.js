import { createHash, timingSafeEqual } from 'node:crypto';
import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import jwt from 'jsonwebtoken';
import { pool } from '../db.js';
import { requireAdmin } from '../middleware/adminAuth.js';

const router = Router();
const validStatuses = [
  'PENDING_PAYMENT',
  'QRIS_EXPIRED',
  'WAITING_VERIFICATION',
  'IN_PROGRESS',
  'COMPLETED',
  'CANCELLED',
];

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { message: 'Terlalu banyak percobaan login admin. Coba lagi nanti.' },
});

function matchesSecret(input, expected) {
  const inputHash = createHash('sha256').update(input).digest();
  const expectedHash = createHash('sha256').update(expected).digest();
  return timingSafeEqual(inputHash, expectedHash);
}

router.post('/login', loginLimiter, (req, res) => {
  const { ADMIN_USERNAME, ADMIN_PASSWORD, JWT_SECRET } = process.env;
  if (!ADMIN_USERNAME || !ADMIN_PASSWORD || !JWT_SECRET) {
    return res.status(503).json({
      message: 'Atur ADMIN_USERNAME dan ADMIN_PASSWORD di server/.env sebelum login admin.',
    });
  }

  const { username, password } = req.body || {};
  if (
    typeof username !== 'string' ||
    typeof password !== 'string' ||
    !matchesSecret(username, ADMIN_USERNAME) ||
    !matchesSecret(password, ADMIN_PASSWORD)
  ) {
    return res.status(401).json({ message: 'Username atau password admin salah.' });
  }

  const token = jwt.sign(
    { role: 'admin', username: ADMIN_USERNAME },
    JWT_SECRET,
    { expiresIn: '8h' },
  );
  res.json({ token, admin: { username: ADMIN_USERNAME } });
});

router.get('/qris-payments', requireAdmin, async (req, res, next) => {
  try {
    const status = String(req.query.status || 'WAITING_VERIFICATION');
    const search = String(req.query.search || '').trim().slice(0, 100);
    if (status !== 'ALL' && !validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Filter status tidak valid.' });
    }

    const [summaryRows] = await pool.execute(
      `SELECT status, COUNT(*) AS order_count, COALESCE(SUM(amount), 0) AS total_amount
       FROM orders
       GROUP BY status`,
    );
    const summary = {
      waitingVerification: 0,
      pendingPayment: 0,
      confirmed: 0,
      confirmedAmount: 0,
      cancelled: 0,
    };
    for (const row of summaryRows) {
      const count = Number(row.order_count);
      if (row.status === 'WAITING_VERIFICATION') summary.waitingVerification = count;
      if (['PENDING_PAYMENT', 'QRIS_EXPIRED'].includes(row.status)) {
        summary.pendingPayment += count;
      }
      if (['IN_PROGRESS', 'COMPLETED'].includes(row.status)) {
        summary.confirmed += count;
        summary.confirmedAmount += Number(row.total_amount);
      }
      if (row.status === 'CANCELLED') summary.cancelled = count;
    }

    const conditions = [];
    const parameters = [];
    if (status !== 'ALL') {
      conditions.push('o.status = ?');
      parameters.push(status);
    }
    if (search) {
      conditions.push(
        '(o.order_code LIKE ? OR u.name LIKE ? OR u.email LIKE ? OR o.service_name LIKE ?)',
      );
      const searchTerm = `%${search}%`;
      parameters.push(searchTerm, searchTerm, searchTerm, searchTerm);
    }
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const [orders] = await pool.execute(
      `SELECT o.*, u.name AS user_name, u.email AS user_email
       FROM orders o
       JOIN users u ON u.id = o.user_id
       ${where}
       ORDER BY o.created_at DESC
       LIMIT 500`,
      parameters,
    );

    res.json({ orders, summary });
  } catch (error) {
    next(error);
  }
});

async function updateOrderStatus(req, res, next, { allowedStatuses, status, note }) {
  try {
    const [result] = await pool.execute(
      `UPDATE orders
       SET status = ?, admin_note = ?, verified_by = ?, verified_at = UTC_TIMESTAMP(),
           qris_expires_at = NULL, qris_cooldown_until = NULL
       WHERE order_code = ? AND status IN (${allowedStatuses.map(() => '?').join(', ')})`,
      [status, note, req.admin.username, req.params.orderCode, ...allowedStatuses],
    );

    if (!result.affectedRows) {
      return res.status(409).json({
        message: 'Pesanan tidak ditemukan atau statusnya sudah berubah.',
      });
    }
    res.json({ message: 'Status pesanan berhasil diperbarui.' });
  } catch (error) {
    next(error);
  }
}

router.patch('/qris-payments/:orderCode/confirm', requireAdmin, (req, res, next) => {
  const adminNote = req.body?.adminNote;
  if (adminNote !== undefined && (typeof adminNote !== 'string' || adminNote.length > 1000)) {
    return res.status(400).json({ message: 'Catatan admin tidak valid.' });
  }

  return updateOrderStatus(req, res, next, {
    allowedStatuses: ['WAITING_VERIFICATION', 'PENDING_PAYMENT', 'QRIS_EXPIRED'],
    status: 'IN_PROGRESS',
    note: adminNote || null,
  });
});

router.patch('/qris-payments/:orderCode/reject', requireAdmin, (req, res, next) => {
  const reason = req.body?.reason;
  if (typeof reason !== 'string' || !reason.trim() || reason.length > 1000) {
    return res.status(400).json({ message: 'Alasan penolakan wajib diisi (maksimal 1000 karakter).' });
  }

  return updateOrderStatus(req, res, next, {
    allowedStatuses: ['WAITING_VERIFICATION', 'PENDING_PAYMENT', 'QRIS_EXPIRED'],
    status: 'CANCELLED',
    note: reason.trim(),
  });
});

router.patch('/qris-payments/:orderCode/complete', requireAdmin, (req, res, next) =>
  updateOrderStatus(req, res, next, {
    allowedStatuses: ['IN_PROGRESS'],
    status: 'COMPLETED',
    note: null,
  }),
);

export default router;
