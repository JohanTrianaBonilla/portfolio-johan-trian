'use client';

import { createContext, useContext, useEffect, useState } from 'react';

import type { Language } from '../_data/portfolio-content';

const STORAGE_KEY = 'portfolio-language';

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

/**
 * Comparte el idioma entre todas las páginas y lo recuerda en el navegador.
 * Primera visita: usa el idioma del navegador (inglés si no es español).
 */
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('es');

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'es' || saved === 'en') {
      setLanguageState(saved);
    } else if (!navigator.language.toLowerCase().startsWith('es')) {
      setLanguageState('en');
    }
  }, []);

  // Mantiene <html lang> sincronizado (accesibilidad y traductores).
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (next: Language) => {
    setLanguageState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  };

  return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('useLanguage debe usarse dentro de <LanguageProvider>');
  return value;
}
