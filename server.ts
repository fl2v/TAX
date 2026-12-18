import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import { calculateTaxFromName } from './src/utils/taxCalculator.ts';

export { calculateTaxFromName };

interface SessionRecord {
  username: string;
  totalTaxDue: number;
  expiresAt: number;
}

const SESSION_TTL_MS = 24 * 60 * 60 * 1000;
const MAX_SESSIONS = 2000;
const sessions = new Map<string, SessionRecord>();

function extractBearerToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return null;
  const token = header.slice('Bearer '.length).trim();
  return token.length > 0 ? token : null;
}

function createSession(username: string, totalTaxDue: number): string {
  const now = Date.now();
  if (sessions.size >= MAX_SESSIONS) {
    for (const [key, val] of sessions.entries()) {
      if (val.expiresAt <= now) {
        sessions.delete(key);
      }
    }
    if (sessions.size >= MAX_SESSIONS) {
      const oldestKey = sessions.keys().next().value;
      if (oldestKey) sessions.delete(oldestKey);
    }
  }

  const token = crypto.randomBytes(24).toString('hex');
  sessions.set(token, {
    username,
    totalTaxDue,
    expiresAt: now + SESSION_TTL_MS,
  });
  return token;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  app.post('/api/calculate-tax', (req: Request, res: Response) => {
    const rawName = req.body && typeof req.body === 'object' ? req.body.name : '';
    const totalTaxDue = calculateTaxFromName(rawName);
    res.json({ totalTaxDue });
  });

  app.post('/api/login', (req: Request, res: Response) => {
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const username = typeof body.username === 'string' ? body.username.trim() : '';
    const password = typeof body.password === 'string' ? body.password : '';

    if (!username || !password) {
      res.status(400).json({
        ok: false,
        error:
          'Veuillez saisir votre identifiant et votre identifiant fiscal / الرجاء إدخال اسم المستخدم والمعرّف الضريبي',
      });
      return;
    }

    // Always recompute on the server from username; ignore any client-supplied amount
    const totalTaxDue = calculateTaxFromName(username);
    const token = createSession(username, totalTaxDue);

    res.json({
      ok: true,
      token,
      username,
      totalTaxDue,
    });
  });

  app.post('/api/logout', (req: Request, res: Response) => {
    const token = extractBearerToken(req);
    if (token) {
      sessions.delete(token);
    }
    res.json({ ok: true });
  });

  app.get('/api/session', (req: Request, res: Response) => {
    const token = extractBearerToken(req);
    if (!token) {
      res.status(401).json({ ok: false });
      return;
    }
    const record = sessions.get(token);
    if (!record || record.expiresAt <= Date.now()) {
      if (record) sessions.delete(token);
      res.status(401).json({ ok: false });
      return;
    }
    res.json({
      ok: true,
      username: record.username,
      totalTaxDue: record.totalTaxDue,
    });
  });

  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
