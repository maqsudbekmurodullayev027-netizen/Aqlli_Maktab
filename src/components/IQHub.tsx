import React, { useState } from 'react';
import { ArrowRight, Brain, Sparkles } from 'lucide-react';
import { IQ_CATEGORIES } from '../data/subjects';
import { Difficulty } from '../types/school';

interface IQHubProps {
  defaultGrade: number;
  onStartIQTest: (topicId: string | 'all', difficulty: Difficulty | 'all', grade: number) => void;
}

export function IQHub({ defaultGrade, onStartIQTest }: IQHubProps) {
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all');

  return (
    <div className="space-y-8">
      {/* IQ Hero Banner */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs font-medium text-violet-600 dark:text-violet-400 mb-2">
              Mantiq va IQ bo‘limi · 11 ta maxsus yo‘nalish
            </p>
            <h1 className="font-display text-2xl sm:text-4xl font-bold leading-tight text-balance">
              Fikrlash tezligi, fazoviy tasavvur va mantiqiy tahlil markazi
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 max-w-xl leading-relaxed">
              Bu bo‘limdagi savollar maktab fanlariga aralashtirilmaydi. Sonlar qatori, vizual shakllar burilishi, kub yoyilmalari, shifrlar va murakkab deduksiya boshqotirmalari orqali intellektingizni sinang.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
              {(
                [
                  { id: 'all', label: 'Aralash' },
                  { id: 'oson', label: 'Oson' },
                  { id: 'orta', label: 'O‘rta' },
                  { id: 'qiyin', label: 'Qiyin' },
                ] as const
              ).map((d) => (
                <button
                  key={d.id}
                  onClick={() => setDifficulty(d.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    difficulty === d.id
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>

            <button
              onClick={() => onStartIQTest('all', difficulty, defaultGrade)}
              className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Umumiy IQ testini boshlash</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 min-h-[220px] bg-slate-900 relative overflow-hidden">
          <img
            src="/src/assets/images/iq_logic_banner_1795089379723.jpg"
            alt="Geometrik va fazoviy IQ mantiqiy shakllar"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* 11 IQ Categories Grid */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold">Mantiqiy yo‘nalishlar (11 ta bo‘lim)</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Istalgan yo‘nalishni tanlab, maxsus tayyorlangan mantiqiy topshiriqlarni yeching.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {IQ_CATEGORIES.map((cat, idx) => (
            <button
              key={cat.id}
              onClick={() => onStartIQTest(cat.topicId, difficulty, defaultGrade)}
              className="group p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-violet-500 dark:hover:border-violet-500 transition-all text-left flex flex-col justify-between gap-4 cursor-pointer"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-950/60 text-violet-600 dark:text-violet-400 flex items-center justify-center font-mono font-bold text-sm shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <Brain className="w-4 h-4 text-slate-400 group-hover:text-violet-600 transition-colors" />
              </div>

              <div>
                <h3 className="font-display font-semibold text-base group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                  {cat.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  {cat.subtitle}
                </p>
              </div>

              <div className="text-xs font-medium text-violet-600 dark:text-violet-400 flex items-center gap-1">
                <span>Testni sozlash</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
