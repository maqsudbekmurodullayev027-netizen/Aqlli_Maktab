import React from 'react';
import { AlertTriangle, CheckCircle2, Compass, TrendingUp } from 'lucide-react';
import { Subject, TestResult, Topic } from '../types/school';
import { SubjectIcon } from './SubjectIcon';

interface StatisticsViewProps {
  results: TestResult[];
  subjects: Subject[];
  topics: Topic[];
  mode: 'statistics' | 'knowledge-map';
  onStartPractice: (subjectId: string, topicId?: string) => void;
}

export function StatisticsView({
  results,
  subjects,
  topics,
  mode,
  onStartPractice,
}: StatisticsViewProps) {
  // Compute per-subject stats
  const subjectStats = subjects.map((subj) => {
    const subRes = results.filter((r) => r.subjectId === subj.id);
    const count = subRes.length;
    const avg = count ? Math.round(subRes.reduce((s, r) => s + r.percentage, 0) / count) : 0;
    const best = count ? Math.max(...subRes.map((r) => r.percentage)) : 0;
    return { subj, count, avg, best };
  });

  const attemptedStats = subjectStats.filter((s) => s.count > 0);
  const strongSubjects = attemptedStats.filter((s) => s.avg >= 75);
  const needsPracticeSubjects = attemptedStats.filter((s) => s.avg < 75);

  // Compute topic-level error & mastery metrics
  const topicPerf: Record<string, { attempts: number; correct: number; wrong: number }> = {};
  for (const r of results) {
    for (const ans of r.answers) {
      if (!topicPerf[ans.topicId]) {
        topicPerf[ans.topicId] = { attempts: 0, correct: 0, wrong: 0 };
      }
      topicPerf[ans.topicId].attempts += 1;
      if (ans.isCorrect) topicPerf[ans.topicId].correct += 1;
      else topicPerf[ans.topicId].wrong += 1;
    }
  }

  const weakTopics = Object.entries(topicPerf)
    .filter(([, p]) => p.wrong > 0)
    .map(([topicId, p]) => {
      const topic = topics.find((t) => t.id === topicId);
      const subj = subjects.find((s) => s.id === topic?.subjectId);
      const accuracy = Math.round((p.correct / p.attempts) * 100);
      return { topicId, topic, subj, ...p, accuracy };
    })
    .sort((a, b) => b.wrong - a.wrong)
    .slice(0, 6);

  if (mode === 'knowledge-map') {
    const masteredTopicsCount = Object.values(topicPerf).filter(
      (p) => p.attempts >= 1 && p.correct / p.attempts >= 0.7
    ).length;

    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold">
              Bilimlar xaritasi va o‘rganilgan mavzular
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              20 ta fan kesimida o‘zlashtirilgan mavzular va mashq talab qiluvchi yo‘nalishlar
            </p>
          </div>
          <div className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm">
            <span className="text-slate-500 dark:text-slate-400 mr-2">O‘zlashtirilgan mavzular:</span>
            <span className="font-mono font-bold text-blue-600 tabular-nums">
              {masteredTopicsCount} / {topics.length}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {subjects.map((subj) => {
            const subjTopics = topics.filter((t) => t.subjectId === subj.id);
            return (
              <div
                key={subj.id}
                className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0"
                      style={{ backgroundColor: subj.accentHex }}
                    >
                      <SubjectIcon name={subj.iconName} className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="font-display font-semibold text-base">{subj.name}</h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {subjTopics.length} ta mavzu
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => onStartPractice(subj.id)}
                    className="text-xs font-medium text-blue-600 hover:underline cursor-pointer"
                  >
                    Mashq qilish
                  </button>
                </div>

                <div className="space-y-2">
                  {subjTopics.map((t) => {
                    const p = topicPerf[t.id];
                    const pct = p ? Math.round((p.correct / p.attempts) * 100) : null;
                    return (
                      <button
                        key={t.id}
                        onClick={() => onStartPractice(subj.id, t.id)}
                        className="w-full p-2.5 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          {pct !== null && pct >= 70 ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          ) : (
                            <Compass className="w-4 h-4 text-slate-400 shrink-0" />
                          )}
                          <span className="text-xs sm:text-sm font-medium truncate">{t.name}</span>
                        </div>
                        <span className="text-xs font-mono text-slate-500 dark:text-slate-400 shrink-0 tabular-nums">
                          {pct !== null ? `${pct}%` : 'Ishlanmagan'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Regular Statistics View
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold">Statistika va rivojlanish tahlili</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Fanlar bo‘yicha o‘zlashtirish darajasi, kuchli tomonlar va ko‘proq mashq talab qiluvchi mavzular
        </p>
      </div>

      {results.length === 0 ? (
        <div className="p-12 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center space-y-3">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Statistika shakllanishi uchun kamida bitta testni yakunlang.
          </p>
          <button
            onClick={() => onStartPractice('matematika')}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium cursor-pointer"
          >
            Matematika testini boshlash
          </button>
        </div>
      ) : (
        <>
          {/* Subject Bar Chart */}
          <section className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold">Fanlar kesimidagi natijalar</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  O‘rtacha foiz, eng yaxshi natija va bajarilgan testlar soni
                </p>
              </div>
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>

            <div className="space-y-4">
              {attemptedStats.map(({ subj, count, avg, best }) => (
                <div key={subj.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{subj.name}</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                      {count} test · Eng yaxshi: {best}% · O‘rtacha: <strong className="text-slate-900 dark:text-white">{avg}%</strong>
                    </span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      style={{ width: `${avg}%`, backgroundColor: subj.accentHex }}
                      className="h-full rounded-full transition-all duration-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Strengths vs Weak Topics */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <h2 className="font-display text-lg font-bold">Kuchli fanlaringiz (75%+)</h2>
              </div>

              {strongSubjects.length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Hozircha 75% dan yuqori o‘rtacha natijali fan yo‘q. Mashqni davom ettiring!
                </p>
              ) : (
                <div className="space-y-2.5">
                  {strongSubjects.map(({ subj, avg, count }) => (
                    <div
                      key={subj.id}
                      className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 flex items-center justify-between"
                    >
                      <div>
                        <p className="font-semibold text-sm">{subj.name}</p>
                        <p className="text-xs text-slate-600 dark:text-slate-400">{count} ta test</p>
                      </div>
                      <span className="font-mono font-bold text-emerald-700 dark:text-emerald-300 tabular-nums">
                        {avg}%
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {needsPracticeSubjects.length > 0 && (
                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Ko‘proq mashq talab qiluvchi fanlar
                  </p>
                  {needsPracticeSubjects.map(({ subj, avg }) => (
                    <div key={subj.id} className="flex items-center justify-between text-sm">
                      <span>{subj.name}</span>
                      <button
                        onClick={() => onStartPractice(subj.id)}
                        className="text-xs font-mono font-semibold text-blue-600 hover:underline cursor-pointer tabular-nums"
                      >
                        {avg}% · Mashq qilish
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                <h2 className="font-display text-lg font-bold">Eng ko‘p xato qilingan mavzular</h2>
              </div>

              {weakTopics.length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Ajoyib! Hozircha xato qilingan mavzular aniqlanmadi.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {weakTopics.map((item) => (
                    <div
                      key={item.topicId}
                      className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-sm truncate">
                          {item.topic?.name || item.topicId}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {item.subj?.name} · {item.wrong} ta xato · Aniqlik: {item.accuracy}%
                        </p>
                      </div>
                      {item.subj && (
                        <button
                          onClick={() => onStartPractice(item.subj!.id, item.topicId)}
                          className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium shrink-0 cursor-pointer"
                        >
                          Qayta mashq
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Progress Trend Over Recent Tests */}
          <section className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
            <h2 className="font-display text-lg font-bold">Vaqt davomida rivojlanish dinamikasi</h2>
            <div className="h-44 flex items-end gap-2 pt-4 overflow-x-auto">
              {[...results]
                .slice(0, 12)
                .reverse()
                .map((r) => {
                  const subj = subjects.find((s) => s.id === r.subjectId);
                  return (
                    <div key={r.id} className="flex-1 min-w-[44px] flex flex-col items-center gap-1.5 h-full justify-end">
                      <span className="text-[11px] font-mono tabular-nums text-slate-600 dark:text-slate-300">
                        {r.percentage}%
                      </span>
                      <div className="w-full max-w-[36px] h-28 flex items-end">
                        <div
                          style={{ height: `${Math.max(12, r.percentage)}%` }}
                          className="w-full rounded-t-lg bg-gradient-to-t from-blue-600 to-indigo-500"
                        />
                      </div>
                      <span className="text-[10px] text-slate-500 truncate max-w-[54px]">
                        {subj?.name || r.subjectId}
                      </span>
                    </div>
                  );
                })}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
