import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  HeartPulse,
  Info,
  QrCode,
  RefreshCw,
  Smartphone,
  Stethoscope,
} from 'lucide-react';
import { AppSection, Lang, MalnutritionDataset } from '../types';
import { NURSING_ROLES, SCIENTIFIC_REFERENCES } from '../data/educationAndMythsData';
import { formatNum } from '../utils/digits';
import { FeatureHighlightIcon } from './GhirasArtwork';
import { InteractiveBubbles } from './InteractiveBubbles';

interface HomepageProps {
  lang: Lang;
  malnutritionData: MalnutritionDataset | null;
  onRefreshMalnutrition: () => void;
  malnutritionLoading: boolean;
  onNavigate: (section: AppSection) => void;
}

const FALLBACK_SITE_URL =
  'https://ais-pre-6pjqkoyx3jfdxnbcv65twc-627595873284.europe-west2.run.app';

export const HomepageSections: React.FC<HomepageProps> = ({
  lang,
  malnutritionData,
  onRefreshMalnutrition,
  malnutritionLoading,
  onNavigate,
}) => {
  const isAr = lang === 'ar';
  const [selectedNursingId, setSelectedNursingId] = useState<string>(NURSING_ROLES[0].id);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState(false);

  const websiteUrl =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : FALLBACK_SITE_URL;

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(websiteUrl, {
      width: 240,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#154c33',
        light: '#ffffff',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch((err) => {
        console.error('Failed to generate QR code:', err);
      });
    return () => {
      active = false;
    };
  }, [websiteUrl]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(websiteUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      // Clipboard API fallback ignored safely
    }
  };

  const selectedNursing =
    NURSING_ROLES.find((r) => r.id === selectedNursingId) || NURSING_ROLES[0];

  const scrollToBubbles = () => {
    const el = document.getElementById('ghiras-bubbles');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const highlights: {
    kind: 'guide' | 'personalized' | 'growth' | 'education';
    bg: string;
    titleEn: string;
    titleAr: string;
    descEn: string;
    descAr: string;
    target: AppSection;
  }[] = [
    {
      kind: 'guide',
      bg: '#e2efd6',
      titleEn: 'Healthy Food Guide',
      titleAr: 'دليل الطعام الصحي',
      descEn: 'Age-by-age foods, textures, and safety from birth to 6 years.',
      descAr: 'أطعمة وقوامات وإرشادات سلامة لكل مرحلة من الولادة حتى ٦ سنوات.',
      target: 'feeding-guide',
    },
    {
      kind: 'personalized',
      bg: '#fef3c7',
      titleEn: 'Personalized Nutrition',
      titleAr: 'تغذية مخصصة لطفلك',
      descEn: 'Allergy-safe meal plans tailored to your child’s health and habits.',
      descAr: 'خطط وجبات تراعي الحساسية والحالة الصحية وعادات الطفل.',
      target: 'assessment',
    },
    {
      kind: 'growth',
      bg: '#fce7f3',
      titleEn: 'Healthy Growth',
      titleAr: 'النمو الصحي السليم',
      descEn: 'Monitor weight, length, and BMI indicators using WHO standards.',
      descAr: 'متابعة الوزن والطول ومؤشرات النمو وفق معايير منظمة الصحة العالمية.',
      target: 'dashboard',
    },
    {
      kind: 'education',
      bg: '#e0f2fe',
      titleEn: 'Nutrition Education',
      titleAr: 'التثقيف الغذائي',
      descEn: 'Practical evidence-based articles, myths vs. facts, and smart Q&A.',
      descAr: 'محتوى علمي مبسط واختبار للخرافات ومساعد ذكي للإجابة عن أسئلتك.',
      target: 'education',
    },
  ];

  return (
    <div>
      {/* 2. HERO SECTION (Inspired by Reference Composition) */}
      <section className="relative overflow-hidden bg-[#fbfaf4] pt-5 pb-12 sm:pt-7 sm:pb-16">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6">
          {/* University Logo Strip at Top of Home Page */}
          <div className="mb-6 sm:mb-8 pb-5 border-b border-[#e7e4d6] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 sm:gap-4">
              <div className="w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-full bg-white border border-[#cde0b8] shadow-xs p-1 flex items-center justify-center shrink-0 overflow-hidden">
                <img
                  src="/assets/aistudio/FE786F7C-F812-4FEE-82AC-66A738CB84C2_81120077.jpeg"
                  alt={
                    isAr
                      ? 'شعار جامعة الزيتونة الأردنية'
                      : 'Al-Zaytoonah University of Jordan Logo'
                  }
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div>
                <p className="font-display text-base sm:text-xl font-bold text-[#154c33] leading-snug">
                  {isAr
                    ? 'جامعة الزيتونة الأردنية'
                    : 'Al-Zaytoonah University of Jordan'}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-[#5d8736]">
                  {isAr
                    ? 'Al-Zaytoonah University of Jordan'
                    : 'جامعة الزيتونة الأردنية'}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Start Side: Bold Friendly Heading, Description, CTA */}
            <div className="lg:col-span-6 space-y-5 relative z-10">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#5d8736]">
                <span>{isAr ? 'غِراس · التغذية الصحية للأطفال (٠–٦ سنوات)' : 'GHIRAS · Child Nutrition & Growth (0–6 Years)'}</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold text-[#154c33] leading-[1.15] text-balance">
                {isAr
                  ? 'نزرع الصحة، لقمة بعد لقمة'
                  : 'Growing Healthy Children, One Bite at a Time'}
              </h1>

              <p className="text-base sm:text-lg text-[#385747] leading-relaxed max-w-xl">
                {isAr
                  ? 'اكتشفي إرشادات التغذية الصحية، والوجبات المناسبة، والأدوات الذكية لدعم نمو طفلك من الولادة حتى عمر ست سنوات.'
                  : 'Discover personalized nutrition guidance, healthy food choices, and practical tools to support your child’s growth from birth to six years.'}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={scrollToBubbles}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-[#5d8736] hover:bg-[#4b7029] text-white font-bold text-base shadow-md hover:shadow-lg transition-all cursor-pointer"
                >
                  <span>{isAr ? 'استكشف الآن' : 'Explore Now'}</span>
                  {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('assessment')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl border-2 border-[#cde0b8] bg-white hover:bg-[#eef6e6] text-[#154c33] font-bold text-base transition-colors cursor-pointer"
                >
                  <span>{isAr ? 'تحليل تغذية طفلي' : 'Assess My Child'}</span>
                </button>
              </div>
            </div>

            {/* End Side: High-Quality Toddler Photo + Organic Sage Backdrop + Cute Illustrations */}
            <div className="lg:col-span-6 relative flex items-center justify-center">
              {/* Soft Pastel-Green Organic Shape Behind Child */}
              <div
                aria-hidden="true"
                className="absolute inset-4 sm:inset-2 rounded-[44%_56%_58%_42%/46%_42%_58%_54%] bg-[#dff0cf] -z-0"
              />

              {/* Cute Decorative Doodles (Leaves, Star, Heart, Smiling Fruit) */}
              <svg
                aria-hidden="true"
                className="hidden sm:block absolute -top-2 right-6 w-12 h-12 text-[#f48c25] z-20"
                viewBox="0 0 48 48"
                fill="none"
              >
                <path
                  d="M24 6L28.5 16.5L40 18L31.5 25.5L33.5 37L24 31.5L14.5 37L16.5 25.5L8 18L19.5 16.5L24 6Z"
                  fill="#fbbf24"
                  stroke="#f48c25"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </svg>
              <svg
                aria-hidden="true"
                className="hidden sm:block absolute top-12 left-4 w-11 h-11 z-20"
                viewBox="0 0 48 48"
                fill="none"
              >
                <path
                  d="M24 38C24 38 10 29 10 19C10 14.5 13.5 11 18 11C20.8 11 23 12.6 24 14.5C25 12.6 27.2 11 30 11C34.5 11 38 14.5 38 19C38 29 24 38 24 38Z"
                  fill="#f9a8d4"
                  stroke="#db2777"
                  strokeWidth="1.6"
                />
              </svg>
              <svg
                aria-hidden="true"
                className="hidden sm:block absolute bottom-4 left-6 w-14 h-14 z-20"
                viewBox="0 0 56 56"
                fill="none"
              >
                <circle cx="28" cy="30" r="16" fill="#ef4444" />
                <path d="M28 14C28 14 33 8 39 11C37 16 32 17 28 14Z" fill="#5d8736" />
                <circle cx="23" cy="28" r="2" fill="#fff" />
                <circle cx="33" cy="28" r="2" fill="#fff" />
                <path d="M24 34C26 36.5 30 36.5 32 34" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
              <svg
                aria-hidden="true"
                className="hidden sm:block absolute bottom-8 right-4 w-12 h-12 z-20"
                viewBox="0 0 48 48"
                fill="none"
              >
                <path d="M12 34C12 22 22 12 36 12C36 26 26 34 12 34Z" fill="#76a646" />
                <path d="M12 34C19 27 27 19 36 12" stroke="#154c33" strokeWidth="2" strokeLinecap="round" />
              </svg>

              {/* Main Hero Toddler Photo */}
              <div className="relative z-10 w-full max-w-[540px] aspect-[4/3] rounded-[36px] overflow-hidden border-4 border-white shadow-xl bg-[#e2efd6]">
                <img
                  src="/src/assets/images/hero_toddler_meal_1796907112968.jpg"
                  alt={
                    isAr
                      ? 'طفل سعيد يبتسم أثناء تناول وجبة صحية ملونة'
                      : 'Happy smiling toddler eating a colorful healthy meal with broccoli, carrots, and berries'
                  }
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 3. FOUR FEATURE HIGHLIGHTS */}
          <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {highlights.map((item) => (
              <button
                key={item.kind}
                type="button"
                onClick={() => onNavigate(item.target)}
                className="group text-start bg-white rounded-3xl p-5 border border-[#e7e4d6] hover:border-[#b7d19b] shadow-sm hover:shadow-md transition-all cursor-pointer flex items-start gap-4"
              >
                <div
                  style={{ backgroundColor: item.bg }}
                  className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform"
                >
                  <FeatureHighlightIcon kind={item.kind} />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#154c33]">
                    {isAr ? item.titleAr : item.titleEn}
                  </h3>
                  <p className="text-sm text-[#4a6556] mt-1 leading-snug">
                    {isAr ? item.descAr : item.descEn}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. GLOBAL CHILD MALNUTRITION STATISTICS */}
      <section className="py-14 sm:py-16 bg-[#f5f2e6]/70 border-y border-[#e7e4d6]">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#154c33]">
                {isAr ? 'فهم سوء تغذية الأطفال عالمياً' : 'Understanding Child Malnutrition'}
              </h2>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-[#486555]">
                <span>{isAr ? malnutritionData?.scopeAr || 'تقديرات عالمية · الأطفال دون سن الخامسة' : malnutritionData?.scopeEn || 'Global Estimates · Children Under 5 Years'}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {isAr ? 'سنة التقرير:' : 'Reporting Year:'}{' '}
                  <strong className="text-[#154c33] tabular-nums">
                    {formatNum(malnutritionData?.reportingYear ?? 2022, lang)}
                  </strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {isAr ? 'تاريخ النشر:' : 'Publication Date:'}{' '}
                  <strong className="text-[#154c33]">
                    {isAr ? 'مايو ٢٠٢٣' : malnutritionData?.publicationDate ?? 'May 2023'}
                  </strong>
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onRefreshMalnutrition}
              disabled={malnutritionLoading}
              className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#d6d2c0] bg-white hover:bg-[#fbfaf4] text-xs sm:text-sm font-semibold text-[#154c33] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RefreshCw className={`w-4 h-4 text-[#5d8736] ${malnutritionLoading ? 'animate-spin' : ''}`} />
              <span>{isAr ? 'تحديث البيانات الرسمية' : 'Sync Latest Official Data'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(malnutritionData?.categories || []).map((cat) => {
              const radius = 38;
              const circumference = 2 * Math.PI * radius;
              const offset = circumference - (cat.percentage / 100) * circumference;

              return (
                <div
                  key={cat.id}
                  className="bg-white rounded-3xl p-6 border border-[#e7e4d6] shadow-sm flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#154c33]">
                        {isAr ? cat.titleAr : cat.titleEn}
                      </h3>
                      <p className="text-xs font-semibold text-[#5b7566] mt-0.5">
                        {isAr ? cat.subtitleAr : cat.subtitleEn}
                      </p>
                      <div className="mt-3 flex items-baseline gap-2">
                        <span
                          style={{ color: cat.color }}
                          className="font-display text-3xl sm:text-4xl font-bold tabular-nums"
                        >
                          {formatNum(cat.percentage, lang, 1)}%
                        </span>
                        <span className="text-sm font-bold text-[#4a6556] tabular-nums">
                          ({formatNum(cat.affectedMillions, lang, 1)}
                          {isAr ? ' مليون طفل' : 'M children'})
                        </span>
                      </div>
                    </div>

                    {/* Visual Ring Chart */}
                    <svg width="96" height="96" viewBox="0 0 96 96" className="shrink-0">
                      <circle
                        cx="48"
                        cy="48"
                        r={radius}
                        fill="none"
                        stroke="#eef1e8"
                        strokeWidth="10"
                      />
                      <circle
                        cx="48"
                        cy="48"
                        r={radius}
                        fill="none"
                        stroke={cat.color}
                        strokeWidth="10"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        strokeLinecap="round"
                        transform="rotate(-90 48 48)"
                      />
                      <text
                        x="48"
                        y="52"
                        textAnchor="middle"
                        className="fill-[#154c33] text-[13px] font-bold tabular-nums"
                      >
                        {formatNum(cat.percentage, lang, 1)}%
                      </text>
                    </svg>
                  </div>

                  <p className="mt-4 text-sm text-[#436050] leading-relaxed">
                    {isAr ? cat.explanationAr : cat.explanationEn}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[#f0ede2] flex items-center justify-between text-xs text-[#647d6f]">
                    <span>{isAr ? 'تقدير عالمي (دون ٥ سنوات)' : 'Global Estimate (Under 5)'}</span>
                    <span className="tabular-nums font-semibold">
                      {isAr
                        ? `بيانات ${formatNum(malnutritionData?.reportingYear ?? 2022, lang)}`
                        : `Data Year: ${malnutritionData?.reportingYear ?? 2022}`}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-4 text-xs text-[#5d7567] flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 shrink-0 text-[#5d8736]" />
            <span>
              {isAr
                ? 'المصدر: التقديرات المشتركة لسوء تغذية الأطفال (اليونيسف / منظمة الصحة العالمية / البنك الدولي – إصدار ٢٠٢٣، بيانات ٢٠٢٢).'
                : `Source: ${malnutritionData?.sourceName || 'UNICEF / WHO / World Bank Group Joint Child Malnutrition Estimates (2023 Edition)'}.`}
            </span>
          </p>
        </div>
      </section>

      {/* 5. THE ROLE OF NURSING IN CHILD NUTRITION */}
      <section className="py-14 sm:py-16 bg-[#fbfaf4]">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mb-8">
            <div className="inline-flex items-center gap-2 text-sm font-bold text-[#5d8736] mb-1.5">
              <Stethoscope className="w-4 h-4" />
              <span>{isAr ? 'الرعاية التمريضية الوقائية' : 'Evidence-Based Nursing Care'}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#154c33] text-balance">
              {isAr
                ? 'دور التمريض في تعزيز التغذية الصحية للطفل'
                : 'The Role of Nursing in Promoting Healthy Child Nutrition'}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#446151]">
              {isAr
                ? 'اضغطي على أي مسؤولية تمريضية لاستعراض دور الممرض والمهام العملية مع الأسرة والطفل.'
                : 'Click any nursing responsibility bubble below to explore practical clinical and family-education duties.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* 10 Interactive Nursing Bubbles */}
            <div className="lg:col-span-7 flex flex-wrap gap-3">
              {NURSING_ROLES.map((role) => {
                const isSelected = role.id === selectedNursing.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setSelectedNursingId(role.id)}
                    style={{
                      backgroundColor: isSelected ? '#154c33' : role.color,
                    }}
                    className={`px-4 py-3 rounded-full text-sm font-bold transition-all cursor-pointer border ${
                      isSelected
                        ? 'text-white border-[#154c33] shadow-md scale-[1.02]'
                        : 'text-[#154c33] border-[#d7decb] hover:border-[#5d8736]'
                    }`}
                  >
                    {isAr ? role.title.ar : role.title.en}
                  </button>
                );
              })}
            </div>

            {/* Active Nursing Role Detail Card */}
            <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-[#e5e2d3] shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div
                  style={{ backgroundColor: selectedNursing.color }}
                  className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
                >
                  <HeartPulse className="w-5 h-5 text-[#154c33]" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#154c33]">
                  {isAr ? selectedNursing.title.ar : selectedNursing.title.en}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-[#3b5747] leading-relaxed mb-4">
                {isAr ? selectedNursing.summary.ar : selectedNursing.summary.en}
              </p>

              <h4 className="text-xs font-bold text-[#5d8736] mb-2">
                {isAr ? 'المسؤوليات العملية:' : 'Practical Responsibilities:'}
              </h4>
              <ul className="space-y-2">
                {(isAr ? selectedNursing.responsibilities.ar : selectedNursing.responsibilities.en).map(
                  (resp, idx) => (
                    <li key={idx} className="text-sm text-[#2c4738] flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#5d8736] shrink-0" />
                      <span>{resp}</span>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FIVE LARGE INTERACTIVE CLICKABLE BUBBLES */}
      <InteractiveBubbles lang={lang} onSelectFeature={onNavigate} />

      {/* 7. SCIENTIFIC REFERENCES & SOURCES (Collected Together at Bottom of Homepage) */}
      <section
        id="scientific-references"
        className="py-12 sm:py-14 bg-[#f5f2e6] border-t border-[#e5e2d3]"
      >
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#154c33] mb-2">
            {isAr ? 'المراجع والمصادر العلمية' : 'Scientific References & Sources'}
          </h2>
          <p className="text-sm text-[#4a6556] mb-6 max-w-3xl">
            {isAr
              ? 'جميع الإرشادات التغذوية ومؤشرات النمو في غِراس مستندة إلى أحدث التوصيات الرسمية المعتمدة دولياً. المحتوى لأغراض التثقيف ومتابعة النمو ولا يُغني عن التقييم الطبي.'
              : 'All nutritional guidance and growth monitoring tools in GHIRAS are grounded in official international pediatric guidelines. Educational guidance does not replace clinical diagnosis.'}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {SCIENTIFIC_REFERENCES.map((ref, idx) => (
              <a
                key={ref.id}
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 bg-white hover:bg-[#eef6e6] border border-[#e2dfd0] rounded-2xl px-4 py-3.5 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <span className="font-display text-sm font-bold text-[#5d8736] tabular-nums mt-0.5">
                    {formatNum(idx + 1, lang)}.
                  </span>
                  <span className="text-sm font-semibold text-[#154c33] group-hover:underline">
                    {isAr ? ref.nameAr : ref.nameEn}
                  </span>
                </div>
                <ExternalLink className="w-4 h-4 text-[#5d8736] shrink-0" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 8. QR CODE SECTION AT THE END OF THE HOMEPAGE */}
      <section
        id="ghiras-qr-code"
        className="py-12 sm:py-16 bg-[#fbfaf4] border-t border-[#e5e2d3]"
      >
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl border border-[#dce6cd] shadow-sm p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-xl space-y-3 text-center md:text-start">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-[#5d8736]">
                <Smartphone className="w-4 h-4" />
                <span>{isAr ? 'وصول سريع من الجوال' : 'Quick Mobile Access'}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#154c33]">
                {isAr
                  ? 'امسحي رمز الاستجابة السريعة لزيارة غِراس'
                  : 'Scan QR Code to Open GHIRAS Anywhere'}
              </h2>
              <p className="text-sm sm:text-base text-[#446151] leading-relaxed">
                {isAr
                  ? 'وجّهي كاميرا هاتفك نحو الرمز للوصول الفوري إلى أدلة التغذية الصحية، وتقييم نمو طفلك، والمساعد الغذائي الذكي، أو شاركيه مع الممرضات والأمهات.'
                  : 'Point your phone camera at this QR code for instant access to age-by-age feeding guides, child nutrition plans, and Ask GHIRAS—or print it for clinics and family care.'}
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#eef6e6] hover:bg-[#e2efd6] border border-[#cde0b8] text-sm font-bold text-[#154c33] transition-colors cursor-pointer"
                >
                  {copiedLink ? (
                    <Check className="w-4 h-4 text-[#5d8736]" />
                  ) : (
                    <Copy className="w-4 h-4 text-[#5d8736]" />
                  )}
                  <span>
                    {copiedLink
                      ? isAr
                        ? 'تم نسخ الرابط!'
                        : 'Link Copied!'
                      : isAr
                      ? 'نسخ رابط الموقع'
                      : 'Copy Website Link'}
                  </span>
                </button>

                {qrDataUrl && (
                  <a
                    href={qrDataUrl}
                    download="ghiras-website-qr.png"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#5d8736] hover:bg-[#4b7029] text-white text-sm font-bold transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>{isAr ? 'تحميل رمز QR' : 'Download QR Image'}</span>
                  </a>
                )}
              </div>

              <p className="text-xs text-[#647d6f] break-all pt-1" dir="ltr">
                {websiteUrl}
              </p>
            </div>

            <div className="shrink-0 flex flex-col items-center">
              <div className="p-4 rounded-3xl bg-[#eef6e6] border-2 border-[#cde0b8] shadow-xs">
                <div className="w-44 h-44 sm:w-48 sm:h-48 rounded-2xl bg-white p-2 flex items-center justify-center overflow-hidden">
                  {qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt={
                        isAr
                          ? 'رمز الاستجابة السريعة لموقع غِراس للتغذية الصحية للأطفال'
                          : 'QR code linking to the GHIRAS Child Nutrition Platform website'
                      }
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <QrCode className="w-16 h-16 text-[#5d8736] animate-pulse" />
                  )}
                </div>
              </div>
              <span className="mt-2.5 text-xs font-bold text-[#154c33]">
                {isAr ? 'غِراس · GHIRAS' : 'GHIRAS · غِراس'}
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
