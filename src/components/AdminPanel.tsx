import React, { useEffect, useState } from 'react';
import {
  BarChart3,
  BellRing,
  Check,
  Copy,
  Crown,
  Edit3,
  FolderPlus,
  KeyRound,
  Lock,
  LogOut,
  Phone,
  Plus,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { INITIAL_TOPICS, SUBJECTS as BASE_SUBJECTS } from '../data/subjects';
import {
  Difficulty,
  PremiumCodeRecord,
  PremiumRedemptionLog,
  Question,
  Subject,
  SubjectCategory,
  Topic,
  VisitorStats,
} from '../types/school';

interface AdminPanelProps {
  isAuthenticated: boolean;
  adminToken: string | null;
  onAdminVerified: (token?: string) => void;
  onAdminLogout: () => void;
  subjects: Subject[];
  topics: Topic[];
  customQuestions: Question[];
  onRefreshCatalog: () => Promise<void>;
}

export function AdminPanel({
  isAuthenticated,
  adminToken,
  onAdminVerified,
  onAdminLogout,
  subjects,
  topics,
  customQuestions,
  onRefreshCatalog,
}: AdminPanelProps) {
  const [accessCode, setAccessCode] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [tab, setTab] = useState<'questions' | 'subjects' | 'premium' | 'stats'>('questions');
  const [adminStats, setAdminStats] = useState<{
    customSubjectsCount: number;
    customTopicsCount: number;
    customQuestionsCount: number;
    registeredStudentsOnLeaderboard: number;
    leaderboard: Array<{ fullName: string; grade: number; totalPoints: number; avgPercentage: number }>;
    visitorStats?: VisitorStats;
    redemptionLogs?: PremiumRedemptionLog[];
  } | null>(null);

  // Premium & SMS settings state
  const [contactPhone, setContactPhone] = useState('');
  const [smsNote, setSmsNote] = useState('');
  const [premiumCodes, setPremiumCodes] = useState<PremiumCodeRecord[]>([]);
  const [redemptionLogs, setRedemptionLogs] = useState<PremiumRedemptionLog[]>([]);
  const [newCodePlan, setNewCodePlan] = useState<'monthly' | 'yearly'>('monthly');
  const [newCustomCode, setNewCustomCode] = useState('');
  const [newCodeNote, setNewCodeNote] = useState('');
  const [codeError, setCodeError] = useState('');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // New Subject / Topic state
  const [subjName, setSubjName] = useState('');
  const [subjCategory, setSubjCategory] = useState<SubjectCategory>('aniq');
  const [subjDesc, setSubjDesc] = useState('');
  const [topicSubjectId, setTopicSubjectId] = useState(subjects[0]?.id || 'matematika');
  const [topicName, setTopicName] = useState('');
  const [topicDesc, setTopicDesc] = useState('');

  // Question Editor state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [qSubjectId, setQSubjectId] = useState(subjects[0]?.id || 'matematika');
  const [qTopicId, setQTopicId] = useState('');
  const [qGrade, setQGrade] = useState(7);
  const [qDifficulty, setQDifficulty] = useState<Difficulty>('orta');
  const [qPrompt, setQPrompt] = useState('');
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [optD, setOptD] = useState('');
  const [correctIdx, setCorrectIdx] = useState(0);
  const [expSummary, setExpSummary] = useState('');
  const [expFormula, setExpFormula] = useState('');
  const [expStep1, setExpStep1] = useState('');
  const [expStep2, setExpStep2] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [aiBusy, setAiBusy] = useState(false);

  const availableTopics = topics.filter((t) => t.subjectId === qSubjectId);
  const customSubjectsList = subjects.filter((s) => !BASE_SUBJECTS.some((b) => b.id === s.id));
  const customTopicsList = topics.filter((t) => !INITIAL_TOPICS.some((b) => b.id === t.id));

  useEffect(() => {
    if (availableTopics.length > 0 && !availableTopics.some((t) => t.id === qTopicId)) {
      setQTopicId(availableTopics[0].id);
    }
  }, [qSubjectId, availableTopics, qTopicId]);

  const getAdminHeaders = (withJson = false): Record<string, string> => {
    const headers: Record<string, string> = {};
    if (withJson) headers['Content-Type'] = 'application/json';
    if (adminToken) headers['Authorization'] = `Bearer ${adminToken}`;
    return headers;
  };

  const loadStats = async () => {
    try {
      const headers = getAdminHeaders(false);
      const [statsRes, premRes] = await Promise.all([
        fetch('/api/admin/stats', { headers }),
        fetch('/api/admin/premium-settings', { headers }),
      ]);
      if (statsRes.ok) {
        const data = await statsRes.json();
        setAdminStats(data);
        if (Array.isArray(data.redemptionLogs)) {
          setRedemptionLogs(data.redemptionLogs);
        }
      }
      if (premRes.ok) {
        const premData = await premRes.json();
        setContactPhone(premData.contactPhone || '');
        setSmsNote(premData.smsNote || '');
        setPremiumCodes(Array.isArray(premData.premiumCodes) ? premData.premiumCodes : []);
        if (Array.isArray(premData.redemptionLogs)) {
          setRedemptionLogs(premData.redemptionLogs);
        }
      }
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadStats();
    }
  }, [isAuthenticated, adminToken]);

  const handleSaveContactSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg('');
    const res = await fetch('/api/admin/premium-settings', {
      method: 'PUT',
      headers: getAdminHeaders(true),
      body: JSON.stringify({ contactPhone, smsNote }),
    });
    if (res.ok) {
      await onRefreshCatalog();
      setStatusMsg('SMS aloqa raqami va eslatma matni saqlandi.');
    }
  };

  const handleCreatePremiumCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg('');
    setCodeError('');
    const res = await fetch('/api/admin/premium-codes', {
      method: 'POST',
      headers: getAdminHeaders(true),
      body: JSON.stringify({
        plan: newCodePlan,
        customCode: newCustomCode.trim() || undefined,
        note: newCodeNote,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setCodeError(data.error || 'Kod yaratishda xatolik yuz berdi.');
      return;
    }
    if (data.record) {
      setPremiumCodes((prev) => [data.record, ...prev]);
      setNewCustomCode('');
      setNewCodeNote('');
      setStatusMsg(
        `Yangi ${data.record.plan === 'yearly' ? 'Yillik' : 'Oylik'} maxsus kod yaratildi: ${data.record.code}`
      );
    }
  };

  const handleDeletePremiumCode = async (code: string) => {
    const res = await fetch(`/api/admin/premium-codes/${encodeURIComponent(code)}`, {
      method: 'DELETE',
      headers: getAdminHeaders(false),
    });
    if (res.ok) {
      setPremiumCodes((prev) => prev.filter((c) => c.code !== code));
    }
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await fetch('/api/auth/admin-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accessCode }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Kirish rad etildi.');
        return;
      }
      setAccessCode('');
      onAdminVerified(typeof data.token === 'string' ? data.token : undefined);
    } catch {
      setAuthError('Server bilan bog‘lanishda xatolik.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSaveQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg('');
    const payload: Question = {
      id: editingId || `adm-q-${Date.now()}`,
      semanticKey: editingId || `adm-sem-${Date.now()}`,
      subjectId: qSubjectId,
      topicId: qTopicId || `${qSubjectId}-umumiy`,
      grades: [qGrade],
      difficulty: qDifficulty,
      prompt: qPrompt.trim(),
      options: [optA.trim(), optB.trim(), optC.trim(), optD.trim()],
      correctIndex: correctIdx,
      explanation: {
        summary: expSummary.trim(),
        formulaOrRule: expFormula.trim() || undefined,
        steps: [
          ...(expStep1.trim() ? [{ title: '1. Tahlil', content: expStep1.trim() }] : []),
          ...(expStep2.trim() ? [{ title: '2. Yakuniy xulosa', content: expStep2.trim() }] : []),
        ],
      },
      source: 'admin',
    };

    const url = editingId ? `/api/admin/questions/${editingId}` : '/api/admin/questions';
    const method = editingId ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: getAdminHeaders(true),
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      setStatusMsg('Saqlashda xatolik: administrator sessiyasini tekshiring.');
      return;
    }

    setEditingId(null);
    setQPrompt('');
    setOptA('');
    setOptB('');
    setOptC('');
    setOptD('');
    setExpSummary('');
    setExpFormula('');
    setExpStep1('');
    setExpStep2('');
    await onRefreshCatalog();
    await loadStats();
    setStatusMsg(editingId ? 'Savol yangilandi.' : 'Yangi savol qo‘shildi.');
  };

  const handleDeleteQuestion = async (id: string) => {
    const res = await fetch(`/api/admin/questions/${id}`, {
      method: 'DELETE',
      headers: getAdminHeaders(false),
    });
    if (res.ok) {
      await onRefreshCatalog();
      await loadStats();
      setStatusMsg('Savol o‘chirildi.');
    }
  };

  const startEditQuestion = (q: Question) => {
    setEditingId(q.id);
    setQSubjectId(q.subjectId);
    setQTopicId(q.topicId);
    setQGrade(q.grades[0] || 7);
    setQDifficulty(q.difficulty);
    setQPrompt(q.prompt);
    setOptA(q.options[0]);
    setOptB(q.options[1]);
    setOptC(q.options[2]);
    setOptD(q.options[3]);
    setCorrectIdx(q.correctIndex);
    setExpSummary(q.explanation.summary);
    setExpFormula(q.explanation.formulaOrRule || '');
    setExpStep1(q.explanation.steps[0]?.content || '');
    setExpStep2(q.explanation.steps[1]?.content || '');
    setTab('questions');
  };

  const handleAddSubject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subjName.trim()) return;
    const id = subjName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');
    const res = await fetch('/api/admin/subjects', {
      method: 'POST',
      headers: getAdminHeaders(true),
      body: JSON.stringify({
        id: `${id}-${Date.now().toString().slice(-3)}`,
        name: subjName.trim(),
        category: subjCategory,
        description: subjDesc.trim() || `${subjName.trim()} bo‘yicha testlar`,
        accentHex: '#2563EB',
        iconName: 'BookOpen',
        minGrade: 1,
        maxGrade: 11,
      }),
    });
    if (res.ok) {
      setSubjName('');
      setSubjDesc('');
      await onRefreshCatalog();
      await loadStats();
      setStatusMsg('Yangi fan qo‘shildi.');
    }
  };

  const handleAddTopic = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topicName.trim()) return;
    const res = await fetch('/api/admin/topics', {
      method: 'POST',
      headers: getAdminHeaders(true),
      body: JSON.stringify({
        id: `topic-${Date.now()}`,
        subjectId: topicSubjectId,
        name: topicName.trim(),
        minGrade: 1,
        maxGrade: 11,
        description: topicDesc.trim() || topicName.trim(),
      }),
    });
    if (res.ok) {
      setTopicName('');
      setTopicDesc('');
      await onRefreshCatalog();
      await loadStats();
      setStatusMsg('Yangi mavzu qo‘shildi.');
    }
  };

  const handleDeleteSubject = async (id: string) => {
    const res = await fetch(`/api/admin/subjects/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: getAdminHeaders(false),
    });
    if (res.ok) {
      await onRefreshCatalog();
      await loadStats();
      setStatusMsg('Maxsus fan o‘chirildi.');
    }
  };

  const handleDeleteTopic = async (id: string) => {
    const res = await fetch(`/api/admin/topics/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: getAdminHeaders(false),
    });
    if (res.ok) {
      await onRefreshCatalog();
      await loadStats();
      setStatusMsg('Maxsus mavzu o‘chirildi.');
    }
  };

  const handleAdminGenerateForSubject = async () => {
    setAiBusy(true);
    setStatusMsg('');
    try {
      const subj = subjects.find((s) => s.id === qSubjectId);
      const top = availableTopics.find((t) => t.id === qTopicId);
      const res = await fetch('/api/ai/generate-questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subjectId: qSubjectId,
          subjectName: subj?.name || qSubjectId,
          topicId: qTopicId || 'all',
          topicName: top?.name || `${subj?.name || qSubjectId} intellektual mavzulari`,
          grade: qGrade,
          difficulty: qDifficulty,
          count: 5,
        }),
      });
      const data = await res.json();
      if (res.ok && data.available && Array.isArray(data.questions)) {
        await onRefreshCatalog();
        await loadStats();
        setStatusMsg(
          `${subj?.name || qSubjectId} (${qGrade}-sinf) uchun ${data.questions.length} ta yangi intellektual AI savol yaratildi.`
        );
      } else {
        setStatusMsg(data.message || 'AI savol yaratishda xatolik yuz berdi.');
      }
    } catch {
      setStatusMsg('Server bilan bog‘lanib bo‘lmadi.');
    } finally {
      setAiBusy(false);
    }
  };

  const handleAdminDailyBatch = async () => {
    setAiBusy(true);
    setStatusMsg('');
    try {
      const res = await fetch('/api/ai/daily-sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ force: true }),
      });
      const data = await res.json();
      await onRefreshCatalog();
      await loadStats();
      setStatusMsg(data.message || 'Kunlik AI savollar paketi yangilandi.');
    } catch {
      setStatusMsg('Server bilan bog‘lanib bo‘lmadi.');
    } finally {
      setAiBusy(false);
    }
  };

  // Gate if server-side admin session not active
  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto py-8">
        <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold">Administrator tekshiruvi</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Huquqlar serverda tekshiriladi
              </p>
            </div>
          </div>

          {authError && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300">
              {authError}
            </div>
          )}

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Administrator paroli</label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={accessCode}
                  onChange={(e) => setAccessCode(e.target.value)}
                  placeholder="Administrator parolini kiriting"
                  className="w-full px-3.5 py-2.5 pl-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium cursor-pointer"
            >
              {authLoading ? 'Tekshirilmoqda...' : 'Tasdiqlash va kirish'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">Administrator boshqaruv paneli</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Fanlar, mavzular, savollar bazasi va umumiy platforma statistikasi
          </p>
        </div>

        <button
          onClick={onAdminLogout}
          className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800 self-start cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Admin sessiyasini yopish</span>
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 flex items-center gap-3">
        <Crown className="w-5 h-5 text-amber-500 shrink-0" />
        <p className="text-xs sm:text-sm text-indigo-900 dark:text-indigo-100">
          Administrator sessiyasi faol — sizda barcha <strong>Premium</strong> imkoniyatlar avtomatik yoqilgan. Maxfiy kodlar faqat shu bo‘limda ko‘rinadi.
        </p>
      </div>

      {redemptionLogs.length > 0 && (
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <BellRing className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-200">
                So‘nggi Premium faollashtirish bildirishnomasi
              </p>
              <p className="text-sm font-medium text-emerald-950 dark:text-emerald-50 mt-0.5">
                {redemptionLogs[0].message}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setTab('premium')}
            className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium shrink-0 self-start sm:self-center cursor-pointer"
          >
            Jurnalni ko‘rish ({redemptionLogs.length})
          </button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl w-fit">
        <button
          onClick={() => setTab('questions')}
          className={`px-4 py-2 rounded-lg text-xs font-medium cursor-pointer ${
            tab === 'questions'
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          Savollar boshqaruvi
        </button>
        <button
          onClick={() => setTab('subjects')}
          className={`px-4 py-2 rounded-lg text-xs font-medium cursor-pointer ${
            tab === 'subjects'
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          Fan va mavzu qo‘shish
        </button>
        <button
          onClick={() => setTab('premium')}
          className={`px-4 py-2 rounded-lg text-xs font-medium cursor-pointer ${
            tab === 'premium'
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          Premium va SMS aloqa
        </button>
        <button
          onClick={() => setTab('stats')}
          className={`px-4 py-2 rounded-lg text-xs font-medium cursor-pointer ${
            tab === 'stats'
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          Statistika
        </button>
      </div>

      {statusMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-sm text-emerald-700 dark:text-emerald-300">
          {statusMsg}
        </div>
      )}

      {tab === 'questions' && (
        <div className="space-y-6">
          {/* Admin AI Batch Generator Bar */}
          <div className="p-5 rounded-2xl border border-indigo-200 dark:border-indigo-900 bg-indigo-50/60 dark:bg-indigo-950/30 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-display text-base font-bold flex items-center gap-2 text-indigo-950 dark:text-indigo-100">
                <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>AI yordamida intellektual savollar yaratish</span>
              </h2>
              <p className="text-xs text-indigo-800/80 dark:text-indigo-200/80">
                Tanlangan fan, mavzu, sinf va daraja asosida zamonaviy savollar yaratadi yoki kunlik umumiy to‘plamni yangilaydi.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                disabled={aiBusy}
                onClick={handleAdminGenerateForSubject}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-xs font-medium flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{aiBusy ? 'Yaratilmoqda...' : 'Tanlangan fanga 5 ta AI savol'}</span>
              </button>
              <button
                type="button"
                disabled={aiBusy}
                onClick={handleAdminDailyBatch}
                className="px-4 py-2 rounded-xl border border-indigo-300 dark:border-indigo-700 bg-white dark:bg-slate-900 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 text-indigo-800 dark:text-indigo-200 text-xs font-medium flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${aiBusy ? 'animate-spin' : ''}`} />
                <span>Kunlik AI to‘plamini yaratish</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Add/Edit Question Form */}
          <form
            onSubmit={handleSaveQuestion}
            className="lg:col-span-7 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4"
          >
            <h2 className="font-display text-lg font-bold flex items-center gap-2">
              <Plus className="w-5 h-5 text-blue-600" />
              <span>{editingId ? 'Savolni tahrirlash' : 'Yangi savol qo‘shish'}</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Fan</label>
                <select
                  value={qSubjectId}
                  onChange={(e) => setQSubjectId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                >
                  {subjects.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Mavzu</label>
                <select
                  value={qTopicId}
                  onChange={(e) => setQTopicId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                >
                  {availableTopics.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Sinf</label>
                <select
                  value={qGrade}
                  onChange={(e) => setQGrade(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                >
                  {Array.from({ length: 11 }, (_, i) => i + 1).map((g) => (
                    <option key={g} value={g}>
                      {g}-sinf
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Qiyinlik</label>
                <select
                  value={qDifficulty}
                  onChange={(e) => setQDifficulty(e.target.value as Difficulty)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                >
                  <option value="oson">Oson</option>
                  <option value="orta">O‘rta</option>
                  <option value="qiyin">Qiyin</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">Savol matni</label>
              <textarea
                required
                rows={2}
                value={qPrompt}
                onChange={(e) => setQPrompt(e.target.value)}
                placeholder="Savol matnini aniq yozing..."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                required
                value={optA}
                onChange={(e) => setOptA(e.target.value)}
                placeholder="A variant"
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
              <input
                required
                value={optB}
                onChange={(e) => setOptB(e.target.value)}
                placeholder="B variant"
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
              <input
                required
                value={optC}
                onChange={(e) => setOptC(e.target.value)}
                placeholder="C variant"
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
              <input
                required
                value={optD}
                onChange={(e) => setOptD(e.target.value)}
                placeholder="D variant"
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">To‘g‘ri javob</label>
              <select
                value={correctIdx}
                onChange={(e) => setCorrectIdx(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              >
                <option value={0}>A variant</option>
                <option value={1}>B variant</option>
                <option value={2}>C variant</option>
                <option value={3}>D variant</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">Batafsil izoh (qisqa xulosa)</label>
              <textarea
                required
                rows={2}
                value={expSummary}
                onChange={(e) => setExpSummary(e.target.value)}
                placeholder="Nega aynan shu javob to‘g‘ri ekanini tushuntiring..."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                value={expFormula}
                onChange={(e) => setExpFormula(e.target.value)}
                placeholder="Formula yoki qoida (ixtiyoriy)"
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
              <input
                value={expStep1}
                onChange={(e) => setExpStep1(e.target.value)}
                placeholder="1-bosqich yechim (ixtiyoriy)"
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
            </div>
            <input
              value={expStep2}
              onChange={(e) => setExpStep2(e.target.value)}
              placeholder="2-bosqich yakuniy hisob (ixtiyoriy)"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            />

            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium cursor-pointer"
              >
                {editingId ? 'Savolni yangilash' : 'Savolni saqlash'}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={() => setEditingId(null)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm cursor-pointer"
                >
                  Bekor qilish
                </button>
              )}
            </div>
          </form>

          {/* Custom Questions List */}
          <div className="lg:col-span-5 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
            <h2 className="font-display text-lg font-bold">
              Qo‘shilgan savollar ({customQuestions.length})
            </h2>
            {customQuestions.length === 0 ? (
              <p className="text-sm text-slate-500">
                Hali administrator yoki AI tomonidan qo‘shilgan maxsus savollar yo‘q.
              </p>
            ) : (
              <div className="space-y-3 max-h-[540px] overflow-y-auto pr-1">
                {customQuestions.map((q) => (
                  <div
                    key={q.id}
                    className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 space-y-2"
                  >
                    <p className="text-xs text-slate-500 font-medium">
                      {subjects.find((s) => s.id === q.subjectId)?.name || q.subjectId} ·{' '}
                      {q.grades.join(',')}-sinf · {q.difficulty}
                    </p>
                    <p className="text-sm font-medium line-clamp-2">{q.prompt}</p>
                    <div className="flex items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => startEditQuestion(q)}
                        className="text-xs text-blue-600 hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" /> Tahrirlash
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteQuestion(q.id)}
                        className="text-xs text-rose-600 hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> O‘chirish
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        </div>
      )}

      {tab === 'subjects' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <form
              onSubmit={handleAddSubject}
              className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4"
            >
              <h2 className="font-display text-lg font-bold flex items-center gap-2">
                <FolderPlus className="w-5 h-5 text-blue-600" />
                <span>Yangi fan qo‘shish</span>
              </h2>
              <input
                required
                value={subjName}
                onChange={(e) => setSubjName(e.target.value)}
                placeholder="Fan nomi (masalan: Robototexnika)"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
              <select
                value={subjCategory}
                onChange={(e) => setSubjCategory(e.target.value as SubjectCategory)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              >
                <option value="aniq">Aniq fanlar</option>
                <option value="tabiiy">Tabiiy fanlar</option>
                <option value="tillar">Tillar va adabiyot</option>
                <option value="gumanitar">Tarix va geografiya</option>
                <option value="ijtimoiy">Ijtimoiy fanlar</option>
              </select>
              <textarea
                rows={2}
                value={subjDesc}
                onChange={(e) => setSubjDesc(e.target.value)}
                placeholder="Qisqacha tavsif..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium cursor-pointer"
              >
                Fanni qo‘shish
              </button>
            </form>

            <form
              onSubmit={handleAddTopic}
              className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4"
            >
              <h2 className="font-display text-lg font-bold flex items-center gap-2">
                <Plus className="w-5 h-5 text-indigo-600" />
                <span>Fanga yangi mavzu qo‘shish</span>
              </h2>
              <select
                value={topicSubjectId}
                onChange={(e) => setTopicSubjectId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              >
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
              <input
                required
                value={topicName}
                onChange={(e) => setTopicName(e.target.value)}
                placeholder="Mavzu nomi"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
              <input
                value={topicDesc}
                onChange={(e) => setTopicDesc(e.target.value)}
                placeholder="Mavzu haqida qisqacha izoh"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium cursor-pointer"
              >
                Mavzuni qo‘shish
              </button>
            </form>
          </div>

          {(customSubjectsList.length > 0 || customTopicsList.length > 0) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
                <h3 className="font-display text-base font-bold">
                  Qo‘shilgan maxsus fanlar ({customSubjectsList.length})
                </h3>
                {customSubjectsList.length === 0 ? (
                  <p className="text-xs text-slate-500">Hali maxsus fan qo‘shilmagan.</p>
                ) : (
                  <div className="space-y-2">
                    {customSubjectsList.map((s) => (
                      <div
                        key={s.id}
                        className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold truncate">{s.name}</p>
                          <p className="text-xs text-slate-500 truncate">{s.description}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteSubject(s.id)}
                          className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 shrink-0 cursor-pointer"
                          aria-label="Fanni o‘chirish"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
                <h3 className="font-display text-base font-bold">
                  Qo‘shilgan maxsus mavzular ({customTopicsList.length})
                </h3>
                {customTopicsList.length === 0 ? (
                  <p className="text-xs text-slate-500">Hali maxsus mavzu qo‘shilmagan.</p>
                ) : (
                  <div className="space-y-2">
                    {customTopicsList.map((t) => (
                      <div
                        key={t.id}
                        className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold truncate">{t.name}</p>
                          <p className="text-xs text-slate-500 truncate">
                            {subjects.find((s) => s.id === t.subjectId)?.name || t.subjectId}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteTopic(t.id)}
                          className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 shrink-0 cursor-pointer"
                          aria-label="Mavzuni o‘chirish"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {tab === 'premium' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Contact Phone & SMS Notice Editor */}
            <form
              onSubmit={handleSaveContactSettings}
              className="lg:col-span-5 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4"
            >
              <h2 className="font-display text-lg font-bold flex items-center gap-2">
                <Phone className="w-5 h-5 text-blue-600" />
                <span>Premium sotib olish aloqa raqami</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                O‘quvchilar Premium sotib olish uchun shu telefon raqamiga faqat SMS orqali bog‘lanishadi.
              </p>
              <div>
                <label className="block text-xs font-medium mb-1">Telefon raqam</label>
                <input
                  type="text"
                  required
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="+998 99 115 18 11"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Ogohlantirish matni</label>
                <input
                  type="text"
                  required
                  value={smsNote}
                  onChange={(e) => setSmsNote(e.target.value)}
                  placeholder="Iltimos, telefon qilmang — faqat SMS yozing!"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium cursor-pointer"
              >
                Aloqa ma’lumotlarini saqlash
              </button>
            </form>

            {/* Secret Single-Use Activation Codes (Strictly Admin-Only) */}
            <div className="lg:col-span-7 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                <div>
                  <h2 className="font-display text-lg font-bold flex items-center gap-2">
                    <KeyRound className="w-5 h-5 text-amber-500" />
                    <span>Maxfiy 1 martalik Premium kodlar yaratish</span>
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                    Pul to‘lagan o‘quvchi uchun o‘zingiz istagan maxsus kodni kiriting (yoki bo‘sh qoldiring — tizim avtomatik <strong>OYL-...</strong> / <strong>YIL-...</strong> kod yaratadi). Har bir kod faqat 1 nafar o‘quvchi uchun ishlaydi.
                  </p>
                </div>
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums shrink-0 text-right">
                  <div>Bo‘sh: {premiumCodes.filter((c) => !c.usedBy).length}</div>
                  <div>Sotilgan: {premiumCodes.filter((c) => Boolean(c.usedBy)).length}</div>
                </div>
              </div>

              {codeError && (
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300">
                  {codeError}
                </div>
              )}

              <form onSubmit={handleCreatePremiumCode} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-5">
                    <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">
                      Tarif turi
                    </label>
                    <select
                      value={newCodePlan}
                      onChange={(e) => setNewCodePlan(e.target.value as 'monthly' | 'yearly')}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                    >
                      <option value="monthly">Oylik Premium (30 kun)</option>
                      <option value="yearly">Yillik Premium (365 kun)</option>
                    </select>
                  </div>
                  <div className="sm:col-span-7">
                    <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">
                      Maxsus kod (ixtiyoriy — bo‘sh qolsa avtomatik yaratiladi)
                    </label>
                    <input
                      type="text"
                      value={newCustomCode}
                      onChange={(e) => {
                        setNewCustomCode(e.target.value.toUpperCase());
                        if (codeError) setCodeError('');
                      }}
                      placeholder="Masalan: SARDOR-OYLIK-01"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono uppercase"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <input
                    type="text"
                    value={newCodeNote}
                    onChange={(e) => setNewCodeNote(e.target.value)}
                    placeholder="Izoh (masalan: o‘quvchi ismi yoki to‘lov summasi)"
                    className="sm:col-span-8 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                  />
                  <button
                    type="submit"
                    className="sm:col-span-4 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold whitespace-nowrap cursor-pointer"
                  >
                    Maxsus kod yaratish
                  </button>
                </div>
              </form>

              {premiumCodes.length === 0 ? (
                <p className="text-sm text-slate-500">Hali birorta faollashtirish kodi yaratilmagan.</p>
              ) : (
                <div className="space-y-2.5 max-h-[360px] overflow-y-auto pr-1">
                  {premiumCodes.map((c) => {
                    const isUsed = Boolean(c.usedBy || c.usedAt);
                    return (
                      <div
                        key={c.code}
                        className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                          isUsed
                            ? 'border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-800/30 opacity-85'
                            : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span
                              className={`font-mono font-bold text-sm tracking-wide ${
                                isUsed
                                  ? 'line-through text-slate-500 dark:text-slate-400'
                                  : 'text-slate-900 dark:text-white'
                              }`}
                            >
                              {c.code}
                            </span>
                            <span
                              className={`text-xs font-semibold ${
                                c.plan === 'yearly'
                                  ? 'text-indigo-600 dark:text-indigo-400'
                                  : 'text-blue-600 dark:text-blue-400'
                              }`}
                            >
                              {c.plan === 'monthly' ? 'Oylik tarif' : 'Yillik tarif'}
                            </span>
                            {c.note && (
                              <span className="text-xs text-slate-500 truncate">· {c.note}</span>
                            )}
                          </div>
                          <p
                            className={`text-xs mt-1 ${
                              isUsed
                                ? 'text-rose-700 dark:text-rose-300 font-medium'
                                : 'text-emerald-700 dark:text-emerald-400'
                            }`}
                          >
                            {isUsed
                              ? `Band qilingan (1 kishi kirdi): ${c.usedBy}${c.usedByGrade ? `, ${c.usedByGrade}-sinf` : ''} — boshqa odam kira olmaydi`
                              : 'Holati: Bo‘sh (1 nafar o‘quvchi uchun tayyor)'}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          {!isUsed && (
                            <button
                              type="button"
                              onClick={() => handleCopyCode(c.code)}
                              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium flex items-center gap-1 hover:bg-white dark:hover:bg-slate-900 cursor-pointer"
                            >
                              {copiedCode === c.code ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                                  <span>Nusxalandi</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span>Nusxalash</span>
                                </>
                              )}
                            </button>
                          )}
                          {!isUsed && (
                            <button
                              type="button"
                              onClick={() => handleDeletePremiumCode(c.code)}
                              className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                              aria-label="Kodni o‘chirish"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Redemption Audit Log: "Kim qaysi kod bilan kirdi" */}
          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  <span>Kim qaysi kod bilan kirdi (Faollashtirish jurnali)</span>
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  O‘quvchi maxfiy kodni kiritishi bilan bu yerda uning ismi, sinfi va foydalangan kodi avtomatik qayd etiladi.
                </p>
              </div>
              <button
                type="button"
                onClick={loadStats}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium inline-flex items-center gap-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Yangilash</span>
              </button>
            </div>

            {redemptionLogs.length === 0 ? (
              <div className="p-5 rounded-xl border border-dashed border-slate-200 dark:border-slate-800 text-sm text-slate-500 dark:text-slate-400 text-center">
                Hali birorta o‘quvchi maxfiy Premium kod orqali kirmagan.
              </div>
            ) : (
              <div className="space-y-2.5">
                {redemptionLogs.map((log) => (
                  <div
                    key={log.id}
                    className="p-4 rounded-xl border border-emerald-200/80 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="space-y-0.5">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {log.message}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        O‘quvchi: {log.fullName}
                        {log.username ? ` (@${log.username})` : ''}
                        {log.grade ? ` · ${log.grade}-sinf` : ''} · Tarif:{' '}
                        <strong>{log.plan === 'monthly' ? 'Oylik' : 'Yillik'}</strong>
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono text-xs font-bold text-slate-700 dark:text-slate-200">
                        {log.code}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        {new Date(log.redeemedAt).toLocaleString('uz-UZ')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {tab === 'stats' && adminStats && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <p className="text-xs text-slate-500">Bugungi tashriflar</p>
              <p className="font-display text-2xl font-bold text-blue-600 dark:text-blue-400 tabular-nums mt-1">
                {adminStats.visitorStats?.todayVisitors ?? 0}
              </p>
            </div>
            <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <p className="text-xs text-slate-500">Kechagi tashriflar</p>
              <p className="font-display text-2xl font-bold tabular-nums mt-1">
                {adminStats.visitorStats?.yesterdayVisitors ?? 0}
              </p>
            </div>
            <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <p className="text-xs text-slate-500">Jami noyob tashrif</p>
              <p className="font-display text-2xl font-bold tabular-nums mt-1">
                {adminStats.visitorStats?.totalUniqueVisits ?? 0}
              </p>
            </div>
            <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <p className="text-xs text-slate-500">Jami fanlar</p>
              <p className="font-display text-2xl font-bold tabular-nums mt-1">{subjects.length}</p>
            </div>
            <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <p className="text-xs text-slate-500">Qo‘shilgan savollar</p>
              <p className="font-display text-2xl font-bold tabular-nums mt-1">
                {adminStats.customQuestionsCount}
              </p>
            </div>
            <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <p className="text-xs text-slate-500">Reyting o‘quvchilari</p>
              <p className="font-display text-2xl font-bold tabular-nums mt-1">
                {adminStats.registeredStudentsOnLeaderboard}
              </p>
            </div>
          </div>

          {adminStats.visitorStats && (
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="font-display text-lg font-bold">Kunlik tashrif buyuruvchilar (7 kun)</h2>
                  <p className="text-xs text-slate-500">Har bir noyob foydalanuvchi kuniga 1 marta aniq hisoblanadi</p>
                </div>
                <span className="text-xs font-mono text-slate-500 tabular-nums">
                  {adminStats.visitorStats.todayDate}
                </span>
              </div>
              <div className="grid grid-cols-7 gap-2">
                {adminStats.visitorStats.last7Days.map((d) => (
                  <div
                    key={d.date}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-center space-y-1"
                  >
                    <p className="text-xs text-slate-500 capitalize">{d.label}</p>
                    <p className="font-display text-lg font-bold tabular-nums text-blue-600 dark:text-blue-400">
                      {d.count}
                    </p>
                    <p className="text-[10px] font-mono text-slate-400">{d.date.slice(5)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold flex items-center gap-2 mb-4">
              <BarChart3 className="w-5 h-5 text-blue-600" />
              <span>O‘quvchilar faolligi</span>
            </h2>
            <div className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
              {adminStats.leaderboard.map((u, idx) => (
                <div key={idx} className="py-3 flex items-center justify-between">
                  <span>
                    {u.fullName} · {u.grade}-sinf
                  </span>
                  <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
                    {u.totalPoints} ball ({u.avgPercentage}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
