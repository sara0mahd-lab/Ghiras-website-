import React, { useState } from 'react';
import { Sparkles, Volume2, VolumeX } from 'lucide-react';
import { AppSection, Lang } from '../types';
import { playBubblePopSound } from '../utils/sound';
import { BubbleIllustration } from './GhirasArtwork';

interface InteractiveBubblesProps {
  lang: Lang;
  onSelectFeature: (section: AppSection) => void;
}

interface BubbleDef {
  id: AppSection;
  kind: 'feeding' | 'assessment' | 'education' | 'myths' | 'chatbot';
  titleEn: string;
  titleAr: string;
  subEn: string;
  subAr: string;
  gradient: string;
  ringColor: string;
  floatClass: string;
  particles: string[];
}

const BUBBLES: BubbleDef[] = [
  {
    id: 'feeding-guide',
    kind: 'feeding',
    titleEn: 'Age-Based Feeding Guide',
    titleAr: 'دليل التغذية حسب العمر',
    subEn: 'Birth to 6 Years',
    subAr: 'من الولادة حتى ٦ سنوات',
    gradient: 'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.95) 0%, rgba(217,242,196,0.88) 42%, rgba(133,191,92,0.82) 100%)',
    ringColor: 'rgba(93, 135, 54, 0.38)',
    floatClass: 'bubble-float-1',
    particles: ['#5d8736', '#a3e635', '#fef08a', '#bbf7d0'],
  },
  {
    id: 'assessment',
    kind: 'assessment',
    titleEn: 'Personalized Child Nutrition',
    titleAr: 'تحليل تغذية طفلي',
    subEn: 'Tailored Plan & WHO Screening',
    subAr: 'خطة مخصصة وفحص نمو',
    gradient: 'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.95) 0%, rgba(254,240,199,0.9) 44%, rgba(244,158,76,0.82) 100%)',
    ringColor: 'rgba(244, 140, 37, 0.42)',
    floatClass: 'bubble-float-2',
    particles: ['#f48c25', '#fbbf24', '#fed7aa', '#fef08a'],
  },
  {
    id: 'education',
    kind: 'education',
    titleEn: 'Health Education',
    titleAr: 'التثقيف الصحي',
    subEn: '15 Evidence-Based Topics',
    subAr: '١٥ موضوعاً علمياً مبسطاً',
    gradient: 'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.95) 0%, rgba(214,239,252,0.9) 44%, rgba(96,178,229,0.8) 100%)',
    ringColor: 'rgba(2, 132, 199, 0.36)',
    floatClass: 'bubble-float-3',
    particles: ['#0284c7', '#38bdf8', '#bae6fd', '#e0f2fe'],
  },
  {
    id: 'myths-facts',
    kind: 'myths',
    titleEn: 'Myths vs. Facts',
    titleAr: 'خرافة أم حقيقة؟',
    subEn: 'Interactive Nutrition Quiz',
    subAr: 'اختبار تفاعلي للمفاهيم',
    gradient: 'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.95) 0%, rgba(252,226,238,0.9) 44%, rgba(235,134,174,0.8) 100%)',
    ringColor: 'rgba(219, 39, 119, 0.34)',
    floatClass: 'bubble-float-4',
    particles: ['#ec4899', '#f9a8d4', '#fbcfe8', '#fde68a'],
  },
  {
    id: 'chatbot',
    kind: 'chatbot',
    titleEn: 'Ask GHIRAS',
    titleAr: 'اسأل غِراس',
    subEn: 'AI Nutrition Assistant',
    subAr: 'مساعد التغذية الذكي',
    gradient: 'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.96) 0%, rgba(226,239,214,0.9) 44%, rgba(88,164,140,0.82) 100%)',
    ringColor: 'rgba(21, 76, 51, 0.34)',
    floatClass: 'bubble-float-5',
    particles: ['#154c33', '#34d399', '#a7f3d0', '#fbbf24'],
  },
];

const PARTICLE_OFFSETS = [
  { tx: '-64px', ty: '-48px', size: 14 },
  { tx: '62px', ty: '-52px', size: 12 },
  { tx: '-76px', ty: '14px', size: 10 },
  { tx: '76px', ty: '18px', size: 13 },
  { tx: '-42px', ty: '66px', size: 11 },
  { tx: '48px', ty: '62px', size: 15 },
  { tx: '0px', ty: '-78px', size: 12 },
  { tx: '0px', ty: '78px', size: 10 },
];

export const InteractiveBubbles: React.FC<InteractiveBubblesProps> = ({
  lang,
  onSelectFeature,
}) => {
  const [poppingId, setPoppingId] = useState<AppSection | null>(null);
  const [muted, setMuted] = useState(false);

  const handleBubbleClick = (id: AppSection) => {
    if (poppingId) return;
    setPoppingId(id);
    playBubblePopSound(muted);
    setTimeout(() => {
      setPoppingId(null);
      onSelectFeature(id);
    }, 410);
  };

  return (
    <section
      id="ghiras-bubbles"
      className="py-16 sm:py-20 bg-gradient-to-b from-[#fbfaf4] via-[#f4f8ee] to-[#fbfaf4] relative overflow-hidden"
    >
      {/* Subtle organic backdrop circles */}
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-[#5d8736] mb-1.5">
              {lang === 'ar' ? 'استكشفي أدوات غِراس التفاعلية' : 'Interactive Nutrition Discovery'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#154c33] text-balance">
              {lang === 'ar'
                ? 'اضغطي على أي فقاعة للبدء'
                : 'Pop a Bubble to Explore GHIRAS'}
            </h2>
            <p className="mt-2 text-[#3e5c4c] text-base sm:text-lg">
              {lang === 'ar'
                ? 'خمس أدوات علمية تفاعلية لدعم تغذية طفلك من الولادة حتى ست سنوات.'
                : 'Five interactive, evidence-based tools crafted to support your child’s nutrition from birth to 6 years.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#d6e2c8] bg-white hover:bg-[#f2f7ec] text-[#154c33] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {muted ? <VolumeX className="w-4 h-4 text-[#f48c25]" /> : <Volume2 className="w-4 h-4 text-[#5d8736]" />}
            <span>
              {muted
                ? lang === 'ar'
                  ? 'تشغيل صوت الفقاعة'
                  : 'Unmute Pop Sound'
                : lang === 'ar'
                ? 'كتم صوت الفقاعة'
                : 'Mute Pop Sound'}
            </span>
          </button>
        </div>

        {/* 5 Large Floating Glossy Soap Bubbles */}
        <div className="flex flex-wrap items-center justify-center gap-7 sm:gap-9 lg:gap-10 py-4">
          {BUBBLES.map((bubble) => {
            const isPopping = poppingId === bubble.id;
            return (
              <div key={bubble.id} className="relative flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => handleBubbleClick(bubble.id)}
                  style={{
                    background: bubble.gradient,
                    boxShadow: `0 18px 40px -12px ${bubble.ringColor}, inset 0 -10px 24px rgba(255,255,255,0.65), inset 0 10px 20px rgba(255,255,255,0.9)`,
                  }}
                  className={`group relative w-52 h-52 sm:w-56 sm:h-56 lg:w-[228px] lg:h-[228px] rounded-full border-2 border-white/85 flex flex-col items-center justify-center text-center p-5 cursor-pointer transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#154c33] ${
                    isPopping ? 'bubble-popping' : bubble.floatClass
                  }`}
                  aria-label={lang === 'ar' ? bubble.titleAr : bubble.titleEn}
                >
                  {/* Glossy Soap-Bubble Specular Highlights */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-4 left-7 w-14 h-6 rounded-full bg-white/75 -rotate-25 blur-[0.5px]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-9 left-5 w-4 h-4 rounded-full bg-white/70"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-5 right-7 w-10 h-3.5 rounded-full bg-white/40 -rotate-18"
                  />

                  {/* Cute Icon Illustration */}
                  <div className="mb-2 transform group-hover:-translate-y-1 transition-transform duration-200">
                    <BubbleIllustration kind={bubble.kind} />
                  </div>

                  {/* Bilingual Title & Subtitle */}
                  <h3 className="font-display text-base sm:text-[17px] font-bold text-[#154c33] leading-snug">
                    {lang === 'ar' ? bubble.titleAr : bubble.titleEn}
                  </h3>
                  <p className="text-xs font-semibold text-[#2d5841] mt-0.5">
                    {lang === 'ar' ? bubble.titleEn : bubble.titleAr}
                  </p>
                  <span className="mt-1.5 text-[11px] font-bold text-[#4a6a58] flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#f48c25]" />
                    {lang === 'ar' ? bubble.subAr : bubble.subEn}
                  </span>
                </button>

                {/* Bursting Particles on Pop */}
                {isPopping && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    {PARTICLE_OFFSETS.map((p, idx) => (
                      <span
                        key={idx}
                        style={
                          {
                            width: `${p.size}px`,
                            height: `${p.size}px`,
                            backgroundColor: bubble.particles[idx % bubble.particles.length],
                            '--tx': p.tx,
                            '--ty': p.ty,
                          } as React.CSSProperties
                        }
                        className="absolute rounded-full border border-white/80 bubble-particle"
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
