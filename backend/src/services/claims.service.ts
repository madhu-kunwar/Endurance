import prisma from '../lib/prisma';

export async function listClaims() {
  return prisma.claim.findMany({ include: { services: true, notes: true, files: true } });
}

export async function getClaim(id: string) {
  return prisma.claim.findUnique({ where: { id }, include: { services: true, notes: true, files: true } });
}

export async function createClaim(payload: Partial<any>) {
  const claim = await prisma.claim.create({
    data: {
      title: payload.title || 'New claim',
      status: payload.status || 'draft',
      total: payload.total ?? 0,
    },
  });

  if (payload.services && Array.isArray(payload.services) && payload.services.length) {
    for (const s of payload.services) {
      await prisma.service.create({ data: { description: s.description || '', amount: s.amount || 0, claimId: claim.id } });
    }
  }

  if (payload.notes && Array.isArray(payload.notes) && payload.notes.length) {
    for (const n of payload.notes) {
      await prisma.note.create({ data: { text: n.text || '', claimId: claim.id } });
    }
  }

  return getClaim(claim.id);
}

export async function updateClaim(id: string, patch: Partial<any>) {
  try {
    const updated = await prisma.claim.update({ where: { id }, data: patch });
    return updated;
  } catch (e) {
    return null;
  }
}

export async function submitForPayment(id: string) {
  const claim = await getClaim(id);
  if (!claim) throw new Error('Claim not found');
  await prisma.claim.update({ where: { id }, data: { status: 'submitted' } });
  return getClaim(id);
}

export async function addFileRecord(record: any) {
  const created = await prisma.file.create({ data: { filename: record.filename, url: record.url, claimId: record.claimId } });
  return created;
}
