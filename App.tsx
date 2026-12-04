import { useState } from 'react';
import { CatalogView } from './components/CatalogView';
import { EquipmentView } from './components/EquipmentView';
import { ExamView } from './components/ExamView';
import { ExperimentWorkspace } from './components/ExperimentWorkspace';
import { LanguageToggle } from './components/LanguageToggle';
import { AppRoute, Navbar } from './components/Navbar';
import { NotebookView } from './components/NotebookView';
import { useLabNotebook } from './hooks/useLabNotebook';
import { useLanguage } from './hooks/useLanguage';
import { UI_TEXT } from './i18n/translations';
import { Discipline, ExperimentId } from './types/lab';

export default function App() {
  const [route, setRoute] = useState<AppRoute>({ view: 'catalog', filter: 'all' });
  const { lang, setLang } = useLanguage();
  const {
    store,
    addTrial,
    updateTrialNote,
    deleteTrial,
    clearTrials,
    updateReflection,
    toggleStep,
    exportExperimentCSV,
    exportAllJSON,
  } = useLabNotebook();

  const tFooter = UI_TEXT[lang].footer;

  const toggleLanguage = () => {
    setLang(lang === 'en' ? 'mn' : 'en');
  };

  const navigateCatalog = (filter: 'all' | Discipline = 'all') => {
    setRoute({ view: 'catalog', filter });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateEquipment = () => {
    setRoute({ view: 'equipment' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateExam = () => {
    setRoute({ view: 'exam' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateExperiment = (experimentId: ExperimentId) => {
    setRoute({ view: 'experiment', experimentId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateNotebook = () => {
    setRoute({ view: 'notebook' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        lang={lang}
        route={route}
        onToggleLang={toggleLanguage}
        onNavigateCatalog={navigateCatalog}
        onNavigateEquipment={navigateEquipment}
        onNavigateExam={navigateExam}
        onNavigateNotebook={navigateNotebook}
      />

      <div className="flex-1">
        {route.view === 'catalog' && (
          <CatalogView
            lang={lang}
            onChangeLang={setLang}
            filter={route.filter}
            notebook={store}
            onChangeFilter={(f) => setRoute({ view: 'catalog', filter: f })}
            onSelectExperiment={navigateExperiment}
            onOpenEquipment={navigateEquipment}
            onOpenExam={navigateExam}
            onOpenNotebook={navigateNotebook}
          />
        )}

        {route.view === 'equipment' && (
          <EquipmentView
            lang={lang}
            onGoToLabs={() => navigateCatalog('chemistry')}
            onGoToExam={navigateExam}
          />
        )}

        {route.view === 'exam' && (
          <ExamView
            lang={lang}
            onGoToLabs={() => navigateCatalog('all')}
            onGoToEquipment={navigateEquipment}
          />
        )}

        {route.view === 'experiment' && (
          <ExperimentWorkspace
            lang={lang}
            onChangeLang={setLang}
            experimentId={route.experimentId as ExperimentId}
            entry={store[route.experimentId as ExperimentId]}
            onBackCatalog={() => navigateCatalog('all')}
            onSelectExperiment={navigateExperiment}
            onOpenNotebook={navigateNotebook}
            onAddTrial={(values, note) =>
              addTrial(route.experimentId as ExperimentId, values, note)
            }
            onUpdateNote={(rowId, note) =>
              updateTrialNote(route.experimentId as ExperimentId, rowId, note)
            }
            onDeleteRow={(rowId) =>
              deleteTrial(route.experimentId as ExperimentId, rowId)
            }
            onClearRows={() => clearTrials(route.experimentId as ExperimentId)}
            onExportCSV={() =>
              exportExperimentCSV(route.experimentId as ExperimentId, lang)
            }
            onToggleStep={(idx) =>
              toggleStep(route.experimentId as ExperimentId, idx)
            }
            onUpdateReflection={(field, text) =>
              updateReflection(route.experimentId as ExperimentId, field, text)
            }
          />
        )}

        {route.view === 'notebook' && (
          <NotebookView
            lang={lang}
            onChangeLang={setLang}
            notebook={store}
            onOpenExperiment={navigateExperiment}
            onUpdateNote={updateTrialNote}
            onDeleteRow={deleteTrial}
            onUpdateReflection={updateReflection}
            onExportCSV={(expId) => exportExperimentCSV(expId, lang)}
            onExportAllJSON={exportAllJSON}
          />
        )}
      </div>

      <footer className="no-print border-t border-slate-200 bg-white mt-12">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <p>{tFooter.tagline}</p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => navigateCatalog('all')}
              className="hover:text-slate-900 cursor-pointer"
            >
              {tFooter.laboratory}
            </button>
            <button
              type="button"
              onClick={navigateEquipment}
              className="hover:text-slate-900 cursor-pointer"
            >
              {tFooter.equipment}
            </button>
            <button
              type="button"
              onClick={navigateExam}
              className="hover:text-slate-900 cursor-pointer"
            >
              {tFooter.exam}
            </button>
            <button
              type="button"
              onClick={navigateNotebook}
              className="hover:text-slate-900 cursor-pointer"
            >
              {tFooter.studentNotebook}
            </button>
            <LanguageToggle lang={lang} onChange={setLang} />
          </div>
        </div>
      </footer>
    </div>
  );
}
