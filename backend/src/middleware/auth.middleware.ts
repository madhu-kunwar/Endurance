import { Request, Response, NextFunction } from 'express';
import { verifyToken, getUserById } from '../services/auth.service';

export interface AuthedRequest extends Request {
  user?: any;
}

export function requireAuth(req: AuthedRequest, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ message: 'Missing Authorization header' });
  const parts = header.split(' ');
  if (parts.length !== 2) return res.status(401).json({ message: 'Invalid Authorization header' });
  const token = parts[1];
  const payload = verifyToken(token);
  if (!payload) return res.status(401).json({ message: 'Invalid or expired token' });
  const user = getUserById(payload.sub);
  if (!user) return res.status(401).json({ message: 'User not found' });
  req.user = user;
  next();
}
