import express, { Request, Response, NextFunction } from 'express';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

dotenv.config();

const PORT = 3000;
const ADMIN_SECRET = '34-Maktab';

// In-memory server state (persisted to local JSON file when writable)
const DATA_DIR = path.resolve(process.cwd(), '.data');
const DATA_FILE = path.join(DATA_DIR, 'store.json');

interface DailySyncRecord {
  date: string;
  count: number;
  subjects: string[];
  createdAt: string;
}

interface PremiumCodeRecord {
  code: string;
  plan: 'monthly' | 'yearly';
  createdAt: string;
  note?: string;
  usedBy?: string;
  usedByUserId?: string;
  usedByGrade?: number;
  usedAt?: string;
}

interface PremiumRedemptionLog {
  id: string;
  code: string;
  plan: 'monthly' | 'yearly';
  fullName: string;
  username?: string;
  grade?: number;
  userId?: string;
  redeemedAt: string;
  message: string;
}

interface ServerStore {
  customSubjects: unknown[];
  customTopics: unknown[];
  customQuestions: any[];
  lastDailySyncDate: string | null;
  dailyHistory: DailySyncRecord[];
  lastDailyError: string | null;
  dailyVisitors: Record<string, string[]>;
  contactPhone: string;
  smsNote: string;
  premiumCodes: PremiumCodeRecord[];
  redemptionLogs: PremiumRedemptionLog[];
  leaderboard: Array<{
    userId: string;
    fullName: string;
    grade: number;
    avatar: string;
    totalPoints: number;
    testsCompleted: number;
    avgPercentage: number;
    streakDays: number;
  }>;
}

const DEFAULT_STORE: ServerStore = {
  customSubjects: [],
  customTopics: [],
  customQuestions: [],
  lastDailySyncDate: null,
  dailyHistory: [],
  lastDailyError: null,
  dailyVisitors: {},
  contactPhone: '+998 99 115 18 11',
  smsNote: 'Iltimos, telefon qilmang — faqat SMS yozing!',
  premiumCodes: [],
  redemptionLogs: [],
  leaderboard: [
    {
      userId: 'peer-1',
      fullName: 'Azizbek Karimov',
      grade: 10,
      avatar: 'avatar-blue',
      totalPoints: 1480,
      testsCompleted: 18,
      avgPercentage: 92,
      streakDays: 6,
    },
    {
      userId: 'peer-2',
      fullName: 'Madina Tursunova',
      grade: 9,
      avatar: 'avatar-indigo',
      totalPoints: 1320,
      testsCompleted: 15,
      avgPercentage: 89,
      streakDays: 5,
    },
    {
      userId: 'peer-3',
      fullName: 'Sardorbek Alimov',
      grade: 11,
      avatar: 'avatar-emerald',
      totalPoints: 1190,
      testsCompleted: 14,
      avgPercentage: 86,
      streakDays: 4,
    },
    {
      userId: 'peer-4',
      fullName: 'Dilnoza Rahimova',
      grade: 8,
      avatar: 'avatar-amber',
      totalPoints: 940,
      testsCompleted: 11,
      avgPercentage: 84,
      streakDays: 3,
    },
    {
      userId: 'peer-5',
      fullName: 'Jasur Abdullayev',
      grade: 7,
      avatar: 'avatar-blue',
      totalPoints: 760,
      testsCompleted: 9,
      avgPercentage: 81,
      streakDays: 2,
    },
  ],
};

const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function randomCodeSegment(length: number): string {
  const bytes = crypto.randomBytes(length);
  let out = '';
  for (let i = 0; i < length; i++) {
    out += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
  }
  return out;
}

function generateDistinctPremiumCode(
  plan: 'monthly' | 'yearly',
  existingCodes: Set<string>
): string {
  const prefix = plan === 'yearly' ? 'YIL' : 'OYL';
  let candidate = '';
  do {
    candidate = `${prefix}-${randomCodeSegment(4)}-${randomCodeSegment(4)}`;
  } while (existingCodes.has(candidate));
  existingCodes.add(candidate);
  return candidate;
}

function ensureInitialPremiumCodes(store: ServerStore): boolean {
  let changed = false;
  if (!Array.isArray(store.redemptionLogs)) {
    store.redemptionLogs = [];
    changed = true;
  }
  if (!Array.isArray(store.premiumCodes) || store.premiumCodes.length === 0) {
    const existing = new Set<string>();
    const now = new Date().toISOString();
    const initialPlans: Array<{ plan: 'monthly' | 'yearly'; note: string }> = [
      { plan: 'monthly', note: 'Maxfiy Oylik kod #1' },
      { plan: 'monthly', note: 'Maxfiy Oylik kod #2' },
      { plan: 'monthly', note: 'Maxfiy Oylik kod #3' },
      { plan: 'yearly', note: 'Maxfiy Yillik kod #1' },
      { plan: 'yearly', note: 'Maxfiy Yillik kod #2' },
    ];
    store.premiumCodes = initialPlans.map((item) => ({
      code: generateDistinctPremiumCode(item.plan, existing),
      plan: item.plan,
      createdAt: now,
      note: item.note,
    }));
    changed = true;
  }
  return changed;
}

function loadStore(): ServerStore {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
      const store: ServerStore = { ...DEFAULT_STORE, ...parsed };
      let migrated = false;

      if (!store.contactPhone || store.contactPhone === '+998 90 123 45 67') {
        store.contactPhone = '+998 99 115 18 11';
        migrated = true;
      }
      if (!store.smsNote || store.smsNote === 'Bu raqamga telefon qilmang — faqat SMS yozing!') {
        store.smsNote = 'Iltimos, telefon qilmang — faqat SMS yozing!';
        migrated = true;
      }
      if (Array.isArray(store.customQuestions)) {
        const filtered = store.customQuestions
          .filter((q: any) => String(q?.prompt || '').trim() !== 'Hisoblang: 4 * (3 + 4)')
          .map((q: any) => {
            if (Array.isArray(q?.explanation?.steps)) {
              const fixedSteps = q.explanation.steps.map((st: any) => {
                const t = String(st?.title || '');
                const c = String(st?.content || '').trim();
                if (!c && t.includes(':')) {
                  const idx = t.indexOf(':');
                  migrated = true;
                  return { title: t.slice(0, idx).trim(), content: t.slice(idx + 1).trim() };
                }
                return st;
              });
              return { ...q, explanation: { ...q.explanation, steps: fixedSteps } };
            }
            return q;
          });
        if (filtered.length !== store.customQuestions.length) {
          migrated = true;
        }
        store.customQuestions = filtered;
      }

      if (ensureInitialPremiumCodes(store)) {
        migrated = true;
      }

      if (migrated) {
        saveStore(store);
      }
      return store;
    }
  } catch {
    // ignore read errors
  }
  const fresh = structuredClone(DEFAULT_STORE);
  ensureInitialPremiumCodes(fresh);
  saveStore(fresh);
  return fresh;
}

function saveStore(store: ServerStore): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2), 'utf-8');
  } catch {
    // ignore if filesystem is read-only
  }
}

const serverStore: ServerStore = loadStore();
const activeAdminTokens = new Map<string, number>(); // token -> expiresAt

function parseCookies(req: Request): Record<string, string> {
  const header = req.headers.cookie || '';
  const result: Record<string, string> = {};
  header.split(';').forEach((pair) => {
    const idx = pair.indexOf('=');
    if (idx > -1) {
      const k = pair.slice(0, idx).trim();
      const v = decodeURIComponent(pair.slice(idx + 1).trim());
      result[k] = v;
    }
  });
  return result;
}

function getValidAdminToken(req: Request): string | null {
  const cookies = parseCookies(req);
  const bearer = req.headers.authorization?.startsWith('Bearer ')
    ? req.headers.authorization.slice(7)
    : undefined;
  const token = bearer || cookies['smart_admin_session'];
  if (!token) return null;
  const exp = activeAdminTokens.get(token);
  if (!exp || exp < Date.now()) {
    activeAdminTokens.delete(token);
    return null;
  }
  return token;
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const token = getValidAdminToken(req);
  if (!token) {
    res.status(401).json({ error: 'Administrator huquqi tasdiqlanmagan.' });
    return;
  }
  next();
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, aiAvailable: Boolean(process.env.GEMINI_API_KEY) });
  });

  // Server-verified Admin Authentication
  app.post('/api/auth/admin-login', (req, res) => {
    const { accessCode } = req.body as { accessCode?: string };
    if (typeof accessCode !== 'string' || !accessCode.trim()) {
      res.status(400).json({ error: 'Kirish kodi kiritilmadi.' });
      return;
    }
    const a = Buffer.from(accessCode.trim());
    const b = Buffer.from(ADMIN_SECRET);
    const matches = a.length === b.length && crypto.timingSafeEqual(a, b);

    if (!matches) {
      res.status(403).json({ error: 'Administrator kirish kodi noto‘g‘ri.' });
      return;
    }

    const token = crypto.randomBytes(24).toString('hex');
    activeAdminTokens.set(token, Date.now() + 1000 * 60 * 60 * 6); // 6 hours
    const isHttps = req.secure || req.headers['x-forwarded-proto'] === 'https';
    const cookieFlags = isHttps
      ? 'HttpOnly; Path=/; SameSite=None; Secure; Partitioned; Max-Age=21600'
      : 'HttpOnly; Path=/; SameSite=Lax; Max-Age=21600';
    res.setHeader('Set-Cookie', `smart_admin_session=${token}; ${cookieFlags}`);
    res.json({ ok: true, token });
  });

  app.post('/api/auth/admin-logout', (req, res) => {
    const token = getValidAdminToken(req);
    if (token) activeAdminTokens.delete(token);
    const isHttps = req.secure || req.headers['x-forwarded-proto'] === 'https';
    const clearFlags = isHttps
      ? 'HttpOnly; Path=/; SameSite=None; Secure; Partitioned; Max-Age=0'
      : 'HttpOnly; Path=/; SameSite=Lax; Max-Age=0';
    res.setHeader('Set-Cookie', `smart_admin_session=; ${clearFlags}`);
    res.json({ ok: true });
  });

  app.get('/api/auth/admin-status', (req, res) => {
    const token = getValidAdminToken(req);
    res.json({ isAdmin: Boolean(token) });
  });

  // Public custom catalog sync + daily AI status + SMS contact info + visitor stats
  app.get('/api/custom-catalog', (_req, res) => {
    res.json({
      subjects: serverStore.customSubjects,
      topics: serverStore.customTopics,
      questions: serverStore.customQuestions,
      dailySync: buildDailySyncStatus(),
      visitorStats: buildVisitorStats(),
      premiumContact: {
        contactPhone: serverStore.contactPhone || DEFAULT_STORE.contactPhone,
        smsNote: serverStore.smsNote || DEFAULT_STORE.smsNote,
      },
    });
  });

  // Accurate unique daily visitor counter (persisted per Tashkent day)
  app.post('/api/analytics/visit', (req, res) => {
    const { visitorId } = req.body as { visitorId?: string };
    const stats = recordDailyVisit(visitorId, req);
    res.json({ ok: true, visitorStats: stats });
  });

  app.get('/api/analytics/visitors', (_req, res) => {
    res.json({ ok: true, visitorStats: buildVisitorStats() });
  });

  // Public Premium activation code redemption (strict single-use per student)
  app.post('/api/premium/redeem', (req, res) => {
    const { code, userId, fullName, username, grade } = req.body as {
      code?: string;
      userId?: string;
      fullName?: string;
      username?: string;
      grade?: number;
    };
    const normalized = String(code || '').trim().toUpperCase();
    if (!normalized) {
      res.status(400).json({ error: 'Faollashtirish kodini kiriting.' });
      return;
    }

    const record = serverStore.premiumCodes.find(
      (c) => c.code.toUpperCase() === normalized
    );
    if (!record) {
      res.status(404).json({
        error: 'Faollashtirish kodi noto‘g‘ri. To‘g‘ri kod olish uchun SMS orqali administrator bilan bog‘laning.',
      });
      return;
    }

    if (record.usedBy || record.usedAt) {
      res.status(409).json({
        error: 'Bu faollashtirish kodi allaqachon ishlatilgan! Har bir kod faqat 1 nafar o‘quvchi uchun amal qiladi.',
      });
      return;
    }

    const cleanName = String(fullName || '').trim() || String(username || '').trim() || 'O‘quvchi';
    const cleanUsername = String(username || '').trim() || undefined;
    const cleanGrade = typeof grade === 'number' && grade >= 1 && grade <= 11 ? grade : undefined;
    const now = new Date().toISOString();
    const planLabel = record.plan === 'monthly' ? 'Oylik' : 'Yillik';

    record.usedBy = cleanUsername ? `${cleanName} (@${cleanUsername})` : cleanName;
    record.usedByUserId = typeof userId === 'string' ? userId : undefined;
    record.usedByGrade = cleanGrade;
    record.usedAt = now;

    const gradeSuffix = cleanGrade ? ` (${cleanGrade}-sinf)` : '';
    const logMessage = `${cleanName}${gradeSuffix} — ${record.code} kodi bilan ${planLabel} Premium tarifga kirdi!`;

    serverStore.redemptionLogs = [
      {
        id: `redeem-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
        code: record.code,
        plan: record.plan,
        fullName: cleanName,
        username: cleanUsername,
        grade: cleanGrade,
        userId: typeof userId === 'string' ? userId : undefined,
        redeemedAt: now,
        message: logMessage,
      },
      ...(serverStore.redemptionLogs || []),
    ].slice(0, 200);

    saveStore(serverStore);

    res.json({
      ok: true,
      plan: record.plan,
      message: `${planLabel} Premium muvaffaqiyatli faollashtirildi!`,
    });
  });

  // Protected Admin Routes
  app.get('/api/admin/stats', requireAdmin, (_req, res) => {
    res.json({
      customSubjectsCount: serverStore.customSubjects.length,
      customTopicsCount: serverStore.customTopics.length,
      customQuestionsCount: serverStore.customQuestions.length,
      registeredStudentsOnLeaderboard: serverStore.leaderboard.length,
      leaderboard: serverStore.leaderboard,
      visitorStats: buildVisitorStats(),
      redemptionLogs: serverStore.redemptionLogs || [],
    });
  });

  app.post('/api/admin/subjects', requireAdmin, (req, res) => {
    const subject = req.body;
    if (!subject?.id || !subject?.name) {
      res.status(400).json({ error: 'Fan nomi va ID majburiy.' });
      return;
    }
    serverStore.customSubjects.push(subject);
    saveStore(serverStore);
    res.json({ ok: true, subject });
  });

  app.delete('/api/admin/subjects/:id', requireAdmin, (req, res) => {
    const { id } = req.params;
    serverStore.customSubjects = serverStore.customSubjects.filter((s: any) => s.id !== id);
    serverStore.customTopics = serverStore.customTopics.filter((t: any) => t.subjectId !== id);
    saveStore(serverStore);
    res.json({ ok: true });
  });

  app.post('/api/admin/topics', requireAdmin, (req, res) => {
    const topic = req.body;
    if (!topic?.id || !topic?.name || !topic?.subjectId) {
      res.status(400).json({ error: 'Mavzu ma’lumotlari to‘liq emas.' });
      return;
    }
    serverStore.customTopics.push(topic);
    saveStore(serverStore);
    res.json({ ok: true, topic });
  });

  app.delete('/api/admin/topics/:id', requireAdmin, (req, res) => {
    const { id } = req.params;
    serverStore.customTopics = serverStore.customTopics.filter((t: any) => t.id !== id);
    saveStore(serverStore);
    res.json({ ok: true });
  });

  app.post('/api/admin/questions', requireAdmin, (req, res) => {
    const question = req.body;
    if (!question?.id || !question?.prompt || !Array.isArray(question?.options)) {
      res.status(400).json({ error: 'Savol ma’lumotlari noto‘g‘ri.' });
      return;
    }
    serverStore.customQuestions.unshift(question);
    saveStore(serverStore);
    res.json({ ok: true, question });
  });

  app.put('/api/admin/questions/:id', requireAdmin, (req, res) => {
    const { id } = req.params;
    const idx = serverStore.customQuestions.findIndex((q: any) => q.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Savol topilmadi.' });
      return;
    }
    serverStore.customQuestions[idx] = { ...(serverStore.customQuestions[idx] as object), ...req.body };
    saveStore(serverStore);
    res.json({ ok: true, question: serverStore.customQuestions[idx] });
  });

  app.delete('/api/admin/questions/:id', requireAdmin, (req, res) => {
    const { id } = req.params;
    serverStore.customQuestions = serverStore.customQuestions.filter((q: any) => q.id !== id);
    saveStore(serverStore);
    res.json({ ok: true });
  });

  // Protected Admin Premium & SMS Contact Management
  app.get('/api/admin/premium-settings', requireAdmin, (_req, res) => {
    res.json({
      contactPhone: serverStore.contactPhone || DEFAULT_STORE.contactPhone,
      smsNote: serverStore.smsNote || DEFAULT_STORE.smsNote,
      premiumCodes: serverStore.premiumCodes || [],
      redemptionLogs: serverStore.redemptionLogs || [],
    });
  });

  app.put('/api/admin/premium-settings', requireAdmin, (req, res) => {
    const { contactPhone, smsNote } = req.body as { contactPhone?: string; smsNote?: string };
    if (typeof contactPhone === 'string' && contactPhone.trim()) {
      serverStore.contactPhone = contactPhone.trim();
    }
    if (typeof smsNote === 'string' && smsNote.trim()) {
      serverStore.smsNote = smsNote.trim();
    }
    saveStore(serverStore);
    res.json({
      ok: true,
      contactPhone: serverStore.contactPhone,
      smsNote: serverStore.smsNote,
    });
  });

  app.post('/api/admin/premium-codes', requireAdmin, (req, res) => {
    const { plan = 'monthly', customCode, note } = req.body as {
      plan?: 'monthly' | 'yearly';
      customCode?: string;
      note?: string;
    };
    const safePlan = plan === 'yearly' ? 'yearly' : 'monthly';
    const existingSet = new Set(
      (serverStore.premiumCodes || []).map((c) => c.code.toUpperCase())
    );

    let code: string;
    const trimmedCustom = typeof customCode === 'string' ? customCode.trim().toUpperCase() : '';
    if (trimmedCustom) {
      if (!/^[A-Z0-9_-]{4,32}$/.test(trimmedCustom)) {
        res.status(400).json({
          error:
            "Maxsus kod 4–32 belgidan iborat bo‘lishi va faqat lotin harflari, raqamlar, '-' yoki '_' dan iborat bo‘lishi kerak.",
        });
        return;
      }
      if (existingSet.has(trimmedCustom)) {
        res.status(409).json({
          error: 'Bu maxsus kod allaqachon mavjud. Boshqa noyob kod kiriting.',
        });
        return;
      }
      code = trimmedCustom;
    } else {
      code = generateDistinctPremiumCode(safePlan, existingSet);
    }

    const record: PremiumCodeRecord = {
      code,
      plan: safePlan,
      createdAt: new Date().toISOString(),
      note: typeof note === 'string' && note.trim() ? note.trim() : undefined,
    };
    serverStore.premiumCodes = [record, ...(serverStore.premiumCodes || [])].slice(0, 200);
    saveStore(serverStore);
    res.json({ ok: true, record });
  });

  app.delete('/api/admin/premium-codes/:code', requireAdmin, (req, res) => {
    const target = String(req.params.code || '').toUpperCase();
    serverStore.premiumCodes = (serverStore.premiumCodes || []).filter(
      (c) => c.code.toUpperCase() !== target
    );
    saveStore(serverStore);
    res.json({ ok: true });
  });

  // Leaderboard Sync
  app.get('/api/leaderboard', (_req, res) => {
    const sorted = [...serverStore.leaderboard].sort((a, b) => b.totalPoints - a.totalPoints);
    res.json({ leaderboard: sorted });
  });

  app.post('/api/leaderboard/sync', (req, res) => {
    const entry = req.body;
    if (!entry?.userId || !entry?.fullName) {
      res.status(400).json({ error: 'Foydalanuvchi ma’lumotlari yetarli emas.' });
      return;
    }
    const idx = serverStore.leaderboard.findIndex((u) => u.userId === entry.userId);
    if (idx >= 0) {
      serverStore.leaderboard[idx] = entry;
    } else {
      serverStore.leaderboard.push(entry);
    }
    saveStore(serverStore);
    const sorted = [...serverStore.leaderboard].sort((a, b) => b.totalPoints - a.totalPoints);
    res.json({ ok: true, leaderboard: sorted });
  });

  // Daily automatic AI question bank synchronization
  app.get('/api/ai/daily-status', (_req, res) => {
    res.json({
      ok: true,
      aiAvailable: Boolean(process.env.GEMINI_API_KEY),
      dailySync: buildDailySyncStatus(),
    });
  });

  app.post('/api/ai/daily-sync', async (req, res) => {
    const force = Boolean((req.body as { force?: boolean })?.force);
    const result = await runDailyQuestionSync(force);
    if (!result.ok) {
      res.status(result.statusCode || 503).json({
        ok: false,
        available: false,
        addedCount: 0,
        questions: [],
        dailySync: buildDailySyncStatus(),
        message: result.message,
      });
      return;
    }
    res.json({
      ok: true,
      available: true,
      addedCount: result.addedQuestions.length,
      questions: result.addedQuestions,
      dailySync: buildDailySyncStatus(),
      message: result.message,
    });
  });

  // On-demand AI Question Generation via @google/genai (server-side only)
  app.post('/api/ai/generate-questions', async (req, res) => {
    const {
      subjectId,
      subjectName,
      topicId,
      topicName,
      grade,
      difficulty,
      count = 5,
      existingPrompts = [],
    } = req.body as {
      subjectId: string;
      subjectName: string;
      topicId: string;
      topicName: string;
      grade: number;
      difficulty: string;
      count?: number;
      existingPrompts?: string[];
    };

    if (!subjectId || !subjectName) {
      res.status(400).json({ available: false, questions: [], message: 'Fan ma’lumotlari ko‘rsatilmagan.' });
      return;
    }

    const result = await generateQuestionsWithGemini({
      subjectId,
      subjectName,
      topicId: topicId || 'all',
      topicName: topicName || `${subjectName} umumiy mavzulari`,
      grade: Number(grade) || 7,
      difficulty: difficulty || 'all',
      count: Number(count) || 5,
      existingPrompts: Array.isArray(existingPrompts) ? existingPrompts : [],
    });

    if (!result.ok) {
      res.status(result.statusCode || 502).json({
        available: false,
        questions: [],
        message: result.message,
      });
      return;
    }

    if (result.questions.length > 0) {
      serverStore.customQuestions = [...result.questions, ...serverStore.customQuestions].slice(0, 2500);
      saveStore(serverStore);
    }

    res.json({ available: true, questions: result.questions, dailySync: buildDailySyncStatus() });
  });

  // On-demand AI Language Studio Lesson & Practice Generator
  app.post('/api/ai/language-lesson', async (req, res) => {
    const {
      languageId = 'ingliz-tili',
      level = 'A1',
      topicHint = 'Kundalik muloqot va grammatika',
    } = req.body as {
      languageId?: 'ingliz-tili' | 'rus-tili' | 'ona-tili';
      level?: 'A1' | 'A2' | 'B1' | 'B2';
      topicHint?: string;
    };

    const result = await generateLanguageLessonWithGemini({
      languageId,
      level,
      topicHint: String(topicHint || '').trim() || 'Kundalik muloqot va grammatika',
    });

    if (!result.ok) {
      res.status(result.statusCode || 502).json({
        ok: false,
        message: result.message,
      });
      return;
    }

    res.json({ ok: true, lesson: result.lesson });
  });

  // Vite dev middleware or static production build
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SMART SCHOOL server running at http://localhost:${PORT}`);
    // Fast boot sync so today's fresh AI questions are available immediately
    setTimeout(() => {
      if (process.env.GEMINI_API_KEY) {
        void runDailyQuestionSync(false);
      }
    }, 1500);
    // Check every 5 minutes until today's batch succeeds; guarantees 100% daily population
    setInterval(() => {
      if (process.env.GEMINI_API_KEY) {
        const today = getTashkentDateString();
        const todayCount = serverStore.customQuestions.filter(
          (q: any) => q?.source === 'ai' && q?.generatedDate === today
        ).length;
        if (serverStore.lastDailySyncDate !== today || todayCount === 0) {
          void runDailyQuestionSync(false);
        }
      }
    }, 5 * 60 * 1000);
  });
}

const DAILY_SUBJECT_POOL = [
  { id: 'matematika', name: 'Matematika', topicId: 'mat-murakkab', topicName: 'Matematik masalalar va amallar', minGrade: 3, maxGrade: 11 },
  { id: 'algebra', name: 'Algebra', topicId: 'alg-tenglama', topicName: 'Tenglamalar va funksiyalar', minGrade: 7, maxGrade: 11 },
  { id: 'geometriya', name: 'Geometriya', topicId: 'geo-uchburchak', topicName: 'Uchburchaklar, burchaklar va yuzalar', minGrade: 7, maxGrade: 11 },
  { id: 'ona-tili', name: 'Ona tili', topicId: 'ona-morfologiya', topicName: 'Fonetika, leksika va morfologiya', minGrade: 3, maxGrade: 11 },
  { id: 'adabiyot', name: 'Adabiyot', topicId: 'ada-mumtoz', topicName: 'O‘zbek va jahon adabiyoti', minGrade: 5, maxGrade: 11 },
  { id: 'ingliz-tili', name: 'Ingliz tili', topicId: 'eng-tenses', topicName: 'Grammar, Tenses va Vocabulary', minGrade: 3, maxGrade: 11 },
  { id: 'rus-tili', name: 'Rus tili', topicId: 'rus-padej', topicName: 'Grammatika, kelishiklar va fe’l zamonlari', minGrade: 4, maxGrade: 11 },
  { id: 'ozbekiston-tarixi', name: 'O‘zbekiston tarixi', topicId: 'ozt-temur', topicName: 'Qadimgi davlatlar, Temuriylar va yangi davr', minGrade: 5, maxGrade: 11 },
  { id: 'jahon-tarixi', name: 'Jahon tarixi', topicId: 'jht-qadimgi', topicName: 'Qadimgi dunyo va o‘rta asrlar tarixi', minGrade: 5, maxGrade: 11 },
  { id: 'geografiya', name: 'Geografiya', topicId: 'geg-materik', topicName: 'Materiklar, okeanlar va O‘zbekiston geografiyasi', minGrade: 5, maxGrade: 11 },
  { id: 'biologiya', name: 'Biologiya', topicId: 'bio-hujayra', topicName: 'Hujayra, botanika, zoologiya va genetika', minGrade: 5, maxGrade: 11 },
  { id: 'kimyo', name: 'Kimyo', topicId: 'kim-reaksiya', topicName: 'Atom, davriy jadval va reaksiyalar', minGrade: 7, maxGrade: 11 },
  { id: 'fizika', name: 'Fizika', topicId: 'fiz-mexanika', topicName: 'Mexanika, harakat, elektr va optika', minGrade: 6, maxGrade: 11 },
  { id: 'informatika', name: 'Informatika', topicId: 'inf-algoritm', topicName: 'Sanoq sistemalari, algoritm va tarmoqlar', minGrade: 5, maxGrade: 11 },
  { id: 'tabiiy-fanlar', name: 'Tabiiy fanlar', topicId: 'tab-tabiat', topicName: 'Tabiat hodisalari va tirik tabiat', minGrade: 1, maxGrade: 6 },
  { id: 'tarbiya', name: 'Tarbiya', topicId: 'tar-axloq', topicName: 'Axloq, mas’uliyat va ma’naviy kamolot', minGrade: 3, maxGrade: 11 },
  { id: 'huquq-asoslari', name: 'Huquq asoslari', topicId: 'huq-konst', topicName: 'Konstitutsiya va fuqarolik huquqi', minGrade: 8, maxGrade: 11 },
  { id: 'iqtisodiyot', name: 'Iqtisodiy bilim asoslari', topicId: 'iqt-bozor', topicName: 'Bozor, talab, taklif va byudjet', minGrade: 8, maxGrade: 11 },
  { id: 'astronomiya', name: 'Astronomiya', topicId: 'ast-quyosh', topicName: 'Quyosh tizimi va Koinot', minGrade: 10, maxGrade: 11 },
  { id: 'iq-mantiq', name: 'Mantiq va IQ', topicId: 'iq-matmantiq', topicName: 'Sonlar, mantiqiy topishmoqlar va boshqotirmalar', minGrade: 4, maxGrade: 11 },
];

function getTashkentDateString(offsetDays = 0): string {
  const target = new Date(Date.now() + offsetDays * 86400000);
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Tashkent',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(target);
  } catch {
    return target.toISOString().slice(0, 10);
  }
}

function recordDailyVisit(rawVisitorId: string | undefined, req: Request) {
  const today = getTashkentDateString(0);
  if (!serverStore.dailyVisitors || typeof serverStore.dailyVisitors !== 'object') {
    serverStore.dailyVisitors = {};
  }

  let vid = String(rawVisitorId || '').trim();
  if (!vid || vid.length < 6) {
    const ip = String(req.headers['x-forwarded-for'] || req.ip || 'local');
    const ua = String(req.headers['user-agent'] || 'browser');
    vid = 'auto-' + crypto.createHash('sha256').update(`${ip}|${ua}`).digest('hex').slice(0, 16);
  }

  const list = Array.isArray(serverStore.dailyVisitors[today]) ? serverStore.dailyVisitors[today] : [];
  if (!list.includes(vid)) {
    serverStore.dailyVisitors[today] = [...list, vid];
    // Prune older than 30 days
    const allowedDates = new Set(Array.from({ length: 30 }, (_, i) => getTashkentDateString(-i)));
    for (const key of Object.keys(serverStore.dailyVisitors)) {
      if (!allowedDates.has(key)) {
        delete serverStore.dailyVisitors[key];
      }
    }
    saveStore(serverStore);
  }

  return buildVisitorStats();
}

function buildVisitorStats() {
  const map = serverStore.dailyVisitors || {};
  const todayDate = getTashkentDateString(0);
  const yesterdayDate = getTashkentDateString(-1);

  const todayVisitors = Array.isArray(map[todayDate]) ? map[todayDate].length : 0;
  const yesterdayVisitors = Array.isArray(map[yesterdayDate]) ? map[yesterdayDate].length : 0;

  const uniqueSet = new Set<string>();
  for (const arr of Object.values(map)) {
    if (Array.isArray(arr)) {
      for (const id of arr) uniqueSet.add(id);
    }
  }

  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const offset = i - 6;
    const date = getTashkentDateString(offset);
    const arr = Array.isArray(map[date]) ? map[date] : [];
    const label = new Date(`${date}T12:00:00Z`).toLocaleDateString('uz-UZ', { weekday: 'short' });
    return {
      date,
      label,
      count: arr.length,
    };
  });

  return {
    todayDate,
    todayVisitors,
    yesterdayVisitors,
    totalUniqueVisits: uniqueSet.size,
    last7Days,
  };
}

function normalizePromptText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function buildDailySyncStatus() {
  const today = getTashkentDateString();
  const todayQuestionsCount = serverStore.customQuestions.filter(
    (q: any) => q?.source === 'ai' && q?.generatedDate === today
  ).length;
  const totalAiQuestions = serverStore.customQuestions.filter(
    (q: any) => q?.source === 'ai'
  ).length;

  return {
    today,
    lastDailySyncDate: serverStore.lastDailySyncDate,
    isSyncedToday: serverStore.lastDailySyncDate === today && todayQuestionsCount > 0,
    todayCount: todayQuestionsCount,
    totalAiQuestions,
    recentDays: (serverStore.dailyHistory || []).slice(0, 7),
    lastError: serverStore.lastDailyError,
  };
}

function classifyGeminiError(err: any): { statusCode: number; retryable: boolean; message: string } {
  const rawMsg = String(err?.message || err || '');
  const status = Number(err?.status || err?.code || 0);

  if (
    status === 400 ||
    status === 401 ||
    status === 403 ||
    rawMsg.includes('API_KEY_INVALID') ||
    rawMsg.includes('PERMISSION_DENIED') ||
    rawMsg.includes('API key')
  ) {
    return {
      statusCode: status === 400 ? 400 : 403,
      retryable: false,
      message:
        'Gemini API kaliti tasdiqlanmadi. Iltimos, Settings > Secrets bo‘limidagi GEMINI_API_KEY qiymatini tekshiring.',
    };
  }

  if (status === 429 || rawMsg.includes('RESOURCE_EXHAUSTED')) {
    return {
      statusCode: 429,
      retryable: true,
      message: 'AI so‘rovlar limiti vaqtincha to‘ldi. Bir ozdan so‘ng qayta urinib ko‘ring.',
    };
  }

  if (status >= 500 || rawMsg.includes('UNAVAILABLE') || rawMsg.includes('503') || rawMsg.includes('fetch')) {
    return {
      statusCode: 503,
      retryable: true,
      message: 'Gemini AI serveri hozirda band. Birozdan so‘ng qayta urinib ko‘ring.',
    };
  }

  return {
    statusCode: 502,
    retryable: false,
    message: 'AI savol yaratishda xatolik yuz berdi. Qayta urinib ko‘ring.',
  };
}

async function generateQuestionsWithGemini(params: {
  subjectId: string;
  subjectName: string;
  topicId: string;
  topicName: string;
  grade: number;
  difficulty: string;
  count: number;
  existingPrompts?: string[];
}): Promise<{ ok: boolean; statusCode?: number; message?: string; questions: any[] }> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return {
      ok: false,
      statusCode: 503,
      message: 'GEMINI_API_KEY sozlanmagan. Settings > Secrets bo‘limiga API kalitni kiriting.',
      questions: [],
    };
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  const today = getTashkentDateString();
  const safeCount = Math.min(Math.max(Number(params.count) || 5, 1), 8);

  const serverExistingForSubject = serverStore.customQuestions
    .filter((q: any) => q?.subjectId === params.subjectId)
    .map((q: any) => String(q.prompt || ''));
  const combinedExisting = [...(params.existingPrompts || []), ...serverExistingForSubject];
  const existingSet = new Set(combinedExisting.map(normalizePromptText));
  const avoidList = combinedExisting
    .filter(Boolean)
    .slice(0, 15)
    .map((p) => `- ${p}`)
    .join('\n');

  const difficultyGuidance =
    params.difficulty === 'all'
      ? "aralash o'rta va qiyin (PISA, olimpiada va mantiqiy tahlilga yo'naltirilgan, oddiy yodlash yoki jo'n arifmetika bo'lmagan)"
      : params.difficulty === 'oson'
      ? "oson, lekin qiziqarli va mantiqiy fikrlashga undaydigan (jo'n hisob-kitob emas)"
      : params.difficulty === 'orta'
      ? "o'rta-yuqori, tahliliy va zamonaviy hayotiy vaziyatga asoslangan"
      : "qiyin, chuqur intellektual, olimpiada va nostandart mantiqiy fikrlash darajasida";

  const systemInstruction = `Sen SMART SCHOOL ta'lim platformasining bosh metodisti va PISA/olimpiada testlari muallifisan.
Qat'iy sifat va aniqlik talablari:
1. Savollar O'zbek tilida (rus tili va ingliz tili fanlarida tegishli til namunasi bilan), 100% ilmiy/matematik aniq, zamonaviy, qiziqarli va intellektual bo'lishi shart.
2. Jo'n, ibtidoiy yoki zerikarli savollar (masalan: "4*(3+4) nechiga teng?", "2+2=?") MUTLAQO TAQIQLANADI.
3. Savol matni tanlangan ${params.grade}-sinf darajasiga mos, lekin o'quvchidan mantiqiy fikrlash, tahlil, taqqoslash yoki zamonaviy hayotiy/ilmiy vaziyatni yechishni talab qilsin (PISA va zamonaviy intellektual test uslubida).
4. O'Z-O'ZINI TEKSHIRISH (JUDA MUHIM): "correctIndex" dagi "options[correctIndex]" qiymati savol so'ragan o'lchov birligi va "steps" hamda "summary" da chiqarilgan yakuniy natija bilan 100% bir xil bo'lishi SHART! Noto'g'ri yechiladigan yoki variantlari savolga mos kelmaydigan (masalan, santimetr so'rab "nuqta" variantini beradigan) savol yaratma.
5. 4 ta javob varianti (options) o'zaro takrorlanmasin va faqat 1 tasi to'g'ri bo'lsin.
6. "steps" massivida kamida 3 ta bosqich bo'lsin; har bir bosqichda qisqa "title" va alohida to'liq "content" majburiy to'ldirilsin.`;

  const prompt = `Sana: ${today}. "${params.subjectName}" fani bo'yicha ${params.grade}-sinf o'quvchilari uchun "${params.topicName}" mavzusida ${difficultyGuidance} ${safeCount} ta mutlaqo yangi, qiziqarli, intellektual, zamonaviy va 100% to'g'ri yechilgan test savoli tuz. Har bir savolda aniq 4 ta variant (options), aniq 1 ta to'g'ri javob indeksi (correctIndex: 0..3), summary, formulaOrRule va 3 bosqichli tekshirilgan yechim (steps) bo'lsin.${avoidList ? `\nQuyidagi mavjud savollarni takrorlama:\n${avoidList}` : ''}`;

  const STEM_SUBJECTS = new Set([
    'matematika',
    'algebra',
    'geometriya',
    'fizika',
    'kimyo',
    'informatika',
    'iq-mantiq',
  ]);
  const isStem = STEM_SUBJECTS.has(params.subjectId);
  // Fast smart routing: hydrogen (LOW thinking) first for STEM accuracy+speed; flash-lite first for humanities/languages (~1.5s)
  const modelsToTry = isStem
    ? (['gemini-4-hydrogen', 'gemini-3.1-flash-lite', 'gemini-4-hydrogen'] as const)
    : (['gemini-3.1-flash-lite', 'gemini-4-hydrogen', 'gemini-3.1-flash-lite'] as const);

  let lastErr: any = null;
  for (let attempt = 0; attempt < modelsToTry.length; attempt++) {
    const targetModel = modelsToTry[attempt];
    try {
      const response = await Promise.race([
        ai.models.generateContent({
          model: targetModel,
          contents: prompt,
          config: {
            systemInstruction,
            ...(targetModel === 'gemini-4-hydrogen'
              ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
              : {}),
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ['prompt', 'options', 'correctIndex', 'summary', 'steps'],
                properties: {
                  prompt: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  correctIndex: { type: Type.INTEGER },
                  summary: { type: Type.STRING },
                  formulaOrRule: { type: Type.STRING },
                  steps: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      required: ['title', 'content'],
                      properties: {
                        title: { type: Type.STRING },
                        content: { type: Type.STRING },
                      },
                    },
                  },
                },
              },
            },
          },
        }),
        new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error('503 AI request timeout')), 16000)
        ),
      ]);

      const raw = JSON.parse((response.text ?? '[]').trim());
      const nowStamp = Date.now();
      const questions: any[] = [];

      for (const [idx, item] of (Array.isArray(raw) ? raw : []).entries()) {
        if (!item?.prompt || !Array.isArray(item?.options) || item.options.length !== 4) continue;
        const cleanPrompt = String(item.prompt).trim();
        const norm = normalizePromptText(cleanPrompt);
        if (!norm || existingSet.has(norm)) continue;
        existingSet.add(norm);

        const cleanedSteps =
          Array.isArray(item.steps) && item.steps.length > 0
            ? item.steps.map((st: any, sIdx: number) => {
                const rawTitle = String(st?.title || `${sIdx + 1}-qadam`).trim();
                const rawContent = String(st?.content || '').trim();
                if (!rawContent && rawTitle.includes(':')) {
                  const colonIdx = rawTitle.indexOf(':');
                  return {
                    title: rawTitle.slice(0, colonIdx).trim(),
                    content: rawTitle.slice(colonIdx + 1).trim(),
                  };
                }
                return {
                  title: rawTitle,
                  content: rawContent || String(item.summary || 'Mantiqiy tahlil bosqichi.'),
                };
              })
            : [{ title: '1. Yechim', content: String(item.summary || '') }];

        questions.push({
          id: `ai-${params.subjectId}-${nowStamp}-${idx}`,
          semanticKey: `ai-${params.subjectId}-${params.topicId}-${nowStamp}-${idx}`,
          subjectId: params.subjectId,
          topicId: params.topicId === 'all' ? `${params.subjectId}-ai` : params.topicId,
          grades: [Number(params.grade) || 7],
          difficulty:
            params.difficulty === 'all' ? (idx % 2 === 0 ? 'orta' : 'qiyin') : params.difficulty,
          prompt: cleanPrompt,
          options: [
            String(item.options[0]),
            String(item.options[1]),
            String(item.options[2]),
            String(item.options[3]),
          ],
          correctIndex: Math.min(Math.max(Number(item.correctIndex) || 0, 0), 3),
          explanation: {
            summary: String(item.summary || 'To‘g‘ri javob izohi.'),
            formulaOrRule: item.formulaOrRule ? String(item.formulaOrRule) : undefined,
            steps: cleanedSteps,
          },
          source: 'ai',
          generatedDate: today,
        });
      }

      if (questions.length === 0) {
        throw new Error('503 AI returned empty question list');
      }

      return { ok: true, questions };
    } catch (err: any) {
      lastErr = err;
      const classified = classifyGeminiError(err);
      if (!classified.retryable || attempt === modelsToTry.length - 1) {
        console.error('Gemini API error:', err?.message || err);
        return {
          ok: false,
          statusCode: classified.statusCode,
          message: classified.message,
          questions: [],
        };
      }
      await new Promise((resolve) => setTimeout(resolve, 250 * (attempt + 1)));
    }
  }

  const fallbackInfo = classifyGeminiError(lastErr);
  return {
    ok: false,
    statusCode: fallbackInfo.statusCode,
    message: fallbackInfo.message,
    questions: [],
  };
}

async function generateLanguageLessonWithGemini(params: {
  languageId: 'ingliz-tili' | 'rus-tili' | 'ona-tili';
  level: 'A1' | 'A2' | 'B1' | 'B2';
  topicHint: string;
}): Promise<{ ok: boolean; statusCode?: number; message?: string; lesson?: any }> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return {
      ok: false,
      statusCode: 503,
      message: 'GEMINI_API_KEY sozlanmagan. Settings > Secrets bo‘limiga API kalitni kiriting.',
    };
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

  const langLabel =
    params.languageId === 'ingliz-tili'
      ? 'Ingliz tili (English)'
      : params.languageId === 'rus-tili'
      ? 'Rus tili (Русский язык)'
      : 'O‘zbek ona tili va adabiy nutq';

  const systemInstruction = `Sen SMART SCHOOL til o‘qitish markazining professional metodisti va polyglot o‘qituvchisan.
Vazifa: O‘zbek tilida o‘qiydigan o‘quvchiga ${langLabel} fanini ${params.level} darajada chuqur, tushunarli va qiziqarli o‘rgatish.
Qat'iy qoidalar:
1. Barcha tushuntirishlar aniq va ravon O‘zbek tilida bo‘lsin.
2. "exampleTarget" va "lineTarget" maydonlarida o‘rganilayotgan til (${langLabel}) dagi haqiqiy, jonli jumlalar yozilsin; "exampleUzbek" / "lineUzbek" da esa aniq o‘zbekcha tarjima/izoh berilsin.
3. "rules" da kamida 3 ta aniq qoida, "dialogue" da 4 ta jonli suhbat qatori, "vocabulary" da 6 ta muhim so‘z (transkripsiyasi bilan), "quiz" da 4 ta sifatli test savoli (har birida 4 variant va aniq correctIndex 0..3) bo‘lsin.`;

  const prompt = `Til: ${langLabel}. Daraja: ${params.level}. Mavzu: "${params.topicHint}". Shu mavzuda to‘liq interaktiv dars to‘plamini (grammatika, dialog, lug‘at va amaliy test) yarat.`;

  const modelsToTry = ['gemini-3.1-flash-lite', 'gemini-4-hydrogen'] as const;
  let lastErr: any = null;
  for (let attempt = 0; attempt < modelsToTry.length; attempt++) {
    const model = modelsToTry[attempt];
    try {
      const response = await Promise.race([
        ai.models.generateContent({
          model,
          contents: prompt,
          config: {
            systemInstruction,
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              required: ['title', 'subtitle', 'grammarSummary', 'rules', 'dialogue', 'vocabulary', 'quiz'],
              properties: {
                title: { type: Type.STRING },
                subtitle: { type: Type.STRING },
                grammarSummary: { type: Type.STRING },
                rules: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    required: ['ruleTitle', 'explanation', 'exampleTarget', 'exampleUzbek'],
                    properties: {
                      ruleTitle: { type: Type.STRING },
                      explanation: { type: Type.STRING },
                      exampleTarget: { type: Type.STRING },
                      exampleUzbek: { type: Type.STRING },
                    },
                  },
                },
                dialogue: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    required: ['speaker', 'lineTarget', 'lineUzbek'],
                    properties: {
                      speaker: { type: Type.STRING },
                      lineTarget: { type: Type.STRING },
                      lineUzbek: { type: Type.STRING },
                    },
                  },
                },
                vocabulary: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    required: ['word', 'transcription', 'translation', 'exampleTarget', 'exampleUzbek'],
                    properties: {
                      word: { type: Type.STRING },
                      transcription: { type: Type.STRING },
                      translation: { type: Type.STRING },
                      exampleTarget: { type: Type.STRING },
                      exampleUzbek: { type: Type.STRING },
                    },
                  },
                },
                quiz: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    required: ['prompt', 'options', 'correctIndex', 'explanation'],
                    properties: {
                      prompt: { type: Type.STRING },
                      options: { type: Type.ARRAY, items: { type: Type.STRING } },
                      correctIndex: { type: Type.INTEGER },
                      explanation: { type: Type.STRING },
                    },
                  },
                },
              },
            },
          },
        }),
        new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error('503 AI language timeout')), 18000)
        ),
      ]);

      const parsed = JSON.parse((response.text ?? '{}').trim());
      if (!parsed?.title || !Array.isArray(parsed?.vocabulary) || !Array.isArray(parsed?.quiz)) {
        throw new Error('503 Invalid AI language lesson payload');
      }

      return {
        ok: true,
        lesson: {
          id: `ai-lang-${params.languageId}-${Date.now()}`,
          languageId: params.languageId,
          level: params.level,
          title: String(parsed.title),
          subtitle: String(parsed.subtitle || params.topicHint),
          grammarSummary: String(parsed.grammarSummary || ''),
          rules: Array.isArray(parsed.rules) ? parsed.rules : [],
          dialogue: Array.isArray(parsed.dialogue) ? parsed.dialogue : [],
          vocabulary: Array.isArray(parsed.vocabulary) ? parsed.vocabulary : [],
          quiz: (Array.isArray(parsed.quiz) ? parsed.quiz : [])
            .filter((q: any) => q?.prompt && Array.isArray(q?.options) && q.options.length === 4)
            .map((q: any) => ({
              prompt: String(q.prompt),
              options: [String(q.options[0]), String(q.options[1]), String(q.options[2]), String(q.options[3])],
              correctIndex: Math.min(Math.max(Number(q.correctIndex) || 0, 0), 3),
              explanation: String(q.explanation || 'To‘g‘ri javob izohi.'),
            })),
        },
      };
    } catch (err: any) {
      lastErr = err;
      const classified = classifyGeminiError(err);
      if (!classified.retryable || attempt === modelsToTry.length - 1) {
        return { ok: false, statusCode: classified.statusCode, message: classified.message };
      }
    }
  }

  const info = classifyGeminiError(lastErr);
  return { ok: false, statusCode: info.statusCode, message: info.message };
}

let dailySyncInFlight: Promise<{
  ok: boolean;
  statusCode?: number;
  message: string;
  addedQuestions: any[];
}> | null = null;

async function runDailyQuestionSync(force: boolean) {
  if (dailySyncInFlight) {
    if (!force) return dailySyncInFlight;
    await dailySyncInFlight.catch(() => {});
  }

  dailySyncInFlight = (async () => {
    try {
      const today = getTashkentDateString();
      if (!force && serverStore.lastDailySyncDate === today) {
        const todayCount = serverStore.customQuestions.filter(
          (q: any) => q?.source === 'ai' && q?.generatedDate === today
        ).length;
        if (todayCount > 0) {
          return {
            ok: true,
            message: `Bugun (${today}) uchun ${todayCount} ta yangi AI savol bazada mavjud.`,
            addedQuestions: [],
          };
        }
      }

      // Parallel 4-subject daily batch across all 20 subjects (fast 3-6s total)
      const dayNum = Math.floor(Date.now() / 86400000);
      const batchOffset = force ? serverStore.customQuestions.length : 0;
      const pickedSubjects = [0, 1, 2, 3].map((i) => {
        const idx = (dayNum * 4 + i + batchOffset) % DAILY_SUBJECT_POOL.length;
        return DAILY_SUBJECT_POOL[idx];
      });

      const batchResults = await Promise.all(
        pickedSubjects.map(async (subj, i) => {
          const gradeSpan = subj.maxGrade - subj.minGrade + 1;
          const chosenGrade = subj.minGrade + ((dayNum + i + batchOffset) % gradeSpan);
          const res = await generateQuestionsWithGemini({
            subjectId: subj.id,
            subjectName: subj.name,
            topicId: subj.topicId,
            topicName: subj.topicName,
            grade: chosenGrade,
            difficulty: 'all',
            count: 4,
          });
          return { subj, res };
        })
      );

      const addedQuestions: any[] = [];
      const subjectNames: string[] = [];
      let lastErrorMsg: string | null = null;
      let lastStatusCode = 503;

      for (const item of batchResults) {
        if (item.res.ok && item.res.questions.length > 0) {
          addedQuestions.push(...item.res.questions);
          if (!subjectNames.includes(item.subj.name)) {
            subjectNames.push(item.subj.name);
          }
        } else if (!item.res.ok) {
          lastErrorMsg = item.res.message || 'AI savol yaratishda xatolik.';
          lastStatusCode = item.res.statusCode || 503;
        }
      }

      // Guarantee 100% question addition if transient errors caused empty batch and key is valid
      if (addedQuestions.length === 0 && lastStatusCode !== 400 && lastStatusCode !== 403) {
        const rescueSubj = DAILY_SUBJECT_POOL[(dayNum + batchOffset + 7) % DAILY_SUBJECT_POOL.length];
        const rescueRes = await generateQuestionsWithGemini({
          subjectId: rescueSubj.id,
          subjectName: rescueSubj.name,
          topicId: rescueSubj.topicId,
          topicName: rescueSubj.topicName,
          grade: rescueSubj.minGrade + 2,
          difficulty: 'orta',
          count: 4,
        });
        if (rescueRes.ok && rescueRes.questions.length > 0) {
          addedQuestions.push(...rescueRes.questions);
          subjectNames.push(rescueSubj.name);
        }
      }

      if (addedQuestions.length > 0) {
        serverStore.customQuestions = [...addedQuestions, ...serverStore.customQuestions].slice(0, 2500);
        serverStore.lastDailySyncDate = today;
        serverStore.lastDailyError = null;
        const existingDayIdx = (serverStore.dailyHistory || []).findIndex((d) => d.date === today);
        if (existingDayIdx >= 0) {
          const prev = serverStore.dailyHistory[existingDayIdx];
          serverStore.dailyHistory[existingDayIdx] = {
            date: today,
            count: prev.count + addedQuestions.length,
            subjects: Array.from(new Set([...prev.subjects, ...subjectNames])),
            createdAt: new Date().toISOString(),
          };
        } else {
          serverStore.dailyHistory = [
            {
              date: today,
              count: addedQuestions.length,
              subjects: subjectNames,
              createdAt: new Date().toISOString(),
            },
            ...(serverStore.dailyHistory || []),
          ].slice(0, 30);
        }
        saveStore(serverStore);
        return {
          ok: true,
          message: `Bazaga ${addedQuestions.length} ta yangi AI savol tezkor qo‘shildi (${subjectNames.join(', ')}).`,
          addedQuestions,
        };
      }

      serverStore.lastDailyError = lastErrorMsg;
      saveStore(serverStore);
      return {
        ok: false,
        statusCode: lastStatusCode,
        message: lastErrorMsg || 'Yangi savollar qo‘shib bo‘lmadi.',
        addedQuestions: [],
      };
    } finally {
      dailySyncInFlight = null;
    }
  })();

  return dailySyncInFlight;
}

startServer();
