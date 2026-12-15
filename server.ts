import 'dotenv/config';
import express, { NextFunction, Request, Response } from 'express';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Persistent data directories on server filesystem
const DATA_DIR = path.resolve(__dirname, 'data');
const UPLOADS_DIR = path.resolve(DATA_DIR, 'uploads');
const CONTENT_FILE = path.resolve(DATA_DIR, 'site-content.json');
const AUTH_FILE = path.resolve(DATA_DIR, 'admin-auth.json');

fs.mkdirSync(UPLOADS_DIR, { recursive: true });

// Session signing secret (env var or in-memory random fallback; never written to disk)
const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET && process.env.ADMIN_SESSION_SECRET.length >= 16
    ? process.env.ADMIN_SESSION_SECRET
    : crypto.randomBytes(32).toString('hex');

const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

// In-memory brute-force rate limiter for 3-digit PIN endpoints
interface RateEntry {
  count: number;
  resetAt: number;
}
const loginAttempts = new Map<string, RateEntry>();
const MAX_LOGIN_ATTEMPTS = 12;
const LOGIN_WINDOW_MS = 1000 * 60 * 5; // 5 minutes

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || now > entry.resetAt) {
    loginAttempts.set(ip, { count: 1, resetAt: now + LOGIN_WINDOW_MS });
    return true;
  }
  if (entry.count >= MAX_LOGIN_ATTEMPTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

function resetRateLimit(ip: string): void {
  loginAttempts.delete(ip);
}

interface StoredAuth {
  salt: string;
  hash: string;
  updatedAt: string;
}

function isValidThreeDigitPin(pin: unknown): pin is string {
  return typeof pin === 'string' && /^\d{3}$/.test(pin);
}

function getEnvPin(): string | null {
  const raw = (process.env.ADMIN_PIN || '').trim();
  return /^\d{3}$/.test(raw) ? raw : null;
}

function readStoredAuth(): StoredAuth | null {
  try {
    if (!fs.existsSync(AUTH_FILE)) return null;
    const parsed = JSON.parse(fs.readFileSync(AUTH_FILE, 'utf-8')) as StoredAuth;
    if (typeof parsed.salt === 'string' && typeof parsed.hash === 'string') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function hashPin(pin: string): StoredAuth {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(pin, salt, 64).toString('hex');
  return { salt, hash, updatedAt: new Date().toISOString() };
}

function verifyStoredPin(pin: string, stored: StoredAuth): boolean {
  const derived = crypto.scryptSync(pin, stored.salt, 64);
  const expected = Buffer.from(stored.hash, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function verifyEnvPin(pin: string, envPin: string): boolean {
  const a = Buffer.from(pin, 'utf-8');
  const b = Buffer.from(envPin, 'utf-8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function atomicWriteJson(filePath: string, data: unknown): void {
  const tmpPath = `${filePath}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tmpPath, filePath);
}

function createSessionToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'admin',
      exp: Date.now() + SESSION_TTL_MS,
      nonce: crypto.randomBytes(12).toString('hex'),
    })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

function verifySessionToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  const sigBuf = Buffer.from(sig, 'utf-8');
  const expectedBuf = Buffer.from(expectedSig, 'utf-8');
  if (sigBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return false;

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8')) as {
      role?: string;
      exp?: number;
    };
    return decoded.role === 'admin' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Administrator ruxsati talab qilinadi.' });
    return;
  }
  const token = authHeader.slice(7).trim();
  if (!verifySessionToken(token)) {
    res.status(401).json({ error: 'Sessiya muddati tugagan yoki noto‘g‘ri token.' });
    return;
  }
  next();
}

// Validate image URLs inside saved content to prevent javascript:/data: injection
function sanitizeUrlsDeep(obj: unknown): boolean {
  if (obj === null || obj === undefined) return true;
  if (typeof obj === 'string') {
    const trimmed = obj.trim().toLowerCase();
    if (
      trimmed.startsWith('javascript:') ||
      trimmed.startsWith('vbscript:') ||
      trimmed.startsWith('data:')
    ) {
      return false;
    }
    return true;
  }
  if (Array.isArray(obj)) {
    return obj.every(sanitizeUrlsDeep);
  }
  if (typeof obj === 'object') {
    return Object.values(obj as Record<string, unknown>).every(sanitizeUrlsDeep);
  }
  return true;
}

// Detect image format strictly via magic bytes
function detectImageExtension(buffer: Buffer): 'jpg' | 'png' | 'webp' | null {
  if (buffer.length < 12) return null;
  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return 'jpg';
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return 'png';
  }
  // WebP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return 'webp';
  }
  return null;
}

const SAFE_UPLOAD_NAME_RE = /^[a-f0-9-]{8,64}\.(jpg|png|webp)$/i;
const MAX_UPLOAD_BYTES = 8 * 1024 * 1024; // 8 MB

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);

  // JSON parser with sufficient limit for base64 image uploads (max 12MB encoded ~ 8MB binary)
  app.use(express.json({ limit: '12mb' }));

  // Public: Check admin PIN setup status
  app.get('/api/admin/status', (_req: Request, res: Response) => {
    const envPin = getEnvPin();
    if (envPin) {
      res.json({ configured: true, mode: 'env', canChangePin: false });
      return;
    }
    const stored = readStoredAuth();
    if (stored) {
      res.json({ configured: true, mode: 'claimed', canChangePin: true });
      return;
    }
    res.json({ configured: false, mode: 'setup', canChangePin: true });
  });

  // One-time first-run 3-digit PIN setup (atomically locks once claimed or if ADMIN_PIN env is set)
  app.post('/api/admin/setup', (req: Request, res: Response) => {
    if (getEnvPin() || readStoredAuth()) {
      res.status(409).json({ error: 'Admin PIN-kodi allaqachon o‘rnatilgan.' });
      return;
    }
    const { pin } = req.body as { pin?: unknown };
    if (!isValidThreeDigitPin(pin)) {
      res.status(400).json({ error: 'PIN-kod aniq 3 ta raqamdan iborat bo‘lishi kerak.' });
      return;
    }
    const hashed = hashPin(pin);
    try {
      fs.writeFileSync(AUTH_FILE, JSON.stringify(hashed, null, 2), {
        encoding: 'utf-8',
        flag: 'wx',
      });
    } catch (err: unknown) {
      const code = (err as NodeJS.ErrnoException)?.code;
      if (code === 'EEXIST') {
        res.status(409).json({ error: 'Admin PIN-kodi allaqachon o‘rnatilgan.' });
        return;
      }
      throw err;
    }
    const token = createSessionToken();
    res.status(201).json({ token, mode: 'claimed', canChangePin: true });
  });

  // Admin 3-digit PIN login
  app.post('/api/admin/login', (req: Request, res: Response) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(ip)) {
      res.status(429).json({
        error: 'Juda ko‘p urinish. Iltimos, 5 daqiqadan so‘ng qayta urinib ko‘ring.',
      });
      return;
    }

    const { pin } = req.body as { pin?: unknown };
    if (!isValidThreeDigitPin(pin)) {
      res.status(400).json({ error: '3 xonali raqamli PIN-kod kiriting.' });
      return;
    }

    const envPin = getEnvPin();
    if (envPin) {
      if (!verifyEnvPin(pin, envPin)) {
        res.status(401).json({ error: 'PIN-kod noto‘g‘ri.' });
        return;
      }
      resetRateLimit(ip);
      res.json({ token: createSessionToken(), mode: 'env', canChangePin: false });
      return;
    }

    const stored = readStoredAuth();
    if (!stored) {
      res.status(400).json({ error: 'Avval 3 xonali admin PIN-kodini o‘rnating.' });
      return;
    }

    if (!verifyStoredPin(pin, stored)) {
      res.status(401).json({ error: 'PIN-kod noto‘g‘ri.' });
      return;
    }

    resetRateLimit(ip);
    res.json({ token: createSessionToken(), mode: 'claimed', canChangePin: true });
  });

  // Change 3-digit PIN (authenticated, only when not overridden by ADMIN_PIN env)
  app.post('/api/admin/change-pin', requireAdmin, (req: Request, res: Response) => {
    if (getEnvPin()) {
      res.status(403).json({
        error: 'PIN-kod server muhit sozlamasi (ADMIN_PIN) orqali belgilangan.',
      });
      return;
    }
    const { currentPin, newPin } = req.body as { currentPin?: unknown; newPin?: unknown };
    if (!isValidThreeDigitPin(currentPin) || !isValidThreeDigitPin(newPin)) {
      res.status(400).json({ error: 'Joriy va yangi PIN-kod 3 xonali raqam bo‘lishi kerak.' });
      return;
    }
    const stored = readStoredAuth();
    if (!stored || !verifyStoredPin(currentPin, stored)) {
      res.status(401).json({ error: 'Joriy PIN-kod noto‘g‘ri.' });
      return;
    }
    atomicWriteJson(AUTH_FILE, hashPin(newPin));
    res.json({ ok: true, token: createSessionToken() });
  });

  // Public: Read persisted site content (null if not yet customized)
  app.get('/api/content', (_req: Request, res: Response) => {
    try {
      if (!fs.existsSync(CONTENT_FILE)) {
        res.json({ content: null, updatedAt: null });
        return;
      }
      const raw = JSON.parse(fs.readFileSync(CONTENT_FILE, 'utf-8')) as {
        content: unknown;
        updatedAt?: string;
      };
      res.json({ content: raw.content ?? raw, updatedAt: raw.updatedAt ?? null });
    } catch {
      res.json({ content: null, updatedAt: null });
    }
  });

  // Protected: Save full site content permanently to server disk
  app.put('/api/admin/content', requireAdmin, (req: Request, res: Response) => {
    const { content } = req.body as { content?: unknown };
    if (!content || typeof content !== 'object' || Array.isArray(content)) {
      res.status(400).json({ error: 'Noto‘g‘ri ma’lumot tuzilmasi.' });
      return;
    }
    if (!sanitizeUrlsDeep(content)) {
      res.status(400).json({ error: 'Ruxsat etilmagan havola formati aniqlandi.' });
      return;
    }
    const payload = { content, updatedAt: new Date().toISOString() };
    atomicWriteJson(CONTENT_FILE, payload);
    res.json({ ok: true, updatedAt: payload.updatedAt });
  });

  // Protected: Reset site content back to verified defaults
  app.post('/api/admin/reset', requireAdmin, (_req: Request, res: Response) => {
    if (fs.existsSync(CONTENT_FILE)) {
      fs.unlinkSync(CONTENT_FILE);
    }
    res.json({ ok: true });
  });

  // Protected: Upload a permanent image file (validated by magic bytes + size limit)
  app.post('/api/admin/upload', requireAdmin, (req: Request, res: Response) => {
    const { dataUrl } = req.body as { dataUrl?: unknown };
    if (typeof dataUrl !== 'string') {
      res.status(400).json({ error: 'Rasm fayli yuborilmadi.' });
      return;
    }
    const match = /^data:image\/(jpeg|jpg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(
      dataUrl.trim()
    );
    if (!match) {
      res.status(400).json({ error: 'Faqat JPG, PNG yoki WebP rasmlar qabul qilinadi.' });
      return;
    }

    const buffer = Buffer.from(match[2], 'base64');
    if (buffer.length === 0 || buffer.length > MAX_UPLOAD_BYTES) {
      res.status(413).json({ error: 'Rasm hajmi 8 MB dan oshmasligi kerak.' });
      return;
    }

    const detectedExt = detectImageExtension(buffer);
    if (!detectedExt) {
      res.status(400).json({ error: 'Haqiqiy JPG, PNG yoki WebP rasm fayli yuklang.' });
      return;
    }

    const filename = `${crypto.randomUUID()}.${detectedExt}`;
    const destPath = path.resolve(UPLOADS_DIR, filename);
    if (!destPath.startsWith(UPLOADS_DIR + path.sep)) {
      res.status(400).json({ error: 'Fayl yo‘li xatosi.' });
      return;
    }

    fs.writeFileSync(destPath, buffer);
    res.status(201).json({
      url: `/api/uploads/${filename}`,
      filename,
      size: buffer.length,
    });
  });

  // Protected: List all uploaded images
  app.get('/api/admin/uploads', requireAdmin, (_req: Request, res: Response) => {
    try {
      const files = fs
        .readdirSync(UPLOADS_DIR)
        .filter((f) => SAFE_UPLOAD_NAME_RE.test(f))
        .map((f) => ({
          filename: f,
          url: `/api/uploads/${f}`,
          size: fs.statSync(path.join(UPLOADS_DIR, f)).size,
        }));
      res.json({ files });
    } catch {
      res.json({ files: [] });
    }
  });

  // Protected: Permanently delete an uploaded image file
  app.delete('/api/admin/uploads/:filename', requireAdmin, (req: Request, res: Response) => {
    const filename = String(req.params.filename || '');
    if (!SAFE_UPLOAD_NAME_RE.test(filename)) {
      res.status(400).json({ error: 'Noto‘g‘ri fayl nomi.' });
      return;
    }
    const targetPath = path.resolve(UPLOADS_DIR, filename);
    if (!targetPath.startsWith(UPLOADS_DIR + path.sep)) {
      res.status(400).json({ error: 'Fayl yo‘li taqiqlangan.' });
      return;
    }
    if (fs.existsSync(targetPath)) {
      fs.unlinkSync(targetPath);
    }
    res.json({ ok: true });
  });

  // Public: Serve permanently uploaded images with strict path confinement
  app.get('/api/uploads/:filename', (req: Request, res: Response) => {
    const filename = String(req.params.filename || '');
    if (!SAFE_UPLOAD_NAME_RE.test(filename)) {
      res.status(404).end();
      return;
    }
    const targetPath = path.resolve(UPLOADS_DIR, filename);
    if (!targetPath.startsWith(UPLOADS_DIR + path.sep) || !fs.existsSync(targetPath)) {
      res.status(404).end();
      return;
    }
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.sendFile(targetPath);
  });

  // Redirect root '/' to the configured base path '/INANDIJAN/'
  app.get('/', (_req: Request, res: Response) => {
    res.redirect(302, '/INANDIJAN/');
  });

  // Mount Vite middleware in development, or serve dist/ under '/INANDIJAN' in production
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use('/INANDIJAN', express.static(distDir));
    app.get('/INANDIJAN/*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`INANDIJAN server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start INANDIJAN server:', err);
  process.exit(1);
});
