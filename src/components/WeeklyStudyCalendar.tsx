import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { StudyPlanItem, Subject, TestResult, WeekdayKey } from '../types/school';
import { WEEKDAYS, getCurrentWeekDates, getTodayWeekdayKey } from '../utils/storage';
import { SubjectIcon } from './SubjectIcon';

interface WeeklyStudyCalendarProps {
  plan: StudyPlanItem[];
  subjects: Subject[];
  results: TestResult[];
  compact?: boolean;
  onUpdatePlan: (next: StudyPlanItem[]) => void;
  onResetDefault: () => void;
  onStartSubject: (subjectId: string) => void;
  onOpenFullView?: () => void;
}

export function WeeklyStudyCalendar({
  plan,
  subjects,
  results,
  compact = false,
  onUpdatePlan,
  onResetDefault,
  onStartSubject,
  onOpenFullView,
}: WeeklyStudyCalendarProps) {
  const todayKey = getTodayWeekdayKey();
  const weekDates = useMemo(() => getCurrentWeekDates(), []);

  const [showAddForm, setShowAddForm] = useState(!compact);
  const [newDay, setNewDay] = useState<WeekdayKey>(todayKey);
  const [newSubjectId, setNewSubjectId] = useState<string>(subjects[0]?.id || 'matematika');
  const [newTargetTests, setNewTargetTests] = useState<number>(1);
  const [newNote, setNewNote] = useState<string>('');

  // Compute how many tests completed per (date + subjectId) during current Monday–Sunday week
  const completedByDateSubject = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of results) {
      const dateStr = r.completedAt.slice(0, 10);
      const key = `${dateStr}::${r.subjectId}`;
      counts.set(key, (counts.get(key) || 0) + 1);
    }
    return counts;
  }, [results]);

  const weeklyStats = useMemo(() => {
    let totalTarget = 0;
    let totalDone = 0;
    let todayTarget = 0;
    let todayDone = 0;

    for (const item of plan) {
      const dateStr = weekDates[item.day];
      const doneForItem = Math.min(
        item.targetTests,
        completedByDateSubject.get(`${dateStr}::${item.subjectId}`) || 0
      );
      totalTarget += item.targetTests;
      totalDone += doneForItem;
      if (item.day === todayKey) {
        todayTarget += item.targetTests;
        todayDone += doneForItem;
      }
    }
    return { totalTarget, totalDone, todayTarget, todayDone };
  }, [plan, weekDates, completedByDateSubject, todayKey]);

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    const existing = plan.find((p) => p.day === newDay && p.subjectId === newSubjectId);
    if (existing) {
      onUpdatePlan(
        plan.map((p) =>
          p.id === existing.id
            ? {
                ...p,
                targetTests: Math.min(5, p.targetTests + newTargetTests),
                note: newNote.trim() || p.note,
              }
            : p
        )
      );
    } else {
      const item: StudyPlanItem = {
        id: `sp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        day: newDay,
        subjectId: newSubjectId,
        targetTests: newTargetTests,
        note: newNote.trim() || undefined,
      };
      onUpdatePlan([...plan, item]);
    }
    setNewNote('');
    if (compact) setShowAddForm(false);
  };

  const handleRemoveItem = (id: string) => {
    onUpdatePlan(plan.filter((p) => p.id !== id));
  };

  const openAddForDay = (day: WeekdayKey) => {
    setNewDay(day);
    setShowAddForm(true);
  };

  const weeklyPercent =
    weeklyStats.totalTarget > 0
      ? Math.round((weeklyStats.totalDone / weeklyStats.totalTarget) * 100)
      : 0;

  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs space-y-5">
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <CalendarDays className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h2 className="font-display text-xl font-bold">
              Fanga asoslangan haftalik o‘quv reja kalendari
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 tabular-nums">
            Bugungi reja:{' '}
            <strong className="text-slate-900 dark:text-white">
              {weeklyStats.todayDone}/{weeklyStats.todayTarget} test
            </strong>{' '}
            · Haftalik bajarilish:{' '}
            <strong className="text-blue-600 dark:text-blue-400">
              {weeklyStats.totalDone}/{weeklyStats.totalTarget} ({weeklyPercent}%)
            </strong>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{showAddForm && compact ? 'Yopish' : 'Rejaga fan qo‘shish'}</span>
          </button>

          <button
            type="button"
            onClick={onResetDefault}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            title="Sinfga mos namunaviy haftalik rejani tiklash"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Namuna reja</span>
          </button>

          {compact && onOpenFullView && (
            <button
              type="button"
              onClick={onOpenFullView}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium flex items-center gap-1 whitespace-nowrap cursor-pointer"
            >
              <span>Kengaytirish</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Add Subject to Weekly Calendar Form */}
      {showAddForm && (
        <form
          onSubmit={handleAddItem}
          className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end"
        >
          <div className="lg:col-span-2">
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
              Hafta kuni
            </label>
            <select
              value={newDay}
              onChange={(e) => setNewDay(e.target.value as WeekdayKey)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
            >
              {WEEKDAYS.map((d) => (
                <option key={d.key} value={d.key}>
                  {d.full}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-4">
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
              Fan
            </label>
            <select
              value={newSubjectId}
              onChange={(e) => setNewSubjectId(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
            >
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
              Test soni
            </label>
            <select
              value={newTargetTests}
              onChange={(e) => setNewTargetTests(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
            >
              <option value={1}>1 ta test</option>
              <option value={2}>2 ta test</option>
              <option value={3}>3 ta test</option>
            </select>
          </div>

          <div className="lg:col-span-2">
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
              Eslatma (ixtiyoriy)
            </label>
            <input
              type="text"
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="Masalan: Kasrlar"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
            />
          </div>

          <div className="lg:col-span-2">
            <button
              type="submit"
              className="w-full py-2 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
            >
              Qo‘shish
            </button>
          </div>
        </form>
      )}

      {/* 7-Day Weekly Calendar Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 xl:grid-cols-7 gap-3">
        {WEEKDAYS.map((day) => {
          const isToday = day.key === todayKey;
          const dateStr = weekDates[day.key];
          const formattedDayMonth = `${dateStr.slice(8, 10)}.${dateStr.slice(5, 7)}`;
          const dayItems = plan.filter((p) => p.day === day.key);

          return (
            <div
              key={day.key}
              className={`rounded-2xl p-3.5 flex flex-col justify-between gap-3 transition-colors ${
                isToday
                  ? 'bg-blue-50/70 dark:bg-blue-950/30 ring-2 ring-blue-500/70'
                  : 'bg-slate-50 dark:bg-slate-800/45'
              }`}
            >
              <div className="space-y-2.5">
                {/* Day Header */}
                <div className="flex items-center justify-between gap-1 pb-2 border-b border-slate-200/80 dark:border-slate-700/70">
                  <div>
                    <p
                      className={`font-display font-bold text-sm ${
                        isToday ? 'text-blue-700 dark:text-blue-300' : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {compact ? day.short : day.full}
                    </p>
                    <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                      {formattedDayMonth} {isToday ? '· Bugun' : ''}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => openAddForDay(day.key)}
                    title={`${day.full} kuniga fan qo‘shish`}
                    className="p-1 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-white dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Planned Subjects List */}
                {dayItems.length === 0 ? (
                  <p className="text-xs text-slate-400 dark:text-slate-500 py-4 text-center">
                    Reja kiritilmagan
                  </p>
                ) : (
                  <div className="space-y-2">
                    {dayItems.map((item) => {
                      const subj = subjects.find((s) => s.id === item.subjectId);
                      const actualDone = completedByDateSubject.get(`${dateStr}::${item.subjectId}`) || 0;
                      const isDone = actualDone >= item.targetTests;
                      return (
                        <div
                          key={item.id}
                          className={`group rounded-xl p-2.5 transition-all flex items-start justify-between gap-1.5 ${
                            isDone
                              ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100'
                              : 'bg-white dark:bg-slate-900 hover:shadow-xs'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => onStartSubject(item.subjectId)}
                            className="flex items-start gap-2 min-w-0 flex-1 text-left cursor-pointer"
                            title={`${subj?.name || item.subjectId} testini boshlash`}
                          >
                            <div
                              className="w-6 h-6 rounded-lg flex items-center justify-center text-white shrink-0 mt-0.5"
                              style={{ backgroundColor: subj?.accentHex || '#2563EB' }}
                            >
                              <SubjectIcon name={subj?.iconName || 'BookOpen'} className="w-3.5 h-3.5" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-semibold truncate group-hover:text-blue-600 dark:group-hover:text-blue-400">
                                {subj?.name || item.subjectId}
                              </p>
                              <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums flex items-center gap-1">
                                {isDone ? (
                                  <>
                                    <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                                    <span>Bajarildi</span>
                                  </>
                                ) : (
                                  <span>
                                    {actualDone}/{item.targetTests} test
                                  </span>
                                )}
                              </p>
                              {item.note && (
                                <p className="text-[10px] text-slate-400 truncate mt-0.5">{item.note}</p>
                              )}
                            </div>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleRemoveItem(item.id)}
                            className="p-1 rounded-md text-slate-400 hover:text-rose-600 opacity-70 hover:opacity-100 shrink-0 cursor-pointer"
                            aria-label="Rejadan olib tashlash"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
