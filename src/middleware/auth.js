import jwt from 'jsonwebtoken';

export function signToken(payload) {
  const secret = process.env.JWT_SECRET || 'secret';
  const expiresIn = process.env.JWT_EXPIRES_IN || '1d';
  return jwt.sign(payload, secret, { expiresIn });
}

export function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ status: false, message: 'Unauthorized' });
  try {
    const secret = process.env.JWT_SECRET || 'secret';
    req.user = jwt.verify(token, secret);
    next();
  } catch (e) {
    return res.status(401).json({ status: false, message: 'Invalid token' });
  }
}
