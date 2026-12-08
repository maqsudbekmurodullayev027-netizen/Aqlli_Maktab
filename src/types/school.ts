export type Difficulty = 'oson' | 'orta' | 'qiyin';

export type SubjectCategory =
  | 'aniq'
  | 'tabiiy'
  | 'tillar'
  | 'gumanitar'
  | 'ijtimoiy'
  | 'iq';

export type IQCategory =
  | 'sonlar-ketma-ketligi'
  | 'shakllar-ketma-ketligi'
  | 'mantiqiy-topishmoqlar'
  | 'analogiyalar'
  | 'ortiqcha-element'
  | 'qonuniyat'
  | 'fazoviy-fikrlash'
  | 'matematik-mantiq'
  | 'muammoli-vaziyatlar'
  | 'diqqat-kuzatuvchanlik'
  | 'murakkab-boshqotirmalar';

export interface Topic {
  id: string;
  subjectId: string;
  name: string;
  minGrade: number;
  maxGrade: number;
  description: string;
}

export interface Subject {
  id: string;
  name: string;
  category: SubjectCategory;
  description: string;
  accentHex: string;
  iconName: string;
  minGrade: number;
  maxGrade: number;
  isIQ?: boolean;
}

export interface ExplanationStep {
  title: string;
  content: string;
}

export interface QuestionVisual {
  type:
    | 'sequence-shapes'
    | 'geometry-triangle'
    | 'geometry-rect'
    | 'geometry-circle'
    | 'spatial-cube'
    | 'matrix-numbers';
  data: Record<string, unknown>;
}

export interface Question {
  id: string;
  semanticKey: string;
  subjectId: string;
  topicId: string;
  grades: number[];
  difficulty: Difficulty;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: {
    summary: string;
    formulaOrRule?: string;
    steps: ExplanationStep[];
  };
  iqCategory?: IQCategory;
  visual?: QuestionVisual;
  source?: 'local' | 'ai' | 'admin';
  generatedDate?: string;
}

export interface DailySyncRecord {
  date: string;
  count: number;
  subjects: string[];
  createdAt: string;
}

export interface DailySyncStatus {
  today: string;
  lastDailySyncDate: string | null;
  isSyncedToday: boolean;
  todayCount: number;
  totalAiQuestions: number;
  recentDays: DailySyncRecord[];
  lastError: string | null;
}

export interface GradingThreshold {
  id: string;
  label: string;
  minPercent: number;
  maxPercent: number;
  colorClass: string;
}

export interface UserProfile {
  id: string;
  fullName: string;
  username: string;
  passwordHash: string;
  grade: number;
  avatar: string;
  createdAt: string;
  isDemo?: boolean;
}

export interface QuestionAnswerRecord {
  questionId: string;
  semanticKey: string;
  selectedIndex: number | null;
  correctIndex: number;
  isCorrect: boolean;
  topicId: string;
}

export interface TestResult {
  id: string;
  userId: string;
  subjectId: string;
  topicId: string | 'all';
  grade: number;
  difficulty: Difficulty | 'all';
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  scorePoints: number;
  percentage: number;
  durationSeconds: number;
  gradeLabel: string;
  completedAt: string;
  questions: Question[];
  answers: QuestionAnswerRecord[];
}

export interface ActiveTestSession {
  id: string;
  userId: string;
  subjectId: string;
  topicId: string | 'all';
  grade: number;
  difficulty: Difficulty | 'all';
  questions: Question[];
  selectedAnswers: Record<string, number | null>;
  currentIndex: number;
  startedAt: number;
  elapsedSeconds: number;
  timerEnabled: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
  type: 'info' | 'achievement' | 'daily';
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  iconName: string;
  target: number;
}

export interface LeaderboardEntry {
  userId: string;
  fullName: string;
  grade: number;
  avatar: string;
  totalPoints: number;
  testsCompleted: number;
  avgPercentage: number;
  streakDays: number;
}

export interface SubscriptionInfo {
  isPremium: boolean;
  plan: 'free' | 'monthly' | 'yearly';
  activatedAt?: string;
  expiresAt?: string;
  dailyFreeLimit: number;
  freeUsedToday: number;
  lastResetDate: string;
}

export interface PremiumContactInfo {
  contactPhone: string;
  smsNote: string;
}

export interface PremiumCodeRecord {
  code: string;
  plan: 'monthly' | 'yearly';
  createdAt: string;
  note?: string;
  usedBy?: string;
  usedByUserId?: string;
  usedByGrade?: number;
  usedAt?: string;
}

export interface PremiumRedemptionLog {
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

export interface VisitorDayCount {
  date: string;
  label: string;
  count: number;
}

export interface VisitorStats {
  todayDate: string;
  todayVisitors: number;
  yesterdayVisitors: number;
  totalUniqueVisits: number;
  last7Days: VisitorDayCount[];
}

export type LanguageId = 'ingliz-tili' | 'rus-tili' | 'ona-tili';
export type LanguageLevel = 'A1' | 'A2' | 'B1' | 'B2';

export interface LanguageProgress {
  selectedLanguage: LanguageId;
  selectedLevel: LanguageLevel;
  completedLessonIds: string[];
  masteredVocabIds: string[];
  completedExerciseIds: string[];
  aiLessonsCompleted: number;
}

export interface LanguageAILesson {
  id: string;
  languageId: LanguageId;
  level: LanguageLevel;
  title: string;
  subtitle: string;
  grammarSummary: string;
  rules: Array<{
    ruleTitle: string;
    explanation: string;
    exampleTarget: string;
    exampleUzbek: string;
  }>;
  dialogue: Array<{
    speaker: string;
    lineTarget: string;
    lineUzbek: string;
  }>;
  vocabulary: Array<{
    word: string;
    transcription: string;
    translation: string;
    exampleTarget: string;
    exampleUzbek: string;
  }>;
  quiz: Array<{
    prompt: string;
    options: [string, string, string, string];
    correctIndex: number;
    explanation: string;
  }>;
}

export type WeekdayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export interface StudyPlanItem {
  id: string;
  day: WeekdayKey;
  subjectId: string;
  targetTests: number;
  note?: string;
}

export type AppView =
  | 'dashboard'
  | 'subjects'
  | 'iq-hub'
  | 'language-studio'
  | 'study-plan'
  | 'test-setup'
  | 'test-runner'
  | 'test-results'
  | 'statistics'
  | 'knowledge-map'
  | 'history'
  | 'favorites'
  | 'achievements'
  | 'leaderboard'
  | 'premium'
  | 'settings'
  | 'help'
  | 'admin';
