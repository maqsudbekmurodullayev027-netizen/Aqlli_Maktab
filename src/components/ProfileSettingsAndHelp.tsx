import React, { useEffect, useMemo, useState } from 'react';
import { Award, BarChart3, CheckCircle2, HelpCircle, RotateCcw, Save, Trophy, Upload } from 'lucide-react';
import { GradingThreshold, Subject, TestResult, UserProfile } from '../types/school';
import {
  ACHIEVEMENTS_CATALOG,
  AVATAR_PRESETS,
  DEFAULT_GRADING_SCALE,
  computeAchievementsProgress,
} from '../utils/storage';
import { UserAvatar } from './SubjectIcon';

interface ProfileSettingsProps {
  user: UserProfile;
  results: TestResult[];
  subjects: Subject[];
  gradingScale: GradingThreshold[];
  seenCount: number;
  onUpdateProfile: (updated: UserProfile) => void;
  onSaveGradingScale: (scale: GradingThreshold[]) => void;
  onClearAllSeen: () => void;
}

function getAchievementLevel(unlockedCount: number, totalCount: number): {
  title: string;
  nextHint: string;
} {
  const ratio = totalCount > 0 ? unlockedCount / totalCount : 0;
  if (ratio >= 0.85) return { title: 'Chempion daraja', nextHint: 'Siz platformaning eng yuqori yutuqlariga erishdingiz' };
  if (ratio >= 0.6) return { title: 'Ekspert daraja', nextHint: 'Yana bir nechta yutuq bilan Chempion darajaga chiqasiz' };
  if (ratio >= 0.35) return { title: 'Bilimdon daraja', nextHint: 'Yangi fanlar va IQ testlar orqali darajani oshiring' };
  if (unlockedCount >= 1) return { title: 'Izlanuvchi daraja', nextHint: 'Ko‘proq test yechib keyingi darajaga ko‘tariling' };
  return { title: 'Boshlang‘ich daraja', nextHint: 'Ilk testingizni yakunlab birinchi yutuqni oching' };
}

export function ProfileSettingsView({
  user,
  results,
  subjects,
  gradingScale,
  seenCount,
  onUpdateProfile,
  onSaveGradingScale,
  onClearAllSeen,
}: ProfileSettingsProps) {
  const [fullName, setFullName] = useState(user.fullName);
  const [grade, setGrade] = useState(user.grade);
  const [avatar, setAvatar] = useState(user.avatar);
  const [scaleDraft, setScaleDraft] = useState<GradingThreshold[]>(gradingScale);
  const [savedNotice, setSavedNotice] = useState('');

  useEffect(() => {
    setFullName(user.fullName);
    setGrade(user.grade);
    setAvatar(user.avatar);
  }, [user.id, user.fullName, user.grade, user.avatar]);

  useEffect(() => {
    setScaleDraft(gradingScale);
  }, [gradingScale]);

  const achievementsProgress = useMemo(
    () => computeAchievementsProgress(results),
    [results]
  );

  const unlockedCount = useMemo(
    () =>
      ACHIEVEMENTS_CATALOG.filter((a) => achievementsProgress[a.id]?.unlocked).length,
    [achievementsProgress]
  );

  const overallAchievementPercent = useMemo(() => {
    if (ACHIEVEMENTS_CATALOG.length === 0) return 0;
    const sumRatios = ACHIEVEMENTS_CATALOG.reduce((sum, item) => {
      const p = achievementsProgress[item.id];
      if (!p || p.target <= 0) return sum;
      return sum + Math.min(1, p.current / p.target);
    }, 0);
    return Math.round((sumRatios / ACHIEVEMENTS_CATALOG.length) * 100);
  }, [achievementsProgress]);

  const achievementLevel = useMemo(
    () => getAchievementLevel(unlockedCount, ACHIEVEMENTS_CATALOG.length),
    [unlockedCount]
  );

  const lastFiveResults = useMemo(
    () => [...results].slice(0, 5).reverse(),
    [results]
  );

  const lastFiveAvg = useMemo(() => {
    if (lastFiveResults.length === 0) return 0;
    return Math.round(
      lastFiveResults.reduce((s, r) => s + r.percentage, 0) / lastFiveResults.length
    );
  }, [lastFiveResults]);

  const lastFiveBest = useMemo(() => {
    if (lastFiveResults.length === 0) return 0;
    return Math.max(...lastFiveResults.map((r) => r.percentage));
  }, [lastFiveResults]);

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setAvatar(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) return;
    onUpdateProfile({
      ...user,
      fullName: fullName.trim(),
      grade,
      avatar,
    });
    setSavedNotice('Profil ma’lumotlari saqlandi.');
    setTimeout(() => setSavedNotice(''), 3000);
  };

  const handleThresholdChange = (id: string, field: 'label' | 'minPercent', val: string) => {
    setScaleDraft((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              [field]: field === 'minPercent' ? Math.max(0, Math.min(100, Number(val) || 0)) : val,
            }
          : item
      )
    );
  };

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold">Profil va platforma sozlamalari</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Shaxsiy ma’lumotlar, muvaffaqiyatlar darajasi, so‘nggi natijalar grafigi va baholash mezonlari
        </p>
      </div>

      {savedNotice && (
        <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-sm text-emerald-700 dark:text-emerald-300">
          {savedNotice}
        </div>
      )}

      {/* Visual Achievements Level & Last 5 Tests Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Muvaffaqiyatlar Progress Card */}
        <div className="lg:col-span-6 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                  <Trophy className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold">Muvaffaqiyatlar</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {achievementLevel.title}
                  </p>
                </div>
              </div>
              <div className="text-right tabular-nums">
                <span className="font-display text-xl font-bold text-blue-600 dark:text-blue-400">
                  {overallAchievementPercent}%
                </span>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {unlockedCount} / {ACHIEVEMENTS_CATALOG.length} yutuq
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-amber-500 transition-all duration-500"
                  style={{ width: `${Math.max(4, overallAchievementPercent)}%` }}
                />
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {achievementLevel.nextHint}
              </p>
            </div>

            <div className="space-y-2.5 pt-1">
              {ACHIEVEMENTS_CATALOG.map((ach) => {
                const prog = achievementsProgress[ach.id] || {
                  unlocked: false,
                  current: 0,
                  target: ach.target,
                };
                const pct = Math.min(100, Math.round((prog.current / prog.target) * 100));
                return (
                  <div key={ach.id} className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-200 truncate">
                        {prog.unlocked ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        ) : (
                          <Award className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        )}
                        <span className="truncate">{ach.title}</span>
                      </span>
                      <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                        {prog.current}/{prog.target}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          prog.unlocked
                            ? 'bg-emerald-500'
                            : 'bg-blue-600 dark:bg-blue-500'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Last 5 Tests Visual Chart */}
        <div className="lg:col-span-6 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col justify-between space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                <BarChart3 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold">So‘nggi 5 ta test natijalari</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Natijalar dinamikasi (foiz ko‘rsatkichida)
                </p>
              </div>
            </div>
            {lastFiveResults.length > 0 && (
              <div className="text-right tabular-nums">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  O‘rtacha: <strong className="text-slate-900 dark:text-white">{lastFiveAvg}%</strong>
                </p>
                <p className="text-[11px] text-emerald-600 dark:text-emerald-400">
                  Eng yuqori: {lastFiveBest}%
                </p>
              </div>
            )}
          </div>

          {lastFiveResults.length === 0 ? (
            <div className="flex-1 min-h-[220px] rounded-xl border border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/30 flex flex-col items-center justify-center p-6 text-center">
              <BarChart3 className="w-8 h-8 text-slate-300 dark:text-slate-600 mb-2" />
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Hali yakunlangan testlar yo‘q
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs">
                Test yechganingizdan so‘ng bu yerda oxirgi 5 ta natijangiz grafik ko‘rinishida aks etadi.
              </p>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-end">
              <div className="relative h-48 pt-6 pb-1 px-2 border-b border-slate-200 dark:border-slate-800">
                {/* 80% target reference line */}
                <div
                  className="absolute inset-x-0 border-t border-dashed border-emerald-400/50 dark:border-emerald-500/40 pointer-events-none"
                  style={{ bottom: '80%' }}
                >
                  <span className="absolute -top-4 right-0 text-[10px] font-mono text-emerald-600 dark:text-emerald-400 tabular-nums">
                    80%
                  </span>
                </div>

                <div className="h-full grid gap-3 items-end" style={{ gridTemplateColumns: `repeat(${lastFiveResults.length}, minmax(0, 1fr))` }}>
                  {lastFiveResults.map((res, idx) => {
                    const subj = subjects.find((s) => s.id === res.subjectId);
                    const barColor =
                      res.percentage >= 80
                        ? 'from-emerald-500 to-teal-500'
                        : res.percentage >= 60
                        ? 'from-blue-600 to-indigo-600'
                        : 'from-amber-500 to-orange-500';
                    const textColor =
                      res.percentage >= 80
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : res.percentage >= 60
                        ? 'text-blue-600 dark:text-blue-400'
                        : 'text-amber-600 dark:text-amber-400';

                    return (
                      <div key={res.id} className="h-full flex flex-col items-center justify-end gap-1.5 group">
                        <span className={`text-xs font-mono font-bold tabular-nums ${textColor}`}>
                          {res.percentage}%
                        </span>
                        <div className="w-full max-w-[44px] flex-1 flex items-end justify-center bg-slate-100/70 dark:bg-slate-800/60 rounded-t-xl overflow-hidden">
                          <div
                            title={`${subj?.name || res.subjectId}: ${res.correctCount}/${res.totalQuestions} (${res.percentage}%)`}
                            className={`w-full rounded-t-xl bg-gradient-to-t ${barColor} transition-all duration-500`}
                            style={{ height: `${Math.max(8, res.percentage)}%` }}
                          />
                        </div>
                        <span className="sr-only">Test #{idx + 1}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div
                className="grid gap-3 pt-2.5 px-2"
                style={{ gridTemplateColumns: `repeat(${lastFiveResults.length}, minmax(0, 1fr))` }}
              >
                {lastFiveResults.map((res) => {
                  const subj = subjects.find((s) => s.id === res.subjectId);
                  const dateLabel = new Date(res.completedAt).toLocaleDateString('uz-UZ', {
                    day: '2-digit',
                    month: '2-digit',
                  });
                  return (
                    <div key={`${res.id}-lbl`} className="text-center min-w-0">
                      <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-200 truncate">
                        {subj?.name || res.subjectId}
                      </p>
                      <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                        {res.correctCount}/{res.totalQuestions} · {dateLabel}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Profile Form */}
      <form
        onSubmit={handleSaveProfile}
        className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5"
      >
        <h2 className="font-display text-lg font-bold">Shaxsiy ma’lumotlar</h2>

        <div className="flex items-center gap-4">
          <UserAvatar avatar={avatar} fullName={fullName} sizeClass="w-16 h-16" />
          <div className="flex flex-wrap items-center gap-2.5">
            {AVATAR_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setAvatar(preset)}
                className={`p-0.5 rounded-full cursor-pointer ${
                  avatar === preset ? 'ring-2 ring-blue-600' : 'opacity-75 hover:opacity-100'
                }`}
              >
                <UserAvatar avatar={preset} fullName={fullName} sizeClass="w-9 h-9" />
              </button>
            ))}
            <label className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium flex items-center gap-1.5 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800">
              <Upload className="w-3.5 h-3.5" />
              <span>Rasm yuklash</span>
              <input type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">Ism va familiya</label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Sinf</label>
            <select
              value={grade}
              onChange={(e) => setGrade(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              {Array.from({ length: 11 }, (_, i) => i + 1).map((g) => (
                <option key={g} value={g}>
                  {g}-sinf
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>O‘zgarishlarni saqlash</span>
        </button>
      </form>

      {/* Customizable Grading Criteria */}
      <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold">Baholash mezonlari</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Test yakunida beriladigan baho darajalari va minimal foiz chegaralarini moslashtiring
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setScaleDraft(DEFAULT_GRADING_SCALE);
              onSaveGradingScale(DEFAULT_GRADING_SCALE);
              setSavedNotice('Standart baholash mezonlari tiklandi.');
            }}
            className="text-xs text-blue-600 hover:underline self-start sm:self-auto cursor-pointer"
          >
            Standart holatga qaytarish
          </button>
        </div>

        <div className="space-y-3">
          {scaleDraft.map((item) => (
            <div key={item.id} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
              <input
                type="text"
                value={item.label}
                onChange={(e) => handleThresholdChange(item.id, 'label', e.target.value)}
                className="sm:col-span-7 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
              <div className="sm:col-span-5 flex items-center gap-2">
                <span className="text-xs text-slate-500 whitespace-nowrap">Minimal foiz:</span>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={item.minPercent}
                  onChange={(e) => handleThresholdChange(item.id, 'minPercent', e.target.value)}
                  className="w-24 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono tabular-nums"
                />
                <span className="text-xs text-slate-500">%</span>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            onSaveGradingScale(scaleDraft);
            setSavedNotice('Baholash mezonlari saqlandi.');
            setTimeout(() => setSavedNotice(''), 3000);
          }}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium cursor-pointer"
        >
          Mezonlarni saqlash
        </button>
      </div>

      {/* Seen Questions Management */}
      <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-lg font-bold">Ishlangan savollar tarixi</h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Hozirgacha <strong className="font-mono tabular-nums">{seenCount} ta</strong> noyob savol ishlangan sifatida belgilangan va qayta chiqmaydi.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            onClearAllSeen();
            setSavedNotice('Ishlangan savollar ro‘yxati tozalandi.');
            setTimeout(() => setSavedNotice(''), 3000);
          }}
          className="px-4 py-2.5 rounded-xl border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-xs font-medium flex items-center gap-2 shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Tarixni tozalash</span>
        </button>
      </div>
    </div>
  );
}

export function HelpView() {
  const faqs = [
    {
      q: 'Savollar to‘plami qanday yangilanib boradi?',
      a: 'SMART SCHOOL savollar bazasi ham dinamik matematik/mantiqiy generatorlar, ham serverdagi AI savol yaratuvchisi orqali doimiy ravishda yangi savollar bilan boyitilib boriladi. Har bir yangi savol bazaga saqlanadi va avval ishlagan savollaringiz qayta chiqmaydi.',
    },
    {
      q: 'Bepul va Premium tariflar o‘rtasida qanday farq bor?',
      a: 'Bepul tarifda kuniga 15 ta savol yechish limiti mavjud. Kunlik limit tugagach, cheksiz testlar va barcha imkoniyatlarni ochish uchun Premium bo‘limida ko‘rsatilgan +998 99 115 18 11 raqamiga qo‘ng‘iroq qilmasdan faqat SMS yozib administrator bilan bog‘lanish orqali Oylik yoki Yillik Premium tarifini faollashtirishingiz mumkin.',
    },
    {
      q: 'Test natijalarini PDF ko‘rinishida saqlab olish mumkinmi?',
      a: 'Ha. Test yakunlangandan so‘ng natija sahifasida yoki "Testlar tarixi" bo‘limida "PDF xulosa yuklab olish" tugmasini bosib, ota-onangiz yoki ustozingizga yuborish uchun tayyor PDF hisobotni yuklab olishingiz mumkin.',
    },
    {
      q: 'Test jarayonida javoblar qachon To‘g‘ri yoki Xato deb ko‘rsatiladi?',
      a: 'Test davomida variant tanlaganingizda agar javobingiz to‘g‘ri bo‘lsa — darhol "To‘g‘ri", xato bo‘lsa — "Xato" belgisi ko‘rsatiladi. Barcha savollarning to‘liq javobi va bosqichma-bosqich tushuntirishlari test yakunida taqdim etiladi.',
    },
    {
      q: 'Tasodifan sahifani yopib qo‘ysam, testim o‘chib ketadimi?',
      a: 'Yo‘q. Test jarayoni har bir harakatda avtomatik saqlanib boradi. Qayta kirganingizda Bosh sahifada "Tugallanmagan testni davom ettirish" tugmasi chiqadi.',
    },
    {
      q: 'Admin paneliga qanday kiriladi?',
      a: 'Admin paneli oddiy o‘quvchi hisobidan alohida himoyalangan bo‘lib, administrator paroli serverda xavfsiz tekshiriladi.',
    },
  ];

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center gap-3">
        <HelpCircle className="w-7 h-7 text-blue-600" />
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">Yordam va platforma mualliflari</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Platformadan samarali foydalanish bo‘yicha qo‘llanma va yaratuvchilar haqida ma’lumot
          </p>
        </div>
      </div>

      {/* Creator Attribution Card */}
      <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-blue-50/70 to-indigo-50/70 dark:from-blue-950/30 dark:to-indigo-950/30 space-y-2">
        <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
          Kim tomonidan yaratilgan
        </p>
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          Murodullayev Maqsud va G‘aniyeva Gulandon
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          SMART SCHOOL platformasi o‘quvchilarning maktab fanlari va mantiqiy-IQ fikrlashini zamonaviy interaktiv texnologiyalar yordamida rivojlantirish maqsadida Murodullayev Maqsud va G‘aniyeva Gulandon tomonidan yaratilgan.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((item, idx) => (
          <div
            key={idx}
            className="p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2"
          >
            <h2 className="font-display font-semibold text-base sm:text-lg">{item.q}</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
