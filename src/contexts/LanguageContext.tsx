import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../i18n';
import type { TranslationStructure, Language } from '../i18n';

interface LanguageContextType {
    language: Language;
    toggleLanguage: () => void;
    t: TranslationStructure;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [language, setLanguage] = useState<Language>(() => {
        if (typeof window !== 'undefined') {
            // Highest priority: ?lang= URL param (for sharing links with forced language)
            const params = new URLSearchParams(window.location.search);
            const urlLang = params.get('lang');
            if (urlLang === 'ru' || urlLang === 'en') {
                localStorage.setItem('language', urlLang);
                // Clean the param from URL without reloading the page
                params.delete('lang');
                const newSearch = params.toString();
                const newUrl = window.location.pathname + (newSearch ? `?${newSearch}` : '') + window.location.hash;
                history.replaceState(null, '', newUrl);
                return urlLang;
            }

            // Fallback: previously saved language
            const savedLanguage = localStorage.getItem('language');
            if (savedLanguage) {
                return savedLanguage as Language;
            }

            // Last resort: auto detect browser language
            const browserLang = navigator.language.toLowerCase();
            return browserLang.startsWith('ru') ? 'ru' : 'en';
        }
        return 'ru';
    });

    useEffect(() => {
        localStorage.setItem('language', language);
        if (typeof document !== 'undefined') {
            document.documentElement.lang = language;
        }
    }, [language]);

    const toggleLanguage = () => {
        setLanguage((prev) => (prev === 'ru' ? 'en' : 'ru'));
    };

    const t = translations[language];

    return (
        <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
