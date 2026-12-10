import React, { useEffect, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bell,
  Calendar,
  Download,
  LogOut,
  Plus,
  Shield,
  Trash2,
  UserPlus,
  Utensils,
} from 'lucide-react';
import { HEALTHY_RECIPES } from '../data/educationAndMythsData';
import { AssessmentRecord, ChildProfile, GrowthLog, Lang, UserAccount } from '../types';
import { calculateExactAge, formatNum, parseLocalizedDate, parseLocalizedFloat } from '../utils/digits';
import { getWhoReferenceCurve } from '../utils/growthStandards';
import { downloadPersonalizedReportPdf } from '../utils/pdfReport';

interface AuthAndDashboardViewProps {
  lang: Lang;
  mode: 'auth' | 'dashboard';
  user: UserAccount | null;
  authToken: string | null;
  childrenProfiles: ChildProfile[];
  onAuthSuccess: (token: string, user: UserAccount) => Promise<void>;
  onStartGuestSession: () => void;
  onLogout: () => Promise<void>;
  onDeleteAccount: () => Promise<void>;
  onRefreshChildren: () => Promise<void>;
  onGoToAssessment: () => void;
  onBackHome: () => void;
}

const WEEKDAYS = [
  { id: 'sat', en: 'Saturday', ar: 'السبت' },
  { id: 'sun', en: 'Sunday', ar: 'الأحد' },
  { id: 'mon', en: 'Monday', ar: 'الاثنين' },
  { id: 'tue', en: 'Tuesday', ar: 'الثلاثاء' },
  { id: 'wed', en: 'Wednesday', ar: 'الأربعاء' },
  { id: 'thu', en: 'Thursday', ar: 'الخميس' },
  { id: 'fri', en: 'Friday', ar: 'الجمعة' },
];

export const AuthAndDashboardView: React.FC<AuthAndDashboardViewProps> = ({
  lang,
  mode,
  user,
  authToken,
  childrenProfiles,
  onAuthSuccess,
  onStartGuestSession,
  onLogout,
  onDeleteAccount,
  onRefreshChildren,
  onGoToAssessment,
  onBackHome,
}) => {
  const isAr = lang === 'ar';

  // Auth form states
  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');
  const [authName, setAuthName] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  // Dashboard states
  const [dashTab, setDashTab] = useState<'growth' | 'reports' | 'planner' | 'recipes'>('growth');
  const [activeChildId, setActiveChildId] = useState<string>('');
  const [growthLogs, setGrowthLogs] = useState<GrowthLog[]>([]);
  const [assessments, setAssessments] = useState<AssessmentRecord[]>([]);
  const [mealPlan, setMealPlan] = useState<Record<string, { breakfast: string; lunch: string; dinner: string }>>({});
  const [planSavedMsg, setPlanSavedMsg] = useState(false);

  // New growth measurement inputs (Arabic & Western digits supported)
  const [logDate, setLogDate] = useState(new Date().toISOString().slice(0, 10));
  const [logWeight, setLogWeight] = useState('');
  const [logHeight, setLogHeight] = useState('');
  const [logHead, setLogHead] = useState('');
  const [logMetricChart, setLogMetricChart] = useState<'weight' | 'height'>('weight');

  const [confirmDeleteAccount, setConfirmDeleteAccount] = useState(false);

  useEffect(() => {
    if (childrenProfiles.length > 0 && !childrenProfiles.some((c) => c.id === activeChildId)) {
      setActiveChildId(childrenProfiles[0].id || '');
    }
  }, [childrenProfiles, activeChildId]);

  const activeChild = childrenProfiles.find((c) => c.id === activeChildId) || null;

  // Fetch child logs, assessments, and meal plan when activeChildId changes
  useEffect(() => {
    if (!authToken || !activeChildId) return;
    let cancelled = false;

    const loadDetails = async () => {
      try {
        const [gRes, aRes, mRes] = await Promise.all([
          fetch(`/api/children/${activeChildId}/growth`, {
            headers: { Authorization: `Bearer ${authToken}` },
          }),
          fetch(`/api/children/${activeChildId}/assessments`, {
            headers: { Authorization: `Bearer ${authToken}` },
          }),
          fetch(`/api/children/${activeChildId}/meal-plan`, {
            headers: { Authorization: `Bearer ${authToken}` },
          }),
        ]);
        if (cancelled) return;
        if (gRes.ok) {
          const gData = await gRes.json();
          setGrowthLogs(gData.logs || []);
        }
        if (aRes.ok) {
          const aData = await aRes.json();
          setAssessments(aData.assessments || []);
        }
        if (mRes.ok) {
          const mData = await mRes.json();
          setMealPlan(mData.mealPlan?.plan || {});
        }
      } catch {
        // Ignore transient load error
      }
    };
    loadDetails();
    return () => {
      cancelled = true;
    };
  }, [authToken, activeChildId]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const endpoint = authTab === 'register' ? '/api/auth/register' : '/api/auth/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: authName,
          email: authEmail,
          password: authPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Authentication failed.');
      await onAuthSuccess(data.token, data.user);
    } catch (err: unknown) {
      setAuthError(err instanceof Error ? err.message : 'Unable to authenticate.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleAddGrowthLog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authToken || !activeChildId) return;
    const parsedDate = parseLocalizedDate(logDate) || new Date().toISOString().slice(0, 10);
    const weightKg = parseLocalizedFloat(logWeight);
    const heightCm = parseLocalizedFloat(logHeight);
    const headCm = parseLocalizedFloat(logHead);
    if (!weightKg && !heightCm && !headCm) return;

    const res = await fetch(`/api/children/${activeChildId}/growth`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        recordedAt: parsedDate,
        weightKg,
        heightCm,
        headCircumferenceCm: headCm,
      }),
    });
    if (res.ok) {
      setLogWeight('');
      setLogHeight('');
      setLogHead('');
      await onRefreshChildren();
      const gRes = await fetch(`/api/children/${activeChildId}/growth`, {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (gRes.ok) {
        const gData = await gRes.json();
        setGrowthLogs(gData.logs || []);
      }
    }
  };

  const handleDeleteChild = async (childId: string) => {
    if (!authToken) return;
    const res = await fetch(`/api/children/${childId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${authToken}` },
    });
    if (res.ok) {
      await onRefreshChildren();
    }
  };

  const handleSaveMealPlan = async () => {
    if (!authToken || !activeChildId) return;
    const res = await fetch(`/api/children/${activeChildId}/meal-plan`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        weekStart: new Date().toISOString().slice(0, 10),
        plan: mealPlan,
      }),
    });
    if (res.ok) {
      setPlanSavedMsg(true);
      setTimeout(() => setPlanSavedMsg(false), 2500);
    }
  };

  // ==================== AUTH SCREEN ====================
  if (!user || mode === 'auth') {
    return (
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 py-10">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#cde0b8] bg-[#eef6e6] text-[#154c33] text-sm font-bold mb-6 cursor-pointer"
        >
          {isAr ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
          <span>{isAr ? 'العودة للرئيسية' : 'Back to Home'}</span>
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Option A: Registered Parent Account */}
          <div className="md:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#e5e2d3] shadow-sm">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#154c33] mb-1">
              {isAr ? 'حساب الوالدين المسجل' : 'Registered Parent Account'}
            </h1>
            <p className="text-sm text-[#436050] mb-5">
              {isAr
                ? 'احفظي ملفات أطفالك، وتابعي منحنيات النمو، والتقارير السابقة، وجدول الوجبات الأسبوعي بأمان.'
                : 'Save multiple child profiles, track growth over time, review past assessments, and build weekly meal plans.'}
            </p>

            <div className="flex gap-2 mb-5 bg-[#f5f2e6] p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setAuthTab('login')}
                className={`flex-1 py-2 rounded-lg text-sm font-bold cursor-pointer ${
                  authTab === 'login' ? 'bg-white text-[#154c33] shadow-xs' : 'text-[#4a6556]'
                }`}
              >
                {isAr ? 'تسجيل الدخول' : 'Sign In'}
              </button>
              <button
                type="button"
                onClick={() => setAuthTab('register')}
                className={`flex-1 py-2 rounded-lg text-sm font-bold cursor-pointer ${
                  authTab === 'register' ? 'bg-white text-[#154c33] shadow-xs' : 'text-[#4a6556]'
                }`}
              >
                {isAr ? 'إنشاء حساب جديد' : 'Create Account'}
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {authTab === 'register' && (
                <div>
                  <label className="block text-xs font-bold text-[#385747] mb-1">
                    {isAr ? 'اسم الأم أو الأب' : 'Parent / Caregiver Name'}
                  </label>
                  <input
                    type="text"
                    required
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#d6d2c0] bg-[#fbfaf4] text-sm"
                  />
                </div>
              )}
              <div>
                <label className="block text-xs font-bold text-[#385747] mb-1">
                  {isAr ? 'البريد الإلكتروني' : 'Email Address'}
                </label>
                <input
                  type="email"
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#d6d2c0] bg-[#fbfaf4] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#385747] mb-1">
                  {isAr ? 'كلمة المرور (٦ أحرف فأكثر)' : 'Password (min 6 characters)'}
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#d6d2c0] bg-[#fbfaf4] text-sm"
                />
              </div>

              {authError && (
                <div className="p-3 rounded-xl bg-[#fef2f2] border border-[#fecaca] text-xs font-semibold text-[#991b1b]">
                  {authError}
                </div>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3 rounded-xl bg-[#5d8736] hover:bg-[#4b7029] text-white font-bold text-sm cursor-pointer transition-colors"
              >
                {authLoading
                  ? isAr
                    ? 'جاري التنفيذ...'
                    : 'Please wait...'
                  : authTab === 'register'
                  ? isAr
                    ? 'إنشاء الحساب والدخول'
                    : 'Create Account'
                  : isAr
                  ? 'دخول آمن'
                  : 'Sign In Securely'}
              </button>
            </form>
          </div>

          {/* Option B: Guest Session & Privacy Commitment */}
          <div className="md:col-span-5 bg-[#f4f8ee] rounded-3xl p-6 sm:p-8 border border-[#d5e3c2] flex flex-col justify-between space-y-6">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white border border-[#cde0b8] flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-[#5d8736]" />
              </div>
              <h2 className="font-display text-xl font-bold text-[#154c33] mb-2">
                {isAr ? 'أو المتابعة كجلسة ضيف مؤقتة' : 'Or Use a Guest Session'}
              </h2>
              <p className="text-sm text-[#3b5747] leading-relaxed">
                {isAr
                  ? 'يمكنك استخدام تحليل تغذية طفلي بدون تسجيل حساب. تُحفظ بيانات الجلسة مؤقتاً في ذاكرة الخادم فقط لمدة ٣٠ دقيقة وتُمسح تلقائياً عند الانتهاء أو الإغلاق.'
                  : 'Use the Personalized Nutrition Assessment without registering. Guest profiles are held temporarily in server memory only (30-min TTL) and automatically cleared on expiration or reset.'}
              </p>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={onStartGuestSession}
                className="w-full py-3 px-4 rounded-xl bg-[#154c33] hover:bg-[#1e6343] text-white font-bold text-sm cursor-pointer transition-colors"
              >
                {isAr ? 'بدء جلسة ضيف مؤقتة' : 'Continue as Guest'}
              </button>

              <p className="text-xs text-[#546e5f]">
                {isAr
                  ? 'حماية خصوصية الأطفال: لا نعرض بيانات أسرة لأخرى أبداً، ولا نستخدم بيانات الأطفال في أي إعلانات.'
                  : 'Child Health Privacy: Strict per-family data isolation; zero ad tracking; full delete control at any time.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== FAMILY DASHBOARD ====================
  const childAge = activeChild
    ? calculateExactAge(activeChild.dob, activeChild.isPremature, activeChild.gestationalAgeWeeks)
    : null;
  const ageMonths = childAge?.totalMonths ?? 12;

  // Milestone notification based on child age
  const milestoneMsg =
    ageMonths < 5.5
      ? isAr
        ? 'تنبيه المرحلة: استعدي لعلامات جاهزية الطعام التكميلي عند عمر ٦ أشهر مع استمرار فيتامين د.'
        : 'Upcoming Milestone: Prepare for complementary feeding readiness signs around 6 months + daily Vitamin D.'
      : ageMonths < 12
      ? isAr
        ? 'تنبيه المرحلة: تأكدي من تقديم مصدرين للحديد يومياً، وتجنب العسل تماماً قبل إتمام ١٢ شهراً.'
        : 'Stage Milestone: Include iron-rich foods twice daily and strictly avoid honey before 12 months.'
      : ageMonths < 24
      ? isAr
        ? 'تنبيه المرحلة: انتقلي إلى الكوب المفتوح وحدّدي الحليب بحد أقصى ٥٠٠ مل يومياً.'
        : 'Stage Milestone: Transition to open cups and keep cow’s milk ≤ 500 mL/day to protect iron.'
      : isAr
      ? 'تنبيه المرحلة: شجعي الطبق الملون المتوازن وساعة لعب حركي يومياً.'
      : 'Stage Milestone: Encourage balanced rainbow plates and 60+ minutes of active play daily.';

  // WHO Growth Chart Data
  const refCurve = getWhoReferenceCurve(logMetricChart, activeChild?.sex || 'female');
  const maxMonth = Math.max(24, Math.min(72, Math.ceil((ageMonths + 6) / 12) * 12));
  const filteredRef = refCurve.filter((p) => p.month <= maxMonth);
  const maxVal = Math.max(
    ...filteredRef.map((p) => p.plus2SD),
    ...growthLogs.map((l) => (logMetricChart === 'weight' ? l.weight_kg || 0 : l.height_cm || 0)),
    10
  );

  return (
    <div className="max-w-[1260px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Top Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <p className="text-sm font-bold text-[#5d8736]">
            {isAr ? `أهلاً ${user.name}` : `Welcome, ${user.name}`}
          </p>
          <h1 className="font-display text-3xl font-bold text-[#154c33]">
            {isAr ? 'لوحة متابعة الأسرة ونمو الأطفال' : 'Family Nutrition & Growth Dashboard'}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onGoToAssessment}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#5d8736] hover:bg-[#4b7029] text-white text-sm font-bold cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>{isAr ? 'تقييم / إضافة طفل' : 'New Assessment / Child'}</span>
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#d6d2c0] bg-white hover:bg-[#f5f2e6] text-[#154c33] text-sm font-bold cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>{isAr ? 'خروج' : 'Sign Out'}</span>
          </button>
        </div>
      </div>

      {/* Child Profile Switcher */}
      {childrenProfiles.length === 0 ? (
        <div className="bg-white rounded-3xl p-10 text-center border border-[#e5e2d3] mb-8">
          <h2 className="font-display text-2xl font-bold text-[#154c33] mb-2">
            {isAr ? 'لا توجد ملفات أطفال محفوظة بعد' : 'No Child Profiles Yet'}
          </h2>
          <p className="text-sm text-[#4a6556] mb-5">
            {isAr
              ? 'ابدئي بتحليل تغذية طفلك لإنشاء أول ملف محفوظ مع متابعة النمو والوجبات.'
              : 'Run your first Personalized Nutrition Assessment to save a child profile and unlock growth charts.'}
          </p>
          <button
            type="button"
            onClick={onGoToAssessment}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#5d8736] text-white font-bold text-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{isAr ? 'إضافة ملف طفل الآن' : 'Create First Child Profile'}</span>
          </button>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-3 mb-6">
            {childrenProfiles.map((c) => {
              const active = c.id === activeChildId;
              return (
                <div
                  key={c.id}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border transition-all ${
                    active
                      ? 'bg-[#154c33] text-white border-[#154c33]'
                      : 'bg-white text-[#154c33] border-[#dcd8c8]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveChildId(c.id || '')}
                    className="font-bold text-sm cursor-pointer"
                  >
                    {c.name}
                  </button>
                  {c.id && (
                    <button
                      type="button"
                      onClick={() => handleDeleteChild(c.id!)}
                      title={isAr ? 'حذف ملف الطفل' : 'Delete child profile'}
                      className={`p-1 rounded-lg hover:bg-black/15 cursor-pointer ${
                        active ? 'text-white/80' : 'text-[#991b1b]'
                      }`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Feeding Milestone Notification */}
          {activeChild && (
            <div className="bg-[#fef3c7] border border-[#fde68a] rounded-2xl p-4 mb-6 flex items-center gap-3 text-sm font-semibold text-[#78350f]">
              <Bell className="w-5 h-5 text-[#d97706] shrink-0" />
              <span>{milestoneMsg}</span>
            </div>
          )}

          {/* Dashboard Feature Tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            {[
              { id: 'growth', icon: Activity, en: 'Growth Tracking & WHO Chart', ar: 'منحنى النمو (WHO)' },
              { id: 'reports', icon: Download, en: 'Saved Reports', ar: 'التقارير المحفوظة' },
              { id: 'planner', icon: Calendar, en: 'Weekly Meal Planner', ar: 'جدول الوجبات الأسبوعي' },
              { id: 'recipes', icon: Utensils, en: 'Healthy Recipes', ar: 'وصفات صحية حسب العمر' },
            ].map((t) => {
              const Icon = t.icon;
              const active = dashTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setDashTab(t.id as typeof dashTab)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold cursor-pointer border ${
                    active
                      ? 'bg-[#eef6e6] border-[#5d8736] text-[#154c33]'
                      : 'bg-white border-[#e5e2d3] text-[#436050]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{isAr ? t.ar : t.en}</span>
                </button>
              );
            })}
          </div>

          {/* TAB 1: GROWTH TRACKING & INTERACTIVE CHART */}
          {dashTab === 'growth' && activeChild && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8 bg-white rounded-3xl p-6 border border-[#e5e2d3] shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#154c33]">
                      {isAr ? 'مخطط النمو مقارنة بمعايير منظمة الصحة العالمية' : 'Interactive WHO Growth Reference Chart'}
                    </h2>
                    <p className="text-xs text-[#5b7566]">
                      {isAr
                        ? 'المنطقة الخضراء تمثل النطاق المرجعي المعتاد (-٢ إلى +٢ انحراف معياري)'
                        : 'Shaded green band shows typical WHO reference range (-2 SD to +2 SD)'}
                    </p>
                  </div>

                  <div className="flex gap-1.5 bg-[#f5f2e6] p-1 rounded-xl">
                    <button
                      type="button"
                      onClick={() => setLogMetricChart('weight')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                        logMetricChart === 'weight' ? 'bg-white text-[#154c33]' : 'text-[#4a6556]'
                      }`}
                    >
                      {isAr ? 'الوزن (كغ)' : 'Weight (kg)'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setLogMetricChart('height')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                        logMetricChart === 'height' ? 'bg-white text-[#154c33]' : 'text-[#4a6556]'
                      }`}
                    >
                      {isAr ? 'الطول (سم)' : 'Height (cm)'}
                    </button>
                  </div>
                </div>

                {/* SVG Growth Chart */}
                <svg viewBox="0 0 640 280" className="w-full h-auto bg-[#fbfaf4] rounded-2xl border border-[#ece9db]">
                  {(() => {
                    const padL = 48;
                    const padR = 24;
                    const padT = 22;
                    const padB = 34;
                    const w = 640 - padL - padR;
                    const h = 280 - padT - padB;
                    const xAt = (m: number) => padL + (m / maxMonth) * w;
                    const yAt = (val: number) => padT + h - (val / (maxVal * 1.1)) * h;

                    const bandPointsTop = filteredRef.map((p) => `${xAt(p.month)},${yAt(p.plus2SD)}`).join(' ');
                    const bandPointsBot = [...filteredRef]
                      .reverse()
                      .map((p) => `${xAt(p.month)},${yAt(p.minus2SD)}`)
                      .join(' ');
                    const medianPoints = filteredRef.map((p) => `${xAt(p.month)},${yAt(p.median)}`).join(' ');

                    const dobDate = new Date(activeChild.dob);
                    const childPts = growthLogs
                      .map((l) => {
                        const val = logMetricChart === 'weight' ? l.weight_kg : l.height_cm;
                        if (!val) return null;
                        const ld = new Date(l.recorded_at);
                        const m = Math.max(0, (ld.getTime() - dobDate.getTime()) / (1000 * 60 * 60 * 24 * 30.4375));
                        return { m, val, date: l.recorded_at };
                      })
                      .filter((x): x is { m: number; val: number; date: string } => x !== null);

                    return (
                      <>
                        {/* Grid lines */}
                        {[0.25, 0.5, 0.75, 1].map((f) => {
                          const gv = maxVal * 1.1 * f;
                          const gy = yAt(gv);
                          return (
                            <g key={f}>
                              <line x1={padL} y1={gy} x2={640 - padR} y2={gy} stroke="#e6e3d5" strokeDasharray="3 3" />
                              <text x={padL - 8} y={gy + 4} textAnchor="end" className="fill-[#5d7567] text-[10px]">
                                {gv.toFixed(0)}
                              </text>
                            </g>
                          );
                        })}

                        {/* ±2 SD Shaded Band */}
                        <polygon points={`${bandPointsTop} ${bandPointsBot}`} fill="#e2efd6" opacity="0.7" />
                        {/* WHO Median */}
                        <polyline points={medianPoints} fill="none" stroke="#5d8736" strokeWidth="2.2" strokeDasharray="5 4" />

                        {/* Child's Actual Curve */}
                        {childPts.length > 1 && (
                          <polyline
                            points={childPts.map((p) => `${xAt(p.m)},${yAt(p.val)}`).join(' ')}
                            fill="none"
                            stroke="#f48c25"
                            strokeWidth="3"
                          />
                        )}
                        {childPts.map((p, idx) => (
                          <g key={idx}>
                            <circle cx={xAt(p.m)} cy={yAt(p.val)} r="5.5" fill="#f48c25" stroke="#fff" strokeWidth="2" />
                            <text x={xAt(p.m)} y={yAt(p.val) - 10} textAnchor="middle" className="fill-[#154c33] text-[10px] font-bold">
                              {p.val}
                            </text>
                          </g>
                        ))}

                        {/* X-axis months */}
                        {[0, 6, 12, 24, 36, 48, 60, 72]
                          .filter((m) => m <= maxMonth)
                          .map((m) => (
                            <text key={m} x={xAt(m)} y={266} textAnchor="middle" className="fill-[#5d7567] text-[10px]">
                              {m}m
                            </text>
                          ))}
                      </>
                    );
                  })()}
                </svg>
              </div>

              {/* Log New Measurement */}
              <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-[#e5e2d3] shadow-sm">
                <h3 className="font-display text-lg font-bold text-[#154c33] mb-3">
                  {isAr ? 'إضافة قياس جديد' : 'Log New Measurement'}
                </h3>
                <form onSubmit={handleAddGrowthLog} className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-[#385747] mb-1">
                      {isAr ? 'التاريخ (عربي أو إنجليزي)' : 'Date'}
                    </label>
                    <input
                      type="text"
                      value={logDate}
                      onChange={(e) => setLogDate(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#d6d2c0] bg-[#fbfaf4] text-sm tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#385747] mb-1">
                      {isAr ? 'الوزن (كغ)' : 'Weight (kg)'}
                    </label>
                    <input
                      type="text"
                      value={logWeight}
                      onChange={(e) => setLogWeight(e.target.value)}
                      placeholder="11.2 / ١١.٢"
                      className="w-full px-3 py-2 rounded-xl border border-[#d6d2c0] bg-[#fbfaf4] text-sm tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#385747] mb-1">
                      {isAr ? 'الطول (سم)' : 'Height (cm)'}
                    </label>
                    <input
                      type="text"
                      value={logHeight}
                      onChange={(e) => setLogHeight(e.target.value)}
                      placeholder="82.5 / ٨٢.٥"
                      className="w-full px-3 py-2 rounded-xl border border-[#d6d2c0] bg-[#fbfaf4] text-sm tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#385747] mb-1">
                      {isAr ? 'محيط الرأس (سم)' : 'Head Circumference (cm)'}
                    </label>
                    <input
                      type="text"
                      value={logHead}
                      onChange={(e) => setLogHead(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#d6d2c0] bg-[#fbfaf4] text-sm tabular-nums"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-[#5d8736] hover:bg-[#4b7029] text-white font-bold text-sm cursor-pointer"
                  >
                    {isAr ? 'حفظ القياس' : 'Save Measurement'}
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* TAB 2: SAVED ASSESSMENTS */}
          {dashTab === 'reports' && (
            <div className="bg-white rounded-3xl p-6 border border-[#e5e2d3] space-y-4">
              <h2 className="font-display text-xl font-bold text-[#154c33]">
                {isAr ? 'التقارير الغذائية المحفوظة' : 'Saved Nutritional Progress Reports'}
              </h2>
              {assessments.length === 0 ? (
                <p className="text-sm text-[#4a6556]">
                  {isAr ? 'لا توجد تقارير محفوظة لهذا الطفل بعد.' : 'No saved assessments for this child yet.'}
                </p>
              ) : (
                <div className="space-y-3">
                  {assessments.map((a) => (
                    <div
                      key={a.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-[#fbfaf4] border border-[#e5e2d3]"
                    >
                      <div>
                        <div className="text-xs font-bold text-[#5d8736]">
                          {new Date(a.createdAt).toLocaleDateString(isAr ? 'ar-EG' : 'en-US')} ·{' '}
                          {isAr ? `العمر: ${formatNum(a.ageMonths, lang)} شهراً` : `Age: ${a.ageMonths} months`}
                        </div>
                        <p className="text-sm font-semibold text-[#154c33] mt-0.5">{a.report.profileSummary}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => downloadPersonalizedReportPdf(a.report, lang)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#154c33] text-white text-xs font-bold cursor-pointer shrink-0"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{isAr ? 'تحميل PDF' : 'Download PDF'}</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: WEEKLY MEAL PLANNER */}
          {dashTab === 'planner' && (
            <div className="bg-white rounded-3xl p-6 border border-[#e5e2d3] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#154c33]">
                    {isAr ? `مخطط الوجبات الأسبوعي لـ ${activeChild?.name}` : `Weekly Meal Planner for ${activeChild?.name}`}
                  </h2>
                  {activeChild && activeChild.medical.allergies.length > 0 && (
                    <p className="text-xs font-bold text-[#9a3412] mt-0.5">
                      {isAr ? 'تذكير الحساسية المسجلة: ' : 'Allergy Guard Active: '}
                      {activeChild.medical.allergies.join(', ')}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleSaveMealPlan}
                  className="px-5 py-2.5 rounded-xl bg-[#5d8736] text-white text-sm font-bold cursor-pointer"
                >
                  {planSavedMsg
                    ? isAr
                      ? 'تم الحفظ!'
                      : 'Saved!'
                    : isAr
                    ? 'حفظ جدول الأسبوع'
                    : 'Save Weekly Plan'}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {WEEKDAYS.map((day) => {
                  const row = mealPlan[day.id] || { breakfast: '', lunch: '', dinner: '' };
                  return (
                    <div key={day.id} className="bg-[#fbfaf4] rounded-2xl p-4 border border-[#e5e2d3] space-y-2">
                      <h3 className="font-display text-base font-bold text-[#154c33]">
                        {isAr ? day.ar : day.en}
                      </h3>
                      <input
                        type="text"
                        value={row.breakfast}
                        onChange={(e) =>
                          setMealPlan((p) => ({ ...p, [day.id]: { ...row, breakfast: e.target.value } }))
                        }
                        placeholder={isAr ? 'الإفطار...' : 'Breakfast...'}
                        className="w-full px-2.5 py-1.5 rounded-lg border border-[#dcd8c8] bg-white text-xs"
                      />
                      <input
                        type="text"
                        value={row.lunch}
                        onChange={(e) =>
                          setMealPlan((p) => ({ ...p, [day.id]: { ...row, lunch: e.target.value } }))
                        }
                        placeholder={isAr ? 'الغداء...' : 'Lunch...'}
                        className="w-full px-2.5 py-1.5 rounded-lg border border-[#dcd8c8] bg-white text-xs"
                      />
                      <input
                        type="text"
                        value={row.dinner}
                        onChange={(e) =>
                          setMealPlan((p) => ({ ...p, [day.id]: { ...row, dinner: e.target.value } }))
                        }
                        placeholder={isAr ? 'العشاء...' : 'Dinner...'}
                        className="w-full px-2.5 py-1.5 rounded-lg border border-[#dcd8c8] bg-white text-xs"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: HEALTHY RECIPES */}
          {dashTab === 'recipes' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {HEALTHY_RECIPES.map((rec) => {
                const childAllergies = activeChild?.medical.allergies || [];
                const conflict = rec.allergens.some((a) => childAllergies.includes(a));
                return (
                  <div key={rec.id} className="bg-white rounded-3xl p-6 border border-[#e5e2d3] space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#5d8736]">
                        {isAr ? rec.ageLabel.ar : rec.ageLabel.en} · {formatNum(rec.prepMinutes, lang)}{' '}
                        {isAr ? 'دقيقة' : 'min'}
                      </span>
                      {conflict && (
                        <span className="text-xs font-bold text-[#9a3412] bg-[#fff5f5] px-2.5 py-1 rounded-lg border border-[#fecaca]">
                          {isAr ? 'تحتوي مسبب حساسية للطفل' : 'Contains child allergen'}
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#154c33]">
                      {isAr ? rec.title.ar : rec.title.en}
                    </h3>
                    <p className="text-xs font-semibold text-[#f48c25]">
                      {isAr ? rec.nutritionHighlight.ar : rec.nutritionHighlight.en}
                    </p>
                    <div>
                      <div className="text-xs font-bold text-[#154c33] mb-1">
                        {isAr ? 'المكونات:' : 'Ingredients:'}
                      </div>
                      <ul className="text-xs sm:text-sm text-[#3b5747] space-y-1">
                        {(isAr ? rec.ingredients.ar : rec.ingredients.en).map((ing, i) => (
                          <li key={i}>• {ing}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#154c33] mb-1">
                        {isAr ? 'الخطوات:' : 'Preparation:'}
                      </div>
                      <ol className="text-xs sm:text-sm text-[#3b5747] space-y-1">
                        {(isAr ? rec.steps.ar : rec.steps.en).map((st, i) => (
                          <li key={i}>
                            {formatNum(i + 1, lang)}. {st}
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* Account Privacy & Deletion Control */}
      <div className="mt-12 pt-6 border-t border-[#e5e2d3] flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-[#5d7567]">
          {isAr
            ? 'جميع بياناتك محمية ومشفرة ولا تُشارك مع أي عائلة أخرى.'
            : 'Your family data is strictly isolated and encrypted.'}
        </p>

        {confirmDeleteAccount ? (
          <div className="flex items-center gap-2 bg-[#fef2f2] border border-[#fecaca] px-4 py-2 rounded-xl">
            <AlertTriangle className="w-4 h-4 text-[#b91c1c]" />
            <span className="text-xs font-bold text-[#991b1b]">
              {isAr ? 'هل أنت متأكد من حذف الحساب نهائياً؟' : 'Permanently delete account & all child data?'}
            </span>
            <button
              type="button"
              onClick={onDeleteAccount}
              className="px-3 py-1 rounded-lg bg-[#dc2626] text-white text-xs font-bold cursor-pointer"
            >
              {isAr ? 'تأكيد الحذف' : 'Confirm Delete'}
            </button>
            <button
              type="button"
              onClick={() => setConfirmDeleteAccount(false)}
              className="px-2 py-1 text-xs font-bold text-[#374151] cursor-pointer"
            >
              {isAr ? 'إلغاء' : 'Cancel'}
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmDeleteAccount(true)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#991b1b] hover:underline cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{isAr ? 'حذف حسابي وجميع البيانات' : 'Delete Account & All Data'}</span>
          </button>
        )}
      </div>
    </div>
  );
};
