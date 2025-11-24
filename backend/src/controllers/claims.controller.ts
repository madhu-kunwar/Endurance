import { Request, Response } from 'express';
import * as claimsService from '../services/claims.service';
import { v4 as uuidv4 } from 'uuid';

export async function listClaims(req: Request, res: Response) {
  const items = await claimsService.listClaims();
  res.json(items);
}

export async function getClaim(req: Request, res: Response) {
  const id = req.params.id;
  const claim = await claimsService.getClaim(id);
  if (!claim) return res.status(404).json({ message: 'Claim not found' });
  res.json(claim);
}

export async function createClaim(req: Request, res: Response) {
  const payload = req.body;
  const created = await claimsService.createClaim(payload);
  res.status(201).json(created);
}

export async function submitClaim(req: Request, res: Response) {
  const id = req.params.id;
  try {
    const updated = await claimsService.submitForPayment(id);
    res.json(updated);
  } catch (e: any) {
    res.status(400).json({ message: e.message });
  }
}

export async function uploadFile(req: Request, res: Response) {
  const id = req.params.id;
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
  const rec = {
    filename: req.file.originalname,
    url: `/uploads/${req.file.filename}`,
    claimId: id,
    createdAt: new Date(),
  } as any;
  const created = await claimsService.addFileRecord(rec);
  res.status(201).json(created);
}
