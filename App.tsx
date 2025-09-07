
import React, { useState } from 'react';
import { Header } from './components/Header';
import { BottomNavBar, NavItemKey } from './components/BottomNavBar';
import { DashboardView, ViewState } from './components/DashboardView';
import { DiseaseDetectionView } from './components/DiseaseDetectionView';
import { ServicesView } from './components/ServicesView';
import { MarketView } from './components/MarketView';
import { CommunityForumView } from './components/CommunityForumView';
import { UserProfileView } from './components/UserProfileView';
import { SchemeFinderView } from './components/SchemeFinderView';

import { translations, Language } from './lib/translations';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('mr'); // Default to Marathi
  const [currentView, setCurrentView] = useState<ViewState>({ view: 'home' });

  const t = translations[lang];

  const handleNavigation = (viewState: ViewState) => {
    setCurrentView(viewState);
  };
  
  const handleBottomNavChange = (navKey: NavItemKey) => {
    handleNavigation({ view: navKey });
  };

  const renderContent = () => {
    const featureTranslations = t.features;
    switch (currentView.view) {
      case 'home':
        return <DashboardView t={featureTranslations.dashboard} onNavigate={handleNavigation} />;
      case 'diagnose':
        return <DiseaseDetectionView t={featureTranslations['disease-detection']} />;
      case 'services':
        if (currentView.subView === 'mandi') {
          return <MarketView t={featureTranslations.market} onBack={() => handleNavigation({ view: 'services' })} />;
        }
        return <ServicesView t={featureTranslations.services} onNavigate={handleNavigation} />;
      case 'community':
        return <CommunityForumView t={featureTranslations.community} />;
      case 'profile':
        if (currentView.subView === 'schemes') {
          return <SchemeFinderView t={featureTranslations['scheme-finder']} onBack={() => handleNavigation({ view: 'profile' })} />;
        }
        return <UserProfileView t={featureTranslations.profile} onNavigate={handleNavigation} />;
      default:
        return <DashboardView t={featureTranslations.dashboard} onNavigate={handleNavigation} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      <Header t={t.header} lang={lang} onLanguageChange={setLang} />
      
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24">
        {renderContent()}
      </main>

      <BottomNavBar t={t.bottomNav} activeItem={currentView.view} onNavItemChange={handleBottomNavChange} />
    </div>
  );
};

export default App;