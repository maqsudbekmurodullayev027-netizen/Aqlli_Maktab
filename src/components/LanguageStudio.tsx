import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Languages,
  Layers,
  MessageSquare,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  LANGUAGE_EXERCISES,
  LANGUAGE_LESSONS,
  LANGUAGE_META,
  LANGUAGE_VOCAB_DECKS,
} from '../data/languageCurriculum';
import {
  LanguageAILesson,
  LanguageId,
  LanguageLevel,
  LanguageProgress,
} from '../types/school';

interface LanguageStudioProps {
  progress: LanguageProgress;
  onUpdateProgress: (next: LanguageProgress) => void;
  onStartLanguageTest: (languageId: LanguageId) => void;
}

const LEVELS: { id: LanguageLevel; label: string }[] = [
  { id: 'A1', label: 'A1 · Boshlang‘ich' },
  { id: 'A2', label: 'A2 · Asosiy' },
  { id: 'B1', label: 'B1 · O‘rta' },
  { id: 'B2', label: 'B2 · Yuqori' },
];

export function LanguageStudio({
  progress,
  onUpdateProgress,
  onStartLanguageTest,
}: LanguageStudioProps) {
  const [tab, setTab] = useState<'lessons' | 'vocab' | 'practice' | 'ai'>('lessons');
  const [levelFilter, setLevelFilter] = useState<LanguageLevel | 'all'>('all');
  const [revealedCardIds, setRevealedCardIds] = useState<Record<string, boolean>>({});
  const [exercisePicks, setExercisePicks] = useState<Record<string, number>>({});

  // AI Til Ustasi state
  const [aiTopicHint, setAiTopicHint] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [aiLesson, setAiLesson] = useState<LanguageAILesson | null>(null);
  const [aiQuizPicks, setAiQuizPicks] = useState<Record<number, number>>({});

  const activeMeta = useMemo(
    () => LANGUAGE_META.find((m) => m.id === progress.selectedLanguage) || LANGUAGE_META[0],
    [progress.selectedLanguage]
  );

  const langLessons = useMemo(
    () =>
      LANGUAGE_LESSONS.filter(
        (l) =>
          l.languageId === progress.selectedLanguage &&
          (levelFilter === 'all' || l.level === levelFilter)
      ),
    [progress.selectedLanguage, levelFilter]
  );

  const langVocab = useMemo(
    () =>
      LANGUAGE_VOCAB_DECKS.filter(
        (v) =>
          v.languageId === progress.selectedLanguage &&
          (levelFilter === 'all' || v.level === levelFilter)
      ),
    [progress.selectedLanguage, levelFilter]
  );

  const langExercises = useMemo(
    () =>
      LANGUAGE_EXERCISES.filter(
        (ex) =>
          ex.languageId === progress.selectedLanguage &&
          (levelFilter === 'all' || ex.level === levelFilter)
      ),
    [progress.selectedLanguage, levelFilter]
  );

  // Full mastery metrics for the selected language
  const allForLangLessons = LANGUAGE_LESSONS.filter((l) => l.languageId === progress.selectedLanguage);
  const allForLangVocab = LANGUAGE_VOCAB_DECKS.filter((v) => v.languageId === progress.selectedLanguage);
  const allForLangExercises = LANGUAGE_EXERCISES.filter((e) => e.languageId === progress.selectedLanguage);

  const completedLessonsCount = allForLangLessons.filter((l) =>
    progress.completedLessonIds.includes(l.id)
  ).length;
  const masteredVocabCount = allForLangVocab.filter((v) =>
    progress.masteredVocabIds.includes(v.id)
  ).length;
  const completedExCount = allForLangExercises.filter((e) =>
    progress.completedExerciseIds.includes(e.id)
  ).length;

  const totalUnits = allForLangLessons.length + allForLangVocab.length + allForLangExercises.length;
  const completedUnits = completedLessonsCount + masteredVocabCount + completedExCount;
  const masteryPercent = totalUnits > 0 ? Math.round((completedUnits / totalUnits) * 100) : 0;

  const speakText = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = activeMeta.speechCode;
      utter.rate = 0.92;
      window.speechSynthesis.speak(utter);
    } catch {
      // ignore unsupported TTS voices
    }
  };

  const toggleLessonDone = (lessonId: string) => {
    const exists = progress.completedLessonIds.includes(lessonId);
    const nextIds = exists
      ? progress.completedLessonIds.filter((id) => id !== lessonId)
      : [...progress.completedLessonIds, lessonId];
    onUpdateProgress({ ...progress, completedLessonIds: nextIds });
  };

  const toggleVocabMastered = (vocabId: string) => {
    const exists = progress.masteredVocabIds.includes(vocabId);
    const nextIds = exists
      ? progress.masteredVocabIds.filter((id) => id !== vocabId)
      : [...progress.masteredVocabIds, vocabId];
    onUpdateProgress({ ...progress, masteredVocabIds: nextIds });
  };

  const handleSelectExerciseAnswer = (exId: string, optionIdx: number, isCorrect: boolean) => {
    setExercisePicks((prev) => ({ ...prev, [exId]: optionIdx }));
    if (isCorrect && !progress.completedExerciseIds.includes(exId)) {
      onUpdateProgress({
        ...progress,
        completedExerciseIds: [...progress.completedExerciseIds, exId],
      });
    }
  };

  const handleGenerateAiLesson = async (e?: React.FormEvent, customTopic?: string) => {
    if (e) e.preventDefault();
    setAiLoading(true);
    setAiError('');
    setAiQuizPicks({});
    try {
      const res = await fetch('/api/ai/language-lesson', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          languageId: progress.selectedLanguage,
          level: progress.selectedLevel,
          topicHint: (customTopic || aiTopicHint).trim() || `${activeMeta.name} kundalik muloqot va grammatika`,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok || !data.lesson) {
        setAiError(data.message || 'AI dars yaratishda xatolik yuz berdi.');
        return;
      }
      setAiLesson(data.lesson as LanguageAILesson);
      onUpdateProgress({
        ...progress,
        aiLessonsCompleted: (progress.aiLessonsCompleted || 0) + 1,
      });
    } catch {
      setAiError('Server bilan bog‘lanib bo‘lmadi.');
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Studio Hero Banner */}
      <section className="relative rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900 text-white shadow-sm">
        <img
          src="/src/assets/images/language_studio_banner_1795520825939.jpg"
          alt="Til o‘rganish markazi"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="relative z-10 bg-gradient-to-r from-slate-950/92 via-slate-950/78 to-indigo-950/60 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-medium text-blue-300 flex items-center gap-1.5">
              <Languages className="w-4 h-4" />
              <span>SMART SCHOOL Til o‘rganish markazi · Bitta tilni noldan mukammal o‘rganing</span>
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
              {activeMeta.name} — {activeMeta.nativeTitle}
            </h1>
            <p className="text-sm text-slate-200 leading-relaxed">
              {activeMeta.description}
            </p>

            {/* Mastery Bar */}
            <div className="pt-1 max-w-md space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>Tanlangan til bo‘yicha o‘zlashtirish</span>
                <span className="font-mono font-bold text-white tabular-nums">
                  {masteryPercent}% · {completedUnits}/{totalUnits}
                </span>
              </div>
              <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                <div
                  style={{ width: `${masteryPercent}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-all duration-300"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
            <button
              onClick={() => onStartLanguageTest(progress.selectedLanguage)}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
            >
              <span>{activeMeta.name} bo‘yicha to‘liq test</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-xs text-slate-300 text-center lg:text-right tabular-nums">
              Darslar: {completedLessonsCount}/{allForLangLessons.length} · So‘zlar: {masteredVocabCount}/{allForLangVocab.length}
            </p>
          </div>
        </div>
      </section>

      {/* Single Language Selector + CEFR Level Picker */}
      <section className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            O‘rganish uchun bitta tilni tanlang:
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {LANGUAGE_META.map((lang) => {
              const active = progress.selectedLanguage === lang.id;
              return (
                <button
                  key={lang.id}
                  onClick={() => {
                    onUpdateProgress({ ...progress, selectedLanguage: lang.id });
                    setAiLesson(null);
                  }}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {lang.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Daraja bo‘yicha saralash:
          </p>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setLevelFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer ${
                levelFilter === 'all'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              Barcha darajalar
            </button>
            {LEVELS.map((lv) => (
              <button
                key={lv.id}
                onClick={() => {
                  setLevelFilter(lv.id);
                  onUpdateProgress({ ...progress, selectedLevel: lv.id });
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer ${
                  levelFilter === lv.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {lv.id}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Mode Tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl w-fit">
        <button
          onClick={() => setTab('lessons')}
          className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium flex items-center gap-2 whitespace-nowrap cursor-pointer ${
            tab === 'lessons'
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Darslar va grammatika</span>
        </button>
        <button
          onClick={() => setTab('vocab')}
          className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium flex items-center gap-2 whitespace-nowrap cursor-pointer ${
            tab === 'vocab'
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Lug‘at va flesh-kartalar</span>
        </button>
        <button
          onClick={() => setTab('practice')}
          className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium flex items-center gap-2 whitespace-nowrap cursor-pointer ${
            tab === 'practice'
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Amaliy mashqlar</span>
        </button>
        <button
          onClick={() => setTab('ai')}
          className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium flex items-center gap-2 whitespace-nowrap cursor-pointer ${
            tab === 'ai'
              ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>AI Til Ustasi</span>
        </button>
      </div>

      {/* TAB 1: STRUCTURED LESSONS */}
      {tab === 'lessons' && (
        <div className="space-y-5">
          {langLessons.map((lesson) => {
            const isDone = progress.completedLessonIds.includes(lesson.id);
            return (
              <article
                key={lesson.id}
                className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5 shadow-xs"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-1">
                      {activeMeta.name} · {lesson.level} daraja
                    </p>
                    <h2 className="font-display text-lg sm:text-xl font-bold">{lesson.title}</h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{lesson.summary}</p>
                  </div>

                  <button
                    onClick={() => toggleLessonDone(lesson.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      isDone
                        ? 'bg-emerald-600 text-white'
                        : 'border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{isDone ? 'O‘zlashtirildi' : 'Darsni tugatish'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {lesson.rules.map((r, rIdx) => (
                    <div
                      key={rIdx}
                      className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 space-y-2"
                    >
                      <h3 className="font-display font-semibold text-sm">{r.heading}</h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {r.detail}
                      </p>
                      <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex items-start justify-between gap-2">
                        <div className="space-y-0.5 text-xs">
                          <p className="font-semibold text-slate-900 dark:text-white">{r.exampleTarget}</p>
                          <p className="text-slate-500 dark:text-slate-400">{r.exampleUzbek}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakText(r.exampleTarget)}
                          title="Talaffuzni eshitish"
                          className="p-2 rounded-lg bg-white dark:bg-slate-900 text-blue-600 hover:bg-blue-50 dark:hover:bg-slate-700 shrink-0 cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 space-y-2.5">
                  <p className="text-xs font-semibold text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Jonli muloqot namunasi</span>
                  </p>
                  <div className="space-y-2">
                    {lesson.dialogue.map((line, dIdx) => (
                      <div key={dIdx} className="flex items-start justify-between gap-3 text-xs sm:text-sm">
                        <div>
                          <span className="font-semibold text-indigo-900 dark:text-indigo-200 mr-1.5">
                            {line.speaker}:
                          </span>
                          <span className="font-medium text-slate-900 dark:text-white">{line.target}</span>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{line.uzbek}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakText(line.target)}
                          className="p-1.5 rounded-lg text-indigo-600 hover:bg-white dark:hover:bg-slate-800 shrink-0 cursor-pointer"
                          aria-label="Talaffuz"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* TAB 2: VOCABULARY FLASHCARDS */}
      {tab === 'vocab' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {langVocab.map((card) => {
            const revealed = Boolean(revealedCardIds[card.id]);
            const mastered = progress.masteredVocabIds.includes(card.id);
            return (
              <div
                key={card.id}
                className={`p-5 rounded-2xl border transition-all flex flex-col justify-between gap-4 ${
                  mastered
                    ? 'border-emerald-400/70 bg-emerald-50/40 dark:bg-emerald-950/20'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-3">
                    <span>
                      {card.level} · {card.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakText(card.word)}
                      className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-blue-600 hover:bg-blue-50 cursor-pointer"
                      aria-label="So‘zni tinglash"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {card.word}
                  </h3>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                    {card.transcription}
                  </p>

                  {revealed ? (
                    <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1.5">
                      <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                        {card.translation}
                      </p>
                      <p className="text-xs text-slate-800 dark:text-slate-200">{card.exampleTarget}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{card.exampleUzbek}</p>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setRevealedCardIds((p) => ({ ...p, [card.id]: true }))}
                      className="mt-4 w-full py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-medium cursor-pointer"
                    >
                      Tarjima va misolni ko‘rish
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => toggleVocabMastered(card.id)}
                  className={`w-full py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${
                    mastered
                      ? 'bg-emerald-600 text-white'
                      : 'border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{mastered ? 'O‘zlashtirildi' : 'Yodladim'}</span>
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 3: INTERACTIVE PRACTICE */}
      {tab === 'practice' && (
        <div className="space-y-4">
          {langExercises.map((ex, idx) => {
            const picked = exercisePicks[ex.id];
            const answered = picked !== undefined;
            const isCorrect = answered && picked === ex.correctIndex;
            return (
              <div
                key={ex.id}
                className="p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4"
              >
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>
                    {idx + 1}-mashq · {activeMeta.name} · {ex.level}
                  </span>
                  <span className="italic">{ex.hint}</span>
                </div>

                <h3 className="font-display text-base sm:text-lg font-semibold">{ex.prompt}</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ex.options.map((opt, oIdx) => {
                    const isPicked = picked === oIdx;
                    let cls =
                      'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 hover:border-blue-500';
                    if (isPicked) {
                      cls =
                        oIdx === ex.correctIndex
                          ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200 font-semibold'
                          : 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200 font-semibold';
                    }
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => handleSelectExerciseAnswer(ex.id, oIdx, oIdx === ex.correctIndex)}
                        className={`p-3.5 rounded-xl border text-left text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${cls}`}
                      >
                        <span>
                          <span className="font-mono font-semibold mr-2">
                            {String.fromCharCode(65 + oIdx)}.
                          </span>
                          {opt}
                        </span>
                        {isPicked &&
                          (oIdx === ex.correctIndex ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          ) : (
                            <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                          ))}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <div
                    className={`p-3.5 rounded-xl text-xs sm:text-sm ${
                      isCorrect
                        ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-200'
                        : 'bg-rose-50 dark:bg-rose-950/30 text-rose-800 dark:text-rose-200'
                    }`}
                  >
                    <strong>{isCorrect ? 'To‘g‘ri! ' : 'Xato. '}</strong>
                    {isCorrect ? ex.explanation : 'Qayta urinib ko‘ring yoki qoidani tekshiring.'}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 4: AI TIL USTASI */}
      {tab === 'ai' && (
        <div className="space-y-6">
          <form
            onSubmit={(e) => handleGenerateAiLesson(e)}
            className="p-6 rounded-2xl border border-indigo-200 dark:border-indigo-900 bg-indigo-50/60 dark:bg-indigo-950/30 space-y-4"
          >
            <div>
              <h2 className="font-display text-lg font-bold flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <span>AI Til Ustasi — shaxsiy dars yaratish ({activeMeta.name} · {progress.selectedLevel})</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                O‘zingiz xohlagan mavzuni yozing: sun’iy intellekt siz tanlagan bitta til bo‘yicha darhol yangi grammatika qoidalari, jonli dialog, lug‘at va mashq testini tuzib beradi.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={aiTopicHint}
                onChange={(e) => setAiTopicHint(e.target.value)}
                placeholder="Masalan: Sayohat, Restoranda buyurtma, Modal fe’llar, Imlo..."
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
              <button
                type="submit"
                disabled={aiLoading}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>{aiLoading ? 'AI dars tuzmoqda...' : 'Yangi dars yaratish'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-slate-500">Tezkor mavzular:</span>
              {['Kundalik suhbat', 'Maktab va fanlar', 'Sayohat va yo‘nalishlar', 'Zamonlar va fe’llar'].map(
                (topic) => (
                  <button
                    key={topic}
                    type="button"
                    disabled={aiLoading}
                    onClick={() => {
                      setAiTopicHint(topic);
                      void handleGenerateAiLesson(undefined, topic);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 cursor-pointer"
                  >
                    {topic}
                  </button>
                )
              )}
            </div>
          </form>

          {aiError && (
            <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-sm text-rose-700 dark:text-rose-300">
              {aiError}
            </div>
          )}

          {aiLesson && (
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-6">
              <div>
                <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                  AI shaxsiy dars · {aiLesson.level} · {activeMeta.name}
                </p>
                <h3 className="font-display text-xl font-bold mt-1">{aiLesson.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{aiLesson.grammarSummary}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {aiLesson.rules.map((r, i) => (
                  <div key={i} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 space-y-2">
                    <p className="font-semibold text-sm">{r.ruleTitle}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">{r.explanation}</p>
                    <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex items-start justify-between gap-2 text-xs">
                      <div>
                        <p className="font-semibold">{r.exampleTarget}</p>
                        <p className="text-slate-500">{r.exampleUzbek}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakText(r.exampleTarget)}
                        className="p-1.5 rounded-lg text-blue-600 hover:bg-white dark:hover:bg-slate-900 shrink-0 cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-blue-50/60 dark:bg-blue-950/30 space-y-2">
                <p className="text-xs font-semibold text-blue-700 dark:text-blue-300">Suhbat mashqi</p>
                {aiLesson.dialogue.map((d, i) => (
                  <div key={i} className="flex items-start justify-between gap-3 text-xs sm:text-sm">
                    <div>
                      <strong className="mr-1.5">{d.speaker}:</strong>
                      <span>{d.lineTarget}</span>
                      <p className="text-xs text-slate-500">{d.lineUzbek}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakText(d.lineTarget)}
                      className="p-1.5 rounded-lg text-blue-600 hover:bg-white shrink-0 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="font-display font-semibold text-sm mb-3">Yangi lug‘at ({aiLesson.vocabulary.length} ta so‘z)</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {aiLesson.vocabulary.map((v, i) => (
                    <div key={i} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm">{v.word}</span>
                        <button
                          type="button"
                          onClick={() => speakText(v.word)}
                          className="p-1 text-blue-600 cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-xs font-mono text-slate-500">{v.transcription}</p>
                      <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">{v.translation}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-300">{v.exampleTarget}</p>
                    </div>
                  ))}
                </div>
              </div>

              {aiLesson.quiz.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-display font-semibold text-sm">Mavzuni mustahkamlash testi</h4>
                  {aiLesson.quiz.map((q, qIdx) => {
                    const picked = aiQuizPicks[qIdx];
                    return (
                      <div key={qIdx} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 space-y-2.5">
                        <p className="text-sm font-medium">{qIdx + 1}. {q.prompt}</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt, oIdx) => {
                            const isPicked = picked === oIdx;
                            let cls = 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900';
                            if (isPicked) {
                              cls =
                                oIdx === q.correctIndex
                                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-200'
                                  : 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-200';
                            }
                            return (
                              <button
                                key={oIdx}
                                type="button"
                                onClick={() => setAiQuizPicks((p) => ({ ...p, [qIdx]: oIdx }))}
                                className={`p-2.5 rounded-lg border text-left text-xs font-medium cursor-pointer ${cls}`}
                              >
                                {String.fromCharCode(65 + oIdx)}. {opt}
                              </button>
                            );
                          })}
                        </div>
                        {picked !== undefined && (
                          <p className="text-xs text-slate-600 dark:text-slate-300">
                            <strong>{picked === q.correctIndex ? 'To‘g‘ri! ' : 'Xato. '}</strong>
                            {picked === q.correctIndex ? q.explanation : 'Boshqa variantni sinab ko‘ring.'}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
