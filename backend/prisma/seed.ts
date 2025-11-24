import fs from 'fs';
import path from 'path';
import prisma from '../src/lib/prisma';

async function main() {
  const dataPath = path.resolve(__dirname, '../data/db.json');

  const raw = fs.readFileSync(dataPath, 'utf-8');
  const db = JSON.parse(raw);

  if (Array.isArray(db.users)) {
    for (const u of db.users) {
      try {
        await prisma.user.create({ data: { email: u.email, name: u.name || null, password: u.password || 'password' } });
      } catch (e) {}
    }
  }

  if (Array.isArray(db.claims)) {
    for (const c of db.claims) {
      const created = await prisma.claim.create({ data: { title: c.title || 'Imported', status: c.status || 'draft', total: c.total || 0 } });

      if (Array.isArray(c.services)) {
        for (const s of c.services) {
          await prisma.service.create({ data: { description: s.description || s.name || '', amount: s.amount || 0, claimId: created.id } });
        }
      }

      if (Array.isArray(c.notes)) {
        for (const n of c.notes) {
          await prisma.note.create({ data: { text: n.text || n, claimId: created.id } });
        }
      }
    }
  }

  if (Array.isArray(db.files)) {
    for (const f of db.files) {
      try {
        await prisma.file.create({ data: { filename: f.filename, url: f.url, claimId: f.claimId || null } });
      } catch (e) {}
    }
  }

  console.log('Seeding complete');
}

main()
  .catch((e) => {
    // eslint-disable-next-line no-console
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
