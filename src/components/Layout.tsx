import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  BarChart3,
  Bell,
  BookOpen,
  Bookmark,
  Brain,
  CalendarDays,
  Compass,
  Crown,
  GraduationCap,
  HelpCircle,
  History,
  Languages,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Search,
  Settings,
  ShieldCheck,
  Sun,
  Trophy,
  X,
} from 'lucide-react';
import {
  AppView,
  NotificationItem,
  Subject,
  SubscriptionInfo,
  Topic,
  UserProfile,
} from '../types/school';
import { UserAvatar } from './SubjectIcon';

interface LayoutProps {
  user: UserProfile;
  subscription: SubscriptionInfo;
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onLogout: () => void;
  isAdminAuthenticated: boolean;
  subjects: Subject[];
  topics: Topic[];
  onQuickStartSubject: (subjectId: string, topicId?: string) => void;
  children: React.ReactNode;
}

interface NavGroup {
  title: string;
  items: { id: AppView; label: string; icon: React.ComponentType<{ className?: string }> }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    title: 'Asosiy',
    items: [
      { id: 'dashboard', label: 'Bosh sahifa', icon: LayoutDashboard },
      { id: 'subjects', label: 'Maktab fanlari', icon: BookOpen },
      { id: 'study-plan', label: 'O‘quv reja', icon: CalendarDays },
    ],
  },
  {
    title: 'Ta’lim va mashqlar',
    items: [
      { id: 'language-studio', label: 'Til o‘rganish', icon: Languages },
      { id: 'iq-hub', label: 'Mantiq va IQ', icon: Brain },
    ],
  },
  {
    title: 'Natijalar va reyting',
    items: [
      { id: 'statistics', label: 'Statistika', icon: BarChart3 },
      { id: 'knowledge-map', label: 'Bilimlar xaritasi', icon: Compass },
      { id: 'history', label: 'Testlar tarixi', icon: History },
      { id: 'favorites', label: 'Sevimli savollar', icon: Bookmark },
      { id: 'achievements', label: 'Yutuqlar', icon: Award },
      { id: 'leaderboard', label: 'Reyting', icon: Trophy },
    ],
  },
  {
    title: 'Hisob va yordam',
    items: [
      { id: 'premium', label: 'Premium tarif', icon: Crown },
      { id: 'settings', label: 'Profil va sozlamalar', icon: Settings },
      { id: 'help', label: 'Yordam va mualliflar', icon: HelpCircle },
    ],
  },
];

export function Layout({
  user,
  subscription,
  activeView,
  onNavigate,
  theme,
  onToggleTheme,
  notifications,
  onMarkAllRead,
  onLogout,
  isAdminAuthenticated,
  subjects,
  topics,
  onQuickStartSubject,
  children,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const notifRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!notifOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setNotifOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [notifOpen]);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const remainingFree = Math.max(0, subscription.dailyFreeLimit - subscription.freeUsedToday);

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const matchedSubjects = trimmedQuery
    ? subjects.filter(
        (s) =>
          s.name.toLowerCase().includes(trimmedQuery) ||
          s.description.toLowerCase().includes(trimmedQuery)
      )
    : [];
  const matchedTopics = trimmedQuery
    ? topics.filter((t) => t.name.toLowerCase().includes(trimmedQuery)).slice(0, 6)
    : [];

  const handleSelectNav = (view: AppView) => {
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-academic-canvas text-slate-900 dark:text-slate-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-slate-200/90 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md z-30">
        <div className="h-16 px-5 flex items-center gap-2.5 border-b border-slate-200 dark:border-slate-800">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shrink-0 shadow-sm">
            <GraduationCap className="w-5 h-5" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight whitespace-nowrap">
            SMART SCHOOL
          </span>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-3">
          {NAV_GROUPS.map((group) => (
            <div key={group.title} className="space-y-1">
              <p className="px-3 pt-1 pb-0.5 text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                {group.title}
              </p>
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeView === item.id;
                const isPremiumItem = item.id === 'premium';
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelectNav(item.id)}
                    className={`w-full flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? isPremiumItem
                          ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-sm'
                          : 'bg-blue-600 text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <Icon className={`w-4 h-4 shrink-0 ${isPremiumItem && !isActive ? 'text-amber-500' : ''}`} />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {isPremiumItem && (
                      <span className="text-[11px] font-mono tabular-nums opacity-85 shrink-0">
                        {subscription.isPremium ? 'Faol' : `${remainingFree}/${subscription.dailyFreeLimit}`}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}

          <div className="pt-3 mt-3 border-t border-slate-200 dark:border-slate-800">
            <button
              onClick={() => handleSelectNav('admin')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                activeView === 'admin'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
              }`}
            >
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span className="truncate">
                Admin panel {isAdminAuthenticated ? '· Faol' : ''}
              </span>
            </button>
          </div>
        </nav>

        <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <UserAvatar avatar={user.avatar} fullName={user.fullName} sizeClass="w-9 h-9" />
            <div className="min-w-0">
              <p className="text-sm font-semibold truncate">{user.fullName}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {user.grade}-sinf · {subscription.isPremium ? 'Premium' : 'Bepul'}
              </p>
            </div>
          </div>
          <button
            onClick={onLogout}
            title="Chiqish"
            aria-label="Hisobdan chiqish"
            className="p-2 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors shrink-0 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-72 max-w-[82vw] bg-white dark:bg-slate-900 h-full flex flex-col border-r border-slate-200 dark:border-slate-800 z-10">
            <div className="h-16 px-5 flex items-center justify-between border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <span className="font-display font-bold text-base">SMART SCHOOL</span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Menyuni yopish"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-3 space-y-3">
              {NAV_GROUPS.map((group) => (
                <div key={group.title} className="space-y-1">
                  <p className="px-3 pt-1 pb-0.5 text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                    {group.title}
                  </p>
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeView === item.id;
                    const isPremiumItem = item.id === 'premium';
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleSelectNav(item.id)}
                        className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                          isActive
                            ? isPremiumItem
                              ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white'
                              : 'bg-blue-600 text-white'
                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className="flex items-center gap-3 min-w-0">
                          <Icon className="w-4 h-4 shrink-0" />
                          <span className="truncate">{item.label}</span>
                        </span>
                        {isPremiumItem && (
                          <span className="text-[11px] font-mono tabular-nums opacity-85 shrink-0">
                            {subscription.isPremium ? 'Faol' : `${remainingFree}/${subscription.dailyFreeLimit}`}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
              <button
                onClick={() => handleSelectNav('admin')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  activeView === 'admin'
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Admin panel</span>
              </button>
            </nav>
            <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5 min-w-0">
                <UserAvatar avatar={user.avatar} fullName={user.fullName} sizeClass="w-9 h-9" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold truncate">{user.fullName}</p>
                  <p className="text-xs text-slate-500">{user.grade}-sinf</p>
                </div>
              </div>
              <button
                onClick={onLogout}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-rose-600 bg-rose-50 dark:bg-rose-950/40"
              >
                Chiqish
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0 min-h-screen">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 h-16 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Menyuni ochish"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="relative w-44 sm:w-72 md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Fan yoki mavzu qidirish..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              />

              {searchFocused && trimmedQuery.length > 0 && (
                <div className="absolute left-0 right-0 mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg p-2 z-50 max-h-80 overflow-y-auto">
                  {matchedSubjects.length === 0 && matchedTopics.length === 0 ? (
                    <p className="p-3 text-xs text-slate-500">Hech qanday fan yoki mavzu topilmadi.</p>
                  ) : (
                    <>
                      {matchedSubjects.map((s) => (
                        <button
                          key={s.id}
                          onMouseDown={() => {
                            onQuickStartSubject(s.id);
                            setSearchQuery('');
                          }}
                          className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-sm flex items-center justify-between"
                        >
                          <span className="font-medium">{s.name}</span>
                          <span className="text-xs text-slate-500">Fan</span>
                        </button>
                      ))}
                      {matchedTopics.map((t) => {
                        const subj = subjects.find((s) => s.id === t.subjectId);
                        return (
                          <button
                            key={t.id}
                            onMouseDown={() => {
                              onQuickStartSubject(t.subjectId, t.id);
                              setSearchQuery('');
                            }}
                            className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-sm flex items-center justify-between"
                          >
                            <span className="truncate">{t.name}</span>
                            <span className="text-xs text-slate-500 shrink-0 ml-2">
                              {subj?.name || 'Mavzu'}
                            </span>
                          </button>
                        );
                      })}
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {/* Notifications */}
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative cursor-pointer"
                aria-label="Bildirishnomalar"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-blue-600 text-white text-[10px] font-mono font-semibold flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 max-w-[90vw] rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl p-4 z-50">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-display font-semibold text-sm">Bildirishnomalar</h3>
                    {unreadCount > 0 && (
                      <button
                        onClick={onMarkAllRead}
                        className="text-xs text-blue-600 hover:underline cursor-pointer"
                      >
                        Barchasini o‘qilgan qilish
                      </button>
                    )}
                  </div>
                  <div className="space-y-2.5 max-h-72 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <p className="text-xs text-slate-500 py-4 text-center">Yangi bildirishnomalar yo‘q.</p>
                    ) : (
                      notifications.map((n) => (
                        <div
                          key={n.id}
                          className={`p-3 rounded-xl border text-xs ${
                            n.read
                              ? 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 text-slate-600 dark:text-slate-400'
                              : 'border-blue-200 dark:border-blue-900 bg-blue-50/60 dark:bg-blue-950/30 text-slate-800 dark:text-slate-100'
                          }`}
                        >
                          <p className="font-semibold mb-0.5">{n.title}</p>
                          <p className="leading-relaxed">{n.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Theme Toggle */}
            <button
              onClick={onToggleTheme}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Mavzuni almashtirish"
              title={theme === 'light' ? 'Tungi rejim' : 'Kunduzgi rejim'}
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            {/* Primary CTA */}
            <button
              onClick={() => handleSelectNav('subjects')}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Test boshlash
            </button>
          </div>
        </header>

        {/* Page Container */}
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {children}
        </main>

        {/* Editorial Footer with Creator Attribution */}
        <footer className="w-full border-t border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 mt-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <p>
              SMART SCHOOL — Zamonaviy interaktiv ta’lim va IQ platformasi
            </p>
            <p>
              Kim tomonidan yaratilgan:{' '}
              <strong className="font-semibold text-slate-800 dark:text-slate-200">
                Murodullayev Maqsud va G‘aniyeva Gulandon
              </strong>
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
