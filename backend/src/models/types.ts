export interface User {
  id: string;
  email: string;
  passwordHash: string;
  name?: string;
}

export interface ClaimServiceItem {
  id: string;
  description: string;
  price: number;
}

export interface Claim {
  id: string;
  title: string;
  status: 'draft' | 'submitted' | 'paid' | 'processing';
  total: number;
  services: ClaimServiceItem[];
  notes?: string[];
  createdAt: string;
}

export interface FileRecord {
  id: string;
  claimId: string;
  filename: string;
  path: string;
  uploadedAt: string;
}
