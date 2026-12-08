import {
  AchievementDef,
  ActiveTestSession,
  GradingThreshold,
  LanguageProgress,
  LeaderboardEntry,
  NotificationItem,
  Question,
  StudyPlanItem,
  Subject,
  SubscriptionInfo,
  TestResult,
  Topic,
  UserProfile,
  WeekdayKey,
} from '../types/school';

const KEYS = {
  USERS: 'smartschool_users_v1',
  CURRENT_USER: 'smartschool_current_user_v1',
  RESULTS: 'smartschool_results_v1',
  ACTIVE_TEST: 'smartschool_active_test_v1',
  THEME: 'smartschool_theme_v1',
  CUSTOM_QUESTIONS: 'smartschool_custom_questions_v1',
  CUSTOM_SUBJECTS: 'smartschool_custom_subjects_v1',
  CUSTOM_TOPICS: 'smartschool_custom_topics_v1',
};

export const AVATAR_PRESETS: string[] = [
  '/src/assets/images/student_avatar_preset_1795089379782.jpg',
  'avatar-blue',
  'avatar-indigo',
  'avatar-emerald',
  'avatar-amber',
];

export const DEFAULT_GRADING_SCALE: GradingThreshold[] = [
  { id: 'alo', label: "A'lo", minPercent: 90, maxPercent: 100, colorClass: 'text-emerald-600 dark:text-emerald-400' },
  { id: 'juda-yaxshi', label: 'Juda yaxshi', minPercent: 75, maxPercent: 89, colorClass: 'text-blue-600 dark:text-blue-400' },
  { id: 'yaxshi', label: 'Yaxshi', minPercent: 60, maxPercent: 74, colorClass: 'text-indigo-600 dark:text-indigo-400' },
  { id: 'ortacha', label: "O‘rtacha", minPercent: 40, maxPercent: 59, colorClass: 'text-amber-600 dark:text-amber-400' },
  { id: 'mashq', label: "Ko‘proq mashq qilish kerak", minPercent: 0, maxPercent: 39, colorClass: 'text-rose-600 dark:text-rose-400' },
];

export const ACHIEVEMENTS_CATALOG: AchievementDef[] = [
  {
    id: 'first-test',
    title: 'Birinchi qadam',
    description: 'Platformadagi ilk testni muvaffaqiyatli yakunlang',
    iconName: 'Rocket',
    target: 1,
  },
  {
    id: 'ten-tests',
    title: '10 ta test ustasi',
    description: 'Jami 10 ta testni yakunlang',
    iconName: 'Award',
    target: 10,
  },
  {
    id: 'hundred-correct',
    title: '100 ta to‘g‘ri javob',
    description: 'Barcha testlarda jami 100 ta to‘g‘ri javob to‘plang',
    iconName: 'CheckCircle2',
    target: 100,
  },
  {
    id: 'all-subjects',
    title: 'Bilimlar kashfiyotchisi',
    description: 'Kamida 10 ta turli fandan test ishlang (yoki barcha fanlar)',
    iconName: 'Compass',
    target: 20,
  },
  {
    id: 'perfect-score',
    title: '100% mukammal natija',
    description: 'Biror testda barcha savollarga to‘g‘ri javob bering',
    iconName: 'Trophy',
    target: 1,
  },
  {
    id: 'iq-expert',
    title: 'IQ mutaxassisi',
    description: 'Mantiq va IQ bo‘limida kamida 3 ta testda 80%+ natija oling',
    iconName: 'Brain',
    target: 3,
  },
  {
    id: 'streak-3',
    title: 'Ketma-ket kunlik faollik',
    description: 'Kamida 3 kun ketma-ket test ishlab faol bo‘ling',
    iconName: 'Flame',
    target: 3,
  },
];

export function simpleHash(input: string): string {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24);
  }
  return (h >>> 0).toString(16);
}

export function getUsers(): UserProfile[] {
  try {
    const raw = localStorage.getItem(KEYS.USERS);
    return raw ? (JSON.parse(raw) as UserProfile[]) : [];
  } catch {
    return [];
  }
}

export function saveUsers(users: UserProfile[]): void {
  localStorage.setItem(KEYS.USERS, JSON.stringify(users));
}

export function getCurrentUser(): UserProfile | null {
  try {
    const raw = localStorage.getItem(KEYS.CURRENT_USER);
    return raw ? (JSON.parse(raw) as UserProfile) : null;
  } catch {
    return null;
  }
}

export function setCurrentUser(user: UserProfile | null): void {
  if (user) {
    localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(user));
  } else {
    localStorage.removeItem(KEYS.CURRENT_USER);
  }
}

export function getAllTestResults(userId?: string): TestResult[] {
  try {
    const raw = localStorage.getItem(KEYS.RESULTS);
    const all: TestResult[] = raw ? JSON.parse(raw) : [];
    return userId ? all.filter((r) => r.userId === userId) : all;
  } catch {
    return [];
  }
}

export function saveTestResult(result: TestResult): void {
  const all = getAllTestResults();
  all.unshift(result);
  localStorage.setItem(KEYS.RESULTS, JSON.stringify(all));
}

export function getSeenHistory(userId: string): { ids: string[]; semanticKeys: string[] } {
  try {
    const raw = localStorage.getItem(`smartschool_seen_${userId}`);
    return raw ? JSON.parse(raw) : { ids: [], semanticKeys: [] };
  } catch {
    return { ids: [], semanticKeys: [] };
  }
}

export function appendSeenHistory(userId: string, newIds: string[], newSemKeys: string[]): void {
  const prev = getSeenHistory(userId);
  const ids = Array.from(new Set([...prev.ids, ...newIds]));
  const semanticKeys = Array.from(new Set([...prev.semanticKeys, ...newSemKeys]));
  localStorage.setItem(`smartschool_seen_${userId}`, JSON.stringify({ ids, semanticKeys }));
}

export function clearSeenHistory(userId: string): void {
  localStorage.removeItem(`smartschool_seen_${userId}`);
}

export function getActiveTestSession(userId: string): ActiveTestSession | null {
  try {
    const raw = localStorage.getItem(`${KEYS.ACTIVE_TEST}_${userId}`);
    return raw ? (JSON.parse(raw) as ActiveTestSession) : null;
  } catch {
    return null;
  }
}

export function saveActiveTestSession(userId: string, session: ActiveTestSession | null): void {
  if (session) {
    localStorage.setItem(`${KEYS.ACTIVE_TEST}_${userId}`, JSON.stringify(session));
  } else {
    localStorage.removeItem(`${KEYS.ACTIVE_TEST}_${userId}`);
  }
}

export function getFavoriteQuestionIds(userId: string): string[] {
  try {
    const raw = localStorage.getItem(`smartschool_favs_${userId}`);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function toggleFavoriteQuestionId(userId: string, questionId: string): string[] {
  const prev = getFavoriteQuestionIds(userId);
  const next = prev.includes(questionId)
    ? prev.filter((id) => id !== questionId)
    : [...prev, questionId];
  localStorage.setItem(`smartschool_favs_${userId}`, JSON.stringify(next));
  return next;
}

export function getGradingScale(userId: string): GradingThreshold[] {
  try {
    const raw = localStorage.getItem(`smartschool_grading_${userId}`);
    return raw ? JSON.parse(raw) : DEFAULT_GRADING_SCALE;
  } catch {
    return DEFAULT_GRADING_SCALE;
  }
}

export function saveGradingScale(userId: string, scale: GradingThreshold[]): void {
  localStorage.setItem(`smartschool_grading_${userId}`, JSON.stringify(scale));
}

export function evaluateGradeLabel(percentage: number, scale: GradingThreshold[]): GradingThreshold {
  const sorted = [...scale].sort((a, b) => b.minPercent - a.minPercent);
  return sorted.find((t) => percentage >= t.minPercent) || sorted[sorted.length - 1];
}

export function getDailyCompletion(userId: string): { date: string; subjectDone: boolean; iqDone: boolean; bonusPoints: number } {
  const today = new Date().toISOString().slice(0, 10);
  try {
    const raw = localStorage.getItem(`smartschool_daily_${userId}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.date === today) return parsed;
    }
  } catch {
    // ignore
  }
  return { date: today, subjectDone: false, iqDone: false, bonusPoints: 0 };
}

export function saveDailyCompletion(userId: string, data: { date: string; subjectDone: boolean; iqDone: boolean; bonusPoints: number }): void {
  localStorage.setItem(`smartschool_daily_${userId}`, JSON.stringify(data));
}

export function getNotifications(userId: string): NotificationItem[] {
  try {
    const raw = localStorage.getItem(`smartschool_notifs_${userId}`);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  const initial: NotificationItem[] = [
    {
      id: 'welcome-1',
      title: 'SMART SCHOOL platformasiga xush kelibsiz!',
      message: 'Har kuni "Kun savoli" va "Kunlik mantiqiy topshiriq" ni yechib qo‘shimcha ball to‘plang.',
      createdAt: new Date().toISOString(),
      read: false,
      type: 'daily',
    },
  ];
  localStorage.setItem(`smartschool_notifs_${userId}`, JSON.stringify(initial));
  return initial;
}

export function addNotification(userId: string, item: Omit<NotificationItem, 'id' | 'createdAt' | 'read'>): NotificationItem[] {
  const prev = getNotifications(userId);
  const next: NotificationItem[] = [
    {
      ...item,
      id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: new Date().toISOString(),
      read: false,
    },
    ...prev,
  ].slice(0, 25);
  localStorage.setItem(`smartschool_notifs_${userId}`, JSON.stringify(next));
  return next;
}

export function markAllNotificationsRead(userId: string): NotificationItem[] {
  const next = getNotifications(userId).map((n) => ({ ...n, read: true }));
  localStorage.setItem(`smartschool_notifs_${userId}`, JSON.stringify(next));
  return next;
}

export function getCustomQuestions(): Question[] {
  try {
    const raw = localStorage.getItem(KEYS.CUSTOM_QUESTIONS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCustomQuestions(questions: Question[]): void {
  localStorage.setItem(KEYS.CUSTOM_QUESTIONS, JSON.stringify(questions));
}

export function getCustomSubjects(): Subject[] {
  try {
    const raw = localStorage.getItem(KEYS.CUSTOM_SUBJECTS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCustomSubjects(subjects: Subject[]): void {
  localStorage.setItem(KEYS.CUSTOM_SUBJECTS, JSON.stringify(subjects));
}

export function getCustomTopics(): Topic[] {
  try {
    const raw = localStorage.getItem(KEYS.CUSTOM_TOPICS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCustomTopics(topics: Topic[]): void {
  localStorage.setItem(KEYS.CUSTOM_TOPICS, JSON.stringify(topics));
}

export function computeStreakDays(results: TestResult[]): number {
  if (results.length === 0) return 0;
  const days = new Set(results.map((r) => r.completedAt.slice(0, 10)));
  let streak = 0;
  const cursor = new Date();
  // Check today or yesterday start
  const todayStr = cursor.toISOString().slice(0, 10);
  if (!days.has(todayStr)) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (days.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function computeAchievementsProgress(results: TestResult[]): Record<string, { unlocked: boolean; current: number; target: number }> {
  const testsCount = results.length;
  const totalCorrect = results.reduce((sum, r) => sum + r.correctCount, 0);
  const uniqueSubjects = new Set(results.map((r) => r.subjectId)).size;
  const perfectCount = results.filter((r) => r.percentage === 100).length;
  const iqHighCount = results.filter((r) => r.subjectId === 'iq-mantiq' && r.percentage >= 80).length;
  const streak = computeStreakDays(results);

  return {
    'first-test': { unlocked: testsCount >= 1, current: Math.min(testsCount, 1), target: 1 },
    'ten-tests': { unlocked: testsCount >= 10, current: Math.min(testsCount, 10), target: 10 },
    'hundred-correct': { unlocked: totalCorrect >= 100, current: Math.min(totalCorrect, 100), target: 100 },
    'all-subjects': { unlocked: uniqueSubjects >= 20, current: uniqueSubjects, target: 20 },
    'perfect-score': { unlocked: perfectCount >= 1, current: Math.min(perfectCount, 1), target: 1 },
    'iq-expert': { unlocked: iqHighCount >= 3, current: Math.min(iqHighCount, 3), target: 3 },
    'streak-3': { unlocked: streak >= 3, current: Math.min(streak, 3), target: 3 },
  };
}

export function buildLeaderboardEntry(user: UserProfile, results: TestResult[], bonusPoints = 0): LeaderboardEntry {
  const totalPoints = results.reduce((s, r) => s + r.scorePoints, 0) + bonusPoints;
  const avgPercentage = results.length
    ? Math.round(results.reduce((s, r) => s + r.percentage, 0) / results.length)
    : 0;
  return {
    userId: user.id,
    fullName: user.fullName,
    grade: user.grade,
    avatar: user.avatar,
    totalPoints,
    testsCompleted: results.length,
    avgPercentage,
    streakDays: computeStreakDays(results),
  };
}

export function getSavedTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(KEYS.THEME);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore
  }
  return 'light';
}

export function saveTheme(theme: 'light' | 'dark'): void {
  localStorage.setItem(KEYS.THEME, theme);
}

export const DAILY_FREE_LIMIT = 15;

export function getSubscription(userId: string): SubscriptionInfo {
  const today = new Date().toISOString().slice(0, 10);
  try {
    const raw = localStorage.getItem(`smartschool_sub_${userId}`);
    if (raw) {
      const parsed = JSON.parse(raw) as SubscriptionInfo;
      // Check expiration for premium
      if (parsed.isPremium && parsed.expiresAt && new Date(parsed.expiresAt).getTime() < Date.now()) {
        const expired: SubscriptionInfo = {
          isPremium: false,
          plan: 'free',
          dailyFreeLimit: DAILY_FREE_LIMIT,
          freeUsedToday: 0,
          lastResetDate: today,
        };
        localStorage.setItem(`smartschool_sub_${userId}`, JSON.stringify(expired));
        return expired;
      }
      // Daily reset for free usage
      if (parsed.lastResetDate !== today) {
        const reset: SubscriptionInfo = {
          ...parsed,
          dailyFreeLimit: DAILY_FREE_LIMIT,
          freeUsedToday: 0,
          lastResetDate: today,
        };
        localStorage.setItem(`smartschool_sub_${userId}`, JSON.stringify(reset));
        return reset;
      }
      return { ...parsed, dailyFreeLimit: DAILY_FREE_LIMIT };
    }
  } catch {
    // ignore
  }
  const initial: SubscriptionInfo = {
    isPremium: false,
    plan: 'free',
    dailyFreeLimit: DAILY_FREE_LIMIT,
    freeUsedToday: 0,
    lastResetDate: today,
  };
  localStorage.setItem(`smartschool_sub_${userId}`, JSON.stringify(initial));
  return initial;
}

export function saveSubscription(userId: string, sub: SubscriptionInfo): void {
  localStorage.setItem(`smartschool_sub_${userId}`, JSON.stringify(sub));
}

export function consumeFreeQuestions(userId: string, count: number): SubscriptionInfo {
  const sub = getSubscription(userId);
  if (sub.isPremium) return sub;
  const updated: SubscriptionInfo = {
    ...sub,
    freeUsedToday: Math.min(sub.dailyFreeLimit, sub.freeUsedToday + count),
  };
  saveSubscription(userId, updated);
  return updated;
}

export function activatePremiumPlan(userId: string, plan: 'monthly' | 'yearly'): SubscriptionInfo {
  const now = new Date();
  const expires = new Date(now);
  expires.setDate(expires.getDate() + (plan === 'monthly' ? 30 : 365));
  const sub = getSubscription(userId);
  const updated: SubscriptionInfo = {
    ...sub,
    isPremium: true,
    plan,
    activatedAt: now.toISOString(),
    expiresAt: expires.toISOString(),
  };
  saveSubscription(userId, updated);
  return updated;
}

export function getOrCreateVisitorId(): string {
  const key = 'smartschool_visitor_id_v1';
  try {
    const existing = localStorage.getItem(key);
    if (existing && existing.length >= 8) return existing;
    const generated = `vis-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem(key, generated);
    return generated;
  } catch {
    return `vis-${Date.now().toString(36)}`;
  }
}

const DEFAULT_LANGUAGE_PROGRESS: LanguageProgress = {
  selectedLanguage: 'ingliz-tili',
  selectedLevel: 'A1',
  completedLessonIds: [],
  masteredVocabIds: [],
  completedExerciseIds: [],
  aiLessonsCompleted: 0,
};

export function getLanguageProgress(userId: string): LanguageProgress {
  try {
    const raw = localStorage.getItem(`smartschool_lang_prog_${userId}`);
    if (raw) {
      return { ...DEFAULT_LANGUAGE_PROGRESS, ...JSON.parse(raw) };
    }
  } catch {
    // ignore
  }
  return { ...DEFAULT_LANGUAGE_PROGRESS };
}

export function saveLanguageProgress(userId: string, progress: LanguageProgress): void {
  try {
    localStorage.setItem(`smartschool_lang_prog_${userId}`, JSON.stringify(progress));
  } catch {
    // ignore
  }
}

export const WEEKDAYS: Array<{ key: WeekdayKey; full: string; short: string; jsDay: number }> = [
  { key: 'mon', full: 'Dushanba', short: 'Dush', jsDay: 1 },
  { key: 'tue', full: 'Seshanba', short: 'Sesh', jsDay: 2 },
  { key: 'wed', full: 'Chorshanba', short: 'Chor', jsDay: 3 },
  { key: 'thu', full: 'Payshanba', short: 'Pay', jsDay: 4 },
  { key: 'fri', full: 'Juma', short: 'Jum', jsDay: 5 },
  { key: 'sat', full: 'Shanba', short: 'Shan', jsDay: 6 },
  { key: 'sun', full: 'Yakshanba', short: 'Yak', jsDay: 0 },
];

export function getTodayWeekdayKey(): WeekdayKey {
  const jsDay = new Date().getDay();
  return WEEKDAYS.find((w) => w.jsDay === jsDay)?.key || 'mon';
}

export function getCurrentWeekDates(): Record<WeekdayKey, string> {
  const now = new Date();
  const jsDay = now.getDay(); // 0 = Sun, 1 = Mon ...
  const diffToMonday = jsDay === 0 ? -6 : 1 - jsDay;
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diffToMonday);

  const map = {} as Record<WeekdayKey, string>;
  WEEKDAYS.forEach((w, idx) => {
    const d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + idx);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    map[w.key] = `${yyyy}-${mm}-${dd}`;
  });
  return map;
}

export function buildDefaultStudyPlan(grade: number): StudyPlanItem[] {
  const isUpper = grade >= 7;
  return [
    { id: 'sp-mon-1', day: 'mon', subjectId: 'matematika', targetTests: 1, note: 'Asosiy mashq' },
    { id: 'sp-mon-2', day: 'mon', subjectId: 'ona-tili', targetTests: 1 },
    { id: 'sp-tue-1', day: 'tue', subjectId: 'ingliz-tili', targetTests: 1, note: 'Grammatika' },
    { id: 'sp-tue-2', day: 'tue', subjectId: 'biologiya', targetTests: 1 },
    {
      id: 'sp-wed-1',
      day: 'wed',
      subjectId: grade >= 6 ? 'fizika' : 'tabiiy-fanlar',
      targetTests: 1,
    },
    { id: 'sp-wed-2', day: 'wed', subjectId: 'ozbekiston-tarixi', targetTests: 1 },
    {
      id: 'sp-thu-1',
      day: 'thu',
      subjectId: isUpper ? 'algebra' : 'matematika',
      targetTests: 1,
    },
    { id: 'sp-thu-2', day: 'thu', subjectId: 'informatika', targetTests: 1 },
    {
      id: 'sp-fri-1',
      day: 'fri',
      subjectId: isUpper ? 'kimyo' : 'geografiya',
      targetTests: 1,
    },
    { id: 'sp-fri-2', day: 'fri', subjectId: 'rus-tili', targetTests: 1 },
    {
      id: 'sp-sat-1',
      day: 'sat',
      subjectId: isUpper ? 'geometriya' : 'adabiyot',
      targetTests: 1,
    },
    { id: 'sp-sat-2', day: 'sat', subjectId: 'iq-mantiq', targetTests: 1, note: 'IQ mashg‘uloti' },
    { id: 'sp-sun-1', day: 'sun', subjectId: 'iq-mantiq', targetTests: 1, note: 'Haftalik yakun' },
  ];
}

export function getStudyPlan(userId: string, grade: number): StudyPlanItem[] {
  try {
    const raw = localStorage.getItem(`smartschool_study_plan_${userId}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore
  }
  const initial = buildDefaultStudyPlan(grade);
  saveStudyPlan(userId, initial);
  return initial;
}

export function saveStudyPlan(userId: string, plan: StudyPlanItem[]): void {
  try {
    localStorage.setItem(`smartschool_study_plan_${userId}`, JSON.stringify(plan));
  } catch {
    // ignore
  }
}

