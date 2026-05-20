'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from 'react';

type Language = 'en' | 'chr';

interface LanguageContextValue {
  language: Language;
  toggle: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: 'en',
  toggle: () => {},
});

const STORAGE_KEY = 'cn-language';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'chr' || stored === 'en') {
      setLanguage(stored);
    }
  }, []);

  function toggle() {
    setLanguage((prev) => {
      const next: Language = prev === 'en' ? 'chr' : 'en';
      localStorage.setItem(STORAGE_KEY, next);
      return next;
    });
  }

  return (
    <LanguageContext.Provider value={{ language, toggle }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

interface LanguageToggleButtonProps {
  className?: string;
}

export function LanguageToggleButton({ className }: LanguageToggleButtonProps) {
  const { language, toggle } = useLanguage();

  return (
    <button
      onClick={toggle}
      aria-label={
        language === 'en'
          ? 'Switch to Cherokee syllabary'
          : 'Switch to English'
      }
      className={className}
    >
      {language === 'en' ? (
        <span lang="chr" className="font-cherokee text-sm">
          ᎠᏂᎩᏚᏩᎩ
        </span>
      ) : (
        <span className="text-sm font-semibold">English</span>
      )}
    </button>
  );
}
