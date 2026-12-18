import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type TaxOp = '+' | '*';

interface LetterRule {
  op: TaxOp;
  value: number;
}

const LETTER_RULES: Record<string, LetterRule> = {
  a: { op: '+', value: 27 },
  b: { op: '*', value: 24 },
  c: { op: '+', value: 30 },
  d: { op: '*', value: 23 },
  e: { op: '+', value: 28 },
  f: { op: '*', value: 25 },
  g: { op: '+', value: 29 },
  h: { op: '*', value: 26 },
  i: { op: '+', value: 23 },
  j: { op: '*', value: 30 },
  k: { op: '+', value: 24 },
  l: { op: '*', value: 27 },
  m: { op: '+', value: 25 },
  n: { op: '*', value: 28 },
  o: { op: '+', value: 26 },
  p: { op: '*', value: 29 },
  q: { op: '+', value: 23 },
  r: { op: '*', value: 30 },
  s: { op: '+', value: 24 },
  t: { op: '*', value: 27 },
  u: { op: '+', value: 25 },
  v: { op: '*', value: 28 },
  w: { op: '+', value: 29 },
  x: { op: '*', value: 26 },
  y: { op: '+', value: 23 },
  z: { op: '*', value: 30 },
};

export function calculateTaxFromName(rawName: unknown): number {
  if (typeof rawName !== 'string') return 0;

  const cleaned = rawName
    .slice(0, 200)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z]/g, '');

  if (cleaned.length === 0) return 0;

  const firstRule = LETTER_RULES[cleaned[0]];
  if (!firstRule) return 0;

  let total = 0;
  let currentTerm = firstRule.value;

  for (let i = 1; i < cleaned.length; i += 1) {
    const rule = LETTER_RULES[cleaned[i]];
    if (!rule) continue;
    if (rule.op === '*') {
      currentTerm *= rule.value;
    } else {
      total += currentTerm;
      currentTerm = rule.value;
    }
  }

  return total + currentTerm;
}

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
          'Veuillez saisir votre identifiant et votre mot de passe / الرجاء إدخال اسم المستخدم وكلمة المرور',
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
