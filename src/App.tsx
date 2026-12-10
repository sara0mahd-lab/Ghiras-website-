import React, { useCallback, useEffect, useState } from 'react';
import { AppSection, ChildProfile, Lang, MalnutritionDataset, PersonalizedReport, UserAccount } from './types';
import { HeaderNav } from './components/HeaderNav';
import { HomepageSections } from './components/HomepageSections';
import { FeedingGuideView } from './components/FeedingGuideView';
import { PersonalizedAssessmentView } from './components/PersonalizedAssessmentView';
import { HealthEducationView } from './components/HealthEducationView';
import { MythsFactsView } from './components/MythsFactsView';
import { ChatbotView } from './components/ChatbotView';
import { AuthAndDashboardView } from './components/AuthAndDashboardView';
import { GhirasLogo } from './components/GhirasArtwork';

const FALLBACK_MALNUTRITION: MalnutritionDataset = {
  id: 'jme-2023',
  edition: '2023 Edition',
  reportingYear: 2022,
  publicationDate: 'May 2023',
  sourceName: 'UNICEF / WHO / World Bank Group Joint Child Malnutrition Estimates (2023 Edition)',
  sourceUrl:
    'https://www.who.int/teams/nutrition-and-food-safety/monitoring-nutritional-status-and-food-safety-and-events/joint-child-malnutrition-estimates',
  scopeEn: 'Global Estimates · Children Under 5 Years',
  scopeAr: 'تقديرات عالمية · الأطفال دون سن الخامسة',
  categories: [
    {
      id: 'stunting',
      percentage: 22.3,
      affectedMillions: 148.1,
      titleEn: 'Stunting',
      titleAr: 'التقزم',
      subtitleEn: 'Low height-for-age',
      subtitleAr: 'انخفاض الطول بالنسبة للعمر',
      explanationEn:
        'Reflects chronic undernutrition, repeated infections, or inadequate early-life feeding practices that impair linear growth and cognitive potential.',
      explanationAr:
        'يعكس نقص التغذية المزمن أو الالتهابات المتكررة أو عدم كفاية التغذية المبكرة مما يؤثر على النمو الطولي والتطور المعرفي.',
      color: '#5d8736',
    },
    {
      id: 'wasting',
      percentage: 6.8,
      affectedMillions: 45.0,
      titleEn: 'Wasting',
      titleAr: 'الهزال',
      subtitleEn: 'Low weight-for-height',
      subtitleAr: 'انخفاض الوزن بالنسبة للطول',
      explanationEn:
        'Indicates acute weight loss or failure to gain weight due to recent inadequate nutrition or illness; 13.7 million children experienced severe wasting.',
      explanationAr:
        'يشير إلى فقدان حاد في الوزن أو عدم القدرة على اكتساب الوزن بسبب سوء التغذية الحاد أو المرض؛ يعاني ١٣.٧ مليون طفل من الهزال الشديد.',
      color: '#f48c25',
    },
    {
      id: 'overweight',
      percentage: 5.6,
      affectedMillions: 37.0,
      titleEn: 'Overweight',
      titleAr: 'زيادة الوزن',
      subtitleEn: 'High weight-for-height',
      subtitleAr: 'ارتفاع الوزن بالنسبة للطول',
      explanationEn:
        'Reflects excess energy intake relative to expenditure, increasing long-term risk of childhood obesity and metabolic conditions.',
      explanationAr:
        'يعكس زيادة استهلاك الطاقة مقارنة بالاحتياج الفعلي، مما يرفع خطر السمنة في الطفولة والمضاعفات الصحية مستقبلاً.',
      color: '#0284c7',
    },
  ],
};

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [activeSection, setActiveSection] = useState<AppSection>('home');

  // Session state kept strictly in memory (never localStorage)
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [user, setUser] = useState<UserAccount | null>(null);
  const [childrenProfiles, setChildrenProfiles] = useState<ChildProfile[]>([]);

  // Guest ephemeral session state
  const [guestSessionId, setGuestSessionId] = useState<string | null>(null);
  const [guestProfile, setGuestProfile] = useState<ChildProfile | null>(null);

  // Malnutrition global stats
  const [malnutritionData, setMalnutritionData] = useState<MalnutritionDataset | null>(FALLBACK_MALNUTRITION);
  const [malnutritionLoading, setMalnutritionLoading] = useState(false);

  // Sync HTML dir and lang attributes immediately on language switch
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const fetchMalnutrition = useCallback(async () => {
    setMalnutritionLoading(true);
    try {
      const res = await fetch('/api/stats/malnutrition');
      if (res.ok) {
        const data = (await res.json()) as MalnutritionDataset;
        setMalnutritionData(data);
      }
    } catch {
      // Keep verified baseline dataset
    } finally {
      setMalnutritionLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMalnutrition();
  }, [fetchMalnutrition]);

  // Clear guest session on browser unload if active
  useEffect(() => {
    if (!guestSessionId) return;
    const handleUnload = () => {
      fetch(`/api/guest/session/${guestSessionId}`, {
        method: 'DELETE',
        keepalive: true,
      }).catch(() => {});
    };
    window.addEventListener('beforeunload', handleUnload);
    return () => window.removeEventListener('beforeunload', handleUnload);
  }, [guestSessionId]);

  const fetchChildren = useCallback(async (token: string) => {
    const res = await fetch('/api/children', {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const data = await res.json();
      setChildrenProfiles(data.children || []);
    }
  }, []);

  const handleNavigate = (section: AppSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToBubbles = () => {
    setActiveSection('home');
    setTimeout(() => {
      const el = document.getElementById('ghiras-bubbles');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleAuthSuccess = async (token: string, loggedUser: UserAccount) => {
    setAuthToken(token);
    setUser(loggedUser);
    // Clear any temporary guest session upon signing in
    if (guestSessionId) {
      await fetch(`/api/guest/session/${guestSessionId}`, { method: 'DELETE' }).catch(() => {});
      setGuestSessionId(null);
      setGuestProfile(null);
    }
    await fetchChildren(token);
    setActiveSection('dashboard');
  };

  const handleLogout = async () => {
    if (authToken) {
      await fetch('/api/auth/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${authToken}` },
      }).catch(() => {});
    }
    setAuthToken(null);
    setUser(null);
    setChildrenProfiles([]);
    setActiveSection('home');
  };

  const handleDeleteAccount = async () => {
    if (!authToken) return;
    const res = await fetch('/api/account', {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${authToken}` },
    });
    if (res.ok) {
      setAuthToken(null);
      setUser(null);
      setChildrenProfiles([]);
      setActiveSection('home');
    }
  };

  const handleSaveRegisteredChildAndAssessment = async (
    profile: ChildProfile,
    report: PersonalizedReport,
    existingChildId?: string
  ) => {
    if (!authToken) return;
    let targetId = existingChildId;
    if (targetId) {
      const res = await fetch(`/api/children/${targetId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify(profile),
      });
      if (!res.ok) throw new Error('Unable to update child profile.');
    } else {
      const res = await fetch('/api/children', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify(profile),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Unable to create child profile.');
      targetId = data.id;
    }

    if (targetId) {
      await fetch(`/api/children/${targetId}/assessments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({
          ageMonths: report.ageSummary.totalMonths,
          summary: {
            weightKg: profile.weightKg,
            heightCm: profile.heightCm,
            allergies: profile.medical.allergies,
          },
          report,
        }),
      });
    }
    await fetchChildren(authToken);
  };

  const handleSaveGuestSession = async (profile: ChildProfile, report: PersonalizedReport) => {
    const res = await fetch('/api/guest/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        guestId: guestSessionId,
        profile,
        assessment: report,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setGuestSessionId(data.guestId);
      setGuestProfile(profile);
    }
  };

  const handleClearGuestSession = async () => {
    if (guestSessionId) {
      await fetch(`/api/guest/session/${guestSessionId}`, { method: 'DELETE' }).catch(() => {});
    }
    setGuestSessionId(null);
    setGuestProfile(null);
  };

  const availableChatProfiles = user
    ? childrenProfiles
    : guestProfile
    ? [guestProfile]
    : [];

  return (
    <div className="min-h-screen flex flex-col bg-[#fbfaf4] text-[#154c33]">
      <HeaderNav
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
        activeSection={activeSection}
        onNavigate={handleNavigate}
        user={user}
        isGuest={Boolean(guestSessionId)}
      />

      <main className="flex-1">
        {activeSection === 'home' && (
          <HomepageSections
            lang={lang}
            malnutritionData={malnutritionData}
            onRefreshMalnutrition={fetchMalnutrition}
            malnutritionLoading={malnutritionLoading}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'feeding-guide' && (
          <FeedingGuideView lang={lang} onBackToBubbles={handleBackToBubbles} />
        )}

        {activeSection === 'assessment' && (
          <PersonalizedAssessmentView
            lang={lang}
            onBackToBubbles={handleBackToBubbles}
            isLoggedIn={Boolean(user)}
            childrenProfiles={childrenProfiles}
            guestProfile={guestProfile}
            guestSessionId={guestSessionId}
            onSaveRegisteredChildAndAssessment={handleSaveRegisteredChildAndAssessment}
            onSaveGuestSession={handleSaveGuestSession}
            onClearGuestSession={handleClearGuestSession}
          />
        )}

        {activeSection === 'education' && (
          <HealthEducationView lang={lang} onBackToBubbles={handleBackToBubbles} />
        )}

        {activeSection === 'myths-facts' && (
          <MythsFactsView lang={lang} onBackToBubbles={handleBackToBubbles} />
        )}

        {activeSection === 'chatbot' && (
          <ChatbotView
            lang={lang}
            onBackToBubbles={handleBackToBubbles}
            availableProfiles={availableChatProfiles}
          />
        )}

        {(activeSection === 'auth' || activeSection === 'dashboard') && (
          <AuthAndDashboardView
            lang={lang}
            mode={activeSection === 'dashboard' && user ? 'dashboard' : 'auth'}
            user={user}
            authToken={authToken}
            childrenProfiles={childrenProfiles}
            onAuthSuccess={handleAuthSuccess}
            onStartGuestSession={() => handleNavigate('assessment')}
            onLogout={handleLogout}
            onDeleteAccount={handleDeleteAccount}
            onRefreshChildren={() => (authToken ? fetchChildren(authToken) : Promise.resolve())}
            onGoToAssessment={() => handleNavigate('assessment')}
            onBackHome={() => handleNavigate('home')}
          />
        )}
      </main>

      {/* 8. FOOTER */}
      <footer className="bg-[#154c33] text-[#eef6e6] py-10 no-print">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div>
            <div className="inline-block bg-[#fbfaf4] px-3.5 py-2 rounded-2xl mb-3">
              <GhirasLogo lang={lang} compact />
            </div>
            <p className="text-sm text-[#d6e6d1] leading-relaxed">
              {lang === 'ar'
                ? 'نزرع الصحة، لقمة بعد لقمة — منصة تغذية الطفل والنمو الصحي من الولادة حتى ست سنوات.'
                : 'Growing Healthy Children, One Bite at a Time — Evidence-based child nutrition guidance from birth to 6 years.'}
            </p>
          </div>

          <div className="space-y-2 text-sm">
            <h3 className="font-display text-base font-bold text-white">
              {lang === 'ar' ? 'الخصوصية والسياسة الطبية' : 'Privacy & Educational Policy'}
            </h3>
            <p className="text-xs sm:text-sm text-[#c7dec0] leading-relaxed">
              {lang === 'ar'
                ? 'تُستخدم المعلومات الغذائية للتثقيف ومتابعة النمو فقط ولا تُغني عن استشارة طبيب الأطفال. بيانات الأسر معزولة تماماً ولا تُستخدم لأي إعلانات.'
                : 'Nutrition guidance and growth screening are educational tools and do not replace medical care. Family data is strictly isolated and never used for advertising.'}
            </p>
          </div>

          <div className="space-y-2 text-sm">
            <h3 className="font-display text-base font-bold text-white">
              {lang === 'ar' ? 'التواصل وحقوق المنصة' : 'Contact & Copyright'}
            </h3>
            <p className="text-xs sm:text-sm text-[#c7dec0]">
              {lang === 'ar' ? 'البريد الإلكتروني:' : 'Contact:'} care@ghiras-nutrition.org
            </p>
            <p className="text-xs text-[#a9c9a0] pt-1">
              © {new Date().getFullYear()} GHIRAS – غِراس.{' '}
              {lang === 'ar' ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
