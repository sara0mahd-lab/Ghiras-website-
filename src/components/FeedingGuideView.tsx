import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Baby,
  CheckCircle2,
  Droplets,
  ShieldAlert,
  Utensils,
} from 'lucide-react';
import { AGE_FEEDING_GUIDES } from '../data/feedingGuideData';
import { Lang } from '../types';

interface FeedingGuideViewProps {
  lang: Lang;
  onBackToBubbles: () => void;
}

export const FeedingGuideView: React.FC<FeedingGuideViewProps> = ({ lang, onBackToBubbles }) => {
  const isAr = lang === 'ar';
  const [selectedId, setSelectedId] = useState<string>(AGE_FEEDING_GUIDES[1].id);
  const stage = AGE_FEEDING_GUIDES.find((s) => s.id === selectedId) || AGE_FEEDING_GUIDES[0];

  const isInfantStage = stage.id === '0-6m' || stage.id === '6-8m' || stage.id === '9-11m';

  return (
    <div className="max-w-[1260px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Back to Five Bubbles */}
      <button
        type="button"
        onClick={onBackToBubbles}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#cde0b8] bg-[#eef6e6] hover:bg-[#e2efd6] text-[#154c33] text-sm font-bold mb-6 transition-colors cursor-pointer"
      >
        {isAr ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
        <span>{isAr ? 'العودة إلى الفقاعات الخمس' : 'Back to the Five Bubbles'}</span>
      </button>

      {/* Header + Photo */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
        <div className="lg:col-span-7">
          <p className="text-sm font-bold text-[#5d8736] mb-1">
            {isAr ? 'دليل WHO و AAP المعتمد' : 'WHO & AAP Evidence-Based Guide'}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#154c33]">
            {isAr ? 'دليل تغذية الطفل حسب العمر' : 'Age-Based Child Feeding Guide'}
          </h1>
          <p className="mt-2.5 text-[#3e5c4c] text-base leading-relaxed">
            {isAr
              ? 'اختاري المرحلة العمرية لطفلك لاستعراض الأطعمة المناسبة، القوام الآمن، تردد الوجبات، مصادر الحديد والكالسيوم، والوقاية من الاختناق.'
              : 'Select your child’s age stage to explore recommended foods, safe textures, meal frequency, iron & calcium sources, choking prevention, and daily meal examples.'}
          </p>

          {/* 6 Age Stage Selection Buttons */}
          <div className="mt-6 flex flex-wrap gap-2.5">
            {AGE_FEEDING_GUIDES.map((item) => {
              const active = item.id === stage.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`px-4 py-2.5 rounded-2xl text-sm font-bold transition-all cursor-pointer border whitespace-nowrap ${
                    active
                      ? 'bg-[#154c33] text-white border-[#154c33] shadow-sm'
                      : 'bg-white text-[#154c33] border-[#dcd8c8] hover:border-[#5d8736] hover:bg-[#f4f8ee]'
                  }`}
                >
                  {isAr ? item.label.ar : item.label.en}
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="aspect-[4/3] rounded-3xl overflow-hidden border-4 border-white shadow-lg bg-[#e2efd6]">
            <img
              src={
                isInfantStage
                  ? '/src/assets/images/baby_first_foods_1796907112493.jpg'
                  : '/src/assets/images/balanced_kids_plate_1796907110782.jpg'
              }
              alt={
                isInfantStage
                  ? isAr
                    ? 'رضيع سعيد يتناول أطعمة تكميلية مهروسة'
                    : 'Happy baby enjoying mashed sweet potato and avocado first foods'
                  : isAr
                  ? 'طبق متوازن للأطفال يحتوي على خضار وفواكه وبروتين'
                  : 'Balanced colorful kids meal plate with broccoli, sweet potato, eggs, berries, and water'
              }
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Stage Banner & Priorities */}
      <div
        style={{ backgroundColor: stage.accentColor }}
        className="rounded-3xl p-6 sm:p-8 border border-[#dce4cf] mb-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <span className="text-xs font-bold text-[#5d8736]">
              {isAr ? stage.ageSub.ar : stage.ageSub.en}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#154c33]">
              {isAr ? stage.label.ar : stage.label.en}
            </h2>
          </div>
          <Baby className="w-8 h-8 text-[#154c33]" />
        </div>

        <h3 className="text-sm font-bold text-[#154c33] mb-2.5">
          {isAr ? 'الأولويات التغذوية في هذه المرحلة:' : 'Key Nutritional Priorities:'}
        </h3>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {(isAr ? stage.priorities.ar : stage.priorities.en).map((p, idx) => (
            <li key={idx} className="flex items-start gap-2.5 bg-white/80 rounded-2xl p-3.5 text-sm text-[#154c33] font-medium">
              <CheckCircle2 className="w-4 h-4 text-[#5d8736] shrink-0 mt-0.5" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Core Grid: Recommended vs Avoid vs Limit */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-3xl p-6 border border-[#e5e2d3] shadow-sm">
          <h3 className="font-display text-lg font-bold text-[#154c33] mb-3 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-[#5d8736]" />
            <span>{isAr ? 'الأطعمة الموصى بها' : 'Recommended Foods'}</span>
          </h3>
          <ul className="space-y-2 text-sm text-[#314c3d]">
            {(isAr ? stage.recommendedFoods.ar : stage.recommendedFoods.en).map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#5d8736] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-[#f5d0c5] shadow-sm">
          <h3 className="font-display text-lg font-bold text-[#9a3412] mb-3 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-[#dc2626]" />
            <span>{isAr ? 'أطعمة يجب تجنبها (غير آمنة)' : 'Foods to Avoid (Safety)'}</span>
          </h3>
          <ul className="space-y-2 text-sm text-[#57291c]">
            {(isAr ? stage.foodsToAvoid.ar : stage.foodsToAvoid.en).map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#dc2626] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-[#f3e1ba] shadow-sm">
          <h3 className="font-display text-lg font-bold text-[#92400e] mb-3 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-[#f48c25]" />
            <span>{isAr ? 'أطعمة يُنصح بتقليلها' : 'Foods to Limit'}</span>
          </h3>
          <ul className="space-y-2 text-sm text-[#573f1c]">
            {(isAr ? stage.foodsToLimit.ar : stage.foodsToLimit.en).map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#f48c25] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Textures, Frequency, Breastfeeding & Hydration */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-3xl p-6 border border-[#e5e2d3] space-y-4">
          <div>
            <h3 className="font-display text-lg font-bold text-[#154c33] mb-1">
              {isAr ? 'قوام الطعام المناسب' : 'Food Textures & Consistency'}
            </h3>
            <p className="text-sm text-[#3c5949] leading-relaxed">
              {isAr ? stage.textures.ar : stage.textures.en}
            </p>
          </div>
          <div className="pt-3 border-t border-[#f0ede2]">
            <h3 className="font-display text-lg font-bold text-[#154c33] mb-1">
              {isAr ? 'تردد الوجبات ونمط التغذية' : 'Meal Frequency & Feeding Pattern'}
            </h3>
            <p className="text-sm text-[#3c5949] leading-relaxed">
              {isAr ? stage.mealFrequency.ar : stage.mealFrequency.en}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-[#e5e2d3] space-y-4">
          <div>
            <h3 className="font-display text-lg font-bold text-[#154c33] mb-1">
              {isAr ? 'إرشادات الرضاعة الطبيعية والتغذية التكميلية' : 'Breastfeeding & Complementary Guidance'}
            </h3>
            <p className="text-sm text-[#3c5949] leading-relaxed">
              {isAr ? stage.breastfeedingGuidance.ar : stage.breastfeedingGuidance.en}
            </p>
          </div>
          <div className="pt-3 border-t border-[#f0ede2]">
            <h3 className="font-display text-lg font-bold text-[#0369a1] mb-1 flex items-center gap-2">
              <Droplets className="w-4 h-4" />
              <span>{isAr ? 'توصيات الترطيب والماء' : 'Hydration Recommendations'}</span>
            </h3>
            <p className="text-sm text-[#3c5949] leading-relaxed">
              {isAr ? stage.hydration.ar : stage.hydration.en}
            </p>
          </div>
        </div>
      </div>

      {/* Key Nutrients Breakdown */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#e5e2d3] mb-8">
        <h3 className="font-display text-2xl font-bold text-[#154c33] mb-5">
          {isAr ? 'العناصر الغذائية الأساسية ومصادرها' : 'Key Nutrients & Food Sources'}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div>
            <h4 className="text-sm font-bold text-[#5d8736] mb-2">
              {isAr ? 'مصادر الحديد' : 'Iron-Rich Foods'}
            </h4>
            <ul className="space-y-1.5 text-sm text-[#355242]">
              {(isAr ? stage.ironSources.ar : stage.ironSources.en).map((x, i) => (
                <li key={i}>• {x}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold text-[#0284c7] mb-2">
              {isAr ? 'الكالسيوم وفيتامين د' : 'Calcium & Vitamin D'}
            </h4>
            <ul className="space-y-1.5 text-sm text-[#355242]">
              {(isAr ? stage.calciumVitaminD.ar : stage.calciumVitaminD.en).map((x, i) => (
                <li key={i}>• {x}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold text-[#f48c25] mb-2">
              {isAr ? 'مصادر البروتين' : 'Protein Sources'}
            </h4>
            <ul className="space-y-1.5 text-sm text-[#355242]">
              {(isAr ? stage.proteinSources.ar : stage.proteinSources.en).map((x, i) => (
                <li key={i}>• {x}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold text-[#154c33] mb-2">
              {isAr ? 'الفواكه والخضار' : 'Fruits & Vegetables'}
            </h4>
            <ul className="space-y-1.5 text-sm text-[#355242]">
              {(isAr ? stage.fruitsVegetables.ar : stage.fruitsVegetables.en).map((x, i) => (
                <li key={i}>• {x}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Daily Sample Meals + Safety & Choking Prevention */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-[#f5f8f0] rounded-3xl p-6 border border-[#dce6cd]">
          <h3 className="font-display text-xl font-bold text-[#154c33] mb-4 flex items-center gap-2">
            <Utensils className="w-5 h-5 text-[#5d8736]" />
            <span>{isAr ? 'أمثلة وجبات يومية مناسبة' : 'Sample Daily Meals'}</span>
          </h3>
          <div className="space-y-3">
            {stage.sampleDailyMeals.map((m, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-4 border border-[#e3ebd6]">
                <div className="text-xs font-bold text-[#5d8736] mb-1">
                  {isAr ? m.slot.ar : m.slot.en}
                </div>
                <div className="text-sm text-[#154c33] font-medium">
                  {isAr ? m.meal.ar : m.meal.en}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-[#e5e2d3] space-y-5">
          <div>
            <h3 className="font-display text-xl font-bold text-[#154c33] mb-2">
              {isAr ? 'الوقاية من الاختناق' : 'Choking Prevention'}
            </h3>
            <ul className="space-y-1.5 text-sm text-[#355242]">
              {(isAr ? stage.chokingPrevention.ar : stage.chokingPrevention.en).map((c, i) => (
                <li key={i}>• {c}</li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-[#f0ede2]">
            <h3 className="font-display text-lg font-bold text-[#154c33] mb-2">
              {isAr ? 'سلامة الغذاء وتنبيهات هامة' : 'Food Safety & Nutritional Warnings'}
            </h3>
            <ul className="space-y-1.5 text-sm text-[#355242] mb-3">
              {(isAr ? stage.foodSafety.ar : stage.foodSafety.en).map((s, i) => (
                <li key={i}>• {s}</li>
              ))}
            </ul>
            <div className="bg-[#fff7ed] border border-[#fed7aa] rounded-2xl p-3.5 text-xs sm:text-sm text-[#9a3412] space-y-1">
              {(isAr ? stage.warnings.ar : stage.warnings.en).map((w, i) => (
                <div key={i} className="font-semibold">• {w}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
