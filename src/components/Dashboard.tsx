import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  Brain,
  CheckCircle2,
  Clock,
  Crown,
  Flame,
  Languages,
  Play,
  RefreshCw,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  Users,
} from 'lucide-react';
import { LANGUAGE_META } from '../data/languageCurriculum';
import {
  ActiveTestSession,
  AppView,
  DailySyncStatus,
  LanguageId,
  LanguageProgress,
  LeaderboardEntry,
  Question,
  StudyPlanItem,
  Subject,
  SubscriptionInfo,
  TestResult,
  UserProfile,
  VisitorStats,
} from '../types/school';
import { computeStreakDays } from '../utils/storage';
import { SubjectIcon, UserAvatar } from './SubjectIcon';
import { WeeklyStudyCalendar } from './WeeklyStudyCalendar';

interface DashboardProps {
  user: UserProfile;
  subscription: SubscriptionInfo;
  results: TestResult[];
  subjects: Subject[];
  totalQuestionBankCount: number;
  dailySyncStatus: DailySyncStatus | null;
  visitorStats: VisitorStats | null;
  leaderboard: LeaderboardEntry[];
  languageProgress: LanguageProgress;
  onSelectLanguageQuick: (langId: LanguageId) => void;
  studyPlan: StudyPlanItem[];
  onUpdateStudyPlan: (next: StudyPlanItem[]) => void;
  onResetStudyPlan: () => void;
  activeSession: ActiveTestSession | null;
  dailySubjectQuestion: Question;
  dailyIQQuestion: Question;
  dailyState: { date: string; subjectDone: boolean; iqDone: boolean; bonusPoints: number };
  onSolveDaily: (kind: 'subject' | 'iq', isCorrect: boolean) => void;
  onResumeActiveTest: () => void;
  onDiscardActiveTest: () => void;
  onStartSubject: (subjectId: string) => void;
  onOpenResult: (result: TestResult) => void;
  onNavigate: (view: AppView) => void;
  onOpenPremium: () => void;
  onRefreshQuestionBank: () => Promise<{ added: number; message: string; error?: boolean }>;
}

export function Dashboard({
  user,
  subscription,
  results,
  subjects,
  totalQuestionBankCount,
  dailySyncStatus,
  visitorStats,
  leaderboard,
  languageProgress,
  onSelectLanguageQuick,
  studyPlan,
  onUpdateStudyPlan,
  onResetStudyPlan,
  activeSession,
  dailySubjectQuestion,
  dailyIQQuestion,
  dailyState,
  onSolveDaily,
  onResumeActiveTest,
  onDiscardActiveTest,
  onStartSubject,
  onOpenResult,
  onNavigate,
  onOpenPremium,
  onRefreshQuestionBank,
}: DashboardProps) {
  const [dailyPick, setDailyPick] = useState<number | null>(null);
  const [dailyIQPick, setDailyIQPick] = useState<number | null>(null);
  const [refreshingBank, setRefreshingBank] = useState(false);
  const [refreshNotice, setRefreshNotice] = useState<{ text: string; isError?: boolean } | null>(null);

  const totalTests = results.length;
  const totalPoints = results.reduce((s, r) => s + r.scorePoints, 0) + dailyState.bonusPoints;
  const bestScore = totalTests > 0 ? Math.max(...results.map((r) => r.percentage)) : 0;
  const avgScore =
    totalTests > 0 ? Math.round(results.reduce((s, r) => s + r.percentage, 0) / totalTests) : 0;
  const streakDays = computeStreakDays(results);
  const remainingFree = Math.max(0, subscription.dailyFreeLimit - subscription.freeUsedToday);

  const myRankIndex = leaderboard.findIndex((e) => e.userId === user.id);
  const topLeaderboard = leaderboard.slice(0, 5);

  const activeLangMeta =
    LANGUAGE_META.find((l) => l.id === languageProgress.selectedLanguage) || LANGUAGE_META[0];

  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = d.toISOString().slice(0, 10);
    const dayTests = results.filter((r) => r.completedAt.slice(0, 10) === key);
    const dayName = d.toLocaleDateString('uz-UZ', { weekday: 'short' });
    return {
      key,
      label: dayName,
      count: dayTests.length,
    };
  });

  const maxDayCount = Math.max(1, ...last7Days.map((d) => d.count));

  const greetingHour = new Date().getHours();
  const greetingText =
    greetingHour < 12 ? 'Xayrli tong' : greetingHour < 18 ? 'Xayrli kun' : 'Xayrli kech';

  const featuredSubjects = subjects.filter((s) => !s.isIQ).slice(0, 8);

  const handleRefreshBank = async () => {
    setRefreshingBank(true);
    setRefreshNotice(null);
    const res = await onRefreshQuestionBank();
    setRefreshingBank(false);
    setRefreshNotice({
      text: res.message,
      isError: res.error,
    });
    setTimeout(() => setRefreshNotice(null), 6000);
  };

  return (
    <div className="space-y-8">
      {/* Unfinished Test Recovery Banner */}
      {activeSession && (
        <div className="p-4 sm:p-5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-display font-semibold text-indigo-950 dark:text-indigo-100">
              Tugallanmagan test topildi
            </p>
            <p className="text-sm text-indigo-700 dark:text-indigo-300">
              {subjects.find((s) => s.id === activeSession.subjectId)?.name || 'Fan'} ·{' '}
              {activeSession.grade}-sinf · {Object.keys(activeSession.selectedAnswers).length}/
              {activeSession.questions.length} savol belgilangan
            </p>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={onDiscardActiveTest}
              className="px-3.5 py-2 rounded-xl border border-indigo-200 dark:border-indigo-700 text-xs font-medium text-indigo-800 dark:text-indigo-200 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 cursor-pointer"
            >
              Bekor qilish
            </button>
            <button
              onClick={onResumeActiveTest}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Davom ettirish</span>
            </button>
          </div>
        </div>
      )}

      {/* Enhanced Editorial Hero Showcase */}
      <section className="relative rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900 text-white shadow-md">
        <img
          src="/src/assets/images/dashboard_study_hero_1795520826881.jpg"
          alt="SMART SCHOOL ta'lim muhiti"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="relative z-10 bg-gradient-to-r from-slate-950/92 via-slate-950/80 to-blue-950/55 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4 sm:gap-5">
            <UserAvatar avatar={user.avatar} fullName={user.fullName} sizeClass="w-16 h-16 sm:w-18 sm:h-18" />
            <div>
              <p className="text-xs font-medium text-blue-300 mb-1 tabular-nums">
                {user.grade}-sinf o‘quvchisi · {subscription.isPremium ? 'Premium foydalanuvchi' : `Bepul limit: ${remainingFree}/${subscription.dailyFreeLimit} savol`}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white text-balance">
                {greetingText}, {user.fullName}!
              </h1>
              <p className="text-sm text-slate-200 mt-1.5 max-w-xl leading-relaxed">
                Bazada <strong className="font-mono text-white tabular-nums">{totalQuestionBankCount}+</strong> sifatli savol, 20 ta maktab fani va interaktiv til studiyasi tayyor.
                {dailySyncStatus && dailySyncStatus.todayCount > 0 && (
                  <span className="text-emerald-300 font-medium">
                    {' '}Bugun AI boti +{dailySyncStatus.todayCount} ta yangi savol qo‘shdi.
                  </span>
                )}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              onClick={handleRefreshBank}
              disabled={refreshingBank}
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-xs text-white text-xs sm:text-sm font-medium flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 text-sky-300 ${refreshingBank ? 'animate-spin' : ''}`} />
              <span>{refreshingBank ? 'Qo‘shilmoqda...' : 'Yangi savollar qo‘shish'}</span>
            </button>

            {!subscription.isPremium && (
              <button
                onClick={onOpenPremium}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
              >
                <Crown className="w-4 h-4" />
                <span>Premium</span>
              </button>
            )}

            <button
              onClick={() => onNavigate('subjects')}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
            >
              <span>Test boshlash</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {refreshNotice && (
        <div
          className={`p-3.5 rounded-xl border text-sm ${
            refreshNotice.isError
              ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300'
              : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
          }`}
        >
          {refreshNotice.text}
        </div>
      )}

      {/* 6-Metric KPI Strip including Accurate Daily Visitors */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium mb-2.5">
            <span>Jami testlar</span>
            <span className="w-7 h-7 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-4 h-4" />
            </span>
          </div>
          <p className="font-display text-2xl font-bold tabular-nums">{totalTests}</p>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium mb-2.5">
            <span>To‘plangan ball</span>
            <span className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </span>
          </div>
          <p className="font-display text-2xl font-bold tabular-nums">{totalPoints}</p>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium mb-2.5">
            <span>Eng yuqori natija</span>
            <span className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Award className="w-4 h-4" />
            </span>
          </div>
          <p className="font-display text-2xl font-bold tabular-nums">{bestScore}%</p>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium mb-2.5">
            <span>O‘rtacha foiz</span>
            <span className="w-7 h-7 rounded-lg bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
              <Target className="w-4 h-4" />
            </span>
          </div>
          <p className="font-display text-2xl font-bold tabular-nums">{avgScore}%</p>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium mb-2.5">
            <span>Kunlik faollik</span>
            <span className="w-7 h-7 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-500 flex items-center justify-center shrink-0">
              <Flame className="w-4 h-4" />
            </span>
          </div>
          <p className="font-display text-2xl font-bold tabular-nums">{streakDays} kun</p>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl border border-blue-200/80 dark:border-blue-900/60 bg-blue-50/60 dark:bg-blue-950/25 shadow-xs">
          <div className="flex items-center justify-between text-blue-700 dark:text-blue-300 text-xs font-medium mb-2.5">
            <span>Bugungi tashriflar</span>
            <span className="w-7 h-7 rounded-lg bg-blue-100 dark:bg-blue-900/60 text-blue-600 dark:text-blue-300 flex items-center justify-center shrink-0">
              <Users className="w-4 h-4" />
            </span>
          </div>
          <p className="font-display text-2xl font-bold text-blue-700 dark:text-blue-300 tabular-nums">
            {visitorStats ? visitorStats.todayVisitors : 1}
          </p>
          {visitorStats && (
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
              Jami noyob: {visitorStats.totalUniqueVisits}
            </p>
          )}
        </div>
      </section>

      {/* Weekly Subject-Based Study Plan Calendar */}
      <WeeklyStudyCalendar
        plan={studyPlan}
        subjects={subjects}
        results={results}
        compact
        onUpdatePlan={onUpdateStudyPlan}
        onResetDefault={onResetStudyPlan}
        onStartSubject={onStartSubject}
        onOpenFullView={() => onNavigate('study-plan')}
      />

      {/* Single Language Studio Spotlight + Live Top-5 Rating */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Language Studio Card */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs overflow-hidden flex flex-col justify-between">
          <div className="relative h-32 w-full bg-gradient-to-r from-indigo-900 to-blue-900 overflow-hidden">
            <img
              src="/src/assets/images/language_studio_banner_1795520825939.jpg"
              alt="Til o‘rganish studiyasi"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-65"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent p-5 flex items-end justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-sky-200 flex items-center gap-1.5">
                  <Languages className="w-3.5 h-3.5" />
                  <span>Maxsus til o‘rganish markazi</span>
                </p>
                <h2 className="font-display text-xl font-bold text-white mt-0.5">
                  Tanlangan tilni noldan o‘rganing
                </h2>
              </div>
              <span className="text-xs font-mono font-semibold text-white bg-white/15 backdrop-blur-xs px-2.5 py-1 rounded-lg tabular-nums shrink-0">
                {languageProgress.selectedLevel} daraja
              </span>
            </div>
          </div>

          <div className="p-6 flex-1 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Faqat bitta tilni tanlab, grammatika qoidalari, audio talaffuzli lug‘at kartalari, dialoglar va AI Til Ustasi bilan mukammal egallang.
              </p>

              <div className="flex flex-wrap items-center gap-2">
                {LANGUAGE_META.map((lang) => {
                  const isSelected = languageProgress.selectedLanguage === lang.id;
                  return (
                    <button
                      key={lang.id}
                      type="button"
                      onClick={() => onSelectLanguageQuick(lang.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        isSelected
                          ? 'bg-indigo-600 text-white shadow-xs'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      {lang.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Faol til: <strong className="text-slate-900 dark:text-white">{activeLangMeta.name}</strong> ·{' '}
                <span className="tabular-nums">{languageProgress.completedLessonIds.length} dars</span> ·{' '}
                <span className="tabular-nums">{languageProgress.masteredVocabIds.length} so‘z</span>
              </div>
              <button
                onClick={() => onNavigate('language-studio')}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Tilni o‘rganish</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Live Leaderboard Top 5 Card */}
        <div className="lg:col-span-6 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-xl font-bold flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500" />
                <span>O‘quvchilar reytingi (Top-5)</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                {myRankIndex >= 0
                  ? `Sizning o‘rningiz: #${myRankIndex + 1} (${leaderboard.length} o‘quvchi ichida)`
                  : 'Test ishlab reytingda yuqori o‘ringa chiqing'}
              </p>
            </div>
            <button
              onClick={() => onNavigate('leaderboard')}
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer"
            >
              To‘liq jadval →
            </button>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {topLeaderboard.map((entry, idx) => {
              const isMe = entry.userId === user.id;
              return (
                <div
                  key={entry.userId}
                  className={`py-2.5 px-2 rounded-xl flex items-center justify-between gap-3 ${
                    isMe ? 'bg-blue-50/80 dark:bg-blue-950/30' : ''
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-6 text-center font-mono font-bold text-sm tabular-nums ${
                        idx === 0
                          ? 'text-amber-500'
                          : idx === 1
                          ? 'text-slate-400'
                          : idx === 2
                          ? 'text-orange-500'
                          : 'text-slate-500'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <UserAvatar avatar={entry.avatar} fullName={entry.fullName} sizeClass="w-8 h-8" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold truncate">
                        {entry.fullName} {isMe ? '(Siz)' : ''}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        {entry.grade}-sinf · {entry.avgPercentage}% o‘rtacha
                      </p>
                    </div>
                  </div>
                  <span className="font-mono font-bold text-sm text-blue-600 dark:text-blue-400 tabular-nums shrink-0">
                    {entry.totalPoints} ball
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Daily Question & Daily IQ Challenge */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
                Kun savoli · {subjects.find((s) => s.id === dailySubjectQuestion.subjectId)?.name}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                +25 ball
              </span>
            </div>
            <h2 className="font-display text-lg font-semibold mb-4 leading-snug">
              {dailySubjectQuestion.prompt}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {dailySubjectQuestion.options.map((opt, idx) => {
                const answered = dailyState.subjectDone || dailyPick !== null;
                const isCorrect = idx === dailySubjectQuestion.correctIndex;
                const isPicked = dailyPick === idx;
                let cls =
                  'border-slate-200 dark:border-slate-700 hover:border-blue-500 bg-slate-50 dark:bg-slate-800/70';
                if (answered && isPicked) {
                  cls = isCorrect
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200'
                    : 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200';
                }
                return (
                  <button
                    key={idx}
                    disabled={answered}
                    onClick={() => {
                      setDailyPick(idx);
                      onSolveDaily('subject', idx === dailySubjectQuestion.correctIndex);
                    }}
                    className={`p-3 rounded-xl border text-left text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                  >
                    <span className="font-mono font-semibold mr-2">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {(dailyState.subjectDone || dailyPick !== null) && (
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              <strong className="font-semibold">
                {dailyPick === dailySubjectQuestion.correctIndex ? 'To‘g‘ri! ' : dailyPick !== null ? 'Xato. ' : 'Bajarildi. '}
              </strong>
              {dailySubjectQuestion.explanation.summary}
            </div>
          )}
        </div>

        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-medium text-violet-600 dark:text-violet-400">
                Kunlik mantiqiy topshiriq · IQ
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                +30 ball
              </span>
            </div>
            <h2 className="font-display text-lg font-semibold mb-4 leading-snug">
              {dailyIQQuestion.prompt}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {dailyIQQuestion.options.map((opt, idx) => {
                const answered = dailyState.iqDone || dailyIQPick !== null;
                const isCorrect = idx === dailyIQQuestion.correctIndex;
                const isPicked = dailyIQPick === idx;
                let cls =
                  'border-slate-200 dark:border-slate-700 hover:border-violet-500 bg-slate-50 dark:bg-slate-800/70';
                if (answered && isPicked) {
                  cls = isCorrect
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200'
                    : 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200';
                }
                return (
                  <button
                    key={idx}
                    disabled={answered}
                    onClick={() => {
                      setDailyIQPick(idx);
                      onSolveDaily('iq', idx === dailyIQQuestion.correctIndex);
                    }}
                    className={`p-3 rounded-xl border text-left text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                  >
                    <span className="font-mono font-semibold mr-2">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {(dailyState.iqDone || dailyIQPick !== null) && (
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              <strong className="font-semibold">
                {dailyIQPick === dailyIQQuestion.correctIndex ? 'To‘g‘ri! ' : dailyIQPick !== null ? 'Xato. ' : 'Bajarildi. '}
              </strong>
              {dailyIQQuestion.explanation.summary}
            </div>
          )}
        </div>
      </section>

      {/* 7-Day Activity & Recent Tests */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-display text-lg font-semibold">Oxirgi 7 kunlik faollik</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Har bir kundagi testlar soni</p>
            </div>
            <TrendingUp className="w-4 h-4 text-blue-600" />
          </div>

          <div className="h-44 flex items-end justify-between gap-2 pt-4">
            {last7Days.map((day) => {
              const heightPct = day.count === 0 ? 8 : Math.max(20, Math.round((day.count / maxDayCount) * 100));
              return (
                <div key={day.key} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-xs font-mono text-slate-500 tabular-nums">
                    {day.count > 0 ? day.count : ''}
                  </span>
                  <div className="w-full max-w-[34px] h-28 flex items-end">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className={`w-full rounded-t-lg transition-all duration-300 ${
                        day.count > 0
                          ? 'bg-gradient-to-t from-blue-600 to-indigo-500'
                          : 'bg-slate-200 dark:bg-slate-800'
                      }`}
                    />
                  </div>
                  <span className="text-xs text-slate-500 dark:text-slate-400 capitalize">
                    {day.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-display text-lg font-semibold">Oxirgi bajarilgan testlar</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Batafsil tahlilni ko‘rish uchun bosing</p>
            </div>
            <button
              onClick={() => onNavigate('history')}
              className="text-xs font-medium text-blue-600 hover:underline cursor-pointer"
            >
              Barchasi
            </button>
          </div>

          {results.length === 0 ? (
            <div className="py-10 text-center space-y-3">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Hali birorta test bajarilmagan. Ilk testingizni boshlang!
              </p>
              <button
                onClick={() => onNavigate('subjects')}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium cursor-pointer"
              >
                Fan tanlash
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {results.slice(0, 4).map((res) => {
                const subj = subjects.find((s) => s.id === res.subjectId);
                return (
                  <button
                    key={res.id}
                    onClick={() => onOpenResult(res)}
                    className="w-full py-3 flex items-center justify-between gap-4 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 px-2 rounded-xl transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0"
                        style={{ backgroundColor: subj?.accentHex || '#2563EB' }}
                      >
                        <SubjectIcon name={subj?.iconName || 'BookOpen'} className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-sm truncate">{subj?.name || res.subjectId}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          {res.grade}-sinf · {res.correctCount}/{res.totalQuestions} to‘g‘ri ·{' '}
                          <Clock className="w-3 h-3 inline mr-0.5" />
                          {Math.floor(res.durationSeconds / 60)}m {res.durationSeconds % 60}s
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="font-display font-bold text-base tabular-nums">{res.percentage}%</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{res.gradeLabel}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Featured Subjects Grid */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold">Maktab fanlari</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Har bir fan bo‘yicha alohida mavzular va sinf darajalari
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => onNavigate('iq-hub')}
              className="text-sm font-medium text-violet-600 dark:text-violet-400 hover:underline flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <Brain className="w-4 h-4" />
              <span>IQ bo‘limi</span>
            </button>
            <button
              onClick={() => onNavigate('subjects')}
              className="text-sm font-medium text-blue-600 hover:underline flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <span>20 ta fanni ko‘rish</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredSubjects.map((subject) => (
            <button
              key={subject.id}
              onClick={() => onStartSubject(subject.id)}
              className="group p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs hover:border-blue-500/60 dark:hover:border-blue-500/60 hover:-translate-y-0.5 transition-all duration-200 text-left flex flex-col justify-between gap-4 cursor-pointer"
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-white shrink-0 shadow-xs"
                  style={{ backgroundColor: subject.accentHex }}
                >
                  <SubjectIcon name={subject.iconName} className="w-5 h-5" />
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {subject.minGrade}–{subject.maxGrade}-sinf
                </span>
              </div>

              <div>
                <h3 className="font-display font-semibold text-base group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {subject.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                  {subject.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
