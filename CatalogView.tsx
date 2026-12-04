import React, { useState } from 'react';
import { ArrowRight, FlaskConical, Microscope, Zap } from 'lucide-react';
import { DISCIPLINE_BANNERS, EXPERIMENTS, getLocalizedExperiment } from '../data/experiments';
import { UI_TEXT } from '../i18n/translations';
import { Discipline, ExperimentId, Lang, NotebookStore } from '../types/lab';
import { LanguageToggle } from './LanguageToggle';

interface CatalogViewProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  filter: 'all' | Discipline;
  notebook: NotebookStore;
  onChangeFilter: (f: 'all' | Discipline) => void;
  onSelectExperiment: (id: ExperimentId) => void;
  onOpenEquipment: () => void;
  onOpenExam: () => void;
  onOpenNotebook: () => void;
}

const DISCIPLINE_COLOR: Record<Discipline, string> = {
  chemistry: 'text-sky-700',
  biology: 'text-emerald-700',
  physics: 'text-amber-700',
};

export const CatalogView: React.FC<CatalogViewProps> = ({
  lang,
  onChangeLang,
  filter,
  notebook,
  onChangeFilter,
  onSelectExperiment,
  onOpenEquipment,
  onOpenExam,
  onOpenNotebook,
}) => {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const t = UI_TEXT[lang].catalog;

  const visibleExperiments = (
    filter === 'all'
      ? EXPERIMENTS
      : EXPERIMENTS.filter((e) => e.discipline === filter)
  ).map((e) => getLocalizedExperiment(e.id, lang));

  const totalTrials = Object.values(notebook).reduce(
    (sum, entry) => sum + entry.rows.length,
    0
  );

  const renderFallbackIcon = (d: Discipline) => {
    if (d === 'chemistry') return <FlaskConical className="w-8 h-8 text-sky-600" />;
    if (d === 'biology') return <Microscope className="w-8 h-8 text-emerald-600" />;
    return <Zap className="w-8 h-8 text-amber-600" />;
  };

  return (
    <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12 space-y-12">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-5 flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-7 sm:p-9">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-medium text-slate-500 tracking-wide">
                {t.kicker}
              </p>
              <LanguageToggle lang={lang} onChange={onChangeLang} />
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-[1.15] text-balance">
              {t.heroTitle}
            </h1>
            <p className="text-[15px] text-slate-600 leading-relaxed max-w-xl">
              {t.heroDesc}
            </p>
          </div>

          <div className="pt-8 mt-8 border-t border-slate-100 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onSelectExperiment('titration')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.startCta}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenEquipment}
              className="px-3.5 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.equipmentCta}
            </button>
            <button
              type="button"
              onClick={onOpenExam}
              className="px-3.5 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.examCta}
            </button>
            <button
              type="button"
              onClick={onOpenNotebook}
              className="px-3.5 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
            >
              {t.notebookCta(totalTrials)}
            </button>
          </div>
        </div>

        {/* 3-Subject Studio Photography Showcase */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch">
          {DISCIPLINE_BANNERS.map((banner) => {
            const count = EXPERIMENTS.filter((e) => e.discipline === banner.discipline).length;
            const hasError = imgErrors[banner.discipline];
            const discText = t.disciplines[banner.discipline];
            return (
              <button
                key={banner.discipline}
                type="button"
                onClick={() => onChangeFilter(banner.discipline)}
                className="group text-left bg-white border border-slate-200 hover:border-slate-300 rounded-xl overflow-hidden flex flex-col transition-colors duration-150 cursor-pointer"
              >
                <div className="relative aspect-[4/3] sm:aspect-auto sm:flex-1 min-h-[180px] bg-slate-100 overflow-hidden">
                  {!hasError ? (
                    <img
                      src={banner.imagePath}
                      alt={banner.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, [banner.discipline]: true }))
                      }
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-slate-100 to-slate-200">
                      {renderFallbackIcon(banner.discipline)}
                      <span className="mt-2 text-xs font-medium text-slate-600">
                        {discText.title} {t.benchFallbackSuffix}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-4 border-t border-slate-100">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-base font-semibold text-slate-900">
                      {discText.title}
                    </h2>
                    <span className="text-xs text-slate-500 font-mono tabular-nums">
                      {t.labsCount(count)}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 leading-snug">
                    {discText.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Experiment Catalog Grid */}
      <section aria-labelledby="catalog-heading" className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2
              id="catalog-heading"
              className="font-display text-2xl font-semibold text-slate-900 tracking-tight"
            >
              {t.sectionTitle}
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">
              {t.sectionSubtitle}
            </p>
          </div>

          {/* Functional Segmented Filter */}
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
            {(['all', 'chemistry', 'biology', 'physics'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => onChangeFilter(tab)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab === 'all' ? t.filterAll : t.disciplines[tab].title}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleExperiments.map((exp, idx) => {
            const trials = notebook[exp.id]?.rows.length ?? 0;
            const stepsDone = notebook[exp.id]?.completedSteps.length ?? 0;
            return (
              <article
                key={exp.id}
                className="bg-white border border-slate-200 hover:border-slate-300 rounded-xl p-6 flex flex-col justify-between transition-colors duration-150"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className={`font-semibold ${DISCIPLINE_COLOR[exp.discipline]}`}>
                      {exp.disciplineLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{exp.gradeRange}</span>
                    <span aria-hidden="true">·</span>
                    <span>{exp.duration}</span>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-slate-900 leading-snug">
                    0{idx + 1}. {exp.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {exp.objective}
                  </p>

                  <div className="pt-1">
                    <p className="font-mono text-xs text-slate-700 bg-slate-50 border border-slate-200/80 rounded-md px-3 py-2 overflow-x-auto whitespace-nowrap">
                      {exp.equation}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <div className="text-xs text-slate-500 font-mono tabular-nums">
                    {trials} {trials === 1 ? t.trialSingular : t.trialPlural} · {stepsDone}/{exp.procedureSteps.length} {t.stepsLabel}
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectExperiment(exp.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-blue-600 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.openBench}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
};
