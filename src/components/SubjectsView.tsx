import React, { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { SUBJECT_CATEGORIES } from '../data/subjects';
import { Subject, Topic } from '../types/school';
import { SubjectIcon } from './SubjectIcon';

interface SubjectsViewProps {
  subjects: Subject[];
  topics: Topic[];
  defaultGrade: number;
  onSelectSubject: (subjectId: string, grade: number) => void;
}

export function SubjectsView({
  subjects,
  topics,
  defaultGrade,
  onSelectSubject,
}: SubjectsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedGrade, setSelectedGrade] = useState<number>(defaultGrade);
  const [query, setQuery] = useState('');

  const filtered = subjects.filter((s) => {
    if (selectedCategory !== 'all' && s.category !== selectedCategory) return false;
    if (
      query.trim() &&
      !s.name.toLowerCase().includes(query.trim().toLowerCase()) &&
      !s.description.toLowerCase().includes(query.trim().toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="p-6 sm:p-7 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs flex flex-col md:flex-row md:items-end justify-between gap-5">
        <div>
          <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1 tabular-nums">
            1–11-sinflar · {subjects.length} ta fan · {topics.length} ta mavzu
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">Barcha maktab fanlari</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-xl">
            Har bir fan mustaqil savollar bazasiga ega. Sinfingizni tanlang va takrorlanmas testlarni boshlang.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Fanni qidirish..."
              className="pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <select
            value={selectedGrade}
            onChange={(e) => setSelectedGrade(Number(e.target.value))}
            aria-label="Sinfni tanlash"
            className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            {Array.from({ length: 11 }, (_, i) => i + 1).map((g) => (
              <option key={g} value={g}>
                {g}-sinf dasturi
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {SUBJECT_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-blue-600 text-white'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Subjects Grid */}
      {filtered.length === 0 ? (
        <div className="p-12 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Qidiruv bo‘yicha mos fan topilmadi.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((subject) => {
            const subjectTopics = topics.filter((t) => t.subjectId === subject.id);
            const isRecommendedForGrade =
              selectedGrade >= subject.minGrade && selectedGrade <= subject.maxGrade;

            return (
              <button
                key={subject.id}
                onClick={() =>
                  onSelectSubject(
                    subject.id,
                    isRecommendedForGrade ? selectedGrade : subject.minGrade
                  )
                }
                className="group p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-500 dark:hover:border-blue-500 hover:-translate-y-0.5 transition-all duration-200 text-left flex flex-col justify-between gap-5 cursor-pointer"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-white shrink-0"
                      style={{ backgroundColor: subject.accentHex }}
                    >
                      <SubjectIcon name={subject.iconName} className="w-6 h-6" />
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {subject.minGrade}–{subject.maxGrade}-sinf
                    </span>
                  </div>

                  <div>
                    <h2 className="font-display font-semibold text-lg group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {subject.name}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                      {subject.description}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                    {subjectTopics.length} ta mavzu
                  </span>
                  <span className="font-medium text-blue-600 dark:text-blue-400 flex items-center gap-1">
                    Tanlash <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
