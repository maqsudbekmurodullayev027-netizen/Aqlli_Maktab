import React, { useState } from 'react';
import { Award, Bookmark, Clock, FileDown, Flame, History, Trash2, Trophy } from 'lucide-react';
import { LeaderboardEntry, Question, Subject, TestResult, Topic, UserProfile } from '../types/school';
import { exportTestResultToPdf } from '../utils/pdfExport';
import { ACHIEVEMENTS_CATALOG, computeAchievementsProgress } from '../utils/storage';
import { QuestionDiagram, SubjectIcon, UserAvatar } from './SubjectIcon';

export function LeaderboardView({
  entries,
  currentUser,
}: {
  entries: LeaderboardEntry[];
  currentUser: UserProfile;
}) {
  const [gradeFilter, setGradeFilter] = useState<number | 'all'>('all');

  const filtered = gradeFilter === 'all' ? entries : entries.filter((e) => e.grade === gradeFilter);
  const myGlobalIndex = entries.findIndex((e) => e.userId === currentUser.id);
  const myEntry = myGlobalIndex >= 0 ? entries[myGlobalIndex] : null;
  const topThree = filtered.slice(0, 3);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">O‘quvchilar reytingi</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            To‘plangan ballar, testlar soni va o‘rtacha natija bo‘yicha jonli reyting jadvali
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <label className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">Sinf:</label>
          <select
            value={gradeFilter}
            onChange={(e) => setGradeFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}
            className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
          >
            <option value="all">Barcha sinflar</option>
            {Array.from({ length: 11 }, (_, i) => i + 1).map((g) => (
              <option key={g} value={g}>
                {g}-sinf
              </option>
            ))}
          </select>
        </div>
      </div>

      {myEntry && (
        <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3.5">
            <UserAvatar avatar={currentUser.avatar} fullName={currentUser.fullName} sizeClass="w-12 h-12" />
            <div>
              <p className="text-xs text-blue-100">Sizning umumiy reytingdagi o‘rningiz</p>
              <p className="font-display text-xl font-bold tabular-nums">
                #{myGlobalIndex + 1} o‘rin · {myEntry.fullName}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-6 text-sm tabular-nums">
            <div>
              <p className="text-xs text-blue-100">Ball</p>
              <p className="font-display text-lg font-bold">{myEntry.totalPoints}</p>
            </div>
            <div>
              <p className="text-xs text-blue-100">O‘rtacha</p>
              <p className="font-display text-lg font-bold">{myEntry.avgPercentage}%</p>
            </div>
            <div>
              <p className="text-xs text-blue-100">Testlar</p>
              <p className="font-display text-lg font-bold">{myEntry.testsCompleted}</p>
            </div>
          </div>
        </div>
      )}

      {/* Top 3 Podium */}
      {topThree.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {topThree.map((entry, idx) => {
            const isMe = entry.userId === currentUser.id;
            const rankStyles =
              idx === 0
                ? 'border-amber-400/80 bg-gradient-to-b from-amber-50/80 to-white dark:from-amber-950/30 dark:to-slate-900'
                : idx === 1
                ? 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900'
                : 'border-orange-300/70 dark:border-orange-900/60 bg-white dark:bg-slate-900';
            const rankColor =
              idx === 0 ? 'text-amber-500' : idx === 1 ? 'text-slate-400' : 'text-orange-500';
            return (
              <div
                key={entry.userId}
                className={`p-5 rounded-2xl border shadow-xs flex flex-col justify-between gap-4 ${rankStyles}`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-display text-lg font-bold tabular-nums flex items-center gap-1.5 ${rankColor}`}>
                    <Trophy className="w-5 h-5" />
                    <span>{idx + 1}-o‘rin</span>
                  </span>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                    {entry.grade}-sinf
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <UserAvatar avatar={entry.avatar} fullName={entry.fullName} sizeClass="w-12 h-12" />
                  <div className="min-w-0">
                    <p className="font-display font-bold text-base truncate">
                      {entry.fullName} {isMe ? '(Siz)' : ''}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {entry.testsCompleted} ta test · O‘rtacha {entry.avgPercentage}%
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-sm">
                  <span className="text-xs text-slate-500 flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 text-amber-500" />
                    {entry.streakDays} kun faollik
                  </span>
                  <span className="font-display font-bold text-lg text-blue-600 dark:text-blue-400 tabular-nums">
                    {entry.totalPoints} ball
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                <th className="py-3.5 px-4 font-medium">O‘rin</th>
                <th className="py-3.5 px-4 font-medium">O‘quvchi</th>
                <th className="py-3.5 px-4 font-medium text-right">Sinf</th>
                <th className="py-3.5 px-4 font-medium text-right">Testlar</th>
                <th className="py-3.5 px-4 font-medium text-right">O‘rtacha</th>
                <th className="py-3.5 px-4 font-medium text-right">Faollik</th>
                <th className="py-3.5 px-4 font-medium text-right">Ball</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-sm text-slate-500">
                    Tanlangan sinf bo‘yicha hali reyting natijalari yo‘q.
                  </td>
                </tr>
              ) : (
                filtered.map((entry, idx) => {
                  const isMe = entry.userId === currentUser.id;
                  return (
                    <tr
                      key={entry.userId}
                      className={
                        isMe
                          ? 'bg-blue-50/70 dark:bg-blue-950/30 font-medium'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                      }
                    >
                      <td className="py-3.5 px-4 font-mono font-bold tabular-nums">
                        {idx + 1}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <UserAvatar avatar={entry.avatar} fullName={entry.fullName} sizeClass="w-8 h-8" />
                          <span className="truncate">
                            {entry.fullName} {isMe ? '(Siz)' : ''}
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums">{entry.grade}-sinf</td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums">{entry.testsCompleted}</td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums">{entry.avgPercentage}%</td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums">
                        <span className="inline-flex items-center gap-1">
                          <Flame className="w-3.5 h-3.5 text-amber-500" />
                          {entry.streakDays}k
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-bold text-blue-600 dark:text-blue-400 tabular-nums">
                        {entry.totalPoints}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function AchievementsView({ results }: { results: TestResult[] }) {
  const progressMap = computeAchievementsProgress(results);
  const unlockedCount = Object.values(progressMap).filter((p) => p.unlocked).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">Yutuqlar va mukofotlar</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Muntazam mashqlar va yuqori natijalar orqali barcha nishonlarni qo‘lga kiriting
          </p>
        </div>
        <div className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm flex items-center gap-2">
          <Trophy className="w-4 h-4 text-amber-500" />
          <span className="font-mono font-bold tabular-nums">
            {unlockedCount} / {ACHIEVEMENTS_CATALOG.length}
          </span>
          <span className="text-slate-500 dark:text-slate-400">ochilgan</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ACHIEVEMENTS_CATALOG.map((ach) => {
          const st = progressMap[ach.id];
          const pct = Math.min(100, Math.round((st.current / st.target) * 100));
          return (
            <div
              key={ach.id}
              className={`p-5 rounded-2xl border transition-colors flex flex-col justify-between gap-4 ${
                st.unlocked
                  ? 'border-blue-500/60 bg-blue-50/40 dark:bg-blue-950/20'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 opacity-85'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                    st.unlocked
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                  }`}
                >
                  <SubjectIcon name={ach.iconName} className="w-5 h-5" />
                </div>
                <span
                  className={`text-xs font-medium ${
                    st.unlocked ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-500'
                  }`}
                >
                  {st.unlocked ? 'Qo‘lga kiritilgan' : 'Jarayonda'}
                </span>
              </div>

              <div>
                <h2 className="font-display font-semibold text-base">{ach.title}</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  {ach.description}
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono tabular-nums text-slate-500">
                  <span>Jarayon</span>
                  <span>
                    {st.current} / {st.target}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    style={{ width: `${pct}%` }}
                    className={`h-full rounded-full ${
                      st.unlocked ? 'bg-emerald-500' : 'bg-blue-600'
                    }`}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function HistoryView({
  results,
  subjects,
  topics = [],
  studentName,
  onOpenResult,
}: {
  results: TestResult[];
  subjects: Subject[];
  topics?: Topic[];
  studentName: string;
  onOpenResult: (res: TestResult) => void;
}) {
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const handleExport = async (e: React.MouseEvent, res: TestResult, subj?: Subject) => {
    e.stopPropagation();
    if (downloadingId === res.id) return;
    setDownloadingId(res.id);
    try {
      await exportTestResultToPdf({
        result: res,
        subject: subj,
        studentName,
        topics,
      });
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold">Testlar tarixi</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Barcha topshirilgan testlar, ularning tahlillari va PDF hisobotlar arxivi
        </p>
      </div>

      {results.length === 0 ? (
        <div className="p-12 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center space-y-2">
          <History className="w-8 h-8 text-slate-400 mx-auto" />
          <p className="text-sm text-slate-500">Hali birorta test yakunlanmagan.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {results.map((res) => {
            const subj = subjects.find((s) => s.id === res.subjectId);
            const dateStr = new Date(res.completedAt).toLocaleString('uz-UZ', {
              day: '2-digit',
              month: 'short',
              hour: '2-digit',
              minute: '2-digit',
            });
            return (
              <div
                key={res.id}
                onClick={() => onOpenResult(res)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenResult(res);
                  }
                }}
                className="w-full p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-500 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left cursor-pointer"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: subj?.accentHex || '#2563EB' }}
                  >
                    <SubjectIcon name={subj?.iconName || 'BookOpen'} className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display font-semibold text-base truncate">
                      {subj?.name || res.subjectId}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {res.grade}-sinf · {res.correctCount}/{res.totalQuestions} to‘g‘ri ·{' '}
                      <Clock className="w-3 h-3 inline mr-0.5" />
                      {Math.floor(res.durationSeconds / 60)}m {res.durationSeconds % 60}s · {dateStr}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 shrink-0">
                  <div className="text-right">
                    <p className="font-display text-xl font-bold tabular-nums">{res.percentage}%</p>
                    <p className="text-xs text-slate-500">{res.gradeLabel}</p>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => handleExport(e, res, subj)}
                    disabled={downloadingId === res.id}
                    className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                    title="PDF hisobot yuklab olish"
                  >
                    <FileDown className="w-3.5 h-3.5 text-indigo-600" />
                    <span>{downloadingId === res.id ? '...' : 'PDF'}</span>
                  </button>
                  <span className="text-xs font-medium text-blue-600 dark:text-blue-400 whitespace-nowrap">
                    Tahlilni ko‘rish →
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function FavoritesView({
  favoriteQuestions,
  subjects,
  onToggleFavorite,
}: {
  favoriteQuestions: Question[];
  subjects: Subject[];
  onToggleFavorite: (id: string) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold">Sevimli savollar</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Qayta ko‘rib chiqish va takrorlash uchun saqlab qo‘yilgan muhim savollar
        </p>
      </div>

      {favoriteQuestions.length === 0 ? (
        <div className="p-12 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center space-y-2">
          <Bookmark className="w-8 h-8 text-slate-400 mx-auto" />
          <p className="text-sm text-slate-500">
            Hali birorta savol sevimlilarga qo‘shilmagan. Test ishlash yoki tahlil jarayonida xatcho‘p belgisini bosing.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {favoriteQuestions.map((q) => {
            const subj = subjects.find((s) => s.id === q.subjectId);
            return (
              <div
                key={q.id}
                className="p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
                    {subj?.name || q.subjectId} · {q.difficulty.toUpperCase()}
                  </span>
                  <button
                    onClick={() => onToggleFavorite(q.id)}
                    className="text-xs text-rose-600 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>O‘chirish</span>
                  </button>
                </div>

                <h2 className="font-display font-semibold text-base sm:text-lg">{q.prompt}</h2>
                <QuestionDiagram visual={q.visual} />

                <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-sm">
                  <strong>To‘g‘ri javob: </strong>
                  {q.options[q.correctIndex]}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {q.explanation.summary}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
