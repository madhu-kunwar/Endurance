import { readDB, writeDB } from '../utils/storage';
import { v4 as uuidv4 } from 'uuid';

export function listClaims() {
  const db = readDB();
  return db.claims;
}

export function getClaim(id: string) {
  const db = readDB();
  return db.claims.find((c) => c.id === id) || null;
}

export function createClaim(payload: Partial<any>) {
  const db = readDB();
  const newClaim = {
    id: uuidv4(),
    title: payload.title || 'New claim',
    status: 'draft',
    total: payload.total || 0,
    services: payload.services || [],
    notes: payload.notes || [],
    createdAt: new Date().toISOString(),
  };
  db.claims.push(newClaim);
  writeDB(db);
  return newClaim;
}

export function updateClaim(id: string, patch: Partial<any>) {
  const db = readDB();
  const idx = db.claims.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  db.claims[idx] = { ...db.claims[idx], ...patch };
  writeDB(db);
  return db.claims[idx];
}

export function submitForPayment(id: string) {
  const claim = getClaim(id);
  if (!claim) throw new Error('Claim not found');
  claim.status = 'submitted';
  updateClaim(id, { status: 'submitted' });
  return claim;
}

export function addFileRecord(record: any) {
  const db = readDB();
  db.files.push(record);
  writeDB(db);
  return record;
}
