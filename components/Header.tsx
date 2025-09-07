import React, { useState, useRef, useEffect } from 'react';
import { ICONS } from '../constants';
import { Language } from '../lib/translations';

interface HeaderProps {
    t: {
        title: string;
        changeLanguageAriaLabel: string;
    };
    lang: Language;
    onLanguageChange: (lang: Language) => void;
}

const languages: { code: Language; name: string }[] = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिन्दी' },
    { code: 'mr', name: 'मराठी' },
];

export const Header: React.FC<HeaderProps> = ({ t, lang, onLanguageChange }) => {
    const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
    const langMenuRef = useRef<HTMLDivElement>(null);
    const currentLanguage = languages.find(l => l.code === lang);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
                setIsLangMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);
    
    return (
        <header className="bg-white/90 backdrop-blur-sm sticky top-0 z-50 border-b border-[var(--border)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <a href="/" className="flex items-center space-x-3 text-2xl font-bold text-[var(--primary)] no-underline">
                        <span className="w-9 h-9 text-[var(--primary)]">{ICONS.logo}</span>
                        <span>{t.title}</span>
                    </a>
                    <div className="relative" ref={langMenuRef}>
                        <button
                            onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                            className="flex items-center p-2 rounded-md text-gray-600 hover:bg-gray-100 hover:text-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                            aria-label={t.changeLanguageAriaLabel}
                        >
                            <div className="w-6 h-6">{ICONS.language}</div>
                            <span className="ml-2 font-medium hidden sm:inline">{currentLanguage?.name}</span>
                        </button>
                        {isLangMenuOpen && (
                            <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-xl border border-gray-200 z-50">
                                <ul className="py-1">
                                    {languages.map((language) => (
                                        <li key={language.code}>
                                            <button
                                                onClick={() => {
                                                    onLanguageChange(language.code);
                                                    setIsLangMenuOpen(false);
                                                }}
                                                className={`w-full text-left px-4 py-2 text-sm ${lang === language.code ? 'font-bold text-[var(--primary)] bg-green-50' : 'text-gray-700'} hover:bg-gray-100`}
                                            >
                                                {language.name}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};