import fs from 'fs';
import path from 'path';

const dataDir = path.resolve(__dirname, '../../data');
const dbFile = path.join(dataDir, 'db.json');

type DB = {
  users: any[];
  claims: any[];
  files: any[];
};

function ensureDataDir() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (!fs.existsSync(dbFile)) {
    const initial: DB = { users: [], claims: [], files: [] };
    fs.writeFileSync(dbFile, JSON.stringify(initial, null, 2));
  }
}

export function readDB(): DB {
  ensureDataDir();
  const raw = fs.readFileSync(dbFile, 'utf-8');
  try {
    return JSON.parse(raw) as DB;
  } catch (e) {
    const initial: DB = { users: [], claims: [], files: [] };
    return initial;
  }
}

export function writeDB(db: DB) {
  ensureDataDir();
  fs.writeFileSync(dbFile, JSON.stringify(db, null, 2));
}
