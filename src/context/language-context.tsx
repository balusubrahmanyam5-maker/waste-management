
"use client";

import React, { createContext, useState, useEffect, useCallback } from 'react';
import en from '@/locales/en.json';
import ta from '@/locales/ta.json';
import te from '@/locales/te.json';
import hi from '@/locales/hi.json';
import ml from '@/locales/ml.json';
import kn from '@/locales/kn.json';
import mr from '@/locales/mr.json';
import bn from '@/locales/bn.json';
import pa from '@/locales/pa.json';

const translations: { [key: string]: any } = { en, ta, te, hi, ml, kn, mr, bn, pa };

type LanguageContextType = {
  language: string;
  setLanguage: (language: string) => void;
  t: (key: string) => string;
};

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguageState] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferred_language');
    if (savedLanguage && translations[savedLanguage]) {
      setLanguageState(savedLanguage);
    }
  }, []);

  const setLanguage = (lang: string) => {
    if (translations[lang]) {
      setLanguageState(lang);
      localStorage.setItem('preferred_language', lang);
    }
  };

  const t = useCallback((key: string): string => {
    const keys = key.split('.');
    
    let current = translations[language];
    for (const k of keys) {
        current = current?.[k];
    }

    if (current !== undefined) {
        return current;
    }

    // Fallback to English if translation is not found
    if (language !== 'en') {
        let fallback = translations.en;
        for (const k of keys) {
            fallback = fallback?.[k];
        }
        if (fallback !== undefined) {
            return fallback;
        }
    }

    return key;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
