import jwt from 'jsonwebtoken';

export function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: 'Silakan login dengan Google terlebih dahulu.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { id, googleSub, email, name, avatarUrl }
    next();
  } catch {
    return res.status(401).json({ message: 'Sesi login tidak valid atau kedaluwarsa.' });
  }
}