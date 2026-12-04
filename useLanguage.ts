import { useCallback, useEffect, useState } from 'react';
import { Lang } from '../types/lab';

const LANG_STORAGE_KEY = 'benchwork_lang_v1';

function detectInitialLang(): Lang {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'mn') return saved;
    if (typeof navigator !== 'undefined' && navigator.language.toLowerCase().startsWith('mn')) {
      return 'mn';
    }
  } catch {
    // ignore
  }
  return 'en';
}

export function useLanguage() {
  const [lang, setLangState] = useState<Lang>(() => detectInitialLang());

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore
    }
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
  }, []);

  return { lang, setLang };
}
