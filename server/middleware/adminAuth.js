import jwt from 'jsonwebtoken';

export function requireAdmin(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: 'Silakan login sebagai admin.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== 'admin' || typeof decoded.username !== 'string') {
      return res.status(403).json({ message: 'Akses khusus admin.' });
    }

    req.admin = { username: decoded.username };
    next();
  } catch {
    return res.status(401).json({ message: 'Sesi admin tidak valid atau kedaluwarsa.' });
  }
}
