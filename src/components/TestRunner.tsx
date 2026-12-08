import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  XCircle,
} from 'lucide-react';
import { ActiveTestSession, Subject } from '../types/school';
import { QuestionDiagram } from './SubjectIcon';

interface TestRunnerProps {
  session: ActiveTestSession;
  subject: Subject;
  favoriteIds: string[];
  onToggleFavorite: (questionId: string) => void;
  onUpdateSession: (updated: ActiveTestSession) => void;
  onFinishTest: (finalSession: ActiveTestSession) => void;
}

export function TestRunner({
  session,
  subject,
  favoriteIds,
  onToggleFavorite,
  onUpdateSession,
  onFinishTest,
}: TestRunnerProps) {
  const [showFinishWarning, setShowFinishWarning] = useState(false);
  const sessionRef = useRef(session);
  sessionRef.current = session;
  const onUpdateRef = useRef(onUpdateSession);
  onUpdateRef.current = onUpdateSession;

  const currentQuestion = session.questions[session.currentIndex];
  const total = session.questions.length;
  const answeredCount = session.questions.filter(
    (q) => session.selectedAnswers[q.id] !== undefined && session.selectedAnswers[q.id] !== null
  ).length;
  const unansweredCount = total - answeredCount;
  const progressPct = Math.round(((session.currentIndex + 1) / total) * 100);

  useEffect(() => {
    if (!session.timerEnabled) return;
    const timer = setInterval(() => {
      const latest = sessionRef.current;
      onUpdateRef.current({
        ...latest,
        elapsedSeconds: latest.elapsedSeconds + 1,
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [session.id, session.timerEnabled]);

  const selectedOption = session.selectedAnswers[currentQuestion.id] ?? null;
  const hasAnsweredCurrent = selectedOption !== null;
  const isCurrentCorrect = hasAnsweredCurrent && selectedOption === currentQuestion.correctIndex;

  const handleSelectOption = (optionIdx: number) => {
    // Lock answer once chosen so immediate To'g'ri / Xato feedback cannot be gamed
    if (hasAnsweredCurrent) return;
    onUpdateSession({
      ...session,
      selectedAnswers: {
        ...session.selectedAnswers,
        [currentQuestion.id]: optionIdx,
      },
    });
  };

  const goToIndex = (idx: number) => {
    if (idx < 0 || idx >= total) return;
    onUpdateSession({
      ...session,
      currentIndex: idx,
    });
  };

  const handleRequestFinish = () => {
    if (unansweredCount > 0) {
      setShowFinishWarning(true);
    } else {
      onFinishTest(session);
    }
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const isFav = favoriteIds.includes(currentQuestion.id);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top Quiz Status Bar */}
      <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {subject.name} · {session.grade}-sinf
            </p>
            <h1 className="font-display font-bold text-lg tabular-nums">
              Savol {session.currentIndex + 1} / {total}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {session.timerEnabled && (
              <div className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 font-mono text-sm font-medium flex items-center gap-1.5 tabular-nums">
                <Clock className="w-4 h-4 text-blue-600" />
                <span>{formatTime(session.elapsedSeconds)}</span>
              </div>
            )}
            <button
              type="button"
              onClick={handleRequestFinish}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Flag className="w-4 h-4" />
              <span>Testni yakunlash</span>
            </button>
          </div>
        </div>

        {/* Animated Progress Bar */}
        <div className="space-y-1.5">
          <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              style={{ width: `${progressPct}%` }}
              className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-300"
            />
          </div>
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            <span>Belgilangan: {answeredCount} ta</span>
            <span>Qolgan: {unansweredCount} ta</span>
          </div>
        </div>
      </div>

      {/* Question Card */}
      <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-6">
        <div className="flex items-start justify-between gap-4">
          <p className="font-display text-lg sm:text-xl font-semibold leading-relaxed text-slate-900 dark:text-white">
            {currentQuestion.prompt}
          </p>
          <button
            type="button"
            onClick={() => onToggleFavorite(currentQuestion.id)}
            title={isFav ? 'Sevimlilardan olib tashlash' : 'Sevimlilarga qo‘shish'}
            aria-label="Sevimli savol"
            className={`p-2 rounded-xl border transition-colors shrink-0 cursor-pointer ${
              isFav
                ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/40 text-amber-600'
                : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-600'
            }`}
          >
            <Bookmark className="w-4 h-4" />
          </button>
        </div>

        {/* Visual SVG Diagram if present */}
        <QuestionDiagram visual={currentQuestion.visual} />

        {/* Answer Options A, B, C, D — Shows ONLY "To'g'ri" when correct option picked, or "Xato" when wrong option picked */}
        <div className="space-y-3">
          {currentQuestion.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const letter = String.fromCharCode(65 + idx);

            let cardClass =
              'border-slate-200 dark:border-slate-700 hover:border-blue-400 hover:bg-slate-50 dark:hover:bg-slate-800/70';
            let letterClass =
              'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300';

            if (isSelected) {
              if (isCurrentCorrect) {
                cardClass =
                  'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-50 ring-1 ring-emerald-500';
                letterClass = 'bg-emerald-600 text-white';
              } else {
                cardClass =
                  'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-950 dark:text-rose-50 ring-1 ring-rose-500';
                letterClass = 'bg-rose-600 text-white';
              }
            } else if (hasAnsweredCurrent) {
              cardClass =
                'border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/40 opacity-70';
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={hasAnsweredCurrent}
                onClick={() => handleSelectOption(idx)}
                className={`w-full p-4 rounded-xl border text-left flex items-center justify-between gap-3.5 transition-all cursor-pointer disabled:cursor-default ${cardClass}`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className={`w-8 h-8 rounded-lg font-mono text-sm font-semibold flex items-center justify-center shrink-0 transition-colors ${letterClass}`}
                  >
                    {letter}
                  </span>
                  <span className="text-sm sm:text-base font-medium leading-snug">{opt}</span>
                </div>

                {isSelected && isCurrentCorrect && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>To‘g‘ri</span>
                  </span>
                )}
                {isSelected && !isCurrentCorrect && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 dark:text-rose-300 shrink-0">
                    <XCircle className="w-4 h-4" />
                    <span>Xato</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Immediate Status Message (To'g'ri / Xato) */}
        {hasAnsweredCurrent && (
          <div
            className={`p-3.5 rounded-xl border text-sm flex items-center justify-between gap-3 ${
              isCurrentCorrect
                ? 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-200'
                : 'bg-rose-50/80 dark:bg-rose-950/30 border-rose-200 dark:border-rose-900 text-rose-800 dark:text-rose-200'
            }`}
          >
            <div className="flex items-center gap-2 font-medium">
              {isCurrentCorrect ? (
                <>
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>To‘g‘ri javob!</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 shrink-0" />
                  <span>Xato javob tanlandi. Batafsil tushuntirish test yakunida ko‘rsatiladi.</span>
                </>
              )}
            </div>
          </div>
        )}

        {/* Navigation Controls */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={session.currentIndex === 0}
            onClick={() => goToIndex(session.currentIndex - 1)}
            className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed text-sm font-medium flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Oldingi savol</span>
          </button>

          {session.currentIndex < total - 1 ? (
            <button
              type="button"
              onClick={() => goToIndex(session.currentIndex + 1)}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <span>Keyingi savol</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleRequestFinish}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Flag className="w-4 h-4" />
              <span>Testni yakunlash</span>
            </button>
          )}
        </div>
      </div>

      {/* Question Navigator Grid */}
      <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-3">
          Savollar xaritasi
        </p>
        <div className="flex flex-wrap gap-2">
          {session.questions.map((q, idx) => {
            const isCurrent = idx === session.currentIndex;
            const picked = session.selectedAnswers[q.id];
            const isAnswered = picked !== undefined && picked !== null;
            const isRight = isAnswered && picked === q.correctIndex;

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => goToIndex(idx)}
                className={`w-9 h-9 rounded-lg font-mono text-xs font-semibold transition-colors cursor-pointer ${
                  isCurrent
                    ? 'bg-blue-600 text-white ring-2 ring-blue-300 dark:ring-blue-800'
                    : isAnswered
                    ? isRight
                      ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                      : 'bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 border border-rose-300 dark:border-rose-800'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Unanswered Warning Modal */}
      {showFinishWarning && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4 shadow-xl">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold">Javobsiz savollar mavjud</h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  Sizda <strong className="tabular-nums">{unansweredCount} ta</strong> belgilanmagan savol qolgan. Testni yakunlasangiz, ular javobsiz sifatida hisoblanadi.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowFinishWarning(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                Qaytib tekshirish
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowFinishWarning(false);
                  onFinishTest(session);
                }}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium cursor-pointer"
              >
                Baribir yakunlash
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
