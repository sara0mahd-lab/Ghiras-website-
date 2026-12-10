import React, { useState } from 'react';
import { Globe, LogIn, Menu, User, X } from 'lucide-react';
import { AppSection, Lang, UserAccount } from '../types';
import { GhirasLogo } from './GhirasArtwork';

interface HeaderNavProps {
  lang: Lang;
  onToggleLang: () => void;
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
  user: UserAccount | null;
  isGuest: boolean;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  lang,
  onToggleLang,
  activeSection,
  onNavigate,
  user,
  isGuest,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: AppSection; en: string; ar: string }[] = [
    { id: 'home', en: 'Home', ar: 'الرئيسية' },
    { id: 'feeding-guide', en: 'Feeding Guide', ar: 'دليل التغذية' },
    { id: 'assessment', en: 'My Child’s Nutrition', ar: 'تغذية طفلي' },
    { id: 'education', en: 'Health Education', ar: 'التثقيف الصحي' },
    { id: 'myths-facts', en: 'Myths vs. Facts', ar: 'خرافة أم حقيقة' },
    { id: 'chatbot', en: 'Ask GHIRAS', ar: 'اسأل غِراس' },
  ];

  const handleNav = (id: AppSection) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#fbfaf4]/95 backdrop-blur-md border-b border-[#e5e2d3] no-print">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 h-[68px] flex items-center justify-between gap-4">
        {/* Zone 1: GHIRAS Logo */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5d8736] rounded-lg"
          aria-label="GHIRAS Home"
        >
          <GhirasLogo lang={lang} />
        </button>

        {/* Zone 2: Navigation Links (Desktop) */}
        <nav className="hidden xl:flex items-center gap-5">
          {navItems.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`text-[15px] font-semibold whitespace-nowrap shrink-0 pb-1 border-b-2 transition-colors ${
                  active
                    ? 'text-[#154c33] border-[#5d8736]'
                    : 'text-[#3f5e4d] border-transparent hover:text-[#154c33] hover:border-[#b7d19b]'
                }`}
              >
                {lang === 'ar' ? item.ar : item.en}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Visible Language Switcher + Login / Dashboard */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Always-visible bilingual language switcher */}
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#cde0b8] bg-[#eef6e6] hover:bg-[#e2efd6] text-[#154c33] text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
          >
            <Globe className="w-4 h-4 text-[#5d8736]" />
            <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
          </button>

          {/* Auth / Family Dashboard button */}
          <button
            type="button"
            onClick={() => handleNav(user ? 'dashboard' : 'auth')}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#5d8736] hover:bg-[#4d722b] text-white text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-colors shadow-sm cursor-pointer"
          >
            {user ? (
              <>
                <User className="w-4 h-4" />
                <span className="max-w-[130px] truncate">{user.name}</span>
              </>
            ) : (
              <>
                <LogIn className="w-4 h-4" />
                <span>
                  {isGuest
                    ? lang === 'ar'
                      ? 'جلسة ضيف · تسجيل'
                      : 'Guest · Sign In'
                    : lang === 'ar'
                    ? 'دخول / تسجيل'
                    : 'Login / Sign Up'}
                </span>
              </>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden p-2 rounded-xl border border-[#dfdccb] text-[#154c33] hover:bg-[#f1eee0] transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-[#e5e2d3] bg-[#fbfaf4] px-4 py-3 space-y-1.5 shadow-md">
          {navItems.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full text-start px-3.5 py-2.5 rounded-xl font-semibold text-sm transition-colors ${
                  active
                    ? 'bg-[#e2efd6] text-[#154c33]'
                    : 'text-[#355444] hover:bg-[#f2efe2]'
                }`}
              >
                {lang === 'ar' ? item.ar : item.en}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleNav(user ? 'dashboard' : 'auth')}
            className="w-full text-start px-3.5 py-2.5 rounded-xl font-bold text-sm bg-[#5d8736] text-white"
          >
            {user
              ? `${lang === 'ar' ? 'لوحة الأسرة:' : 'Family Dashboard:'} ${user.name}`
              : lang === 'ar'
              ? 'تسجيل الدخول / إنشاء حساب'
              : 'Login / Sign Up'}
          </button>
        </div>
      )}
    </header>
  );
};
