import React, { useState } from 'react';
import { BookOpen, Brain, Eye, EyeOff, FileCheck2, GraduationCap, Languages, Lock, Moon, ShieldCheck, Sun, Upload, UserPlus } from 'lucide-react';
import { UserProfile } from '../types/school';
import { AVATAR_PRESETS, getUsers, saveUsers, setCurrentUser, simpleHash } from '../utils/storage';
import { UserAvatar } from './SubjectIcon';

interface AuthScreenProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  todayVisitors?: number;
  onLoginSuccess: (user: UserProfile) => void;
  onAdminLoginSuccess: (token?: string) => void;
}

export function AuthScreen({
  theme,
  onToggleTheme,
  todayVisitors,
  onLoginSuccess,
  onAdminLoginSuccess,
}: AuthScreenProps) {
  const [mode, setMode] = useState<'login' | 'register' | 'admin'>('login');
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [grade, setGrade] = useState<number>(7);
  const [avatar, setAvatar] = useState<string>(AVATAR_PRESETS[0]);
  const [showPass, setShowPass] = useState(false);
  const [adminCode, setAdminCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1024 * 1024 * 1.5) {
      setError('Rasm hajmi 1.5 MB dan oshmasligi kerak.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatar(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const users = getUsers();
    const cleanUser = username.trim().toLowerCase();
    const found = users.find((u) => u.username.toLowerCase() === cleanUser);
    if (!found || found.passwordHash !== simpleHash(password)) {
      setError('Login yoki parol noto‘g‘ri.');
      return;
    }
    setCurrentUser(found);
    onLoginSuccess(found);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!fullName.trim() || !username.trim() || password.length < 4) {
      setError('Ism-familiya, login va kamida 4 belgili parol kiriting.');
      return;
    }
    const users = getUsers();
    const cleanUser = username.trim().toLowerCase();
    if (users.some((u) => u.username.toLowerCase() === cleanUser)) {
      setError('Ushbu login allaqachon band. Boshqa login tanlang.');
      return;
    }
    const newUser: UserProfile = {
      id: `user-${Date.now()}`,
      fullName: fullName.trim(),
      username: username.trim(),
      passwordHash: simpleHash(password),
      grade,
      avatar,
      createdAt: new Date().toISOString(),
    };
    saveUsers([...users, newUser]);
    setCurrentUser(newUser);
    onLoginSuccess(newUser);
  };

  const handleDemoLogin = () => {
    const users = getUsers();
    let demo = users.find((u) => u.username === 'demo_oquvchi');
    if (!demo) {
      demo = {
        id: 'demo-student-1',
        fullName: 'Kamoliddin Nurmatov',
        username: 'demo_oquvchi',
        passwordHash: simpleHash('demo1234'),
        grade: 8,
        avatar: AVATAR_PRESETS[0],
        createdAt: new Date().toISOString(),
        isDemo: true,
      };
      saveUsers([...users, demo]);
    }
    setCurrentUser(demo);
    onLoginSuccess(demo);
  };

  const handleAdminSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/admin-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accessCode: adminCode }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Kirish rad etildi.');
        setLoading(false);
        return;
      }
      // Also ensure a viewer session profile exists for navigating back cleanly
      const users = getUsers();
      let adminViewer = users.find((u) => u.username === 'admin_viewer');
      if (!adminViewer) {
        adminViewer = {
          id: 'admin-viewer-1',
          fullName: 'Platforma Administratori',
          username: 'admin_viewer',
          passwordHash: simpleHash('server-verified'),
          grade: 11,
          avatar: 'avatar-indigo',
          createdAt: new Date().toISOString(),
        };
        saveUsers([...users, adminViewer]);
      }
      setCurrentUser(adminViewer);
      onAdminLoginSuccess(typeof data.token === 'string' ? data.token : undefined);
    } catch {
      setError('Server bilan bog‘lanishda xatolik yuz berdi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-academic-canvas text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Minimal Header */}
      <header className="w-full max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
        <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-sm">
            <GraduationCap className="w-5 h-5" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight">SMART SCHOOL</span>
        </div>

        <button
          onClick={onToggleTheme}
          className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm font-medium flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          aria-label="Mavzuni o‘zgartirish"
        >
          {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          <span>{theme === 'light' ? 'Tungi rejim' : 'Kunduzgi rejim'}</span>
        </button>
      </header>

      {/* Main Split Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Visual & Value Showcase */}
        <section className="lg:col-span-6 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col">
          <div className="relative h-64 sm:h-72 lg:h-80 w-full overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700">
            <img
              src="/src/assets/images/hero_smart_school_1795089379669.jpg"
              alt="SMART SCHOOL zamonaviy ta'lim markazi"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent flex flex-col justify-end p-6 sm:p-8">
              <p className="text-xs font-medium text-blue-200 mb-1.5 tabular-nums">
                1–11-sinflar · 20 ta fan · Til o‘rganish · Bugungi tashriflar: {todayVisitors ?? 1}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight text-balance">
                Bilimingizni har kuni yangi va takrorlanmas savollar bilan sinang
              </h1>
            </div>
          </div>

          <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <h2 className="font-display text-lg font-bold">Platforma imkoniyatlari</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm text-slate-600 dark:text-slate-300">
                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 space-y-1.5">
                  <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                    <BookOpen className="w-4 h-4 shrink-0" />
                    <p className="font-semibold text-slate-900 dark:text-white">20 ta mustaqil fan</p>
                  </div>
                  <p className="text-xs leading-relaxed">Har bir fan bazasi alohida saqlanadi, mavzu va sinfga qat’iy moslanadi.</p>
                </div>
                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 space-y-1.5">
                  <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                    <Languages className="w-4 h-4 shrink-0" />
                    <p className="font-semibold text-slate-900 dark:text-white">Til o‘rganish markazi</p>
                  </div>
                  <p className="text-xs leading-relaxed">Ingliz, Rus yoki Ona tilini noldan grammatika, audio va mashqlar bilan o‘rganing.</p>
                </div>
                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 space-y-1.5">
                  <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                    <FileCheck2 className="w-4 h-4 shrink-0" />
                    <p className="font-semibold text-slate-900 dark:text-white">Bosqichma-bosqich izoh</p>
                  </div>
                  <p className="text-xs leading-relaxed">Test yakunida har bir savol formulasi, qoidasi va PDF hisoboti chiqadi.</p>
                </div>
                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 space-y-1.5">
                  <div className="flex items-center gap-2 text-violet-600 dark:text-violet-400">
                    <Brain className="w-4 h-4 shrink-0" />
                    <p className="font-semibold text-slate-900 dark:text-white">Jonli reyting va IQ</p>
                  </div>
                  <p className="text-xs leading-relaxed">11 xil mantiqiy IQ bo‘limi va o‘quvchilar reytingida kuchingizni sinang.</p>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
              <p>
                Kim tomonidan yaratilgan:{' '}
                <strong className="font-semibold text-slate-800 dark:text-slate-200">
                  Murodullayev Maqsud va G‘aniyeva Gulandon
                </strong>
              </p>
              <p>
                Eslatma: Demo o‘quvchi hisoblari brauzer LocalStorage xotirasida saqlanadi; Administrator paneli serverda tekshiriladi.
              </p>
            </div>
          </div>
        </section>

        {/* Right Auth Panel */}
        <section className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            {/* Mode Switcher */}
            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl mb-6">
              <button
                type="button"
                onClick={() => { setMode('login'); setError(''); }}
                className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  mode === 'login'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Kirish
              </button>
              <button
                type="button"
                onClick={() => { setMode('register'); setError(''); }}
                className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  mode === 'register'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Ro‘yxatdan o‘tish
              </button>
              <button
                type="button"
                onClick={() => { setMode('admin'); setError(''); }}
                className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  mode === 'admin'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Admin
              </button>
            </div>

            {error && (
              <div className="mb-5 p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-sm">
                {error}
              </div>
            )}

            {mode === 'login' && (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <h2 className="font-display text-2xl font-bold mb-1">Xush kelibsiz</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Shaxsiy kabinetingizga kirish uchun login va parolni kiriting.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5">Login</label>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Masalan: ali_2026"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5">Parol</label>
                  <div className="relative">
                    <input
                      type={showPass ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Parolingizni kiriting"
                      className="w-full px-3.5 py-2.5 pr-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(!showPass)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      aria-label="Parolni ko‘rsatish"
                    >
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm transition-colors shadow-sm cursor-pointer"
                >
                  Tizimga kirish
                </button>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={handleDemoLogin}
                    className="w-full py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-medium transition-colors cursor-pointer"
                  >
                    Demo o‘quvchi sifatida tez kirish (8-sinf)
                  </button>
                </div>
              </form>
            )}

            {mode === 'register' && (
              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <h2 className="font-display text-2xl font-bold mb-1">Yangi hisob yaratish</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Natijalaringiz va yutuqlaringiz saqlanib borishi uchun ro‘yxatdan o‘ting.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Ism va familiya</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Aziza Karimova"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Sinf (1–11)</label>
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Login</label>
                    <input
                      type="text"
                      required
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="aziza_08"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Parol</label>
                    <input
                      type="password"
                      required
                      minLength={4}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Kamida 4 ta belgi"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Profil rasmi (ixtiyoriy)</label>
                  <div className="flex items-center gap-3 flex-wrap">
                    {AVATAR_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setAvatar(preset)}
                        className={`p-0.5 rounded-full transition-transform ${
                          avatar === preset ? 'ring-2 ring-blue-600 scale-105' : 'opacity-80 hover:opacity-100'
                        }`}
                      >
                        <UserAvatar avatar={preset} fullName={fullName || 'O‘quvchi'} sizeClass="w-10 h-10" />
                      </button>
                    ))}
                    <label className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium flex items-center gap-1.5 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Yuklash</span>
                      <input type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Ro‘yxatdan o‘tish</span>
                </button>
              </form>
            )}

            {mode === 'admin' && (
              <form onSubmit={handleAdminSubmit} className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-bold mb-1">Administrator kirishi</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      Faqat mas’ul administratorlar uchun himoyalangan kirish. Admin sessiyasida barcha Premium imkoniyatlar avtomatik ochiladi.
                    </p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5">Administrator paroli</label>
                  <div className="relative">
                    <input
                      type="password"
                      required
                      value={adminCode}
                      onChange={(e) => setAdminCode(e.target.value)}
                      placeholder="Administrator parolini kiriting"
                      className="w-full px-3.5 py-2.5 pl-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    />
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-medium text-sm transition-colors shadow-sm cursor-pointer"
                >
                  {loading ? 'Tekshirilmoqda...' : 'Admin paneliga kirish'}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
