import React from 'react';
import { ICONS } from '../constants';
import type { DashboardViewTranslation } from '../lib/translations';
import type { NavItemKey } from './BottomNavBar';

// Define a more robust ViewState type that can be shared
export type ViewState =
  | { view: 'home' }
  | { view: 'diagnose' }
  | { view: 'services'; subView?: 'mandi' }
  | { view: 'community' }
  | { view: 'profile'; subView?: 'schemes' };

interface DashboardViewProps {
  t: DashboardViewTranslation;
  onNavigate: (viewState: ViewState) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ t, onNavigate }) => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">{t.greeting}</h1>

      {/* Weather Card */}
      <div className="bg-white p-4 rounded-2xl shadow-md border border-gray-100 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 text-yellow-500">{ICONS.weather.sun}</div>
          <div>
            <p className="text-lg font-bold text-gray-800">{t.weatherCard.title}</p>
            <p className="text-sm text-[var(--muted)]">{t.weatherCard.condition}</p>
          </div>
        </div>
        <div className="text-right">
            <p className="text-2xl font-bold text-gray-800">{t.weatherCard.temperature}</p>
            <p className="text-sm text-[var(--muted)]">{t.weatherCard.humidity}</p>
        </div>
      </div>

      {/* Main Diagnose CTA Card */}
      <button 
        onClick={() => onNavigate({ view: 'diagnose' })}
        className="w-full text-left bg-gradient-to-br from-green-700 to-[var(--primary)] text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
      >
          <h2 className="text-xl font-bold">{t.diagnoseCard.title}</h2>
          <p className="mt-1 opacity-90">{t.diagnoseCard.description}</p>
          <div className="mt-4 inline-block bg-white/20 hover:bg-white/30 text-white font-bold py-2 px-4 rounded-lg transition">
              {t.diagnoseCard.button}
          </div>
      </button>
      
      {/* Today's Tasks Card */}
      <div className="bg-white p-4 rounded-2xl shadow-md border border-gray-100">
        <h3 className="text-lg font-bold text-gray-800 mb-3">{t.todoCard.title}</h3>
        <ul className="space-y-3">
          {t.todoCard.tasks.map((task, index) => (
            <li key={index} className="flex items-center space-x-3">
              <div className="w-6 h-6 text-green-500">{ICONS.todo}</div>
              <span className="text-gray-700">{task}</span>
            </li>
          ))}
        </ul>
        {t.todoCard.tasks.length === 0 && <p className="text-[var(--muted)]">{t.todoCard.empty}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Market Prices Card */}
          <div className="bg-white p-4 rounded-2xl shadow-md border border-gray-100 flex flex-col">
            <h3 className="text-lg font-bold text-gray-800">{t.marketCard.title}</h3>
            <div className="mt-3 flex items-baseline justify-between flex-grow">
                <p className="text-gray-600">{t.marketCard.crop}</p>
                <p className="text-xl font-bold text-[var(--primary)]">{t.marketCard.price}</p>
            </div>
            <button 
              onClick={() => onNavigate({ view: 'services', subView: 'mandi' })} 
              className="text-sm font-semibold text-[var(--primary)] hover:underline mt-4 text-left"
            >
              {t.marketCard.viewAll}
            </button>
          </div>

          {/* Schemes Card */}
          <div className="bg-white p-4 rounded-2xl shadow-md border border-gray-100 flex flex-col">
            <h3 className="text-lg font-bold text-gray-800">{t.schemesCard.title}</h3>
            <p className="text-sm text-gray-600 mt-2 flex-grow">{t.schemesCard.description}</p>
            <button 
              onClick={() => onNavigate({ view: 'profile', subView: 'schemes' })}
              className="text-sm font-semibold text-[var(--primary)] hover:underline mt-4 text-left"
            >
              {t.schemesCard.button}
            </button>
          </div>
      </div>
      
    </div>
  );
};