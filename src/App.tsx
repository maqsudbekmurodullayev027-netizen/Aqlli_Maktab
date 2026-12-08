import { useCallback, useEffect, useMemo, useState } from 'react';
import { INITIAL_TOPICS, SUBJECTS } from './data/subjects';
import {
  ActiveTestSession,
  AppView,
  DailySyncStatus,
  Difficulty,
  GradingThreshold,
  LanguageId,
  LanguageProgress,
  LeaderboardEntry,
  NotificationItem,
  PremiumContactInfo,
  Question,
  QuestionAnswerRecord,
  StudyPlanItem,
  Subject,
  SubscriptionInfo,
  TestResult,
  Topic,
  UserProfile,
  VisitorStats,
} from './types/school';
import {
  STATIC_QUESTIONS,
  getDailyIQQuestion,
  getDailySubjectQuestion,
} from './utils/questionEngine';
import {
  ACHIEVEMENTS_CATALOG,
  DAILY_FREE_LIMIT,
  activatePremiumPlan,
  addNotification,
  appendSeenHistory,
  buildDefaultStudyPlan,
  buildLeaderboardEntry,
  clearSeenHistory,
  computeAchievementsProgress,
  consumeFreeQuestions,
  DEFAULT_GRADING_SCALE,
  evaluateGradeLabel,
  getActiveTestSession,
  getAllTestResults,
  getCurrentUser,
  getCustomQuestions,
  getCustomSubjects,
  getCustomTopics,
  getDailyCompletion,
  getFavoriteQuestionIds,
  getGradingScale,
  getLanguageProgress,
  getNotifications,
  getOrCreateVisitorId,
  getSavedTheme,
  getSeenHistory,
  getStudyPlan,
  getSubscription,
  getUsers,
  markAllNotificationsRead,
  saveActiveTestSession,
  saveCustomQuestions,
  saveDailyCompletion,
  saveGradingScale,
  saveLanguageProgress,
  saveStudyPlan,
  saveTestResult,
  saveTheme,
  saveUsers,
  setCurrentUser,
  toggleFavoriteQuestionId,
} from './utils/storage';
import { AuthScreen } from './components/AuthScreen';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { SubjectsView } from './components/SubjectsView';
import { IQHub } from './components/IQHub';
import { TestSetup } from './components/TestSetup';
import { TestRunner } from './components/TestRunner';
import { TestResults } from './components/TestResults';
import { StatisticsView } from './components/StatisticsView';
import {
  AchievementsView,
  FavoritesView,
  HistoryView,
  LeaderboardView,
} from './components/LeaderboardAndAchievements';
import { HelpView, ProfileSettingsView } from './components/ProfileSettingsAndHelp';
import { AdminPanel } from './components/AdminPanel';
import { PremiumView } from './components/PremiumModal';
import { LanguageStudio } from './components/LanguageStudio';
import { WeeklyStudyCalendar } from './components/WeeklyStudyCalendar';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => getSavedTheme());
  const [user, setUser] = useState<UserProfile | null>(() => getCurrentUser());
  const [view, setView] = useState<AppView>('dashboard');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(false);
  const [adminToken, setAdminToken] = useState<string | null>(null);

  // Catalog state (Base + Custom/Admin/AI)
  const [customSubjects, setCustomSubjects] = useState<Subject[]>(() => getCustomSubjects());
  const [customTopics, setCustomTopics] = useState<Topic[]>(() => getCustomTopics());
  const [customQuestions, setCustomQuestions] = useState<Question[]>(() => getCustomQuestions());

  // User data state
  const [results, setResults] = useState<TestResult[]>([]);
  const [seenHistory, setSeenHistory] = useState<{ ids: string[]; semanticKeys: string[] }>({
    ids: [],
    semanticKeys: [],
  });
  const [activeSession, setActiveSession] = useState<ActiveTestSession | null>(null);
  const [lastResult, setLastResult] = useState<TestResult | null>(null);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [gradingScale, setGradingScale] = useState<GradingThreshold[]>(DEFAULT_GRADING_SCALE);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [subscription, setSubscription] = useState<SubscriptionInfo>({
    isPremium: false,
    plan: 'free',
    dailyFreeLimit: DAILY_FREE_LIMIT,
    freeUsedToday: 0,
    lastResetDate: new Date().toISOString().slice(0, 10),
  });
  const [showPremiumModal, setShowPremiumModal] = useState<boolean>(false);
  const [dailyState, setDailyState] = useState<{
    date: string;
    subjectDone: boolean;
    iqDone: boolean;
    bonusPoints: number;
  }>({
    date: new Date().toISOString().slice(0, 10),
    subjectDone: false,
    iqDone: false,
    bonusPoints: 0,
  });
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [dailySyncStatus, setDailySyncStatus] = useState<DailySyncStatus | null>(null);
  const [visitorStats, setVisitorStats] = useState<VisitorStats | null>(null);
  const [languageProgress, setLanguageProgress] = useState<LanguageProgress>({
    selectedLanguage: 'ingliz-tili',
    selectedLevel: 'A1',
    completedLessonIds: [],
    masteredVocabIds: [],
    completedExerciseIds: [],
    aiLessonsCompleted: 0,
  });
  const [studyPlan, setStudyPlan] = useState<StudyPlanItem[]>([]);
  const [premiumContact, setPremiumContact] = useState<PremiumContactInfo>({
    contactPhone: '+998 99 115 18 11',
    smsNote: 'Iltimos, telefon qilmang — faqat SMS yozing!',
  });

  // Test setup selection state
  const [setupConfig, setSetupConfig] = useState<{
    subjectId: string;
    grade: number;
    topicId: string | 'all';
    difficulty: Difficulty | 'all';
  }>({
    subjectId: 'matematika',
    grade: 7,
    topicId: 'all',
    difficulty: 'all',
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    saveTheme(theme);
  }, [theme]);

  const handleAddAIQuestions = useCallback((newQs: Question[]) => {
    if (newQs.length === 0) return;
    setCustomQuestions((prev) => {
      const seen = new Set(prev.map((q) => q.id));
      const uniqueNew = newQs.filter((q) => !seen.has(q.id));
      if (uniqueNew.length === 0) return prev;
      const next = [...uniqueNew, ...prev];
      saveCustomQuestions(next);
      return next;
    });
  }, []);

  const refreshCatalogFromServer = useCallback(async () => {
    try {
      const res = await fetch('/api/custom-catalog');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.subjects)) setCustomSubjects(data.subjects);
        if (Array.isArray(data.topics)) setCustomTopics(data.topics);
        if (data.dailySync) setDailySyncStatus(data.dailySync);
        if (data.visitorStats) setVisitorStats(data.visitorStats);
        if (data.premiumContact?.contactPhone) setPremiumContact(data.premiumContact);
        if (Array.isArray(data.questions)) {
          const localOnly = getCustomQuestions().filter((q) => q.source === 'ai');
          const merged = [...data.questions, ...localOnly];
          const seen = new Set<string>();
          const deduped = merged.filter((q) => {
            if (seen.has(q.id)) return false;
            seen.add(q.id);
            return true;
          });
          setCustomQuestions(deduped);
        }

        // Automatically trigger today's AI batch if not synced yet today
        if (data.dailySync && !data.dailySync.isSyncedToday) {
          fetch('/api/ai/daily-sync', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ force: false }),
          })
            .then((r) => r.json())
            .then((syncData) => {
              if (syncData.dailySync) setDailySyncStatus(syncData.dailySync);
              if (Array.isArray(syncData.questions) && syncData.questions.length > 0) {
                handleAddAIQuestions(syncData.questions);
              }
            })
            .catch(() => {});
        }
      }
    } catch {
      // ignore offline
    }
  }, [handleAddAIQuestions]);

  const refreshLeaderboard = useCallback(
    async (currentUser: UserProfile | null, currentResults: TestResult[], bonusPts: number) => {
      try {
        if (currentUser) {
          const entry = buildLeaderboardEntry(currentUser, currentResults, bonusPts);
          const res = await fetch('/api/leaderboard/sync', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(entry),
          });
          if (res.ok) {
            const data = await res.json();
            if (Array.isArray(data.leaderboard)) {
              setLeaderboard(data.leaderboard);
              return;
            }
          }
        }
        const res = await fetch('/api/leaderboard');
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.leaderboard)) setLeaderboard(data.leaderboard);
        }
      } catch {
        if (currentUser) {
          setLeaderboard([buildLeaderboardEntry(currentUser, currentResults, bonusPts)]);
        }
      }
    },
    []
  );

  useEffect(() => {
    refreshCatalogFromServer();
    const visitorId = getOrCreateVisitorId();
    fetch('/api/analytics/visit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ visitorId }),
    })
      .then((r) => r.json())
      .then((d) => {
        if (d.visitorStats) setVisitorStats(d.visitorStats);
      })
      .catch(() => {});

    fetch('/api/auth/admin-status')
      .then((r) => r.json())
      .then((d) => setIsAdminAuthenticated(Boolean(d.isAdmin)))
      .catch(() => {});
  }, [refreshCatalogFromServer]);

  useEffect(() => {
    if (!user) return;
    const userResults = getAllTestResults(user.id);
    const userDaily = getDailyCompletion(user.id);
    setResults(userResults);
    setSeenHistory(getSeenHistory(user.id));
    setActiveSession(getActiveTestSession(user.id));
    setFavoriteIds(getFavoriteQuestionIds(user.id));
    setGradingScale(getGradingScale(user.id));
    setNotifications(getNotifications(user.id));
    setSubscription(getSubscription(user.id));
    setDailyState(userDaily);
    setLanguageProgress(getLanguageProgress(user.id));
    setStudyPlan(getStudyPlan(user.id, user.grade));
    setSetupConfig((prev) => ({ ...prev, grade: user.grade }));
    refreshLeaderboard(user, userResults, userDaily.bonusPoints);
  }, [user, refreshLeaderboard]);

  const allSubjects = useMemo(() => [...SUBJECTS, ...customSubjects], [customSubjects]);
  const allTopics = useMemo(() => [...INITIAL_TOPICS, ...customTopics], [customTopics]);

  const dailySubjectQuestion = useMemo(
    () => getDailySubjectQuestion(customQuestions),
    [customQuestions]
  );
  const dailyIQQuestion = useMemo(
    () => getDailyIQQuestion(customQuestions),
    [customQuestions]
  );

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  const handleLogout = () => {
    if (isAdminAuthenticated) {
      fetch('/api/auth/admin-logout', {
        method: 'POST',
        headers: adminToken ? { Authorization: `Bearer ${adminToken}` } : undefined,
      }).catch(() => {});
      setIsAdminAuthenticated(false);
      setAdminToken(null);
    }
    setCurrentUser(null);
    setUser(null);
    setView('dashboard');
  };

  const handleOpenSubjectSetup = (
    subjectId: string,
    gradeOverride?: number,
    topicOverride?: string,
    difficultyOverride?: Difficulty | 'all'
  ) => {
    const subj = allSubjects.find((s) => s.id === subjectId);
    const baseGrade = gradeOverride ?? user?.grade ?? 7;
    const clampedGrade = subj
      ? Math.min(Math.max(baseGrade, subj.minGrade), subj.maxGrade)
      : baseGrade;

    setSetupConfig({
      subjectId,
      grade: clampedGrade,
      topicId: topicOverride || 'all',
      difficulty: difficultyOverride || 'all',
    });
    setView('test-setup');
  };

  const handleRefreshQuestionBank = useCallback(
    async (
      targetSubjectId?: string
    ): Promise<{ added: number; message: string; error?: boolean }> => {
      if (!targetSubjectId) {
        try {
          const res = await fetch('/api/ai/daily-sync', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ force: true }),
          });
          const data = await res.json();
          if (data.dailySync) setDailySyncStatus(data.dailySync);
          if (res.ok && data.available && Array.isArray(data.questions)) {
            handleAddAIQuestions(data.questions);
            return {
              added: data.questions.length,
              message: data.message || `${data.questions.length} ta yangi AI savol qo‘shildi!`,
            };
          }
          return {
            added: 0,
            error: true,
            message: data.message || 'Yangi AI savollar qo‘shishda xatolik yuz berdi.',
          };
        } catch {
          return {
            added: 0,
            error: true,
            message: 'Server bilan bog‘lanib bo‘lmadi.',
          };
        }
      }

      const subj =
        allSubjects.find((s) => s.id === targetSubjectId) ||
        allSubjects[Math.floor(Math.random() * allSubjects.length)];
      const grade = user?.grade ?? 7;
      const clampedGrade = Math.min(Math.max(grade, subj.minGrade), subj.maxGrade);
      const existingPrompts = [...STATIC_QUESTIONS, ...customQuestions]
        .filter((q) => q.subjectId === subj.id)
        .map((q) => q.prompt);

      try {
        const res = await fetch('/api/ai/generate-questions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            subjectId: subj.id,
            subjectName: subj.name,
            topicId: 'all',
            topicName: `${subj.name} yangi mavzulari`,
            grade: clampedGrade,
            difficulty: 'all',
            count: 5,
            existingPrompts,
          }),
        });
        const data = await res.json();
        if (data.dailySync) setDailySyncStatus(data.dailySync);
        if (res.ok && data.available && Array.isArray(data.questions) && data.questions.length > 0) {
          handleAddAIQuestions(data.questions);
          return {
            added: data.questions.length,
            message: `${subj.name} faniga ${data.questions.length} ta yangi savol qo‘shildi!`,
          };
        }
        return {
          added: 0,
          error: !res.ok,
          message: data.message || 'Savollar yaratilmadi.',
        };
      } catch {
        return {
          added: 0,
          error: true,
          message: 'Server bilan bog‘lanib bo‘lmadi.',
        };
      }
    },
    [allSubjects, customQuestions, handleAddAIQuestions, user]
  );

  const effectiveSubscription: SubscriptionInfo = useMemo(() => {
    if (isAdminAuthenticated) {
      return {
        ...subscription,
        isPremium: true,
        plan: 'yearly',
      };
    }
    return subscription;
  }, [isAdminAuthenticated, subscription]);

  const handleStartTest = (config: {
    subjectId: string;
    topicId: string | 'all';
    grade: number;
    difficulty: Difficulty | 'all';
    questions: Question[];
    timerEnabled: boolean;
  }) => {
    if (!user) return;
    const remainingFree = Math.max(
      0,
      effectiveSubscription.dailyFreeLimit - effectiveSubscription.freeUsedToday
    );
    if (!effectiveSubscription.isPremium && remainingFree <= 0) {
      setShowPremiumModal(true);
      return;
    }

    const session: ActiveTestSession = {
      id: `session-${Date.now()}`,
      userId: user.id,
      subjectId: config.subjectId,
      topicId: config.topicId,
      grade: config.grade,
      difficulty: config.difficulty,
      questions: config.questions,
      selectedAnswers: {},
      currentIndex: 0,
      startedAt: Date.now(),
      elapsedSeconds: 0,
      timerEnabled: config.timerEnabled,
    };

    if (!isAdminAuthenticated) {
      const updatedSub = consumeFreeQuestions(user.id, config.questions.length);
      setSubscription(updatedSub);
    }

    setActiveSession(session);
    saveActiveTestSession(user.id, session);
    setView('test-runner');
  };

  const handleUpdateSession = useCallback(
    (updated: ActiveTestSession) => {
      setActiveSession(updated);
      if (user) {
        saveActiveTestSession(user.id, updated);
      }
    },
    [user]
  );

  const handleFinishTest = (finalSession: ActiveTestSession) => {
    if (!user) return;
    const prevAch = computeAchievementsProgress(results);

    let correctCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;

    const answers: QuestionAnswerRecord[] = finalSession.questions.map((q) => {
      const sel = finalSession.selectedAnswers[q.id] ?? null;
      const isCorrect = sel !== null && sel === q.correctIndex;
      if (sel === null) unansweredCount += 1;
      else if (isCorrect) correctCount += 1;
      else incorrectCount += 1;

      return {
        questionId: q.id,
        semanticKey: q.semanticKey,
        selectedIndex: sel,
        correctIndex: q.correctIndex,
        isCorrect,
        topicId: q.topicId,
      };
    });

    const totalQuestions = finalSession.questions.length;
    const percentage = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
    const diffBonus =
      finalSession.difficulty === 'qiyin' ? 15 : finalSession.difficulty === 'orta' ? 12 : 10;
    const scorePoints = correctCount * diffBonus;
    const gradeEval = evaluateGradeLabel(percentage, gradingScale);

    const newResult: TestResult = {
      id: `res-${Date.now()}`,
      userId: user.id,
      subjectId: finalSession.subjectId,
      topicId: finalSession.topicId,
      grade: finalSession.grade,
      difficulty: finalSession.difficulty,
      totalQuestions,
      correctCount,
      incorrectCount,
      unansweredCount,
      scorePoints,
      percentage,
      durationSeconds: finalSession.elapsedSeconds,
      gradeLabel: gradeEval.label,
      completedAt: new Date().toISOString(),
      questions: finalSession.questions,
      answers,
    };

    saveTestResult(newResult);
    const updatedResults = [newResult, ...results];
    setResults(updatedResults);

    const newIds = finalSession.questions.map((q) => q.id);
    const newSemKeys = finalSession.questions.map((q) => q.semanticKey);
    appendSeenHistory(user.id, newIds, newSemKeys);
    setSeenHistory(getSeenHistory(user.id));

    saveActiveTestSession(user.id, null);
    setActiveSession(null);

    const nextAch = computeAchievementsProgress(updatedResults);
    for (const ach of ACHIEVEMENTS_CATALOG) {
      if (!prevAch[ach.id]?.unlocked && nextAch[ach.id]?.unlocked) {
        const updatedNotifs = addNotification(user.id, {
          title: `Yangi yutuq: ${ach.title}!`,
          message: ach.description,
          type: 'achievement',
        });
        setNotifications(updatedNotifs);
      }
    }

    // Automatically replenish fresh AI questions in background for this subject
    void handleRefreshQuestionBank(finalSession.subjectId);

    refreshLeaderboard(user, updatedResults, dailyState.bonusPoints);
    setLastResult(newResult);
    setView('test-results');

    // Prompt Premium upgrade right after test if free limit just reached 0
    if (!subscription.isPremium && subscription.freeUsedToday >= subscription.dailyFreeLimit) {
      const updatedNotifs = addNotification(user.id, {
        title: 'Kunlik bepul savollar limiti tugadi',
        message: 'Cheklovsiz testlar ishlash uchun Premium tarifini faollashtiring.',
        type: 'info',
      });
      setNotifications(updatedNotifs);
    }
  };

  const handleSolveDaily = (kind: 'subject' | 'iq', isCorrect: boolean) => {
    if (!user) return;
    const bonus = isCorrect ? (kind === 'iq' ? 30 : 25) : 5;
    const updated = {
      ...dailyState,
      subjectDone: kind === 'subject' ? true : dailyState.subjectDone,
      iqDone: kind === 'iq' ? true : dailyState.iqDone,
      bonusPoints: dailyState.bonusPoints + bonus,
    };
    setDailyState(updated);
    saveDailyCompletion(user.id, updated);
    refreshLeaderboard(user, results, updated.bonusPoints);
  };

  const handleToggleFavorite = (questionId: string) => {
    if (!user) return;
    const next = toggleFavoriteQuestionId(user.id, questionId);
    setFavoriteIds(next);
  };

  const handleResetSubjectSeen = (subjectId: string) => {
    if (!user) return;
    const allPool = [...STATIC_QUESTIONS, ...customQuestions].filter(
      (q) => q.subjectId === subjectId
    );
    const subjIds = new Set(allPool.map((q) => q.id));
    const subjSems = new Set(allPool.map((q) => q.semanticKey));

    const nextIds = seenHistory.ids.filter(
      (id) => !subjIds.has(id) && !id.startsWith(`dyn-${subjectId.slice(0, 3)}`)
    );
    const nextSems = seenHistory.semanticKeys.filter(
      (sk) => !subjSems.has(sk) && !sk.startsWith(`dyn-${subjectId.slice(0, 3)}`)
    );

    clearSeenHistory(user.id);
    appendSeenHistory(user.id, nextIds, nextSems);
    setSeenHistory({ ids: nextIds, semanticKeys: nextSems });
  };

  const handleUpdateProfile = (updatedUser: UserProfile) => {
    setUser(updatedUser);
    setCurrentUser(updatedUser);
    const allUsers = getUsers().map((u) => (u.id === updatedUser.id ? updatedUser : u));
    saveUsers(allUsers);
    refreshLeaderboard(updatedUser, results, dailyState.bonusPoints);
  };

  const handleRedeemPremiumCode = async (
    code: string
  ): Promise<{ ok: boolean; message: string }> => {
    if (!user) {
      return { ok: false, message: 'Avval tizimga kiring.' };
    }
    try {
      const res = await fetch('/api/premium/redeem', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code,
          userId: user.id,
          fullName: user.fullName,
          username: user.username,
          grade: user.grade,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        return {
          ok: false,
          message: data.error || 'Faollashtirish kodi tasdiqlanmadi.',
        };
      }
      const plan: 'monthly' | 'yearly' = data.plan === 'yearly' ? 'yearly' : 'monthly';
      const nextSub = activatePremiumPlan(user.id, plan);
      setSubscription(nextSub);
      const updatedNotifs = addNotification(user.id, {
        title: 'SMART SCHOOL Premium faollashtirildi!',
        message: `${plan === 'monthly' ? 'Oylik' : 'Yillik'} tarif muvaffaqiyatli ulandi. Endi barcha savollar cheksiz.`,
        type: 'achievement',
      });
      setNotifications(updatedNotifs);
      return {
        ok: true,
        message: data.message || 'Premium tarifingiz muvaffaqiyatli faollashtirildi!',
      };
    } catch {
      return {
        ok: false,
        message: 'Server bilan bog‘lanib bo‘lmadi. Qayta urinib ko‘ring.',
      };
    }
  };

  const favoriteQuestions = useMemo(() => {
    const map = new Map<string, Question>();
    for (const q of [...STATIC_QUESTIONS, ...customQuestions]) {
      map.set(q.id, q);
    }
    for (const r of results) {
      for (const q of r.questions) {
        map.set(q.id, q);
      }
    }
    return favoriteIds.map((id) => map.get(id)).filter((q): q is Question => Boolean(q));
  }, [favoriteIds, customQuestions, results]);

  if (!user) {
    return (
      <AuthScreen
        theme={theme}
        onToggleTheme={toggleTheme}
        todayVisitors={visitorStats?.todayVisitors}
        onLoginSuccess={(loggedUser) => {
          setUser(loggedUser);
          setView('dashboard');
        }}
        onAdminLoginSuccess={(token) => {
          setIsAdminAuthenticated(true);
          if (token) setAdminToken(token);
          const current = getCurrentUser();
          if (current) setUser(current);
          setView('admin');
        }}
      />
    );
  }

  const activeSubject =
    allSubjects.find((s) => s.id === setupConfig.subjectId) || allSubjects[0];

  const totalQuestionBankCount = STATIC_QUESTIONS.length + customQuestions.length;

  return (
    <Layout
      user={user}
      subscription={effectiveSubscription}
      activeView={view}
      onNavigate={setView}
      theme={theme}
      onToggleTheme={toggleTheme}
      notifications={notifications}
      onMarkAllRead={() => setNotifications(markAllNotificationsRead(user.id))}
      onLogout={handleLogout}
      isAdminAuthenticated={isAdminAuthenticated}
      subjects={allSubjects}
      topics={allTopics}
      onQuickStartSubject={(subjId, topId) =>
        handleOpenSubjectSetup(subjId, user.grade, topId)
      }
    >
      {view === 'dashboard' && (
        <Dashboard
          user={user}
          subscription={effectiveSubscription}
          results={results}
          subjects={allSubjects}
          totalQuestionBankCount={totalQuestionBankCount}
          dailySyncStatus={dailySyncStatus}
          visitorStats={visitorStats}
          leaderboard={leaderboard}
          languageProgress={languageProgress}
          onSelectLanguageQuick={(langId: LanguageId) => {
            const next = { ...languageProgress, selectedLanguage: langId };
            setLanguageProgress(next);
            saveLanguageProgress(user.id, next);
          }}
          studyPlan={studyPlan}
          onUpdateStudyPlan={(next) => {
            setStudyPlan(next);
            saveStudyPlan(user.id, next);
          }}
          onResetStudyPlan={() => {
            const def = buildDefaultStudyPlan(user.grade);
            setStudyPlan(def);
            saveStudyPlan(user.id, def);
          }}
          activeSession={activeSession}
          dailySubjectQuestion={dailySubjectQuestion}
          dailyIQQuestion={dailyIQQuestion}
          dailyState={dailyState}
          onSolveDaily={handleSolveDaily}
          onResumeActiveTest={() => setView('test-runner')}
          onDiscardActiveTest={() => {
            saveActiveTestSession(user.id, null);
            setActiveSession(null);
          }}
          onStartSubject={(subjId) => handleOpenSubjectSetup(subjId, user.grade)}
          onOpenResult={(res) => {
            setLastResult(res);
            setView('test-results');
          }}
          onNavigate={setView}
          onOpenPremium={() => setShowPremiumModal(true)}
          onRefreshQuestionBank={() => handleRefreshQuestionBank()}
        />
      )}

      {view === 'study-plan' && (
        <div className="space-y-6">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold">
              Haftalik o‘quv reja kalendari
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Har bir kun uchun fanlarni rejalashtiring va testlarni o‘z vaqtida bajaring
            </p>
          </div>
          <WeeklyStudyCalendar
            plan={studyPlan}
            subjects={allSubjects}
            results={results}
            onUpdatePlan={(next) => {
              setStudyPlan(next);
              saveStudyPlan(user.id, next);
            }}
            onResetDefault={() => {
              const def = buildDefaultStudyPlan(user.grade);
              setStudyPlan(def);
              saveStudyPlan(user.id, def);
            }}
            onStartSubject={(subjId) => handleOpenSubjectSetup(subjId, user.grade)}
          />
        </div>
      )}

      {view === 'subjects' && (
        <SubjectsView
          subjects={allSubjects}
          topics={allTopics}
          defaultGrade={user.grade}
          onSelectSubject={(subjId, grade) => handleOpenSubjectSetup(subjId, grade)}
        />
      )}

      {view === 'language-studio' && (
        <LanguageStudio
          progress={languageProgress}
          onUpdateProgress={(next) => {
            setLanguageProgress(next);
            saveLanguageProgress(user.id, next);
          }}
          onStartLanguageTest={(langId) => handleOpenSubjectSetup(langId, user.grade)}
        />
      )}

      {view === 'iq-hub' && (
        <IQHub
          defaultGrade={user.grade}
          onStartIQTest={(topId, diff, grade) =>
            handleOpenSubjectSetup('iq-mantiq', grade, topId, diff)
          }
        />
      )}

      {view === 'test-setup' && activeSubject && (
        <TestSetup
          subject={activeSubject}
          topics={allTopics}
          initialGrade={setupConfig.grade}
          initialTopicId={setupConfig.topicId}
          initialDifficulty={setupConfig.difficulty}
          seenIds={seenHistory.ids}
          seenSemanticKeys={seenHistory.semanticKeys}
          customQuestions={customQuestions}
          subscription={effectiveSubscription}
          onOpenPremium={() => setShowPremiumModal(true)}
          onAddAIQuestions={handleAddAIQuestions}
          onResetSubjectSeen={handleResetSubjectSeen}
          onStartTest={handleStartTest}
          onBack={() =>
            setView(activeSubject.isIQ ? 'iq-hub' : 'subjects')
          }
        />
      )}

      {view === 'test-runner' && activeSession && (
        <TestRunner
          session={activeSession}
          subject={
            allSubjects.find((s) => s.id === activeSession.subjectId) || activeSubject
          }
          favoriteIds={favoriteIds}
          onToggleFavorite={handleToggleFavorite}
          onUpdateSession={handleUpdateSession}
          onFinishTest={handleFinishTest}
        />
      )}

      {view === 'test-results' && lastResult && (
        <TestResults
          result={lastResult}
          subject={allSubjects.find((s) => s.id === lastResult.subjectId)}
          studentName={user.fullName}
          topics={allTopics}
          favoriteIds={favoriteIds}
          onToggleFavorite={handleToggleFavorite}
          onRetake={(subjId, grade) => {
            const rem = Math.max(
              0,
              effectiveSubscription.dailyFreeLimit - effectiveSubscription.freeUsedToday
            );
            if (!effectiveSubscription.isPremium && rem <= 0) {
              setShowPremiumModal(true);
            } else {
              handleOpenSubjectSetup(subjId, grade);
            }
          }}
          onGoHome={() => setView('dashboard')}
        />
      )}

      {(view === 'statistics' || view === 'knowledge-map') && (
        <StatisticsView
          results={results}
          subjects={allSubjects}
          topics={allTopics}
          mode={view}
          onStartPractice={(subjId, topId) =>
            handleOpenSubjectSetup(subjId, user.grade, topId)
          }
        />
      )}

      {view === 'history' && (
        <HistoryView
          results={results}
          subjects={allSubjects}
          topics={allTopics}
          studentName={user.fullName}
          onOpenResult={(res) => {
            setLastResult(res);
            setView('test-results');
          }}
        />
      )}

      {view === 'favorites' && (
        <FavoritesView
          favoriteQuestions={favoriteQuestions}
          subjects={allSubjects}
          onToggleFavorite={handleToggleFavorite}
        />
      )}

      {view === 'achievements' && <AchievementsView results={results} />}

      {view === 'leaderboard' && (
        <LeaderboardView entries={leaderboard} currentUser={user} />
      )}

      {view === 'premium' && (
        <PremiumView
          subscription={effectiveSubscription}
          isAdminSession={isAdminAuthenticated}
          contactInfo={premiumContact}
          onRedeemCode={handleRedeemPremiumCode}
        />
      )}

      {view === 'settings' && (
        <ProfileSettingsView
          user={user}
          results={results}
          subjects={allSubjects}
          gradingScale={gradingScale}
          seenCount={seenHistory.ids.length}
          onUpdateProfile={handleUpdateProfile}
          onSaveGradingScale={(scale) => {
            setGradingScale(scale);
            saveGradingScale(user.id, scale);
          }}
          onClearAllSeen={() => {
            clearSeenHistory(user.id);
            setSeenHistory({ ids: [], semanticKeys: [] });
          }}
        />
      )}

      {view === 'help' && <HelpView />}

      {view === 'admin' && (
        <AdminPanel
          isAuthenticated={isAdminAuthenticated}
          adminToken={adminToken}
          onAdminVerified={(token) => {
            setIsAdminAuthenticated(true);
            if (token) setAdminToken(token);
          }}
          onAdminLogout={async () => {
            await fetch('/api/auth/admin-logout', {
              method: 'POST',
              headers: adminToken ? { Authorization: `Bearer ${adminToken}` } : undefined,
            });
            setIsAdminAuthenticated(false);
            setAdminToken(null);
          }}
          subjects={allSubjects}
          topics={allTopics}
          customQuestions={customQuestions}
          onRefreshCatalog={refreshCatalogFromServer}
        />
      )}

      {/* Limit-Reached / Upgrade Premium Modal */}
      {showPremiumModal && (
        <PremiumView
          subscription={effectiveSubscription}
          isAdminSession={isAdminAuthenticated}
          contactInfo={premiumContact}
          isModal
          onClose={() => setShowPremiumModal(false)}
          onRedeemCode={handleRedeemPremiumCode}
        />
      )}
    </Layout>
  );
}
