import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Download,
  Lock,
  ShieldAlert,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { ChildProfile, Lang, PersonalizedReport } from '../types';
import {
  calculateExactAge,
  formatNum,
  parseLocalizedDate,
  parseLocalizedFloat,
  parseLocalizedInt,
} from '../utils/digits';
import { generatePersonalizedReport } from '../utils/nutritionEngine';
import { downloadPersonalizedReportPdf } from '../utils/pdfReport';

interface PersonalizedAssessmentViewProps {
  lang: Lang;
  onBackToBubbles: () => void;
  isLoggedIn: boolean;
  childrenProfiles: ChildProfile[];
  guestProfile: ChildProfile | null;
  guestSessionId: string | null;
  onSaveRegisteredChildAndAssessment: (
    profile: ChildProfile,
    report: PersonalizedReport,
    existingChildId?: string
  ) => Promise<void>;
  onSaveGuestSession: (profile: ChildProfile, report: PersonalizedReport) => Promise<void>;
  onClearGuestSession: () => Promise<void>;
}

const ALLERGY_OPTIONS = [
  { id: 'dairy', en: 'Cow’s Milk / Dairy', ar: 'حليب البقر / الألبان' },
  { id: 'egg', en: 'Egg', ar: 'البيض' },
  { id: 'peanut', en: 'Peanut', ar: 'الفول السوداني' },
  { id: 'tree_nuts', en: 'Tree Nuts', ar: 'المكسرات' },
  { id: 'sesame', en: 'Sesame / Tahini', ar: 'السمسم / الطحينة' },
  { id: 'fish', en: 'Fish', ar: 'السمك' },
  { id: 'shellfish', en: 'Shellfish', ar: 'المحار / الجمبري' },
  { id: 'wheat', en: 'Wheat / Gluten', ar: 'القمح / الجلوتين' },
  { id: 'soy', en: 'Soy', ar: 'الصويا' },
];

const CONDITION_OPTIONS = [
  { id: 'anemia', en: 'Iron-Deficiency Anemia', ar: 'فقر الدم بعوز الحديد' },
  { id: 'celiac', en: 'Celiac Disease', ar: 'مرض السيلياك' },
  { id: 'reflux', en: 'Reflux (GERD)', ar: 'الارتجاع المعدي' },
  { id: 'constipation', en: 'Chronic Constipation', ar: 'الإمساك المزمن' },
  { id: 'diabetes', en: 'Type 1 Diabetes', ar: 'السكري النوع الأول' },
  { id: 'fpie', en: 'Food Protein Intolerance', ar: 'عدم تحمل بروتين الطعام' },
];

const DEFICIENCY_OPTIONS = [
  { id: 'iron', en: 'Iron Deficiency', ar: 'نقص الحديد' },
  { id: 'vitd', en: 'Vitamin D Deficiency', ar: 'نقص فيتامين د' },
  { id: 'calcium', en: 'Low Calcium Intake', ar: 'نقص الكالسيوم' },
  { id: 'zinc', en: 'Zinc Deficiency', ar: 'نقص الزنك' },
];

const DIFFICULTY_OPTIONS = [
  { id: 'picky', en: 'Severe Picky Eating', ar: 'انتقائية شديدة في الأكل' },
  { id: 'swallowing', en: 'Gagging / Swallowing Difficulty', ar: 'صعوبة البلع أو القيء المتكرر' },
  { id: 'sensory', en: 'Texture / Oral Sensory Aversion', ar: 'رفض بعض القوامات' },
  { id: 'bottle_refusal', en: 'Cup / Bottle Transition Difficulty', ar: 'صعوبة الانتقال للكوب' },
];

const DIETARY_OPTIONS = [
  { id: 'halal', en: 'Halal', ar: 'حلال' },
  { id: 'vegetarian', en: 'Vegetarian', ar: 'نباتي' },
  { id: 'dairy_free', en: 'Dairy-Free', ar: 'خالٍ من الألبان' },
  { id: 'gluten_free', en: 'Gluten-Free', ar: 'خالٍ من الجلوتين' },
];

export const PersonalizedAssessmentView: React.FC<PersonalizedAssessmentViewProps> = ({
  lang,
  onBackToBubbles,
  isLoggedIn,
  childrenProfiles,
  guestProfile,
  guestSessionId,
  onSaveRegisteredChildAndAssessment,
  onSaveGuestSession,
  onClearGuestSession,
}) => {
  const isAr = lang === 'ar';

  const [selectedChildId, setSelectedChildId] = useState<string>('new');
  const [name, setName] = useState(guestProfile?.name || '');
  const [dobInput, setDobInput] = useState(guestProfile?.dob || '2024-06-15');
  const [sex, setSex] = useState<'male' | 'female'>(guestProfile?.sex || 'female');
  const [weightInput, setWeightInput] = useState(
    guestProfile?.weightKg ? String(guestProfile.weightKg) : ''
  );
  const [heightInput, setHeightInput] = useState(
    guestProfile?.heightCm ? String(guestProfile.heightCm) : ''
  );
  const [headInput, setHeadInput] = useState(
    guestProfile?.headCircumferenceCm ? String(guestProfile.headCircumferenceCm) : ''
  );
  const [isPremature, setIsPremature] = useState(guestProfile?.isPremature || false);
  const [gestationalInput, setGestationalInput] = useState(
    guestProfile?.gestationalAgeWeeks ? String(guestProfile.gestationalAgeWeeks) : '35'
  );

  // Medical Info
  const [allergies, setAllergies] = useState<string[]>(guestProfile?.medical.allergies || []);
  const [customAllergies, setCustomAllergies] = useState(guestProfile?.medical.customAllergies || '');
  const [chronicConditions, setChronicConditions] = useState<string[]>(
    guestProfile?.medical.chronicConditions || []
  );
  const [customConditions, setCustomConditions] = useState(
    guestProfile?.medical.customConditions || ''
  );
  const [medications, setMedications] = useState(guestProfile?.medical.medications || '');
  const [previousDeficiencies, setPreviousDeficiencies] = useState<string[]>(
    guestProfile?.medical.previousDeficiencies || []
  );
  const [previousGrowthIssues, setPreviousGrowthIssues] = useState(
    guestProfile?.medical.previousGrowthIssues || ''
  );
  const [feedingDifficulties, setFeedingDifficulties] = useState<string[]>(
    guestProfile?.medical.feedingDifficulties || []
  );
  const [dietaryRequirements, setDietaryRequirements] = useState<string[]>(
    guestProfile?.medical.dietaryRequirements || []
  );

  // Eating Habits
  const [milkType, setMilkType] = useState<ChildProfile['habits']['milkType']>(
    guestProfile?.habits.milkType || 'mixed'
  );
  const [feedingPattern, setFeedingPattern] = useState<ChildProfile['habits']['feedingPattern']>(
    guestProfile?.habits.feedingPattern || 'responsive'
  );
  const [mealsPerDayInput, setMealsPerDayInput] = useState(
    guestProfile?.habits.mealsPerDay ? String(guestProfile.habits.mealsPerDay) : '3'
  );
  const [regularFoods, setRegularFoods] = useState(guestProfile?.habits.regularFoods || '');
  const [favoriteFoods, setFavoriteFoods] = useState(guestProfile?.habits.favoriteFoods || '');
  const [dislikedFoods, setDislikedFoods] = useState(guestProfile?.habits.dislikedFoods || '');
  const [waterIntakeInput, setWaterIntakeInput] = useState(
    guestProfile?.habits.waterIntakeMl ? String(guestProfile.habits.waterIntakeMl) : '350'
  );
  const [appetiteLevel, setAppetiteLevel] = useState<ChildProfile['habits']['appetiteLevel']>(
    guestProfile?.habits.appetiteLevel || 'moderate'
  );
  const [mealRoutine, setMealRoutine] = useState(guestProfile?.habits.mealRoutine || '');
  const [parentConcerns, setParentConcerns] = useState(guestProfile?.habits.parentConcerns || '');

  const [report, setReport] = useState<PersonalizedReport | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [pdfDownloading, setPdfDownloading] = useState(false);

  // Load saved child profile when selected
  useEffect(() => {
    if (selectedChildId === 'new') return;
    const found = childrenProfiles.find((c) => c.id === selectedChildId);
    if (!found) return;
    setName(found.name);
    setDobInput(found.dob);
    setSex(found.sex);
    setWeightInput(found.weightKg ? String(found.weightKg) : '');
    setHeightInput(found.heightCm ? String(found.heightCm) : '');
    setHeadInput(found.headCircumferenceCm ? String(found.headCircumferenceCm) : '');
    setIsPremature(found.isPremature);
    setGestationalInput(found.gestationalAgeWeeks ? String(found.gestationalAgeWeeks) : '35');
    setAllergies(found.medical.allergies || []);
    setCustomAllergies(found.medical.customAllergies || '');
    setChronicConditions(found.medical.chronicConditions || []);
    setCustomConditions(found.medical.customConditions || '');
    setMedications(found.medical.medications || '');
    setPreviousDeficiencies(found.medical.previousDeficiencies || []);
    setPreviousGrowthIssues(found.medical.previousGrowthIssues || '');
    setFeedingDifficulties(found.medical.feedingDifficulties || []);
    setDietaryRequirements(found.medical.dietaryRequirements || []);
    setMilkType(found.habits.milkType || 'mixed');
    setFeedingPattern(found.habits.feedingPattern || 'responsive');
    setMealsPerDayInput(String(found.habits.mealsPerDay || 3));
    setRegularFoods(found.habits.regularFoods || '');
    setFavoriteFoods(found.habits.favoriteFoods || '');
    setDislikedFoods(found.habits.dislikedFoods || '');
    setWaterIntakeInput(String(found.habits.waterIntakeMl || 350));
    setAppetiteLevel(found.habits.appetiteLevel || 'moderate');
    setMealRoutine(found.habits.mealRoutine || '');
    setParentConcerns(found.habits.parentConcerns || '');
  }, [selectedChildId, childrenProfiles]);

  const parsedGestational = isPremature ? parseLocalizedInt(gestationalInput) : null;
  const computedAge = useMemo(
    () => calculateExactAge(dobInput, isPremature, parsedGestational),
    [dobInput, isPremature, parsedGestational]
  );

  const toggleItem = (list: string[], setList: (v: string[]) => void, id: string) => {
    setList(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!name.trim()) {
      setFormError(isAr ? 'يرجى إدخال اسم الطفل أو لقبه.' : 'Please enter the child’s name or nickname.');
      return;
    }
    const parsedDob = parseLocalizedDate(dobInput);
    if (!parsedDob || !computedAge) {
      setFormError(
        isAr
          ? 'يرجى إدخال تاريخ ميلاد صحيح (مثال: 2024-06-15 أو ٢٠٢٤-٠٦-١٥).'
          : 'Please enter a valid date of birth (YYYY-MM-DD or DD/MM/YYYY).'
      );
      return;
    }
    if (computedAge.totalMonths > 78) {
      setFormError(
        isAr
          ? 'منصة غِراس مصممة للأطفال من الولادة حتى ٦ سنوات.'
          : 'GHIRAS assessment guidance is designed for children from birth to 6 years.'
      );
      return;
    }

    const weightKg = parseLocalizedFloat(weightInput);
    const heightCm = parseLocalizedFloat(heightInput);
    const headCm = parseLocalizedFloat(headInput);
    const mealsPerDay = parseLocalizedInt(mealsPerDayInput) ?? 3;
    const waterMl = parseLocalizedInt(waterIntakeInput) ?? 0;

    if (weightInput.trim() && (weightKg === null || weightKg <= 0 || weightKg > 60)) {
      setFormError(isAr ? 'يرجى إدخال وزن منطقي بالكيلوغرام.' : 'Please enter a valid weight in kg.');
      return;
    }
    if (heightInput.trim() && (heightCm === null || heightCm < 30 || heightCm > 150)) {
      setFormError(isAr ? 'يرجى إدخال طول منطقي بالسنتيمتر.' : 'Please enter a valid height/length in cm.');
      return;
    }

    const profile: ChildProfile = {
      id: selectedChildId !== 'new' ? selectedChildId : undefined,
      name: name.trim(),
      dob: parsedDob,
      sex,
      weightKg,
      heightCm,
      headCircumferenceCm: headCm,
      isPremature,
      gestationalAgeWeeks: parsedGestational,
      medical: {
        allergies,
        customAllergies,
        chronicConditions,
        customConditions,
        medications,
        previousDeficiencies,
        previousGrowthIssues,
        feedingDifficulties,
        dietaryRequirements,
      },
      habits: {
        milkType,
        feedingPattern,
        mealsPerDay,
        regularFoods,
        favoriteFoods,
        dislikedFoods,
        waterIntakeMl: waterMl,
        appetiteLevel,
        mealRoutine,
        parentConcerns,
      },
    };

    const generated = generatePersonalizedReport(profile, lang);
    setSaving(true);
    try {
      if (isLoggedIn) {
        await onSaveRegisteredChildAndAssessment(
          profile,
          generated,
          selectedChildId !== 'new' ? selectedChildId : undefined
        );
      } else {
        await onSaveGuestSession(profile, generated);
      }
      setReport(generated);
    } catch (err: unknown) {
      setFormError(err instanceof Error ? err.message : 'Unable to save assessment.');
    } finally {
      setSaving(false);
    }
  };

  const handleDownloadPdf = async () => {
    if (!report) return;
    setPdfDownloading(true);
    try {
      await downloadPersonalizedReportPdf(report, lang);
    } finally {
      setPdfDownloading(false);
    }
  };

  return (
    <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <button
        type="button"
        onClick={onBackToBubbles}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#cde0b8] bg-[#eef6e6] hover:bg-[#e2efd6] text-[#154c33] text-sm font-bold mb-6 transition-colors cursor-pointer"
      >
        {isAr ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
        <span>{isAr ? 'العودة إلى الفقاعات الخمس' : 'Back to the Five Bubbles'}</span>
      </button>

      {/* Header + Guest / Account Mode Banner */}
      <div className="mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-[#f48c25] mb-1">
            {isAr ? 'تحليل فردي ذكي ومخصص' : 'Intelligent Individualized Nutrition Engine'}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#154c33]">
            {isAr ? 'تحليل تغذية طفلي' : 'My Child’s Nutrition'}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-[#3e5c4c]">
            {isAr
              ? 'يدعم الأرقام العربية (٠١٢٣) والإنجليزية (0123)، ويُحلل العمر، النمو، الحساسية، الأدوية، وعادات الأكل.'
              : 'Supports both Arabic-Indic (٠١٢٣) and Western (0123) digits, analyzing exact age, growth, allergies, conditions, and habits.'}
          </p>
        </div>

        <div className="bg-white border border-[#e2dfd0] rounded-2xl px-4 py-3 text-xs sm:text-sm max-w-md">
          {isLoggedIn ? (
            <div className="flex items-center gap-2 text-[#154c33] font-semibold">
              <Lock className="w-4 h-4 text-[#5d8736] shrink-0" />
              <span>
                {isAr
                  ? 'حساب أسرة مسجل: تُحفظ بيانات طفلك وتقاريره بشكل خاص وآمن.'
                  : 'Registered Parent Account: Profiles & assessments save privately to your family dashboard.'}
              </span>
            </div>
          ) : (
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-[#154c33] font-semibold">
                <Lock className="w-4 h-4 text-[#f48c25] shrink-0" />
                <span>
                  {isAr
                    ? 'جلسة ضيف مؤقتة: لا تُحفظ البيانات بشكل دائم وتُحذف من الذاكرة خلال ٣٠ دقيقة أو عند الإنهاء.'
                    : 'Temporary Guest Session: Not permanently saved; cleared from server memory after 30 min or on demand.'}
                </span>
              </div>
              {guestSessionId && (
                <button
                  type="button"
                  onClick={() => {
                    onClearGuestSession();
                    setReport(null);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#b91c1c] hover:underline cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{isAr ? 'مسح بيانات جلسة الضيف الآن' : 'Clear Guest Session Now'}</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Existing Saved Child Picker for Logged-In Users */}
      {isLoggedIn && childrenProfiles.length > 0 && (
        <div className="bg-[#eef6e6] rounded-2xl p-4 border border-[#cde0b8] mb-6 flex flex-wrap items-center gap-3">
          <span className="text-sm font-bold text-[#154c33]">
            {isAr ? 'اختيار ملف طفل محفوظ أو إنشاء جديد:' : 'Load saved child or create new:'}
          </span>
          <select
            value={selectedChildId}
            onChange={(e) => setSelectedChildId(e.target.value)}
            className="px-3.5 py-2 rounded-xl bg-white border border-[#cde0b8] text-sm font-semibold text-[#154c33]"
          >
            <option value="new">{isAr ? '+ إضافة ملف طفل جديد' : '+ New Child Profile'}</option>
            {childrenProfiles.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.dob})
              </option>
            ))}
          </select>
        </div>
      )}

      {/* ASSESSMENT FORM */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Section A: Basic Child Information */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#e5e2d3] shadow-sm">
          <h2 className="font-display text-xl font-bold text-[#154c33] mb-4">
            {isAr ? 'أ. المعلومات الأساسية والقياسات' : 'A. Basic Child Information & Measurements'}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#385747] mb-1.5">
                {isAr ? 'اسم الطفل أو لقبه *' : 'Child Name / Nickname *'}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={isAr ? 'مثال: سارة' : 'e.g., Layla'}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6d2c0] bg-[#fbfaf4] text-sm text-[#154c33]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#385747] mb-1.5">
                {isAr ? 'تاريخ الميلاد (يدعم ٠١٢٣ أو 0123) *' : 'Date of Birth (YYYY-MM-DD or DD/MM/YYYY) *'}
              </label>
              <input
                type="text"
                required
                value={dobInput}
                onChange={(e) => setDobInput(e.target.value)}
                placeholder="2024-06-15 / ٢٠٢٤-٠٦-١٥"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6d2c0] bg-[#fbfaf4] text-sm text-[#154c33] tabular-nums"
              />
              {computedAge && (
                <p className="mt-1 text-xs font-bold text-[#5d8736] tabular-nums">
                  {isAr
                    ? `العمر المحسوب: ${formatNum(computedAge.years, lang)} سنة، ${formatNum(computedAge.months, lang)} شهر، ${formatNum(computedAge.days, lang)} يوم`
                    : `Calculated age: ${computedAge.years}y ${computedAge.months}m ${computedAge.days}d (${computedAge.totalMonths}m)`}
                  {computedAge.isUsingCorrectedAge && computedAge.correctedMonths !== null && (
                    <span className="block text-[#f48c25]">
                      {isAr
                        ? `العمر المصحح للخداجة: ${formatNum(computedAge.correctedMonths, lang)} شهراً`
                        : `Corrected age for prematurity: ${computedAge.correctedMonths} months`}
                    </span>
                  )}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-[#385747] mb-1.5">
                {isAr ? 'الجنس *' : 'Sex *'}
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSex('female')}
                  className={`py-2.5 rounded-xl border text-sm font-bold cursor-pointer ${
                    sex === 'female'
                      ? 'bg-[#154c33] text-white border-[#154c33]'
                      : 'bg-[#fbfaf4] text-[#154c33] border-[#d6d2c0]'
                  }`}
                >
                  {isAr ? 'أنثى' : 'Girl'}
                </button>
                <button
                  type="button"
                  onClick={() => setSex('male')}
                  className={`py-2.5 rounded-xl border text-sm font-bold cursor-pointer ${
                    sex === 'male'
                      ? 'bg-[#154c33] text-white border-[#154c33]'
                      : 'bg-[#fbfaf4] text-[#154c33] border-[#d6d2c0]'
                  }`}
                >
                  {isAr ? 'ذكر' : 'Boy'}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#385747] mb-1.5">
                {isAr ? 'الوزن الحالي (كغ)' : 'Current Weight (kg)'}
              </label>
              <input
                type="text"
                value={weightInput}
                onChange={(e) => setWeightInput(e.target.value)}
                placeholder={isAr ? 'مثال: ١٠.٥ أو 10.5' : 'e.g., 10.5'}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6d2c0] bg-[#fbfaf4] text-sm text-[#154c33] tabular-nums"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#385747] mb-1.5">
                {isAr ? 'الطول الحالي (سم)' : 'Current Height / Length (cm)'}
              </label>
              <input
                type="text"
                value={heightInput}
                onChange={(e) => setHeightInput(e.target.value)}
                placeholder={isAr ? 'مثال: ٧٨ أو 78' : 'e.g., 78'}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6d2c0] bg-[#fbfaf4] text-sm text-[#154c33] tabular-nums"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#385747] mb-1.5">
                {isAr ? 'محيط الرأس (سم - لعمر ≤ ٣ سنوات)' : 'Head Circumference (cm, ≤ 3y)'}
              </label>
              <input
                type="text"
                value={headInput}
                onChange={(e) => setHeadInput(e.target.value)}
                placeholder={isAr ? 'مثال: ٤٥ أو 45' : 'e.g., 45'}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6d2c0] bg-[#fbfaf4] text-sm text-[#154c33] tabular-nums"
              />
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-[#f0ede2] flex flex-wrap items-center gap-4">
            <label className="inline-flex items-center gap-2 text-sm font-bold text-[#154c33] cursor-pointer">
              <input
                type="checkbox"
                checked={isPremature}
                onChange={(e) => setIsPremature(e.target.checked)}
                className="w-4 h-4 accent-[#5d8736]"
              />
              <span>{isAr ? 'ولادة مبكرة (خداجة < ٣٧ أسبوعاً)' : 'Born Premature (< 37 weeks gestation)'}</span>
            </label>

            {isPremature && (
              <div className="flex items-center gap-2">
                <label className="text-xs font-bold text-[#385747]">
                  {isAr ? 'العمر الحملي عند الولادة (أسابيع):' : 'Gestational age (weeks):'}
                </label>
                <input
                  type="text"
                  value={gestationalInput}
                  onChange={(e) => setGestationalInput(e.target.value)}
                  className="w-20 px-3 py-1.5 rounded-xl border border-[#d6d2c0] bg-[#fbfaf4] text-sm text-[#154c33] tabular-nums"
                />
              </div>
            )}
          </div>
        </div>

        {/* Section B: Medical Information */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#e5e2d3] shadow-sm space-y-5">
          <h2 className="font-display text-xl font-bold text-[#154c33]">
            {isAr ? 'ب. المعلومات الطبية والحساسية' : 'B. Medical Information & Food Allergies'}
          </h2>

          <div>
            <label className="block text-xs font-bold text-[#385747] mb-2">
              {isAr ? 'الحساسية الغذائية المسجلة:' : 'Recorded Food Allergies:'}
            </label>
            <div className="flex flex-wrap gap-2">
              {ALLERGY_OPTIONS.map((opt) => {
                const active = allergies.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => toggleItem(allergies, setAllergies, opt.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#9a3412] text-white border-[#9a3412]'
                        : 'bg-[#fbfaf4] text-[#154c33] border-[#dcd8c8] hover:border-[#5d8736]'
                    }`}
                  >
                    {isAr ? opt.ar : opt.en}
                  </button>
                );
              })}
            </div>
            <input
              type="text"
              value={customAllergies}
              onChange={(e) => setCustomAllergies(e.target.value)}
              placeholder={isAr ? 'حساسيات أخرى (إن وجدت)...' : 'Other food allergies (if any)...'}
              className="mt-2.5 w-full px-3.5 py-2.5 rounded-xl border border-[#d6d2c0] bg-[#fbfaf4] text-sm text-[#154c33]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-[#385747] mb-2">
                {isAr ? 'الحالات الصحية أو المزمنة:' : 'Chronic Diseases / Medical Conditions:'}
              </label>
              <div className="flex flex-wrap gap-2 mb-2">
                {CONDITION_OPTIONS.map((opt) => {
                  const active = chronicConditions.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => toggleItem(chronicConditions, setChronicConditions, opt.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                        active
                          ? 'bg-[#154c33] text-white border-[#154c33]'
                          : 'bg-[#fbfaf4] text-[#154c33] border-[#dcd8c8]'
                      }`}
                    >
                      {isAr ? opt.ar : opt.en}
                    </button>
                  );
                })}
              </div>
              <input
                type="text"
                value={customConditions}
                onChange={(e) => setCustomConditions(e.target.value)}
                placeholder={isAr ? 'حالات أخرى...' : 'Other medical conditions...'}
                className="w-full px-3.5 py-2 rounded-xl border border-[#d6d2c0] bg-[#fbfaf4] text-sm"
              />
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#385747] mb-1">
                  {isAr ? 'الأدوية أو المكملات المنتظمة:' : 'Regular Medications / Supplements:'}
                </label>
                <input
                  type="text"
                  value={medications}
                  onChange={(e) => setMedications(e.target.value)}
                  placeholder={isAr ? 'مثال: قطرات حديد، فيتامين د، أوميبرازول' : 'e.g., Iron drops, Vitamin D, PPI'}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#d6d2c0] bg-[#fbfaf4] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#385747] mb-1">
                  {isAr ? 'مشكلات نمو سابقة:' : 'Previous Growth Problems:'}
                </label>
                <input
                  type="text"
                  value={previousGrowthIssues}
                  onChange={(e) => setPreviousGrowthIssues(e.target.value)}
                  placeholder={isAr ? 'مثال: بطء زيادة الوزن' : 'e.g., Slow weight gain'}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#d6d2c0] bg-[#fbfaf4] text-sm"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div>
              <label className="block text-xs font-bold text-[#385747] mb-2">
                {isAr ? 'نقص مغذيات سابق:' : 'Previous Deficiencies:'}
              </label>
              <div className="flex flex-wrap gap-1.5">
                {DEFICIENCY_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => toggleItem(previousDeficiencies, setPreviousDeficiencies, opt.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                      previousDeficiencies.includes(opt.id)
                        ? 'bg-[#f48c25] text-white border-[#f48c25]'
                        : 'bg-[#fbfaf4] text-[#154c33] border-[#dcd8c8]'
                    }`}
                  >
                    {isAr ? opt.ar : opt.en}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#385747] mb-2">
                {isAr ? 'صعوبات التغذية:' : 'Feeding Difficulties:'}
              </label>
              <div className="flex flex-wrap gap-1.5">
                {DIFFICULTY_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => toggleItem(feedingDifficulties, setFeedingDifficulties, opt.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                      feedingDifficulties.includes(opt.id)
                        ? 'bg-[#154c33] text-white border-[#154c33]'
                        : 'bg-[#fbfaf4] text-[#154c33] border-[#dcd8c8]'
                    }`}
                  >
                    {isAr ? opt.ar : opt.en}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#385747] mb-2">
                {isAr ? 'متطلبات غذائية خاصة:' : 'Special Dietary Requirements:'}
              </label>
              <div className="flex flex-wrap gap-1.5">
                {DIETARY_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => toggleItem(dietaryRequirements, setDietaryRequirements, opt.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                      dietaryRequirements.includes(opt.id)
                        ? 'bg-[#5d8736] text-white border-[#5d8736]'
                        : 'bg-[#fbfaf4] text-[#154c33] border-[#dcd8c8]'
                    }`}
                  >
                    {isAr ? opt.ar : opt.en}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Section C & D: Eating Habits & Parent Concerns */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#e5e2d3] shadow-sm space-y-5">
          <h2 className="font-display text-xl font-bold text-[#154c33]">
            {isAr ? 'ج. العادات الغذائية وملاحظات الأهل' : 'C. Eating Habits & Additional Parent Concerns'}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#385747] mb-1.5">
                {isAr ? 'نوع الحليب / الرضاعة:' : 'Milk / Breastfeeding Type:'}
              </label>
              <select
                value={milkType}
                onChange={(e) => setMilkType(e.target.value as ChildProfile['habits']['milkType'])}
                className="w-full px-3 py-2.5 rounded-xl border border-[#d6d2c0] bg-[#fbfaf4] text-sm text-[#154c33]"
              >
                <option value="exclusive_breastfeeding">{isAr ? 'رضاعة طبيعية حصرية' : 'Exclusive Breastfeeding'}</option>
                <option value="mixed">{isAr ? 'رضاعة مختلطة' : 'Mixed Feeding'}</option>
                <option value="formula">{isAr ? 'حليب صناعي' : 'Infant Formula'}</option>
                <option value="whole_milk">{isAr ? 'حليب كامل/قليل الدسم (> ١ سنة)' : 'Cow’s Milk (> 1y)'}</option>
                <option value="fortified_plant">{isAr ? 'حليب نباتي مدعم' : 'Fortified Plant Milk'}</option>
                <option value="none">{isAr ? 'لا يتناول حليباً' : 'None'}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#385747] mb-1.5">
                {isAr ? 'نمط التغذية:' : 'Feeding Pattern:'}
              </label>
              <select
                value={feedingPattern}
                onChange={(e) =>
                  setFeedingPattern(e.target.value as ChildProfile['habits']['feedingPattern'])
                }
                className="w-full px-3 py-2.5 rounded-xl border border-[#d6d2c0] bg-[#fbfaf4] text-sm text-[#154c33]"
              >
                <option value="responsive">{isAr ? 'استجابية منتظمة' : 'Responsive & Structured'}</option>
                <option value="scheduled">{isAr ? 'مواعيد ثابتة' : 'Fixed Schedule'}</option>
                <option value="grazing">{isAr ? 'نقر متقطع طوال اليوم' : 'Frequent Grazing'}</option>
                <option value="forced_or_distracted">{isAr ? 'بمشتتات / إلحاح' : 'Distracted / Pressured'}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#385747] mb-1.5">
                {isAr ? 'عدد الوجبات يومياً:' : 'Meals per Day:'}
              </label>
              <input
                type="text"
                value={mealsPerDayInput}
                onChange={(e) => setMealsPerDayInput(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6d2c0] bg-[#fbfaf4] text-sm tabular-nums"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#385747] mb-1.5">
                {isAr ? 'شرب الماء اليومي (مل):' : 'Daily Water Intake (mL):'}
              </label>
              <input
                type="text"
                value={waterIntakeInput}
                onChange={(e) => setWaterIntakeInput(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6d2c0] bg-[#fbfaf4] text-sm tabular-nums"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#385747] mb-1.5">
                {isAr ? 'مستوى الشهية:' : 'Appetite Level:'}
              </label>
              <select
                value={appetiteLevel}
                onChange={(e) =>
                  setAppetiteLevel(e.target.value as ChildProfile['habits']['appetiteLevel'])
                }
                className="w-full px-3 py-2.5 rounded-xl border border-[#d6d2c0] bg-[#fbfaf4] text-sm"
              >
                <option value="strong">{isAr ? 'قوية' : 'Strong'}</option>
                <option value="moderate">{isAr ? 'متوسطة' : 'Moderate'}</option>
                <option value="variable">{isAr ? 'متقلبة' : 'Variable'}</option>
                <option value="low">{isAr ? 'ضعيفة' : 'Low'}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#385747] mb-1.5">
                {isAr ? 'الأطعمة المفضلة:' : 'Favorite Foods:'}
              </label>
              <input
                type="text"
                value={favoriteFoods}
                onChange={(e) => setFavoriteFoods(e.target.value)}
                placeholder={isAr ? 'مثال: موز، زبادي، أرز' : 'e.g., banana, oats, rice'}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6d2c0] bg-[#fbfaf4] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#385747] mb-1.5">
                {isAr ? 'أطعمة يرفضها الطفل (لإيجاد بدائل):' : 'Disliked Foods (for alternatives):'}
              </label>
              <input
                type="text"
                value={dislikedFoods}
                onChange={(e) => setDislikedFoods(e.target.value)}
                placeholder={isAr ? 'مثال: بيض، سبانخ، حليب' : 'e.g., eggs, spinach, milk'}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6d2c0] bg-[#fbfaf4] text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#385747] mb-1.5">
                {isAr ? 'الأطعمة المعتادة وروتين اليوم:' : 'Regular Foods & Daily Meal Routine:'}
              </label>
              <textarea
                rows={2}
                value={`${regularFoods}${mealRoutine ? ` | ${mealRoutine}` : ''}`}
                onChange={(e) => {
                  setRegularFoods(e.target.value);
                  setMealRoutine('');
                }}
                placeholder={
                  isAr
                    ? 'صفي ما يتناوله الطفل عادةً في الإفطار والغداء والعشاء...'
                    : 'Briefly describe typical breakfast, lunch, dinner, and snack routine...'
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6d2c0] bg-[#fbfaf4] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#385747] mb-1.5">
                {isAr ? 'مخاوف أو أسئلة إضافية للوالدين:' : 'Additional Parent Concerns:'}
              </label>
              <textarea
                rows={2}
                value={parentConcerns}
                onChange={(e) => setParentConcerns(e.target.value)}
                placeholder={
                  isAr
                    ? 'اكتبي أي مخاوف تغذوية إضافية لديك...'
                    : 'Describe any specific nutritional concerns or questions...'
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6d2c0] bg-[#fbfaf4] text-sm"
              />
            </div>
          </div>
        </div>

        {formError && (
          <div className="bg-[#fef2f2] border border-[#fecaca] rounded-2xl p-4 text-sm font-semibold text-[#991b1b] flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{formError}</span>
          </div>
        )}

        <div className="flex justify-center">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-[#5d8736] hover:bg-[#4c712b] text-white font-display text-lg font-bold shadow-md cursor-pointer transition-all"
          >
            <Sparkles className="w-5 h-5" />
            <span>
              {saving
                ? isAr
                  ? 'جاري تحليل البيانات...'
                  : 'Analyzing Profile...'
                : isAr
                ? 'إنشاء التقرير الغذائي الشخصي'
                : 'Generate Personalized Nutrition Report'}
            </span>
          </button>
        </div>
      </form>

      {/* GENERATED COMPREHENSIVE PERSONALIZED REPORT */}
      {report && (
        <div className="mt-12 bg-white rounded-3xl p-6 sm:p-10 border-2 border-[#b7d19b] shadow-lg space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#e5e2d3]">
            <div>
              <span className="text-xs font-bold text-[#5d8736]">
                {isAr ? 'تقرير شخصي شامل · جاهز للتحميل بصيغة PDF' : 'Comprehensive Personalized Report'}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#154c33] mt-1">
                {isAr
                  ? `التقرير الغذائي لـ ${report.childName}`
                  : `Nutrition & Growth Report for ${report.childName}`}
              </h2>
              <p className="text-sm text-[#436050] mt-1">{report.profileSummary}</p>
            </div>

            {/* PDF Download ONLY for Comprehensive Personalized Report */}
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={pdfDownloading}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#154c33] hover:bg-[#1f6343] text-white text-sm font-bold cursor-pointer shrink-0 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>
                {pdfDownloading
                  ? isAr
                    ? 'جاري تجهيز الملف...'
                    : 'Preparing PDF...'
                  : isAr
                  ? 'تحميل التقرير الشامل (PDF)'
                  : 'Download Full Report (PDF)'}
              </span>
            </button>
          </div>

          {/* WHO Growth Screening Indicators */}
          {report.growthIndicators.length > 0 && (
            <div>
              <h3 className="font-display text-xl font-bold text-[#154c33] mb-1">
                {isAr
                  ? 'مؤشرات فحص النمو (معايير منظمة الصحة العالمية)'
                  : 'WHO Child Growth Screening Indicators'}
              </h3>
              <p className="text-xs text-[#5b7566] mb-4">
                {isAr
                  ? 'ملاحظة: هذه المؤشرات للفحص والمراقبة الأولية فقط وليست تشخيصاً طبياً لسوء التغذية أو أي مرض.'
                  : 'Note: Growth indicators represent screening & monitoring guidance — not a clinical diagnosis.'}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {report.growthIndicators.map((ind) => (
                  <div
                    key={ind.indicator}
                    className={`rounded-2xl p-4 border ${
                      ind.band === 'typical'
                        ? 'bg-[#f4f8ee] border-[#cde0b8]'
                        : 'bg-[#fff7ed] border-[#fed7aa]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-sm font-bold text-[#154c33]">
                        {isAr ? ind.labelAr : ind.labelEn}
                      </span>
                      <span className="text-sm font-bold tabular-nums text-[#5d8736]">
                        {ind.valueLabel} (Z: {ind.zScore >= 0 ? '+' : ''}
                        {formatNum(ind.zScore, lang)})
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#355242]">
                      {isAr ? ind.interpretationAr : ind.interpretationEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Priorities & Recommended Foods */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[#fbfaf4] rounded-2xl p-5 border border-[#e7e4d6]">
              <h3 className="font-display text-lg font-bold text-[#154c33] mb-3 flex items-center gap-2">
                <ClipboardList className="w-5 h-5 text-[#5d8736]" />
                <span>{isAr ? 'الأولويات التغذوية الفردية' : 'Individual Nutritional Priorities'}</span>
              </h3>
              <ul className="space-y-2 text-sm text-[#2d4a3a]">
                {report.nutritionalPriorities.map((p, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#5d8736] shrink-0 mt-0.5" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#fbfaf4] rounded-2xl p-5 border border-[#e7e4d6] space-y-3">
              <h3 className="font-display text-lg font-bold text-[#154c33]">
                {isAr ? 'أطعمة مخصصة موصى بها (آمنة للحساسية)' : 'Personalized Allergy-Safe Food Picks'}
              </h3>
              {report.recommendedFoods.map((grp, i) => (
                <div key={i}>
                  <div className="text-xs font-bold text-[#5d8736] mb-1">{grp.category}</div>
                  <ul className="text-sm text-[#2d4a3a] space-y-1">
                    {grp.items.map((item, j) => (
                      <li key={j}>• {item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Avoid vs Limit */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[#fff5f5] rounded-2xl p-5 border border-[#fecaca]">
              <h3 className="font-display text-lg font-bold text-[#991b1b] mb-3 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5" />
                <span>{isAr ? 'أطعمة يجب تجنبها تماماً' : 'Foods to Strictly Avoid'}</span>
              </h3>
              <div className="space-y-3">
                {report.foodsToAvoid.map((grp, i) => (
                  <div key={i}>
                    <div className="text-xs font-bold text-[#b91c1c] mb-1">{grp.reason}</div>
                    <ul className="text-sm text-[#7f1d1d] space-y-1">
                      {grp.items.map((item, j) => (
                        <li key={j}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#fffbeb] rounded-2xl p-5 border border-[#fde68a]">
              <h3 className="font-display text-lg font-bold text-[#92400e] mb-3">
                {isAr ? 'أطعمة يُنصح بتقليلها' : 'Foods to Limit'}
              </h3>
              <ul className="space-y-1.5 text-sm text-[#78350f]">
                {report.foodsToLimit.map((l, i) => (
                  <li key={i}>• {l}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Daily Meal Plan + Alternatives for Disliked Foods */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[#f4f8ee] rounded-2xl p-5 border border-[#dce6cd]">
              <h3 className="font-display text-lg font-bold text-[#154c33] mb-3">
                {isAr ? 'الخطة اليومية المقترحة للوجبات' : 'Suggested Daily Meal Plan'}
              </h3>
              <div className="space-y-2.5">
                {report.dailyMealPlan.map((m, i) => (
                  <div key={i} className="bg-white rounded-xl p-3 border border-[#e3ebd6]">
                    <div className="text-xs font-bold text-[#5d8736]">{m.slot}</div>
                    <div className="text-sm text-[#154c33] mt-0.5">{m.suggestion}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-[#e5e2d3] space-y-4">
              {report.dislikedAlternatives.length > 0 && (
                <div>
                  <h3 className="font-display text-lg font-bold text-[#154c33] mb-2">
                    {isAr ? 'بدائل صحية للأطعمة غير المفضلة' : 'Healthy Alternatives for Disliked Foods'}
                  </h3>
                  <div className="space-y-2">
                    {report.dislikedAlternatives.map((d, i) => (
                      <div key={i} className="text-sm bg-[#fbfaf4] p-3 rounded-xl border border-[#ece9db]">
                        <span className="font-bold text-[#f48c25]">{d.disliked}: </span>
                        <span className="text-[#2d4a3a]">{d.alternatives.join(' · ')}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h3 className="font-display text-lg font-bold text-[#0369a1] mb-1">
                  {isAr ? 'إرشاد الترطيب' : 'Hydration Guidance'}
                </h3>
                <p className="text-sm text-[#355242]">{report.hydrationGuidance}</p>
              </div>

              <div>
                <h3 className="font-display text-lg font-bold text-[#154c33] mb-1">
                  {isAr ? 'ملاحظات غذائية وتوصيات عملية' : 'Nutritional Concerns & Practical Tips'}
                </h3>
                <ul className="text-sm text-[#355242] space-y-1.5">
                  {report.nutritionalConcerns.map((c, i) => (
                    <li key={i}>• {c}</li>
                  ))}
                  {report.practicalRecommendations.map((r, i) => (
                    <li key={`r-${i}`}>• {r}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* When to Seek Professional Assessment */}
          <div className="bg-[#eff6ff] border border-[#bfdbfe] rounded-2xl p-5">
            <h3 className="font-display text-lg font-bold text-[#1e3a8a] mb-2">
              {isAr ? 'متى يجب طلب تقييم طبي متخصص؟' : 'When to Seek Professional Assessment'}
            </h3>
            <ul className="space-y-1.5 text-sm text-[#1e40af]">
              {report.whenToSeekAssessment.map((w, i) => (
                <li key={i}>• {w}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};
