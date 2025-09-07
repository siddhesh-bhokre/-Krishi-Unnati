import React, { useState, useEffect } from 'react';
import { MarketChart } from './MarketChart';
import { ICONS } from '../constants';
import type { MarketViewTranslation } from '../lib/translations';
import { GoogleGenAI } from "@google/genai";
import { marked } from 'marked';

interface MarketViewProps {
  t: MarketViewTranslation;
  onBack: () => void;
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Mock data for the chart
const mockChartData = [
  { label: '7 दिवसांपूर्वी', value: 1150 },
  { label: '6 दिवसांपूर्वी', value: 1180 },
  { label: '5 दिवसांपूर्वी', value: 1210 },
  { label: '4 दिवसांपूर्वी', value: 1200 },
  { label: '3 दिवसांपूर्वी', value: 1250 },
  { label: '2 दिवसांपूर्वी', value: 1280 },
  { label: 'काल', value: 1250 },
];

export const MarketView: React.FC<MarketViewProps> = ({ t, onBack }) => {
    const [analysis, setAnalysis] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchAnalysis = async () => {
            setIsLoading(true);
            try {
                const cropName = "Tomato";
                const dataString = JSON.stringify(mockChartData);
                
                const prompt = t.prompt(cropName, dataString);
                
                const response = await ai.models.generateContent({
                    model: 'gemini-2.5-flash',
                    contents: prompt,
                });

                setAnalysis(response.text);

            } catch (error) {
                console.error("Failed to fetch market analysis:", error);
                setAnalysis("Could not fetch AI analysis at this time.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchAnalysis();
    }, [t]);

    const parseMarkdown = (text: string) => {
        const rawMarkup = marked(text, { breaks: true });
        return { __html: rawMarkup };
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center space-x-4">
                <button onClick={onBack} className="p-2 rounded-full hover:bg-gray-200">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                    </svg>
                    <span className="sr-only">{t.backButton}</span>
                </button>
                <h2 className="text-3xl font-bold text-gray-800">{t.title}</h2>
            </div>
            
            <MarketChart data={mockChartData} title={t.chartTitle} yAxisLabel={t.yAxisLabel} />

            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200/80">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">{t.analysisTitle}</h3>
                {isLoading ? (
                    <div className="flex items-center space-x-3">
                        <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-[var(--primary)]"></div>
                        <p className="text-gray-600">{t.analysisLoading}</p>
                    </div>
                ) : (
                    analysis && <div className="prose max-w-none" dangerouslySetInnerHTML={parseMarkdown(analysis)} />
                )}
            </div>
        </div>
    );
};
