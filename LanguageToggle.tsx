import React from 'react';
import { Languages } from 'lucide-react';
import { Lang } from '../types/lab';

interface LanguageToggleProps {
  lang: Lang;
  onChange: (lang: Lang) => void;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({ lang, onChange }) => {
  return (
    <div
      role="group"
      aria-label={lang === 'mn' ? 'Хэл сонгох' : 'Select language'}
      className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg shrink-0"
    >
      <span className="pl-2 pr-1 text-slate-500 hidden sm:inline-flex items-center" aria-hidden="true">
        <Languages className="w-3.5 h-3.5" />
      </span>
      <button
        type="button"
        onClick={() => onChange('en')}
        aria-pressed={lang === 'en'}
        className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
          lang === 'en'
            ? 'bg-white text-slate-900 shadow-xs'
            : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => onChange('mn')}
        aria-pressed={lang === 'mn'}
        className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
          lang === 'mn'
            ? 'bg-white text-slate-900 shadow-xs'
            : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        МН
      </button>
    </div>
  );
};
