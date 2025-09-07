import React from 'react';
import { ICONS } from '../constants';
import type { UserProfileViewTranslation } from '../lib/translations';
import type { ViewState } from './DashboardView';

interface UserProfileViewProps {
  t: UserProfileViewTranslation;
  onNavigate: (viewState: ViewState) => void;
}

export const UserProfileView: React.FC<UserProfileViewProps> = ({ t, onNavigate }) => {
  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="flex flex-col items-center text-center">
        <div className="w-28 h-28 p-2 bg-gray-200 rounded-full">
            <div className="w-full h-full text-gray-500 bg-gray-100 rounded-full flex items-center justify-center">
              {ICONS.profile}
            </div>
        </div>
        <h2 className="mt-4 text-3xl font-bold text-gray-800">{t.userName}</h2>
        <p className="mt-1 text-md text-gray-500">{t.description}</p>
      </div>

      <div className="space-y-4">
        {/* Scheme Finder Card */}
        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
          <h3 className="text-xl font-bold text-gray-800">{t.schemeFinderCard.title}</h3>
          <p className="text-gray-600 mt-2">{t.schemeFinderCard.description}</p>
          <button 
            onClick={() => onNavigate({ view: 'profile', subView: 'schemes' })}
            className="mt-4 bg-[var(--primary)] text-white font-bold py-2 px-4 rounded-lg hover:bg-green-800 transition-colors"
          >
            {t.schemeFinderCard.button}
          </button>
        </div>
        
        {/* Coming Soon Message */}
         <p className="text-center text-sm text-gray-500 pt-4">{t.comingSoon}</p>
      </div>
    </div>
  );
};