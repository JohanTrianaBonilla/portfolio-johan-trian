'use client';

import { createContext, useContext, useEffect, useSyncExternalStore } from 'react';

import type { Language } from '../_data/portfolio-content';

const STORAGE_KEY = 'portfolio-language';

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

function readLanguage(): Language {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === 'es' || saved === 'en') return saved;
  return navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en';
}

function setLanguage(next: Language) {
  window.localStorage.setItem(STORAGE_KEY, next);
  listeners.forEach((notify) => notify());
}

/**
 * Comparte el idioma entre todas las páginas y lo recuerda en el navegador.
 * Primera visita: usa el idioma del navegador (inglés si no es español).
 */
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // El servidor siempre entrega la página en español.
  const language = useSyncExternalStore<Language>(subscribe, readLanguage, () => 'es');

  // Mantiene <html lang> sincronizado (accesibilidad y traductores).
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('useLanguage debe usarse dentro de <LanguageProvider>');
  return value;
}
