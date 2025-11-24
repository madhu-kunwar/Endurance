import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import authRoutes from './routes/auth.routes';
import claimsRoutes from './routes/claims.routes';
import { initializeAdmin } from './services/auth.service';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// ensure uploads and data directories exist
const uploadsDir = path.resolve(__dirname, '../uploads');
const dataDir = path.resolve(__dirname, '../../data');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

app.use('/uploads', express.static(uploadsDir));

app.use('/api/auth', authRoutes);
app.use('/api/claims', claimsRoutes);

app.get('/', (req, res) => {
	res.json({ message: 'Endurance backend is running' });
});

initializeAdmin().catch(() => {});

app.listen(PORT, () => {
	// eslint-disable-next-line no-console
	console.log(`Backend listening on http://localhost:${PORT}`);
});
