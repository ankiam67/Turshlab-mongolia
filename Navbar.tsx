import React from 'react';
import { Languages } from 'lucide-react';
import { UI_TEXT } from '../i18n/translations';
import { Discipline, Lang } from '../types/lab';

export type AppRoute =
  | { view: 'catalog'; filter: 'all' | Discipline }
  | { view: 'equipment' }
  | { view: 'exam' }
  | { view: 'experiment'; experimentId: string }
  | { view: 'notebook' };

interface NavbarProps {
  lang: Lang;
  route: AppRoute;
  onToggleLang: () => void;
  onNavigateCatalog: (filter?: 'all' | Discipline) => void;
  onNavigateEquipment: () => void;
  onNavigateExam: () => void;
  onNavigateNotebook: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  route,
  onToggleLang,
  onNavigateCatalog,
  onNavigateEquipment,
  onNavigateExam,
  onNavigateNotebook,
}) => {
  const t = UI_TEXT[lang];
  const isLabActive = route.view === 'catalog' || route.view === 'experiment';

  const navLinkClass = (active: boolean) =>
    `text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 pb-0.5 border-b-2 ${
      active
        ? 'text-slate-900 border-blue-600'
        : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
    }`;

  const langButtonLabel =
    lang === 'en'
      ? UI_TEXT.en.nav.switchToMongolian
      : UI_TEXT.mn.nav.switchToEnglish;

  return (
    <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigateCatalog('all')}
          className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 rounded"
        >
          {t.brand}
        </button>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8"
        >
          <button
            type="button"
            onClick={() => onNavigateCatalog('all')}
            className={`${navLinkClass(isLabActive)} cursor-pointer`}
          >
            {t.nav.laboratory}
          </button>
          <button
            type="button"
            onClick={onNavigateEquipment}
            className={`${navLinkClass(route.view === 'equipment')} cursor-pointer`}
          >
            {t.nav.equipment}
          </button>
          <button
            type="button"
            onClick={onNavigateExam}
            className={`${navLinkClass(route.view === 'exam')} cursor-pointer`}
          >
            {t.nav.exam}
          </button>
          <button
            type="button"
            onClick={onNavigateNotebook}
            className={`${navLinkClass(route.view === 'notebook')} cursor-pointer`}
          >
            {t.nav.notebook}
          </button>
        </nav>

        {/* Zone 3: 1 primary action button — instant English / Mongolian switch */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'en' ? 'Switch language to Mongolian' : 'Switch language to English'}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <Languages className="w-4 h-4" aria-hidden="true" />
            <span>{langButtonLabel}</span>
          </button>
        </div>
      </div>

      {/* Compact mobile navigation row */}
      <nav
        aria-label="Mobile Primary"
        className="flex md:hidden items-center justify-around border-t border-slate-100 px-2 h-10 bg-white overflow-x-auto"
      >
        <button
          type="button"
          onClick={() => onNavigateCatalog('all')}
          className={`text-xs font-medium px-2.5 py-1 whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
            isLabActive
              ? 'text-slate-900 border-blue-600'
              : 'text-slate-600 border-transparent'
          }`}
        >
          {t.nav.laboratory}
        </button>
        <button
          type="button"
          onClick={onNavigateEquipment}
          className={`text-xs font-medium px-2.5 py-1 whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
            route.view === 'equipment'
              ? 'text-slate-900 border-blue-600'
              : 'text-slate-600 border-transparent'
          }`}
        >
          {t.nav.equipment}
        </button>
        <button
          type="button"
          onClick={onNavigateExam}
          className={`text-xs font-medium px-2.5 py-1 whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
            route.view === 'exam'
              ? 'text-slate-900 border-blue-600'
              : 'text-slate-600 border-transparent'
          }`}
        >
          {t.nav.exam}
        </button>
        <button
          type="button"
          onClick={onNavigateNotebook}
          className={`text-xs font-medium px-2.5 py-1 whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
            route.view === 'notebook'
              ? 'text-slate-900 border-blue-600'
              : 'text-slate-600 border-transparent'
          }`}
        >
          {t.nav.notebook}
        </button>
      </nav>
    </header>
  );
};
