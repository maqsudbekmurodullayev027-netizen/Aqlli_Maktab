import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Clock,
  Crown,
  Play,
  RefreshCw,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { Difficulty, Question, Subject, SubscriptionInfo, Topic } from '../types/school';
import { buildAvailableQuestionPool, selectTestQuestions } from '../utils/questionEngine';
import { SubjectIcon } from './SubjectIcon';

interface TestSetupProps {
  subject: Subject;
  topics: Topic[];
  initialGrade: number;
  initialTopicId?: string | 'all';
  initialDifficulty?: Difficulty | 'all';
  seenIds: string[];
  seenSemanticKeys: string[];
  customQuestions: Question[];
  subscription: SubscriptionInfo;
  onOpenPremium: () => void;
  onAddAIQuestions: (questions: Question[]) => void;
  onResetSubjectSeen: (subjectId: string) => void;
  onStartTest: (config: {
    subjectId: string;
    topicId: string | 'all';
    grade: number;
    difficulty: Difficulty | 'all';
    questions: Question[];
    timerEnabled: boolean;
  }) => void;
  onBack: () => void;
}

const QUESTION_COUNTS = [5, 10, 15, 20, 30, 40, 50];

export function TestSetup({
  subject,
  topics,
  initialGrade,
  initialTopicId = 'all',
  initialDifficulty = 'all',
  seenIds,
  seenSemanticKeys,
  customQuestions,
  subscription,
  onOpenPremium,
  onAddAIQuestions,
  onResetSubjectSeen,
  onStartTest,
  onBack,
}: TestSetupProps) {
  const [grade, setGrade] = useState<number>(
    Math.min(Math.max(initialGrade, subject.minGrade), subject.maxGrade)
  );
  const [topicId, setTopicId] = useState<string | 'all'>(initialTopicId);
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>(initialDifficulty);
  const [requestedCount, setRequestedCount] = useState<number>(10);
  const [timerEnabled, setTimerEnabled] = useState<boolean>(true);
  const [seedOffset, setSeedOffset] = useState<number>(() => Date.now() % 100000);
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const [aiStatusMsg, setAiStatusMsg] = useState<string>('');

  const gradeTopics = useMemo(
    () =>
      topics.filter(
        (t) =>
          t.subjectId === subject.id &&
          grade >= t.minGrade &&
          grade <= t.maxGrade
      ),
    [topics, subject.id, grade]
  );

  const effectiveTopicId =
    topicId === 'all' || gradeTopics.some((t) => t.id === topicId)
      ? topicId
      : 'all';

  const poolResult = useMemo(
    () =>
      buildAvailableQuestionPool({
        subjectId: subject.id,
        topicId: effectiveTopicId,
        grade,
        difficulty,
        seenIds,
        seenSemanticKeys,
        customQuestions,
        seedOffset,
      }),
    [subject.id, effectiveTopicId, grade, difficulty, seenIds, seenSemanticKeys, customQuestions, seedOffset]
  );

  const availableCount = poolResult.unusedQuestions.length;
  const remainingFree = Math.max(
    0,
    subscription.dailyFreeLimit - subscription.freeUsedToday
  );
  const maxAllowedByPlan = subscription.isPremium ? requestedCount : Math.min(requestedCount, remainingFree);
  const actualStartCount = Math.min(maxAllowedByPlan, availableCount);

  const handleGenerateFreshQuestions = async () => {
    setAiLoading(true);
    setAiStatusMsg('');
    try {
      const topicObj = gradeTopics.find((t) => t.id === effectiveTopicId);
      const existingPrompts = poolResult.unusedQuestions.map((q) => q.prompt);
      const res = await fetch('/api/ai/generate-questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subjectId: subject.id,
          subjectName: subject.name,
          topicId: effectiveTopicId,
          topicName: topicObj ? topicObj.name : `${subject.name} umumiy mavzulari`,
          grade,
          difficulty,
          count: 5,
          existingPrompts,
        }),
      });
      const data = await res.json();
      if (res.ok && data.available && Array.isArray(data.questions) && data.questions.length > 0) {
        onAddAIQuestions(data.questions);
        setSeedOffset((prev) => prev + 71);
        setAiStatusMsg(`${data.questions.length} ta mutlaqo yangi savol to‘plamga qo‘shildi.`);
      } else {
        setSeedOffset((prev) => prev + 71);
        setAiStatusMsg(data.message || 'Yangi savollar yaratishda xatolik yuz berdi.');
      }
    } catch {
      setAiStatusMsg('Server bilan bog‘lanib bo‘lmadi.');
    } finally {
      setAiLoading(false);
    }
  };

  const handleBegin = () => {
    if (!subscription.isPremium && remainingFree <= 0) {
      onOpenPremium();
      return;
    }
    if (availableCount === 0) return;

    const countToRun = subscription.isPremium
      ? requestedCount
      : Math.min(requestedCount, remainingFree);
    const selected = selectTestQuestions(poolResult.unusedQuestions, countToRun);

    onStartTest({
      subjectId: subject.id,
      topicId: effectiveTopicId,
      grade,
      difficulty,
      questions: selected,
      timerEnabled,
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Orqaga qaytish</span>
      </button>

      {/* Subject Header Card */}
      <div className="p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-sm"
            style={{ backgroundColor: subject.accentHex }}
          >
            <SubjectIcon name={subject.iconName} className="w-7 h-7" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Test parametrlarini sozlash · {subject.minGrade}–{subject.maxGrade}-sinflar
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold">{subject.name}</h1>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <div className="text-left sm:text-right">
            <p className="text-xs text-slate-500 dark:text-slate-400">Yangi savollar</p>
            <p className="font-display text-2xl font-bold tabular-nums text-blue-600 dark:text-blue-400">
              {availableCount} ta
            </p>
          </div>
          <button
            type="button"
            onClick={handleGenerateFreshQuestions}
            disabled={aiLoading}
            className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            title="Yangi savollar qo‘shish"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-blue-600 ${aiLoading ? 'animate-spin' : ''}`} />
            <span>{aiLoading ? 'Yangilanmoqda...' : 'Savollarni yangilash'}</span>
          </button>
        </div>
      </div>

      {/* Free Limit / Premium Banner */}
      {!subscription.isPremium && (
        <div
          className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            remainingFree === 0
              ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800'
              : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800'
          }`}
        >
          <div className="flex items-center gap-3">
            <Crown className="w-5 h-5 text-amber-500 shrink-0" />
            <div>
              <p className="text-sm font-semibold">
                {remainingFree === 0
                  ? 'Kunlik bepul savollar limiti tugadi (0 / 15)'
                  : `Bepul tarif: bugun ${remainingFree} / ${subscription.dailyFreeLimit} ta savol limiti qoldi`}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Cheklovsiz savollar va doimiy yangi AI testlari uchun Premium tarifga o‘ting.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenPremium}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            Premium sotib olish
          </button>
        </div>
      )}

      {/* Configuration Grid */}
      <div className="p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium mb-2">Sinfni tanlang</label>
            <select
              value={grade}
              onChange={(e) => setGrade(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              {Array.from(
                { length: subject.maxGrade - subject.minGrade + 1 },
                (_, i) => subject.minGrade + i
              ).map((g) => (
                <option key={g} value={g}>
                  {g}-sinf
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Mavzu</label>
            <select
              value={effectiveTopicId}
              onChange={(e) => setTopicId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="all">Barcha mavzular ({gradeTopics.length} ta)</option>
              {gradeTopics.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Difficulty Selector */}
        <div>
          <label className="block text-sm font-medium mb-2">Qiyinlik darajasi</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {(
              [
                { id: 'all', title: 'Barchasi', desc: 'Aralash daraja' },
                { id: 'oson', title: 'Oson', desc: 'Boshlang‘ich bilim' },
                { id: 'orta', title: 'O‘rta', desc: 'Tahlil va hisob' },
                { id: 'qiyin', title: 'Qiyin', desc: 'Chuqur fikrlash' },
              ] as const
            ).map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDifficulty(d.id)}
                className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                  difficulty === d.id
                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-900 dark:text-blue-100'
                    : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <p className="font-semibold text-sm">{d.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{d.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Question Count Selector */}
        <div>
          <label className="block text-sm font-medium mb-2">Savollar soni</label>
          <div className="flex flex-wrap gap-2">
            {QUESTION_COUNTS.map((cnt) => (
              <button
                key={cnt}
                type="button"
                onClick={() => setRequestedCount(cnt)}
                className={`px-4 py-2 rounded-xl border font-mono text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  requestedCount === cnt
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                {cnt} ta
              </button>
            ))}
          </div>
          {availableCount > 0 && requestedCount > availableCount && (
            <p className="mt-2.5 text-xs text-amber-700 dark:text-amber-300">
              Ushbu filtrda hozircha {availableCount} ta yangi savol bor. "Savollarni yangilash" tugmasi orqali yanada ko‘proq yangi savollar qo‘shishingiz mumkin.
            </p>
          )}
        </div>

        {/* Timer Option */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <Clock className="w-4 h-4 text-slate-500" />
            <div>
              <p className="text-sm font-medium">Vaqt hisoblagich</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Test davomida sarflangan vaqtni kuzatib borish
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setTimerEnabled(!timerEnabled)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
              timerEnabled
                ? 'bg-blue-600 border-blue-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            {timerEnabled ? 'Yoqilgan' : 'O‘chirilgan'}
          </button>
        </div>

        {/* Exhausted State / AI Expansion */}
        {availableCount === 0 && (
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 space-y-3">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-semibold text-amber-900 dark:text-amber-200">
                  Ushbu tanlov bo‘yicha yangi (ishlanmagan) savollar tugadi
                </p>
                <p className="text-xs text-amber-800 dark:text-amber-300 mt-1 leading-relaxed">
                  Platforma oldin yechilgan savollarni yashirincha takrorlamaydi. Yangi AI savollarini yuklang yoki qayta mashq uchun fan tarixini tiklang.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleGenerateFreshQuestions}
                disabled={aiLoading}
                className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-xs font-medium flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{aiLoading ? 'Yaratilmoqda...' : '5 ta yangi AI savol qo‘shish'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetSubjectSeen(subject.id);
                  setSeedOffset((prev) => prev + 53);
                }}
                className="px-3.5 py-2 rounded-xl border border-amber-300 dark:border-amber-700 text-xs font-medium text-amber-900 dark:text-amber-200 hover:bg-amber-100 dark:hover:bg-amber-900/40 flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Ushbu fan tarixini tiklash</span>
              </button>
            </div>
          </div>
        )}

        {aiStatusMsg && (
          <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">{aiStatusMsg}</p>
        )}

        {/* Start Action Row */}
        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {availableCount > 0 && (
            <button
              type="button"
              onClick={handleGenerateFreshQuestions}
              disabled={aiLoading}
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>{aiLoading ? 'Yangi savol yuklanmoqda...' : 'Bazaga yana 5 ta yangi savol qo‘shish'}</span>
            </button>
          )}

          {!subscription.isPremium && remainingFree === 0 ? (
            <button
              type="button"
              onClick={onOpenPremium}
              className="sm:ml-auto px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <Crown className="w-4 h-4" />
              <span>Limit tugadi · Premium sotib olish</span>
            </button>
          ) : (
            <button
              type="button"
              disabled={availableCount === 0}
              onClick={handleBegin}
              className="sm:ml-auto px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer"
            >
              <Play className="w-4 h-4" />
              <span>
                {availableCount > 0
                  ? `Testni boshlash (${actualStartCount} ta savol)`
                  : 'Yangi savol mavjud emas'}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
