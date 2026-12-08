import React, { useState } from 'react';
import {
  Bookmark,
  Check,
  CheckCircle2,
  FileDown,
  Home,
  MinusCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { Subject, TestResult, Topic } from '../types/school';
import { exportTestResultToPdf } from '../utils/pdfExport';
import { QuestionDiagram } from './SubjectIcon';

interface TestResultsProps {
  result: TestResult;
  subject?: Subject;
  studentName: string;
  topics?: Topic[];
  favoriteIds: string[];
  onToggleFavorite: (questionId: string) => void;
  onRetake: (subjectId: string, grade: number) => void;
  onGoHome: () => void;
}

export function TestResults({
  result,
  subject,
  studentName,
  topics = [],
  favoriteIds,
  onToggleFavorite,
  onRetake,
  onGoHome,
}: TestResultsProps) {
  const [filter, setFilter] = useState<'all' | 'correct' | 'incorrect' | 'unanswered'>('all');
  const [pdfBusy, setPdfBusy] = useState(false);
  const [pdfDone, setPdfDone] = useState(false);

  const handleDownloadPdf = async () => {
    if (pdfBusy) return;
    setPdfBusy(true);
    setPdfDone(false);
    try {
      await exportTestResultToPdf({
        result,
        subject,
        studentName,
        topics,
      });
      setPdfDone(true);
      setTimeout(() => setPdfDone(false), 3500);
    } finally {
      setPdfBusy(false);
    }
  };

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (result.percentage / 100) * circumference;

  const mins = Math.floor(result.durationSeconds / 60);
  const secs = result.durationSeconds % 60;

  const reviewItems = result.questions
    .map((q, idx) => {
      const record = result.answers.find((a) => a.questionId === q.id);
      return { q, idx, record };
    })
    .filter(({ record }) => {
      if (filter === 'all') return true;
      if (filter === 'correct') return record?.isCorrect;
      if (filter === 'unanswered') return record?.selectedIndex === null;
      return record && !record.isCorrect && record.selectedIndex !== null;
    });

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Top Score Summary Dashboard */}
      <section className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Animated SVG Ring */}
        <div className="lg:col-span-4 flex flex-col items-center text-center">
          <div className="relative w-36 h-36 flex items-center justify-center">
            <svg className="w-36 h-36 -rotate-90" viewBox="0 0 128 128">
              <circle
                cx="64"
                cy="64"
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth="10"
                className="text-slate-100 dark:text-slate-800"
              />
              <circle
                cx="64"
                cy="64"
                r={radius}
                fill="none"
                stroke="url(#scoreGrad)"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className="transition-all duration-700 ease-out"
              />
              <defs>
                <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#2563EB" />
                  <stop offset="100%" stopColor="#7C3AED" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-3xl font-bold tabular-nums">
                {result.percentage}%
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">Natija</span>
            </div>
          </div>

          <p className="font-display text-xl font-bold mt-3">{result.gradeLabel}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {subject?.name || result.subjectId} · {result.grade}-sinf
          </p>
        </div>

        {/* Metrics & Actions */}
        <div className="lg:col-span-8 space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-400">Jami savollar</p>
              <p className="font-display text-xl font-bold tabular-nums mt-0.5">
                {result.totalQuestions} ta
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900">
              <p className="text-xs text-emerald-700 dark:text-emerald-300">To‘g‘ri javoblar</p>
              <p className="font-display text-xl font-bold tabular-nums text-emerald-700 dark:text-emerald-300 mt-0.5">
                {result.correctCount} ta
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
              <p className="text-xs text-rose-700 dark:text-rose-300">Noto‘g‘ri javoblar</p>
              <p className="font-display text-xl font-bold tabular-nums text-rose-700 dark:text-rose-300 mt-0.5">
                {result.incorrectCount} ta
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-400">Javobsiz</p>
              <p className="font-display text-xl font-bold tabular-nums mt-0.5">
                {result.unansweredCount} ta
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
              <p className="text-xs text-blue-700 dark:text-blue-300">Olingan ball</p>
              <p className="font-display text-xl font-bold tabular-nums text-blue-700 dark:text-blue-300 mt-0.5">
                +{result.scorePoints}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-400">Sarflangan vaqt</p>
              <p className="font-display text-xl font-bold tabular-nums mt-0.5">
                {mins}m {secs}s
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onRetake(result.subjectId, result.grade)}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Yangi savollar bilan qayta ishlash</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={pdfBusy}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-medium flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
            >
              {pdfDone ? <Check className="w-4 h-4" /> : <FileDown className="w-4 h-4" />}
              <span>
                {pdfBusy
                  ? 'PDF tayyorlanmoqda...'
                  : pdfDone
                  ? 'PDF yuklab olindi'
                  : 'PDF xulosa yuklab olish'}
              </span>
            </button>
            <button
              type="button"
              onClick={onGoHome}
              className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-medium flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Home className="w-4 h-4" />
              <span>Bosh sahifaga qaytish</span>
            </button>
          </div>
        </div>
      </section>

      {/* Detailed Explanations Review Section */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold">
              Har bir savolning batafsil tushuntirilishi
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              To‘g‘ri javoblar, xatolar tahlili va bosqichma-bosqich yechimlar
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl self-start">
            {(
              [
                { id: 'all', label: 'Barchasi' },
                { id: 'correct', label: 'To‘g‘ri' },
                { id: 'incorrect', label: 'Xato' },
                { id: 'unanswered', label: 'Javobsiz' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  filter === f.id
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {reviewItems.length === 0 ? (
          <div className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center text-sm text-slate-500">
            Ushbu filtr bo‘yicha savollar mavjud emas.
          </div>
        ) : (
          <div className="space-y-5">
            {reviewItems.map(({ q, idx, record }) => {
              const selectedIdx = record?.selectedIndex ?? null;
              const isCorrect = Boolean(record?.isCorrect);
              const isUnanswered = selectedIdx === null;
              const isFav = favoriteIds.includes(q.id);

              return (
                <article
                  key={q.id}
                  className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4"
                >
                  {/* Status Line */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs font-semibold">
                      {isCorrect ? (
                        <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>{idx + 1}-savol · To‘g‘ri javob</span>
                        </span>
                      ) : isUnanswered ? (
                        <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                          <MinusCircle className="w-4 h-4" />
                          <span>{idx + 1}-savol · Javob berilmagan</span>
                        </span>
                      ) : (
                        <span className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400">
                          <XCircle className="w-4 h-4" />
                          <span>{idx + 1}-savol · Noto‘g‘ri javob</span>
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleFavorite(q.id)}
                      className={`px-2.5 py-1 rounded-lg border text-xs font-medium flex items-center gap-1 cursor-pointer ${
                        isFav
                          ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300'
                          : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      <span>{isFav ? 'Saqlangan' : 'Saqlash'}</span>
                    </button>
                  </div>

                  <h3 className="font-display text-base sm:text-lg font-semibold leading-snug">
                    {q.prompt}
                  </h3>

                  <QuestionDiagram visual={q.visual} />

                  {/* Options Comparison */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, optIdx) => {
                      const isRightOption = optIdx === q.correctIndex;
                      const isUserPick = optIdx === selectedIdx;
                      let cls =
                        'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300';
                      if (isRightOption) {
                        cls =
                          'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100 font-medium';
                      } else if (isUserPick && !isRightOption) {
                        cls =
                          'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-100';
                      }

                      return (
                        <div key={optIdx} className={`p-3 rounded-xl border text-sm flex items-center justify-between gap-2 ${cls}`}>
                          <span>
                            <strong className="font-mono mr-2">
                              {String.fromCharCode(65 + optIdx)}.
                            </strong>
                            {opt}
                          </span>
                          {isRightOption && (
                            <span className="text-xs font-medium text-emerald-700 dark:text-emerald-300 shrink-0">
                              To‘g‘ri javob
                            </span>
                          )}
                          {isUserPick && !isRightOption && (
                            <span className="text-xs font-medium text-rose-700 dark:text-rose-300 shrink-0">
                              Sizning javobingiz
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Step-by-Step Explanation */}
                  <div className="p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        Batafsil tushuntirish
                      </p>
                      {q.explanation.formulaOrRule && (
                        <span className="font-mono text-xs px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-blue-700 dark:text-blue-300">
                          {q.explanation.formulaOrRule}
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {q.explanation.summary}
                    </p>

                    <div className="space-y-2 pt-1">
                      {q.explanation.steps.map((step, sIdx) => (
                        <div key={sIdx} className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          <span className="font-semibold text-slate-900 dark:text-white mr-1.5">
                            {step.title}:
                          </span>
                          <span>{step.content}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
