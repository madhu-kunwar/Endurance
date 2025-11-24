import { Request, Response } from 'express';
import * as claimsService from '../services/claims.service';
import { v4 as uuidv4 } from 'uuid';

export function listClaims(req: Request, res: Response) {
  const items = claimsService.listClaims();
  res.json(items);
}

export function getClaim(req: Request, res: Response) {
  const id = req.params.id;
  const claim = claimsService.getClaim(id);
  if (!claim) return res.status(404).json({ message: 'Claim not found' });
  res.json(claim);
}

export function createClaim(req: Request, res: Response) {
  const payload = req.body;
  const created = claimsService.createClaim(payload);
  res.status(201).json(created);
}

export function submitClaim(req: Request, res: Response) {
  const id = req.params.id;
  try {
    const updated = claimsService.submitForPayment(id);
    res.json(updated);
  } catch (e: any) {
    res.status(400).json({ message: e.message });
  }
}

export function uploadFile(req: Request, res: Response) {
  const id = req.params.id;
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
  const rec = {
    id: uuidv4(),
    claimId: id,
    filename: req.file.originalname,
    path: req.file.path,
    uploadedAt: new Date().toISOString(),
  };
  claimsService.addFileRecord(rec);
  res.status(201).json(rec);
}
