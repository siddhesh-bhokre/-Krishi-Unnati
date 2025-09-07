import React, { useState, useRef, useEffect } from 'react';
import { ICONS } from '../constants';
import type { SchemeFinderViewTranslation } from '../lib/translations';
import { findMatchingSchemes } from '../lib/rag';
import type { Scheme } from '../lib/schemes-data';

interface SchemeFinderViewProps {
  t: SchemeFinderViewTranslation;
  onBack: () => void;
}

interface Message {
    type: 'user' | 'bot' | 'error';
    text?: string;
    schemes?: Scheme[];
}

export const SchemeFinderView: React.FC<SchemeFinderViewProps> = ({ t, onBack }) => {
    const [messages, setMessages] = useState<Message[]>([{ type: 'bot', text: t.welcomeMessage }]);
    const [query, setQuery] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim() || isLoading) return;

        const userMessage: Message = { type: 'user', text: query };
        setMessages(prev => [...prev, userMessage]);
        setQuery('');
        setIsLoading(true);

        try {
            const results = await findMatchingSchemes(query);
            if (results.length > 0) {
                const botMessage: Message = { type: 'bot', schemes: results };
                setMessages(prev => [...prev, botMessage]);
            } else {
                const errorMessage: Message = { type: 'error', text: t.errorMessage };
                setMessages(prev => [...prev, errorMessage]);
            }
        } catch (error) {
            console.error(error);
            const errorMessage: Message = { type: 'error', text: "An unexpected error occurred." };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <div className="max-w-2xl mx-auto flex flex-col h-[calc(100vh-10rem)] bg-white rounded-2xl shadow-lg border border-gray-200/80">
            <header className="p-4 border-b flex items-center">
                 <button onClick={onBack} className="p-2 rounded-full hover:bg-gray-200 mr-2">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                    </svg>
                    <span className="sr-only">{t.backButton}</span>
                </button>
                <h2 className="text-xl font-bold text-gray-800">{t.title}</h2>
            </header>

            <main className="flex-1 p-4 overflow-y-auto space-y-4">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-md p-3 rounded-lg ${
                            msg.type === 'user' ? 'bg-[var(--primary)] text-white' : 
                            msg.type === 'error' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'
                        }`}>
                            {msg.text && <p>{msg.text}</p>}
                            {msg.schemes && (
                                <div className="space-y-3">
                                    {msg.schemes.map(scheme => (
                                        <div key={scheme.id} className="p-3 bg-white/50 rounded">
                                            <h3 className="font-bold">{scheme.title}</h3>
                                            <p className="text-sm mt-1">{scheme.summary}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
                 {isLoading && (
                    <div className="flex justify-start">
                        <div className="max-w-md p-3 rounded-lg bg-gray-100 text-gray-800">
                           <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse"></div>
                                <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse [animation-delay:0.2s]"></div>
                                <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse [animation-delay:0.4s]"></div>
                           </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </main>

            <footer className="p-4 border-t">
                <form onSubmit={handleSubmit} className="flex items-center space-x-2">
                    <input
                        type="text"
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        placeholder={t.inputPlaceholder}
                        className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--ring)] focus:outline-none"
                    />
                    <button type="submit" disabled={isLoading} className="p-3 bg-[var(--secondary)] text-white rounded-lg hover:bg-amber-600 disabled:bg-amber-300">
                        {ICONS.arrowRight}
                        <span className="sr-only">{t.submitButton}</span>
                    </button>
                </form>
            </footer>
        </div>
    );
};
