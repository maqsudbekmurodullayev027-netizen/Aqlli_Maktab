import React, { useState } from 'react';
import {
  Check,
  Copy,
  Crown,
  KeyRound,
  MessageSquare,
  PhoneOff,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { PremiumContactInfo, SubscriptionInfo } from '../types/school';

interface PremiumModalProps {
  subscription: SubscriptionInfo;
  isAdminSession?: boolean;
  contactInfo: PremiumContactInfo;
  isModal?: boolean;
  onClose?: () => void;
  onRedeemCode: (code: string) => Promise<{ ok: boolean; message: string }>;
}

export function PremiumView({
  subscription,
  isAdminSession = false,
  contactInfo,
  isModal = false,
  onClose,
  onRedeemCode,
}: PremiumModalProps) {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('monthly');
  const [activationCode, setActivationCode] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyPhone = () => {
    navigator.clipboard?.writeText(contactInfo.contactPhone).catch(() => {});
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const smsHref = `sms:${contactInfo.contactPhone.replace(/[^+\d]/g, '')}`;

  const remainingFree = Math.max(
    0,
    subscription.dailyFreeLimit - subscription.freeUsedToday
  );

  const handleRedeem = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!activationCode.trim()) {
      setError('Iltimos, administratordan olgan faollashtirish kodini kiriting.');
      return;
    }
    setSubmitting(true);
    const res = await onRedeemCode(activationCode.trim());
    setSubmitting(false);
    if (!res.ok) {
      setError(res.message);
      return;
    }
    setActivationCode('');
    setSuccessMsg(res.message);
  };

  const content = (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-white flex items-center justify-center shrink-0">
            <Crown className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-medium text-amber-600 dark:text-amber-400">
              SMART SCHOOL PREMIUM
            </p>
            <h2 className="font-display text-2xl font-bold">
              {isAdminSession
                ? 'Administrator rejimi · Premium faol'
                : subscription.isPremium
                ? 'Sizning Premium tarifingiz faol'
                : remainingFree === 0
                ? 'Kunlik bepul savollar limiti tugadi'
                : 'Cheksiz savollar va doimiy yangi testlar'}
            </h2>
          </div>
        </div>
        {isModal && onClose && (
          <button
            onClick={onClose}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            aria-label="Yopish"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Admin Active Notice */}
      {isAdminSession && (
        <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
          <p className="text-sm text-indigo-900 dark:text-indigo-100">
            Siz administrator sifatida kirgansiz. Platformadagi barcha Premium imkoniyatlar va cheksiz testlar siz uchun avtomatik faol.
          </p>
        </div>
      )}

      {/* Active Student Premium Banner */}
      {subscription.isPremium && !isAdminSession && (
        <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <Crown className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-emerald-950 dark:text-emerald-100">
                Faol tarif: {subscription.plan === 'yearly' ? 'Yillik Premium' : 'Oylik Premium'}
              </p>
              <p className="text-xs text-emerald-700 dark:text-emerald-300 mt-0.5 tabular-nums">
                Barcha 20 ta fan, IQ testlar, til studiyasi va AI savollar cheksiz ochiq
                {subscription.expiresAt
                  ? ` · Amal qilish muddati: ${new Date(subscription.expiresAt).toLocaleDateString('uz-UZ')} gacha`
                  : ''}
              </p>
            </div>
          </div>
          <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 shrink-0">
            Faol obuna
          </span>
        </div>
      )}

      {/* Quota Status Banner */}
      {!subscription.isPremium && !isAdminSession && (
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold">
              Bepul tarif holati: bugun{' '}
              <span className="font-mono tabular-nums text-blue-600 dark:text-blue-400">
                {subscription.freeUsedToday} / {subscription.dailyFreeLimit}
              </span>{' '}
              ta savoldan foydalanildi
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {remainingFree === 0
                ? 'Cheklovsiz testlarni davom ettirish uchun Premium tarifini sotib oling.'
                : `Bugun yana ${remainingFree} ta bepul savol yechishingiz mumkin.`}
            </p>
          </div>
          <span className="font-mono text-xs font-semibold px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shrink-0 tabular-nums">
            Qolgan: {remainingFree} ta
          </span>
        </div>
      )}

      {successMsg ? (
        <div className="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-4">
          <Sparkles className="w-10 h-10 text-emerald-600 mx-auto" />
          <p className="font-display text-lg font-bold text-emerald-900 dark:text-emerald-100">
            {successMsg}
          </p>
          {isModal && onClose && (
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium cursor-pointer"
            >
              Testni davom ettirish
            </button>
          )}
        </div>
      ) : (
        <>
          {/* Pricing Comparison Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Free Tier */}
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-slate-500">Boshlang‘ich o‘quvchilar uchun</p>
                <h3 className="font-display text-lg font-bold mt-1">Bepul tarif</h3>
                <p className="font-display text-2xl font-bold mt-3 tabular-nums">
                  0 so‘m <span className="text-xs font-normal text-slate-500">/ oy</span>
                </p>
                <ul className="mt-4 space-y-2 text-xs text-slate-600 dark:text-slate-300">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Kuniga {subscription.dailyFreeLimit} ta savol limiti</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>20 ta fan bo‘yicha asosiy baza</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Kun savoli va statistika</span>
                  </li>
                </ul>
              </div>
              <div className="text-xs font-medium text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800">
                {subscription.isPremium ? 'Oldingi tarif' : 'Joriy tarif'}
              </div>
            </div>

            {/* Monthly Premium */}
            <button
              type="button"
              onClick={() => setSelectedPlan('monthly')}
              className={`p-5 rounded-2xl border text-left flex flex-col justify-between gap-4 transition-all cursor-pointer ${
                selectedPlan === 'monthly'
                  ? 'border-blue-600 bg-blue-50/40 dark:bg-blue-950/30 ring-1 ring-blue-600'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
              }`}
            >
              <div>
                <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                  Faol o‘quvchilar uchun
                </p>
                <h3 className="font-display text-lg font-bold mt-1">Oylik Premium</h3>
                <p className="font-display text-2xl font-bold mt-3 tabular-nums">
                  29 000 so‘m <span className="text-xs font-normal text-slate-500">/ oy</span>
                </p>
                <ul className="mt-4 space-y-2 text-xs text-slate-600 dark:text-slate-300">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>Cheksiz savollar va testlar soni</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>Har kuni yangilanuvchi AI savollar banki</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>11 ta IQ bo‘limi va to‘liq tushuntirish</span>
                  </li>
                </ul>
              </div>
              <div className="text-xs font-semibold text-blue-600 pt-2 border-t border-slate-200/70 dark:border-slate-800">
                {selectedPlan === 'monthly' ? 'Tanlangan tarif' : 'Tanlash'}
              </div>
            </button>

            {/* Yearly Premium */}
            <button
              type="button"
              onClick={() => setSelectedPlan('yearly')}
              className={`p-5 rounded-2xl border text-left flex flex-col justify-between gap-4 transition-all cursor-pointer ${
                selectedPlan === 'yearly'
                  ? 'border-indigo-600 bg-indigo-50/40 dark:bg-indigo-950/30 ring-1 ring-indigo-600'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
              }`}
            >
              <div>
                <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                  Olimpiada va abituriyentlar uchun · 28% tejash
                </p>
                <h3 className="font-display text-lg font-bold mt-1">Yillik Premium</h3>
                <p className="font-display text-2xl font-bold mt-3 tabular-nums">
                  249 000 so‘m <span className="text-xs font-normal text-slate-500">/ yil</span>
                </p>
                <ul className="mt-4 space-y-2 text-xs text-slate-600 dark:text-slate-300">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-indigo-600 shrink-0" />
                    <span>12 oy davomida cheksiz testlar</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-indigo-600 shrink-0" />
                    <span>Shaxsiy xato mavzular AI tahlili</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-indigo-600 shrink-0" />
                    <span>Reytingda Premium imtiyozlar</span>
                  </li>
                </ul>
              </div>
              <div className="text-xs font-semibold text-indigo-600 pt-2 border-t border-slate-200/70 dark:border-slate-800">
                {selectedPlan === 'yearly' ? 'Tanlangan tarif' : 'Tanlash'}
              </div>
            </button>
          </div>

          {/* SMS Purchase & Code Activation (for non-admin, non-premium users) */}
          {!subscription.isPremium && !isAdminSession && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* SMS Contact Card */}
              <div className="lg:col-span-7 p-5 rounded-2xl border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                      Premium sotib olish uchun bog‘laning
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                      Obuna faqat administrator bilan kelishilgan holda faollashtiriladi.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-800/80 space-y-2.5">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    SMS yozish uchun telefon raqam:
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                      {contactInfo.contactPhone}
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleCopyPhone}
                        className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                      >
                        {copiedPhone ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Nusxalandi</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Nusxalash</span>
                          </>
                        )}
                      </button>
                      <a
                        href={smsHref}
                        className="px-2.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>SMS yozish</span>
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-1 text-rose-700 dark:text-rose-300 text-xs sm:text-sm font-semibold">
                    <PhoneOff className="w-4 h-4 shrink-0" />
                    <span>{contactInfo.smsNote}</span>
                  </div>
                </div>

                <ol className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-decimal list-inside leading-relaxed">
                  <li>
                    Yuqoridan <strong>{selectedPlan === 'monthly' ? 'Oylik' : 'Yillik'}</strong> tarifni tanlang.
                  </li>
                  <li>
                    Ko‘rsatilgan raqamga <strong>qo‘ng‘iroq qilmasdan, faqat SMS yozing</strong> (ismingiz va tanlagan tarifingizni yuboring).
                  </li>
                  <li>
                    To‘lov tasdiqlangach, administrator bergan maxsus faollashtirish kodini o‘ng tomondagi oynaga kiriting.
                  </li>
                </ol>
              </div>

              {/* Activation Code Redemption Form */}
              <form
                onSubmit={handleRedeem}
                className="lg:col-span-5 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <KeyRound className="w-4 h-4 text-blue-600" />
                    <h3 className="font-display font-semibold text-base">
                      Faollashtirish kodi
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    SMS orqali bog‘lanib sotib olganingizdan so‘ng administrator taqdim etgan kodni kiriting.
                  </p>

                  {error && (
                    <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300">
                      {error}
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-medium mb-1.5">
                      Maxsus kod
                    </label>
                    <input
                      type="text"
                      required
                      value={activationCode}
                      onChange={(e) => setActivationCode(e.target.value)}
                      placeholder="Administratordan olingan kodni kiriting"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-mono uppercase focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60 text-white text-sm font-semibold whitespace-nowrap cursor-pointer"
                >
                  {submitting ? 'Tekshirilmoqda...' : 'Premiumni faollashtirish'}
                </button>
              </form>
            </div>
          )}
        </>
      )}
    </div>
  );

  if (isModal) {
    return (
      <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
        <div className="w-full max-w-4xl rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-2xl my-8">
          {content}
        </div>
      </div>
    );
  }

  return <div className="max-w-5xl mx-auto">{content}</div>;
}
