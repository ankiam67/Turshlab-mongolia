import React from 'react';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { EXPERIMENTS, getLocalizedExperiment } from '../data/experiments';
import { UI_TEXT } from '../i18n/translations';
import { ExperimentId, Lang, NotebookEntry } from '../types/lab';
import { DataLogPanel } from './DataLogPanel';
import { LanguageToggle } from './LanguageToggle';
import { EnzymeCatalysisSim } from './sims/EnzymeCatalysisSim';
import { IdealGasSim } from './sims/IdealGasSim';
import { OhmsLawSim } from './sims/OhmsLawSim';
import { PendulumSim } from './sims/PendulumSim';
import { PhotosynthesisSim } from './sims/PhotosynthesisSim';
import { TitrationSim } from './sims/TitrationSim';

interface ExperimentWorkspaceProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  experimentId: ExperimentId;
  entry: NotebookEntry;
  onBackCatalog: () => void;
  onSelectExperiment: (id: ExperimentId) => void;
  onOpenNotebook: () => void;
  onAddTrial: (values: Record<string, number | string>, note?: string) => void;
  onUpdateNote: (rowId: string, note: string) => void;
  onDeleteRow: (rowId: string) => void;
  onClearRows: () => void;
  onExportCSV: () => void;
  onToggleStep: (stepIndex: number) => void;
  onUpdateReflection: (field: 'hypothesis' | 'conclusion', text: string) => void;
}

export const ExperimentWorkspace: React.FC<ExperimentWorkspaceProps> = ({
  lang,
  onChangeLang,
  experimentId,
  entry,
  onBackCatalog,
  onSelectExperiment,
  onOpenNotebook,
  onAddTrial,
  onUpdateNote,
  onDeleteRow,
  onClearRows,
  onExportCSV,
  onToggleStep,
  onUpdateReflection,
}) => {
  const experiment = getLocalizedExperiment(experimentId, lang);
  const t = UI_TEXT[lang].workspace;

  const renderSimulation = () => {
    switch (experimentId) {
      case 'titration':
        return <TitrationSim lang={lang} onRecordTrial={onAddTrial} />;
      case 'ideal-gas':
        return <IdealGasSim lang={lang} onRecordTrial={onAddTrial} />;
      case 'enzyme-catalysis':
        return <EnzymeCatalysisSim lang={lang} onRecordTrial={onAddTrial} />;
      case 'photosynthesis':
        return <PhotosynthesisSim lang={lang} onRecordTrial={onAddTrial} />;
      case 'pendulum':
        return <PendulumSim lang={lang} onRecordTrial={onAddTrial} />;
      case 'ohms-law':
        return <OhmsLawSim lang={lang} onRecordTrial={onAddTrial} />;
    }
  };

  return (
    <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Workspace Header Bar */}
      <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-200">
        <div className="space-y-1.5">
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <button
              type="button"
              onClick={onBackCatalog}
              className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {t.allExperiments}
            </button>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-slate-700">{experiment.disciplineLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{experiment.gradeRange}</span>
          </div>

          <h1 className="font-display text-2xl font-bold text-slate-900 tracking-tight">
            {experiment.title}
          </h1>
          <p className="text-sm text-slate-600 max-w-3xl">
            {experiment.objective}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <LanguageToggle lang={lang} onChange={onChangeLang} />

          <label htmlFor="switch-exp" className="sr-only">
            {t.switchExperiment}
          </label>
          <select
            id="switch-exp"
            value={experimentId}
            onChange={(e) => onSelectExperiment(e.target.value as ExperimentId)}
            className="px-3 py-2 text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600 cursor-pointer"
          >
            {EXPERIMENTS.map((exp) => {
              const loc = getLocalizedExperiment(exp.id, lang);
              return (
                <option key={exp.id} value={exp.id}>
                  {loc.disciplineLabel}: {loc.shortTitle}
                </option>
              );
            })}
          </select>

          <button
            type="button"
            onClick={onOpenNotebook}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            {t.fullNotebook}
          </button>
        </div>
      </div>

      {/* Simulation Bench */}
      {renderSimulation()}

      {/* Integrated Data Recorder, Live Plotter & Procedure */}
      <DataLogPanel
        lang={lang}
        experiment={experiment}
        entry={entry}
        onUpdateNote={onUpdateNote}
        onDeleteRow={onDeleteRow}
        onClearRows={onClearRows}
        onExportCSV={onExportCSV}
        onToggleStep={onToggleStep}
        onUpdateReflection={onUpdateReflection}
      />
    </main>
  );
};
