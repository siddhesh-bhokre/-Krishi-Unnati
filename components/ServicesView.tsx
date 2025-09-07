import React from 'react';
import { ICONS } from '../constants';
import type { ServicesViewTranslation } from '../lib/translations';
import type { ViewState } from './DashboardView';

interface ServicesViewProps {
  t: ServicesViewTranslation;
  onNavigate: (viewState: ViewState) => void;
}

const ServiceCard: React.FC<{ title: string; icon: React.ReactNode; comingSoon?: string; onClick?: () => void; }> = ({ title, icon, comingSoon, onClick }) => (
    <button 
      onClick={onClick}
      disabled={!!comingSoon}
      className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200/80 text-center relative overflow-hidden transition-transform transform hover:scale-105 disabled:transform-none disabled:opacity-60 disabled:cursor-not-allowed"
    >
        <div className="w-16 h-16 mx-auto text-[var(--primary)] bg-green-50 rounded-full flex items-center justify-center">
            {icon}
        </div>
        <h3 className="mt-4 text-xl font-bold text-gray-800">{title}</h3>
        {comingSoon && (
            <div className="absolute top-2 right-2 bg-[var(--secondary)] text-white text-xs font-bold px-2 py-1 rounded-full transform -rotate-12">
                {comingSoon}
            </div>
        )}
    </button>
);


export const ServicesView: React.FC<ServicesViewProps> = ({ t, onNavigate }) => {
  
  const services = [
    { title: t.mandiPrices, icon: ICONS.market, onClick: () => onNavigate({ view: 'services', subView: 'mandi' }) },
    { title: t.equipmentRental, icon: ICONS.tractor, comingSoon: t.comingSoon },
    { title: t.agriInputStore, icon: ICONS.store, comingSoon: t.comingSoon },
    { title: t.cropSaleMarketplace, icon: ICONS.services, comingSoon: t.comingSoon },
  ];

  return (
    <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">{t.title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, index) => (
                <ServiceCard key={index} {...service} />
            ))}
        </div>
    </div>
  );
};