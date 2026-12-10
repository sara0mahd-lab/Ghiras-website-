import React from 'react';
import { Lang } from '../types';

export const GhirasLogo: React.FC<{ lang: Lang; compact?: boolean }> = ({ lang, compact = false }) => (
  <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
    {/* Original GHIRAS Seed + Growing Leaves Emblem */}
    <svg
      width={compact ? 36 : 42}
      height={compact ? 36 : 42}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="24" cy="24" r="22" fill="#e2efd6" stroke="#5d8736" strokeWidth="1.5" />
      {/* Warm soil/seed base */}
      <ellipse cx="24" cy="36" rx="9" ry="4.5" fill="#f48c25" opacity="0.28" />
      <path
        d="M24 38C20.8 38 18.5 35.8 18.5 33.2C18.5 30.6 21.5 28.4 24 27C26.5 28.4 29.5 30.6 29.5 33.2C29.5 35.8 27.2 38 24 38Z"
        fill="#f48c25"
      />
      {/* Stem */}
      <path d="M24 30V17" stroke="#154c33" strokeWidth="2.6" strokeLinecap="round" />
      {/* Left leaf */}
      <path
        d="M24 24C18 24 13 20 13 14.5C18.5 14.5 23 18 24 24Z"
        fill="#5d8736"
      />
      {/* Right leaf */}
      <path
        d="M24 21C29.5 21 35 17 35 11.5C29.5 11.5 25 15 24 21Z"
        fill="#76a646"
      />
      {/* Small cheerful sprout star */}
      <circle cx="24" cy="11.5" r="2.2" fill="#fbbf24" />
    </svg>

    <div className="flex items-baseline gap-1.5 leading-none">
      <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#154c33]">
        {lang === 'ar' ? 'غِراس' : 'GHIRAS'}
      </span>
      <span className="text-sm font-semibold text-[#5d8736]">
        {lang === 'ar' ? 'GHIRAS' : 'غِراس'}
      </span>
    </div>
  </div>
);

export const FeatureHighlightIcon: React.FC<{
  kind: 'guide' | 'personalized' | 'growth' | 'education';
}> = ({ kind }) => {
  if (kind === 'guide') {
    return (
      <svg width="36" height="36" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path d="M8 22C8 28.5 13.5 33 20 33C26.5 33 32 28.5 32 22H8Z" fill="#5d8736" />
        <path d="M14 22C14 17 17 14 20 14C23 14 26 17 26 22" fill="#84cc16" />
        <circle cx="25" cy="14" r="4" fill="#f48c25" />
        <path d="M13 11L15 19" stroke="#154c33" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === 'personalized') {
    return (
      <svg width="36" height="36" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <rect x="8" y="9" width="24" height="23" rx="5" fill="#fff" stroke="#f48c25" strokeWidth="2.2" />
        <path d="M8 16H32" stroke="#f48c25" strokeWidth="2.2" />
        <path d="M15 24L19 27.5L26 20" stroke="#154c33" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === 'growth') {
    return (
      <svg width="36" height="36" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path d="M8 29L15 22L21 25L31 13" stroke="#db2777" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M25 13H31V19" stroke="#db2777" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="15" cy="22" r="2.5" fill="#fbbf24" />
        <circle cx="21" cy="25" r="2.5" fill="#fbbf24" />
      </svg>
    );
  }
  return (
    <svg width="36" height="36" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <circle cx="20" cy="21" r="11" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.2" />
      <circle cx="16.5" cy="19.5" r="1.4" fill="#0369a1" />
      <circle cx="23.5" cy="19.5" r="1.4" fill="#0369a1" />
      <path d="M16.5 24C18 25.8 22 25.8 23.5 24" stroke="#0369a1" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 8C20 8 22.5 10.5 20 13" stroke="#5d8736" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
};

export const BubbleIllustration: React.FC<{
  kind: 'feeding' | 'assessment' | 'education' | 'myths' | 'chatbot';
}> = ({ kind }) => {
  switch (kind) {
    case 'feeding':
      return (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <ellipse cx="32" cy="39" rx="20" ry="11" fill="#ffffff" stroke="#154c33" strokeWidth="2.2" />
          <circle cx="24" cy="33" r="6" fill="#5d8736" />
          <circle cx="38" cy="32" r="5.5" fill="#f48c25" />
          <circle cx="31" cy="27" r="5" fill="#ef4444" />
          <path d="M31 20C32 18 35 18 35 20" stroke="#154c33" strokeWidth="2" strokeLinecap="round" />
          <circle cx="22.5" cy="32.5" r="1" fill="#fff" />
          <circle cx="25.5" cy="32.5" r="1" fill="#fff" />
        </svg>
      );
    case 'assessment':
      return (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <rect x="16" y="13" width="32" height="39" rx="6" fill="#ffffff" stroke="#154c33" strokeWidth="2.2" />
          <rect x="25" y="9" width="14" height="7" rx="3" fill="#f48c25" />
          <path d="M23 28L28 33L40 22" stroke="#5d8736" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M23 41H41" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M23 46H35" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'education':
      return (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path d="M12 20C18 17 26 18 32 22C38 18 46 17 52 20V46C46 43 38 44 32 48C26 44 18 43 12 46V20Z" fill="#ffffff" stroke="#154c33" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M32 22V48" stroke="#154c33" strokeWidth="2" />
          <circle cx="22" cy="31" r="4" fill="#fbbf24" />
          <path d="M38 29H46M38 35H45" stroke="#5d8736" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'myths':
      return (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <circle cx="24" cy="33" r="12" fill="#dcfce7" stroke="#154c33" strokeWidth="2.2" />
          <path d="M19 33L22.5 36.5L30 29" stroke="#15803d" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="42" cy="27" r="11" fill="#fee2e2" stroke="#154c33" strokeWidth="2.2" />
          <path d="M38 23L46 31M46 23L38 31" stroke="#dc2626" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'chatbot':
      return (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <rect x="13" y="17" width="38" height="28" rx="12" fill="#ffffff" stroke="#154c33" strokeWidth="2.2" />
          <path d="M24 45L19 52L30 45" fill="#ffffff" stroke="#154c33" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="25" cy="31" r="2.3" fill="#154c33" />
          <circle cx="39" cy="31" r="2.3" fill="#154c33" />
          <path d="M27 36C29.5 38.5 34.5 38.5 37 36" stroke="#f48c25" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M32 10V17" stroke="#5d8736" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="32" cy="9" r="3" fill="#76a646" />
        </svg>
      );
  }
};
