import React from 'react';
import { ICONS } from '../constants';

export type NavItemKey = 'home' | 'services' | 'diagnose' | 'community' | 'profile';

interface NavItem {
    id: NavItemKey;
    label: string;
    icon: React.ReactNode;
}

interface BottomNavBarProps {
    t: {
        home: string;
        services: string;
        diagnose: string;
        community: string;
        profile: string;
    };
    activeItem: NavItemKey;
    onNavItemChange: (itemId: NavItemKey) => void;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({ t, activeItem, onNavItemChange }) => {

    const navItems: NavItem[] = [
        { id: 'home', label: t.home, icon: ICONS.home },
        { id: 'services', label: t.services, icon: ICONS.services },
        { id: 'diagnose', label: t.diagnose, icon: ICONS.diagnose },
        { id: 'community', label: t.community, icon: ICONS.community },
        { id: 'profile', label: t.profile, icon: ICONS.profile },
    ];

    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-[0_-1px_10px_rgba(0,0,0,0.05)] z-50">
            <div className="flex justify-around items-start max-w-lg mx-auto">
                {navItems.map((item, index) => {
                    const isActive = item.id === activeItem;
                    // Special styling for the central 'Diagnose' button
                    if (item.id === 'diagnose') {
                        return (
                             <div key={item.id} className="-mt-6">
                                <button
                                    onClick={() => onNavItemChange(item.id)}
                                    aria-label={item.label}
                                    className="flex flex-col items-center justify-center w-16 h-16 bg-[var(--secondary)] text-white rounded-full shadow-lg hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:ring-offset-2 transition-transform transform hover:scale-105"
                                >
                                    <div className="w-8 h-8">{item.icon}</div>
                                </button>
                            </div>
                        );
                    }
                    return (
                        <button
                            key={item.id}
                            onClick={() => onNavItemChange(item.id)}
                            aria-label={item.label}
                            className={`flex flex-col items-center justify-center pt-2 pb-1 w-full transition-colors duration-200 ${isActive ? 'text-[var(--primary)]' : 'text-gray-500 hover:text-gray-800'}`}
                        >
                            <div className="w-6 h-6">{item.icon}</div>
                            <span className={`text-xs mt-1 font-medium ${isActive ? 'font-bold' : ''}`}>{item.label}</span>
                        </button>
                    );
                })}
            </div>
        </nav>
    );
};