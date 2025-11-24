import { Request, Response } from 'express';
import * as authService from '../services/auth.service';

export async function login(req: Request, res: Response) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Missing credentials' });
    const result = await authService.login(email, password);
    res.json(result);
  } catch (e: any) {
    res.status(401).json({ message: e.message || 'Unauthorized' });
  }
}

export async function me(req: Request, res: Response) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: 'Missing Authorization' });
  const token = authHeader.split(' ')[1];
  const payload = authService.verifyToken(token);
  if (!payload) return res.status(401).json({ message: 'Invalid token' });
  const user = authService.getUserById(payload.sub);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json({ id: user.id, email: user.email, name: user.name });
}
