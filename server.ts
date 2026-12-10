import express, { Request, Response, NextFunction } from 'express';
import http from 'http';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import Database from 'better-sqlite3';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const SESSION_SECRET = process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16
  ? process.env.SESSION_SECRET
  : crypto.randomBytes(32).toString('hex');

// Ensure data directory exists
const dataDir = path.resolve(process.cwd(), 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'ghiras.db');
const db = new Database(dbPath);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Initialize database schema
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS children (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    name TEXT NOT NULL,
    dob TEXT NOT NULL,
    sex TEXT NOT NULL CHECK(sex IN ('male', 'female')),
    weight_kg REAL,
    height_cm REAL,
    head_circumference_cm REAL,
    is_premature INTEGER NOT NULL DEFAULT 0,
    gestational_age_weeks INTEGER,
    medical_json TEXT NOT NULL,
    habits_json TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS growth_logs (
    id TEXT PRIMARY KEY,
    child_id TEXT NOT NULL,
    user_id TEXT NOT NULL,
    recorded_at TEXT NOT NULL,
    weight_kg REAL,
    height_cm REAL,
    head_circumference_cm REAL,
    notes TEXT,
    created_at TEXT NOT NULL,
    FOREIGN KEY (child_id) REFERENCES children(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS assessments (
    id TEXT PRIMARY KEY,
    child_id TEXT NOT NULL,
    user_id TEXT NOT NULL,
    age_months REAL NOT NULL,
    summary_json TEXT NOT NULL,
    report_json TEXT NOT NULL,
    created_at TEXT NOT NULL,
    FOREIGN KEY (child_id) REFERENCES children(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS meal_plans (
    id TEXT PRIMARY KEY,
    child_id TEXT NOT NULL,
    user_id TEXT NOT NULL,
    week_start TEXT NOT NULL,
    plan_json TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    FOREIGN KEY (child_id) REFERENCES children(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS malnutrition_estimates (
    id TEXT PRIMARY KEY,
    reporting_year INTEGER NOT NULL,
    publication_date TEXT NOT NULL,
    source_name TEXT NOT NULL,
    source_url TEXT NOT NULL,
    data_json TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
`);

// Seed verified WHO/UNICEF/World Bank Joint Child Malnutrition Estimates (2023 Edition - Reporting Year 2022)
const existingJme = db.prepare('SELECT id FROM malnutrition_estimates WHERE id = ?').get('jme-2023');
if (!existingJme) {
  const jmeData = {
    edition: '2023 Edition',
    reportingYear: 2022,
    publicationDate: 'May 2023',
    scopeEn: 'Global Estimates · Children Under 5 Years',
    scopeAr: 'تقديرات عالمية · الأطفال دون سن الخامسة',
    categories: [
      {
        id: 'stunting',
        percentage: 22.3,
        affectedMillions: 148.1,
        titleEn: 'Stunting',
        titleAr: 'التقزم',
        subtitleEn: 'Low height-for-age',
        subtitleAr: 'انخفاض الطول بالنسبة للعمر',
        explanationEn:
          'Reflects chronic undernutrition, repeated infections, or inadequate early-life feeding practices that impair linear growth and cognitive potential.',
        explanationAr:
          'يعكس نقص التغذية المزمن أو الالتهابات المتكررة أو عدم كفاية التغذية المبكرة مما يؤثر على النمو الطولي والتطور المعرفي.',
        color: '#5d8736',
      },
      {
        id: 'wasting',
        percentage: 6.8,
        affectedMillions: 45.0,
        titleEn: 'Wasting',
        titleAr: 'الهزال',
        subtitleEn: 'Low weight-for-height',
        subtitleAr: 'انخفاض الوزن بالنسبة للطول',
        explanationEn:
          'Indicates acute weight loss or failure to gain weight due to recent inadequate nutrition or illness; 13.7 million children experienced severe wasting.',
        explanationAr:
          'يشير إلى فقدان حاد في الوزن أو عدم القدرة على اكتساب الوزن بسبب سوء التغذية الحاد أو المرض؛ يعاني ١٣.٧ مليون طفل من الهزال الشديد.',
        color: '#f48c25',
      },
      {
        id: 'overweight',
        percentage: 5.6,
        affectedMillions: 37.0,
        titleEn: 'Overweight',
        titleAr: 'زيادة الوزن',
        subtitleEn: 'High weight-for-height',
        subtitleAr: 'ارتفاع الوزن بالنسبة للطول',
        explanationEn:
          'Reflects excess energy intake relative to expenditure, increasing long-term risk of childhood obesity and metabolic conditions.',
        explanationAr:
          'يعكس زيادة استهلاك الطاقة مقارنة بالاحتياج الفعلي، مما يرفع خطر السمنة في الطفولة والمضاعفات الصحية مستقبلاً.',
        color: '#0284c7',
      },
    ],
  };

  db.prepare(`
    INSERT INTO malnutrition_estimates (id, reporting_year, publication_date, source_name, source_url, data_json, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(
    'jme-2023',
    2022,
    'May 2023',
    'UNICEF / WHO / World Bank Group Joint Child Malnutrition Estimates (2023 Edition)',
    'https://www.who.int/teams/nutrition-and-food-safety/monitoring-nutritional-status-and-food-safety-and-events/joint-child-malnutrition-estimates',
    JSON.stringify(jmeData),
    new Date().toISOString()
  );
}

// Ephemeral Guest Session Store (In-Memory Only - Never Persisted)
interface GuestSessionEntry {
  guestId: string;
  profile: Record<string, unknown> | null;
  assessment: Record<string, unknown> | null;
  createdAt: number;
  expiresAt: number;
}
const GUEST_TTL_MS = 30 * 60 * 1000; // 30 minutes
const guestSessions = new Map<string, GuestSessionEntry>();

// Automatically purge expired guest sessions every 60 seconds
setInterval(() => {
  const now = Date.now();
  for (const [id, entry] of guestSessions.entries()) {
    if (now > entry.expiresAt) {
      guestSessions.delete(id);
    }
  }
}, 60 * 1000).unref();

// Revoked tokens set (in-memory invalidation on logout)
const revokedTokens = new Set<string>();

// Password hashing helpers
function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password: string, stored: string): boolean {
  const parts = stored.split(':');
  if (parts.length !== 2) return false;
  const [salt, hashHex] = parts;
  const derived = crypto.scryptSync(password, salt, 64);
  const hashBuf = Buffer.from(hashHex, 'hex');
  if (derived.length !== hashBuf.length) return false;
  return crypto.timingSafeEqual(derived, hashBuf);
}

interface TokenPayload {
  uid: string;
  email: string;
  name: string;
  exp: number;
  jti: string;
}

function signToken(payload: Omit<TokenPayload, 'exp' | 'jti'>): string {
  const full: TokenPayload = {
    ...payload,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days
    jti: crypto.randomUUID(),
  };
  const encoded = Buffer.from(JSON.stringify(full)).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyToken(token: string): TokenPayload | null {
  if (!token || revokedTokens.has(token)) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as TokenPayload;
    if (!parsed.uid || !parsed.exp || Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

interface AuthRequest extends Request {
  user?: TokenPayload;
  rawToken?: string;
}

function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required' });
    return;
  }
  const token = header.slice(7).trim();
  const payload = verifyToken(token);
  if (!payload) {
    res.status(401).json({ error: 'Invalid or expired session token' });
    return;
  }
  // Ensure user still exists in database
  const userRow = db.prepare('SELECT id, email, name FROM users WHERE id = ?').get(payload.uid) as
    | { id: string; email: string; name: string }
    | undefined;
  if (!userRow) {
    res.status(401).json({ error: 'Account no longer exists' });
    return;
  }
  req.user = payload;
  req.rawToken = token;
  next();
}

const app = express();
app.use(express.json({ limit: '1mb' }));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

// ==================== AUTH ROUTES ====================
app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body ?? {};
  if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 80) {
    res.status(400).json({ error: 'Please enter a valid name (2-80 characters).' });
    return;
  }
  if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    res.status(400).json({ error: 'Please enter a valid email address.' });
    return;
  }
  if (typeof password !== 'string' || password.length < 6 || password.length > 128) {
    res.status(400).json({ error: 'Password must be between 6 and 128 characters.' });
    return;
  }

  const normalizedEmail = email.trim().toLowerCase();
  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(normalizedEmail);
  if (existing) {
    res.status(409).json({ error: 'An account with this email already exists.' });
    return;
  }

  const id = crypto.randomUUID();
  const passwordHash = hashPassword(password);
  const now = new Date().toISOString();

  db.prepare('INSERT INTO users (id, email, name, password_hash, created_at) VALUES (?, ?, ?, ?, ?)').run(
    id,
    normalizedEmail,
    name.trim(),
    passwordHash,
    now
  );

  const token = signToken({ uid: id, email: normalizedEmail, name: name.trim() });
  res.status(201).json({
    token,
    user: { id, email: normalizedEmail, name: name.trim(), createdAt: now },
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body ?? {};
  if (typeof email !== 'string' || typeof password !== 'string') {
    res.status(400).json({ error: 'Email and password are required.' });
    return;
  }
  const normalizedEmail = email.trim().toLowerCase();
  const user = db
    .prepare('SELECT id, email, name, password_hash, created_at FROM users WHERE email = ?')
    .get(normalizedEmail) as
    | { id: string; email: string; name: string; password_hash: string; created_at: string }
    | undefined;

  if (!user || !verifyPassword(password, user.password_hash)) {
    res.status(401).json({ error: 'Invalid email or password.' });
    return;
  }

  const token = signToken({ uid: user.id, email: user.email, name: user.name });
  res.json({
    token,
    user: { id: user.id, email: user.email, name: user.name, createdAt: user.created_at },
  });
});

app.post('/api/auth/logout', requireAuth, (req: AuthRequest, res) => {
  if (req.rawToken) {
    revokedTokens.add(req.rawToken);
  }
  res.json({ ok: true });
});

app.get('/api/auth/me', requireAuth, (req: AuthRequest, res) => {
  res.json({
    user: {
      id: req.user!.uid,
      email: req.user!.email,
      name: req.user!.name,
    },
  });
});

app.delete('/api/account', requireAuth, (req: AuthRequest, res) => {
  const uid = req.user!.uid;
  db.prepare('DELETE FROM users WHERE id = ?').run(uid);
  if (req.rawToken) {
    revokedTokens.add(req.rawToken);
  }
  res.json({ deleted: true });
});

// ==================== GUEST EPHEMERAL SESSION ROUTES ====================
app.post('/api/guest/session', (req, res) => {
  const { guestId, profile, assessment } = req.body ?? {};
  const id = typeof guestId === 'string' && guestId.length <= 64 && guestSessions.has(guestId)
    ? guestId
    : crypto.randomUUID();
  const now = Date.now();
  const expiresAt = now + GUEST_TTL_MS;

  guestSessions.set(id, {
    guestId: id,
    profile: profile && typeof profile === 'object' ? profile : null,
    assessment: assessment && typeof assessment === 'object' ? assessment : null,
    createdAt: now,
    expiresAt,
  });

  res.json({ guestId: id, expiresAt, ttlMinutes: 30 });
});

app.get('/api/guest/session/:guestId', (req, res) => {
  const { guestId } = req.params;
  const entry = guestSessions.get(guestId);
  if (!entry || Date.now() > entry.expiresAt) {
    guestSessions.delete(guestId);
    res.status(404).json({ error: 'Guest session expired or not found' });
    return;
  }
  res.json(entry);
});

app.delete('/api/guest/session/:guestId', (req, res) => {
  const { guestId } = req.params;
  const existed = guestSessions.delete(guestId);
  res.json({ cleared: true, existed });
});

// ==================== CHILD PROFILES & GROWTH TRACKING ====================
app.get('/api/children', requireAuth, (req: AuthRequest, res) => {
  const rows = db
    .prepare('SELECT * FROM children WHERE user_id = ? ORDER BY created_at DESC')
    .all(req.user!.uid) as Array<Record<string, unknown>>;

  const children = rows.map((row) => ({
    id: row.id,
    name: row.name,
    dob: row.dob,
    sex: row.sex,
    weightKg: row.weight_kg,
    heightCm: row.height_cm,
    headCircumferenceCm: row.head_circumference_cm,
    isPremature: Boolean(row.is_premature),
    gestationalAgeWeeks: row.gestational_age_weeks,
    medical: JSON.parse(String(row.medical_json || '{}')),
    habits: JSON.parse(String(row.habits_json || '{}')),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }));

  res.json({ children });
});

app.post('/api/children', requireAuth, (req: AuthRequest, res) => {
  const body = req.body ?? {};
  if (typeof body.name !== 'string' || body.name.trim().length < 1 || body.name.trim().length > 80) {
    res.status(400).json({ error: 'Child name is required.' });
    return;
  }
  if (typeof body.dob !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(body.dob)) {
    res.status(400).json({ error: 'Valid date of birth (YYYY-MM-DD) is required.' });
    return;
  }
  if (body.sex !== 'male' && body.sex !== 'female') {
    res.status(400).json({ error: 'Sex must be male or female.' });
    return;
  }

  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  const weightKg = typeof body.weightKg === 'number' && body.weightKg > 0 ? body.weightKg : null;
  const heightCm = typeof body.heightCm === 'number' && body.heightCm > 0 ? body.heightCm : null;
  const headCm = typeof body.headCircumferenceCm === 'number' && body.headCircumferenceCm > 0
    ? body.headCircumferenceCm
    : null;
  const isPremature = body.isPremature ? 1 : 0;
  const gestationalAge = typeof body.gestationalAgeWeeks === 'number' ? body.gestationalAgeWeeks : null;

  db.prepare(`
    INSERT INTO children (
      id, user_id, name, dob, sex, weight_kg, height_cm, head_circumference_cm,
      is_premature, gestational_age_weeks, medical_json, habits_json, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    req.user!.uid,
    body.name.trim(),
    body.dob,
    body.sex,
    weightKg,
    heightCm,
    headCm,
    isPremature,
    gestationalAge,
    JSON.stringify(body.medical || {}),
    JSON.stringify(body.habits || {}),
    now,
    now
  );

  // Also add initial growth log if measurements provided
  if (weightKg || heightCm || headCm) {
    db.prepare(`
      INSERT INTO growth_logs (id, child_id, user_id, recorded_at, weight_kg, height_cm, head_circumference_cm, notes, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      crypto.randomUUID(),
      id,
      req.user!.uid,
      now.slice(0, 10),
      weightKg,
      heightCm,
      headCm,
      'Initial profile measurement',
      now
    );
  }

  res.status(201).json({ id, createdAt: now });
});

app.put('/api/children/:id', requireAuth, (req: AuthRequest, res) => {
  const { id } = req.params;
  const existing = db
    .prepare('SELECT id FROM children WHERE id = ? AND user_id = ?')
    .get(id, req.user!.uid);
  if (!existing) {
    res.status(404).json({ error: 'Child profile not found.' });
    return;
  }

  const body = req.body ?? {};
  if (typeof body.name !== 'string' || body.name.trim().length < 1 || body.name.trim().length > 80) {
    res.status(400).json({ error: 'Child name is required.' });
    return;
  }
  const now = new Date().toISOString();

  db.prepare(`
    UPDATE children SET
      name = ?, dob = ?, sex = ?, weight_kg = ?, height_cm = ?, head_circumference_cm = ?,
      is_premature = ?, gestational_age_weeks = ?, medical_json = ?, habits_json = ?, updated_at = ?
    WHERE id = ? AND user_id = ?
  `).run(
    body.name.trim(),
    body.dob,
    body.sex,
    typeof body.weightKg === 'number' && body.weightKg > 0 ? body.weightKg : null,
    typeof body.heightCm === 'number' && body.heightCm > 0 ? body.heightCm : null,
    typeof body.headCircumferenceCm === 'number' && body.headCircumferenceCm > 0 ? body.headCircumferenceCm : null,
    body.isPremature ? 1 : 0,
    typeof body.gestationalAgeWeeks === 'number' ? body.gestationalAgeWeeks : null,
    JSON.stringify(body.medical || {}),
    JSON.stringify(body.habits || {}),
    now,
    id,
    req.user!.uid
  );

  res.json({ ok: true, updatedAt: now });
});

app.delete('/api/children/:id', requireAuth, (req: AuthRequest, res) => {
  const { id } = req.params;
  const result = db.prepare('DELETE FROM children WHERE id = ? AND user_id = ?').run(id, req.user!.uid);
  if (result.changes === 0) {
    res.status(404).json({ error: 'Child profile not found.' });
    return;
  }
  res.json({ deleted: true });
});

// Growth Logs
app.get('/api/children/:id/growth', requireAuth, (req: AuthRequest, res) => {
  const { id } = req.params;
  const logs = db
    .prepare('SELECT * FROM growth_logs WHERE child_id = ? AND user_id = ? ORDER BY recorded_at ASC')
    .all(id, req.user!.uid);
  res.json({ logs });
});

app.post('/api/children/:id/growth', requireAuth, (req: AuthRequest, res) => {
  const { id } = req.params;
  const child = db.prepare('SELECT id FROM children WHERE id = ? AND user_id = ?').get(id, req.user!.uid);
  if (!child) {
    res.status(404).json({ error: 'Child profile not found.' });
    return;
  }
  const { recordedAt, weightKg, heightCm, headCircumferenceCm, notes } = req.body ?? {};
  const logId = crypto.randomUUID();
  const now = new Date().toISOString();
  const dateStr = typeof recordedAt === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(recordedAt)
    ? recordedAt
    : now.slice(0, 10);

  db.prepare(`
    INSERT INTO growth_logs (id, child_id, user_id, recorded_at, weight_kg, height_cm, head_circumference_cm, notes, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    logId,
    id,
    req.user!.uid,
    dateStr,
    typeof weightKg === 'number' && weightKg > 0 ? weightKg : null,
    typeof heightCm === 'number' && heightCm > 0 ? heightCm : null,
    typeof headCircumferenceCm === 'number' && headCircumferenceCm > 0 ? headCircumferenceCm : null,
    typeof notes === 'string' ? notes.slice(0, 300) : '',
    now
  );

  // Sync latest measurements back to child profile
  db.prepare(`
    UPDATE children SET
      weight_kg = COALESCE(?, weight_kg),
      height_cm = COALESCE(?, height_cm),
      head_circumference_cm = COALESCE(?, head_circumference_cm),
      updated_at = ?
    WHERE id = ? AND user_id = ?
  `).run(
    typeof weightKg === 'number' && weightKg > 0 ? weightKg : null,
    typeof heightCm === 'number' && heightCm > 0 ? heightCm : null,
    typeof headCircumferenceCm === 'number' && headCircumferenceCm > 0 ? headCircumferenceCm : null,
    now,
    id,
    req.user!.uid
  );

  res.status(201).json({ id: logId, recordedAt: dateStr });
});

// Saved Assessments
app.get('/api/children/:id/assessments', requireAuth, (req: AuthRequest, res) => {
  const { id } = req.params;
  const rows = db
    .prepare('SELECT * FROM assessments WHERE child_id = ? AND user_id = ? ORDER BY created_at DESC LIMIT 20')
    .all(id, req.user!.uid) as Array<Record<string, unknown>>;

  res.json({
    assessments: rows.map((r) => ({
      id: r.id,
      childId: r.child_id,
      ageMonths: r.age_months,
      summary: JSON.parse(String(r.summary_json)),
      report: JSON.parse(String(r.report_json)),
      createdAt: r.created_at,
    })),
  });
});

app.post('/api/children/:id/assessments', requireAuth, (req: AuthRequest, res) => {
  const { id } = req.params;
  const child = db.prepare('SELECT id FROM children WHERE id = ? AND user_id = ?').get(id, req.user!.uid);
  if (!child) {
    res.status(404).json({ error: 'Child profile not found.' });
    return;
  }
  const { ageMonths, summary, report } = req.body ?? {};
  const assessmentId = crypto.randomUUID();
  const now = new Date().toISOString();

  db.prepare(`
    INSERT INTO assessments (id, child_id, user_id, age_months, summary_json, report_json, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(
    assessmentId,
    id,
    req.user!.uid,
    typeof ageMonths === 'number' ? ageMonths : 0,
    JSON.stringify(summary || {}),
    JSON.stringify(report || {}),
    now
  );

  res.status(201).json({ id: assessmentId, createdAt: now });
});

// Weekly Meal Plans
app.get('/api/children/:id/meal-plan', requireAuth, (req: AuthRequest, res) => {
  const { id } = req.params;
  const row = db
    .prepare('SELECT * FROM meal_plans WHERE child_id = ? AND user_id = ? ORDER BY updated_at DESC LIMIT 1')
    .get(id, req.user!.uid) as Record<string, unknown> | undefined;

  if (!row) {
    res.json({ mealPlan: null });
    return;
  }
  res.json({
    mealPlan: {
      id: row.id,
      weekStart: row.week_start,
      plan: JSON.parse(String(row.plan_json)),
      updatedAt: row.updated_at,
    },
  });
});

app.post('/api/children/:id/meal-plan', requireAuth, (req: AuthRequest, res) => {
  const { id } = req.params;
  const child = db.prepare('SELECT id FROM children WHERE id = ? AND user_id = ?').get(id, req.user!.uid);
  if (!child) {
    res.status(404).json({ error: 'Child profile not found.' });
    return;
  }
  const { weekStart, plan } = req.body ?? {};
  const planId = crypto.randomUUID();
  const now = new Date().toISOString();

  db.prepare('DELETE FROM meal_plans WHERE child_id = ? AND user_id = ?').run(id, req.user!.uid);
  db.prepare(`
    INSERT INTO meal_plans (id, child_id, user_id, week_start, plan_json, updated_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(planId, id, req.user!.uid, String(weekStart || now.slice(0, 10)), JSON.stringify(plan || {}), now);

  res.status(201).json({ id: planId, updatedAt: now });
});

// ==================== GLOBAL MALNUTRITION STATISTICS ====================
app.get('/api/stats/malnutrition', (_req, res) => {
  const row = db
    .prepare('SELECT * FROM malnutrition_estimates ORDER BY reporting_year DESC LIMIT 1')
    .get() as Record<string, unknown> | undefined;

  if (!row) {
    res.status(404).json({ error: 'Malnutrition dataset unavailable' });
    return;
  }
  res.json({
    id: row.id,
    reportingYear: row.reporting_year,
    publicationDate: row.publication_date,
    sourceName: row.source_name,
    sourceUrl: row.source_url,
    updatedAt: row.updated_at,
    ...JSON.parse(String(row.data_json)),
  });
});

// ==================== AI NUTRITION CHATBOT ("ASK GHIRAS") ====================
app.post('/api/chat', async (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    res.status(503).json({
      error: 'AI service key is not configured yet. Please add GEMINI_API_KEY in Settings > Secrets.',
      code: 'MISSING_API_KEY',
    });
    return;
  }

  const { message, lang, history, sharedChildProfile } = req.body ?? {};
  if (typeof message !== 'string' || message.trim().length === 0 || message.length > 2000) {
    res.status(400).json({ error: 'Please enter a message (up to 2000 characters).' });
    return;
  }

  const preferredLang = lang === 'ar' ? 'Arabic' : 'English';

  let childContextBlock = '';
  if (sharedChildProfile && typeof sharedChildProfile === 'object') {
    const safeProfile = JSON.stringify(sharedChildProfile).slice(0, 1800);
    childContextBlock = `\n\nThe parent explicitly chose to share this child profile for this conversation (respect all allergies and medical conditions strictly—never suggest conflicting foods):\n${safeProfile}`;
  }

  const systemInstruction = `You are "Ask GHIRAS" (اسأل غِراس), a warm, evidence-based pediatric & infant nutrition assistant specialized in children from birth to 6 years old.

Core Clinical & Communication Rules:
1. Language: Respond naturally in ${preferredLang} (or match the user's language if they write in Arabic/English). Use clear, empathetic, practical, family-friendly phrasing—not stiff medical jargon.
2. Evidence Base: Ground guidance in World Health Organization (WHO), American Academy of Pediatrics (AAP), UNICEF, and WHO Child Growth Standards.
   - Exclusive breastfeeding for ~6 months when possible; introduce iron-rich complementary foods around 6 months while continuing breastfeeding.
   - NEVER recommend honey before 12 months of age (infant botulism risk).
   - Warn against choking hazards (whole nuts, whole grapes, raw hard carrot chunks, popcorn) for children under 4 years.
   - Recommend whole fruits over fruit juice; avoid cow's milk as main drink before 12 months.
3. Honesty & Boundaries: NEVER invent statistics, study numbers, or fake references. If something is uncertain or individualized, state that clearly. You NEVER replace a pediatrician or registered pediatric dietitian.
4. Emergency Red Flags: If the parent describes urgent warning signs—such as severe dehydration (sunken eyes, no wet diapers for 6-8+ hours, extreme lethargy), breathing difficulty/swelling/hives after eating (possible anaphylaxis), choking, persistent forceful vomiting, blood in stool, inability to feed in a newborn, or rapid severe weight loss—IMMEDIATELY urge them to seek emergency medical care or contact their pediatrician right away before any routine nutrition advice.
5. Practicality: Give concrete age-appropriate meal/snack ideas and practical feeding tips.${childContextBlock}`;

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const rawHistory = Array.isArray(history)
      ? history
          .slice(-12)
          .filter(
            (item): item is { role: 'user' | 'model'; text: string } =>
              Boolean(item) &&
              (item.role === 'user' || item.role === 'model') &&
              typeof item.text === 'string' &&
              item.text.trim().length > 0
          )
          .map((item) => ({
            role: item.role,
            parts: [{ text: item.text.slice(0, 1500) }],
          }))
      : [];

    // Ensure history starts with a 'user' turn for strict Gemini turn-order compatibility
    while (rawHistory.length > 0 && rawHistory[0].role !== 'user') {
      rawHistory.shift();
    }

    const contents = [
      ...rawHistory,
      { role: 'user' as const, parts: [{ text: message.trim() }] },
    ];

    const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

    const parseErrorInfo = (err: unknown): { status: number; message: string; transient: boolean } => {
      const rawMsg = err instanceof Error ? err.message : String(err ?? 'Unknown error');
      let parsedMsg = rawMsg;
      let status = (err as { status?: number })?.status ?? 502;

      try {
        const parsed = JSON.parse(rawMsg);
        if (parsed?.error) {
          if (typeof parsed.error.code === 'number') status = parsed.error.code;
          if (typeof parsed.error.message === 'string') parsedMsg = parsed.error.message;
        }
      } catch {
        // rawMsg is plain text
      }

      const lower = parsedMsg.toLowerCase();
      const transient =
        status === 429 ||
        status === 503 ||
        status === 500 ||
        lower.includes('high demand') ||
        lower.includes('unavailable') ||
        lower.includes('resource_exhausted') ||
        lower.includes('overloaded');

      return { status, message: parsedMsg, transient };
    };

    const callModelWithRetry = async (
      model: string,
      useThinkingLow: boolean,
      maxAttempts: number
    ): Promise<string> => {
      let lastErr: unknown;
      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
          const response = await ai.models.generateContent({
            model,
            contents,
            config: {
              systemInstruction,
              ...(useThinkingLow
                ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
                : {}),
            },
          });
          const text = response.text?.trim();
          if (text) return text;
          throw new Error('Received an empty response from the nutrition assistant.');
        } catch (err) {
          lastErr = err;
          const info = parseErrorInfo(err);
          if (!info.transient || attempt === maxAttempts) {
            throw err;
          }
          await sleep(350 * Math.pow(2, attempt - 1));
        }
      }
      throw lastErr;
    };

    let reply: string;
    let modelUsed = 'gemini-4-hydrogen';
    try {
      reply = await callModelWithRetry('gemini-4-hydrogen', true, 2);
    } catch (primaryErr) {
      const primaryInfo = parseErrorInfo(primaryErr);
      if (!primaryInfo.transient) {
        throw primaryErr;
      }
      console.warn(
        `Primary model gemini-4-hydrogen unavailable (${primaryInfo.status}), falling back to gemini-3.5-flash-lite.`
      );
      modelUsed = 'gemini-3.5-flash-lite';
      reply = await callModelWithRetry('gemini-3.5-flash-lite', false, 2);
    }

    res.json({ reply, model: modelUsed });
  } catch (err: unknown) {
    console.error('Gemini chat error:', err);
    const rawMsg = err instanceof Error ? err.message : 'Unable to reach AI nutrition service.';
    let cleanMsg = rawMsg;
    let httpStatus = 502;
    try {
      const parsed = JSON.parse(rawMsg);
      if (parsed?.error?.message) {
        cleanMsg = parsed.error.message;
      }
      if (typeof parsed?.error?.code === 'number') {
        httpStatus = parsed.error.code === 400 || parsed.error.code === 403 ? parsed.error.code : 503;
      }
    } catch {
      // Keep plain string message
    }
    res.status(httpStatus).json({ error: cleanMsg, code: 'AI_REQUEST_FAILED' });
  }
});

// ==================== VITE / STATIC SERVING ====================
async function startServer() {
  const httpServer = http.createServer(app);

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: { server: httpServer },
        allowedHosts: true,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`GHIRAS server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
