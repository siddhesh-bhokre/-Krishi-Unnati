import React, { useState, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import { marked } from 'marked';
import type { DiseaseDetectionViewTranslation } from '../lib/translations';

interface DiseaseDetectionViewProps {
    t: DiseaseDetectionViewTranslation;
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const DiseaseDetectionView: React.FC<DiseaseDetectionViewProps> = ({ t }) => {
    const [image, setImage] = useState<string | null>(null);
    const [result, setResult] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const supportedTypes = ['image/jpeg', 'image/png', 'image/webp'];
            if (!supportedTypes.includes(file.type)) {
                setError(t.errorUnsupported);
                setImage(null);
                setResult(null);
                if (fileInputRef.current) fileInputRef.current.value = "";
                return;
            }

            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result as string);
                setResult(null);
                setError(null);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleAnalyze = async () => {
        if (!image) {
            setError(t.errorNoImage);
            return;
        }

        setIsLoading(true);
        setResult(null);
        setError(null);

        try {
            const base64Data = image.split(',')[1];
            const mimeType = image.split(';')[0].split(':')[1];
            const imagePart = { inlineData: { mimeType, data: base64Data } };
            const textPart = { text: t.prompt };
            
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: { parts: [imagePart, textPart] },
            });
            
            setResult(response.text);

        } catch (err) {
            console.error("Error analyzing image:", err);
            setError(t.errorApi);
        } finally {
            setIsLoading(false);
        }
    };
    
    const parseMarkdown = (text: string) => {
        const rawMarkup = marked(text, { breaks: true });
        return { __html: rawMarkup };
    };

    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200/80 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">{t.title}</h2>
            <div className="space-y-4">
                <input
                    type="file"
                    accept="image/png, image/jpeg, image/webp"
                    onChange={handleImageChange}
                    ref={fileInputRef}
                    className="hidden"
                />
                <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full px-4 py-3 bg-gray-50 text-gray-700 font-semibold rounded-lg border-2 border-dashed border-gray-300 hover:bg-green-50 hover:border-[var(--primary)] transition"
                >
                    {image ? t.changeButton : t.uploadButton}
                </button>

                {error && <p className="text-red-600 text-center font-semibold">{error}</p>}

                {image && (
                    <div className="p-2 border border-gray-200 rounded-lg bg-gray-50">
                        <img src={image} alt={t.uploadedImageAlt} className="max-h-80 mx-auto rounded-md shadow-sm" />
                    </div>
                )}

                <button
                    onClick={handleAnalyze}
                    disabled={!image || isLoading}
                    className="w-full px-6 py-3 bg-[var(--secondary)] text-white font-bold rounded-lg hover:bg-amber-600 disabled:bg-amber-300 disabled:cursor-not-allowed transition-colors"
                >
                    {isLoading ? t.analyzingButton : t.analyzeButton}
                </button>
            </div>

            {isLoading && (
                <div className="text-center mt-6">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[var(--primary)]"></div>
                    <p className="mt-2 text-gray-600">{t.analysisMessage}</p>
                </div>
            )}
            
            {result && (
                <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
                    <h3 className="text-xl font-bold mb-2 text-gray-800">{t.analysisResultTitle}</h3>
                    <div className="prose max-w-none" dangerouslySetInnerHTML={parseMarkdown(result)} />
                </div>
            )}
        </div>
    );
};