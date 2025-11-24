import { readDB, writeDB } from '../utils/storage';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';

const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';

export async function initializeAdmin() {
  const db = readDB();
  if (db.users.length === 0) {
    const pass = await bcrypt.hash('password', 10);
    db.users.push({ id: uuidv4(), email: 'admin@example.com', passwordHash: pass, name: 'Admin' });
    writeDB(db);
  }
}

export async function register(email: string, password: string, name?: string) {
  const db = readDB();
  const exists = db.users.find((u) => u.email === email.toLowerCase());
  if (exists) throw new Error('User already exists');
  const passwordHash = await bcrypt.hash(password, 10);
  const user = { id: uuidv4(), email: email.toLowerCase(), passwordHash, name };
  db.users.push(user);
  writeDB(db);
  return { id: user.id, email: user.email, name: user.name };
}

export async function login(email: string, password: string) {
  const db = readDB();
  const user = db.users.find((u) => u.email === email.toLowerCase());
  if (!user) throw new Error('Invalid credentials');
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) throw new Error('Invalid credentials');
  const token = jwt.sign({ sub: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
  return { token, user: { id: user.id, email: user.email, name: user.name } };
}

export function verifyToken(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET) as any;
  } catch (e) {
    return null;
  }
}

export function getUserById(id: string) {
  const db = readDB();
  return db.users.find((u) => u.id === id) || null;
}
