import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, Search } from 'lucide-react';
import { EDUCATION_TOPICS } from '../data/educationAndMythsData';
import { EducationTopic, Lang } from '../types';

interface HealthEducationViewProps {
  lang: Lang;
  onBackToBubbles: () => void;
}

export const HealthEducationView: React.FC<HealthEducationViewProps> = ({
  lang,
  onBackToBubbles,
}) => {
  const isAr = lang === 'ar';
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState<'all' | EducationTopic['category']>('all');
  const [selectedTopicId, setSelectedTopicId] = useState<string>(EDUCATION_TOPICS[0].id);

  const categories: { id: 'all' | EducationTopic['category']; en: string; ar: string }[] = [
    { id: 'all', en: 'All Topics', ar: 'جميع المواضيع' },
    { id: 'breastfeeding', en: 'Breastfeeding', ar: 'الرضاعة الطبيعية' },
    { id: 'complementary', en: 'First Foods', ar: 'الطعام التكميلي' },
    { id: 'nutrients', en: 'Key Nutrients', ar: 'العناصر الغذائية' },
    { id: 'habits', en: 'Eating Habits', ar: 'عادات الأكل' },
    { id: 'safety', en: 'Safety & Signs', ar: 'السلامة والمؤشرات' },
  ];

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return EDUCATION_TOPICS.filter((topic) => {
      if (category !== 'all' && topic.category !== category) return false;
      if (!q) return true;
      const haystack = [
        topic.title.en,
        topic.title.ar,
        topic.summary.en,
        topic.summary.ar,
        topic.explanation.en,
        topic.explanation.ar,
        ...topic.practicalTips.en,
        ...topic.practicalTips.ar,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [searchQuery, category]);

  const activeTopic =
    filtered.find((t) => t.id === selectedTopicId) || filtered[0] || EDUCATION_TOPICS[0];

  return (
    <div className="max-w-[1260px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <button
        type="button"
        onClick={onBackToBubbles}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#cde0b8] bg-[#eef6e6] hover:bg-[#e2efd6] text-[#154c33] text-sm font-bold mb-6 transition-colors cursor-pointer"
      >
        {isAr ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
        <span>{isAr ? 'العودة إلى الفقاعات الخمس' : 'Back to the Five Bubbles'}</span>
      </button>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-sm font-bold text-[#0284c7] mb-1">
            {isAr ? 'مكتبة الأسرة التثقيفية' : 'Parent & Caregiver Library'}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#154c33]">
            {isAr ? 'التثقيف الصحي لتغذية الطفل' : 'Health Education'}
          </h1>
          <p className="mt-1.5 text-[#3e5c4c] text-base">
            {isAr
              ? '١٥ موضوعاً علمياً مبسطاً ونصائح عملية تدعم صحة طفلك من الولادة حتى ست سنوات.'
              : '15 clear, practical, evidence-based topics tailored for parents and caregivers.'}
          </p>
        </div>

        {/* Educational Content Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-[#5d8736] absolute top-1/2 -translate-y-1/2 start-3.5" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isAr ? 'ابحثي في المواضيع الصحية...' : 'Search nutrition topics...'}
            className="w-full ps-10 pe-4 py-2.5 rounded-2xl border border-[#d6d2c0] bg-white text-sm text-[#154c33] focus:outline-none focus:border-[#5d8736]"
          />
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setCategory(cat.id)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
              category === cat.id
                ? 'bg-[#154c33] text-white'
                : 'bg-white border border-[#e2dfd0] text-[#355242] hover:bg-[#f2f6eb]'
            }`}
          >
            {isAr ? cat.ar : cat.en}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-3xl p-10 text-center border border-[#e5e2d3]">
          <p className="text-[#4a6556] font-semibold">
            {isAr
              ? 'لم يتم العثور على مواضيع مطابقة لبحثك. جربي كلمة أخرى.'
              : 'No educational topics matched your search. Try another keyword.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Topics List */}
          <div className="lg:col-span-5 space-y-2.5 max-h-[640px] overflow-y-auto pe-1">
            {filtered.map((topic) => {
              const isSelected = topic.id === activeTopic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setSelectedTopicId(topic.id)}
                  className={`w-full text-start p-4 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#eef6e6] border-[#5d8736] shadow-sm'
                      : 'bg-white border-[#e5e2d3] hover:border-[#b7d19b]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#5d8736] mb-1">
                    <span>{isAr ? topic.ageRange.ar : topic.ageRange.en}</span>
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-[#154c33]">
                    {isAr ? topic.title.ar : topic.title.en}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4a6556] mt-1 line-clamp-2">
                    {isAr ? topic.summary.ar : topic.summary.en}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Topic Reader */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#e5e2d3] shadow-sm">
            <div
              style={{ backgroundColor: activeTopic.accentBg }}
              className="rounded-2xl p-5 mb-6 flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/90 flex items-center justify-center shrink-0">
                <BookOpen className="w-6 h-6 text-[#154c33]" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#4a6556]">
                  {isAr ? activeTopic.ageRange.ar : activeTopic.ageRange.en}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#154c33] mt-0.5">
                  {isAr ? activeTopic.title.ar : activeTopic.title.en}
                </h2>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-[#5d8736] mb-2">
                  {isAr ? 'الشرح المبسط' : 'Simple Explanation'}
                </h3>
                <p className="text-base text-[#274233] leading-relaxed">
                  {isAr ? activeTopic.explanation.ar : activeTopic.explanation.en}
                </p>
              </div>

              <div className="bg-[#fbfaf4] rounded-2xl p-5 border border-[#ebe8da]">
                <h3 className="text-sm font-bold text-[#154c33] mb-3">
                  {isAr ? 'نصائح عملية للوالدين' : 'Practical Tips for Parents'}
                </h3>
                <ul className="space-y-2.5">
                  {(isAr ? activeTopic.practicalTips.ar : activeTopic.practicalTips.en).map(
                    (tip, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-base text-[#2d4a3a]">
                        <span className="mt-0.5 w-5 h-5 rounded-full bg-[#e2efd6] flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5 text-[#154c33]" />
                        </span>
                        <span>{tip}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>

              <p className="text-xs font-semibold text-[#5b7566] pt-2 border-t border-[#f0ede2]">
                {isAr ? activeTopic.evidenceNote.ar : activeTopic.evidenceNote.en}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
