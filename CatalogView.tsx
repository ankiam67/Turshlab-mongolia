import { useState } from 'react';
import {
  FlaskConical,
  Atom,
  Dna,
  ArrowRight,
  Search,
  CheckCircle2,
  BookOpen,
  Microscope,
  ClipboardCheck,
  Sparkles,
} from 'lucide-react';
import { EXPERIMENTS } from './experiments';
import { Discipline, ExperimentId, LabNotebookStore } from './lab';
import { Lang, UI_TEXT } from './translations';
import { LanguageToggle } from './LanguageToggle';
import chemistryBenchImg from './chemistry_lab_bench_1796192337437.jpg';
import physicsBenchImg from './physics_lab_bench_1796192338418.jpg';
import biologyBenchImg from './biology_lab_bench_1796192336874.jpg';

interface CatalogViewProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  filter: 'all' | Discipline;
  notebook: LabNotebookStore;
  onChangeFilter: (f: 'all' | Discipline) => void;
  onSelectExperiment: (id: ExperimentId) => void;
  onOpenEquipment: () => void;
  onOpenExam: () => void;
  onOpenNotebook: () => void;
}

const DISCIPLINE_META: Record<
  Discipline,
  {
    badgeBg: string;
    badgeText: string;
    borderHover: string;
    buttonBg: string;
    accentText: string;
    icon: typeof FlaskConical;
  }
> = {
  chemistry: {
    badgeBg: 'bg-teal-50 border-teal-200',
    badgeText: 'text-teal-800',
    borderHover: 'hover:border-teal-400',
    buttonBg: 'bg-teal-700 hover:bg-teal-800 text-white',
    accentText: 'text-teal-700',
    icon: FlaskConical,
  },
  physics: {
    badgeBg: 'bg-indigo-50 border-indigo-200',
    badgeText: 'text-indigo-800',
    borderHover: 'hover:border-indigo-400',
    buttonBg: 'bg-indigo-700 hover:bg-indigo-800 text-white',
    accentText: 'text-indigo-700',
    icon: Atom,
  },
  biology: {
    badgeBg: 'bg-emerald-50 border-emerald-200',
    badgeText: 'text-emerald-800',
    borderHover: 'hover:border-emerald-400',
    buttonBg: 'bg-emerald-700 hover:bg-emerald-800 text-white',
    accentText: 'text-emerald-700',
    icon: Dna,
  },
};

export function CatalogView({
  lang,
  onChangeLang,
  filter,
  notebook,
  onChangeFilter,
  onSelectExperiment,
  onOpenEquipment,
  onOpenExam,
  onOpenNotebook,
}: CatalogViewProps) {
  const [query, setQuery] = useState('');
  const t = UI_TEXT[lang].catalog;
  const discLabels = UI_TEXT[lang].disciplines;

  const benchPhotos: {
    id: ExperimentId;
    discipline: Discipline;
    src: string;
    alt: string;
    caption: string;
    sub: string;
  }[] = [
    {
      id: 'titration',
      discipline: 'chemistry',
      src: chemistryBenchImg,
      alt:
        lang === 'en'
          ? 'Chemistry laboratory bench with glassware, burette, and reagent bottles'
          : 'Бюрет, шилэн сав, урвалжийн шилтэй химийн лабораторийн ширээ',
      caption: t.benchChem,
      sub: t.benchChemSub,
    },
    {
      id: 'pendulum',
      discipline: 'physics',
      src: physicsBenchImg,
      alt:
        lang === 'en'
          ? 'Physics laboratory bench with pendulum stand, circuit components, and optical apparatus'
          : 'Дүүжин, хэлхээний эд анги, оптикийн багажтай физикийн лабораторийн ширээ',
      caption: t.benchPhys,
      sub: t.benchPhysSub,
    },
    {
      id: 'enzyme-catalysis',
      discipline: 'biology',
      src: biologyBenchImg,
      alt:
        lang === 'en'
          ? 'Biology laboratory bench with microscope, petri dishes, and pipettes'
          : 'Микроскоп, петрийн аяга, пипетктэй биологийн лабораторийн ширээ',
      caption: t.benchBio,
      sub: t.benchBioSub,
    },
  ];

  const filtered = EXPERIMENTS.filter((exp) => {
    const matchesDisc = filter === 'all' || exp.discipline === filter;
    const q = query.trim().toLowerCase();
    if (!q) return matchesDisc;
    const loc = exp[lang];
    return (
      matchesDisc &&
      (loc.title.toLowerCase().includes(q) ||
        loc.subtitle.toLowerCase().includes(q) ||
        loc.summary.toLowerCase().includes(q) ||
        exp.discipline.toLowerCase().includes(q) ||
        discLabels[exp.discipline].toLowerCase().includes(q))
    );
  });

  const totalTrialsLogged = Object.values(notebook).reduce(
    (sum, entry) => sum + entry.trials.length,
    0
  );

  const filterTabs: { id: 'all' | Discipline; label: string; count: number }[] = [
    { id: 'all', label: t.allLabs, count: EXPERIMENTS.length },
    {
      id: 'chemistry',
      label: discLabels.chemistry,
      count: EXPERIMENTS.filter((e) => e.discipline === 'chemistry').length,
    },
    {
      id: 'physics',
      label: discLabels.physics,
      count: EXPERIMENTS.filter((e) => e.discipline === 'physics').length,
    },
    {
      id: 'biology',
      label: discLabels.biology,
      count: EXPERIMENTS.filter((e) => e.discipline === 'biology').length,
    },
  ];

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-teal-50 text-teal-800 border border-teal-200">
                <Sparkles className="w-3.5 h-3.5" />
                {t.badge}
              </span>
              <LanguageToggle lang={lang} onChange={onChangeLang} />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              {t.heroTitle}
            </h1>
            <p className="text-slate-600 text-base leading-relaxed">{t.heroDesc}</p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onSelectExperiment('titration')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-teal-700 text-white hover:bg-teal-800 transition-colors cursor-pointer"
              >
                {t.startFirstLab}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onOpenEquipment}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-amber-50 text-amber-900 border border-amber-300 hover:bg-amber-100 transition-colors cursor-pointer"
              >
                <Microscope className="w-4 h-4" />
                {t.browseEquipment}
              </button>
              <button
                type="button"
                onClick={onOpenExam}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-indigo-50 text-indigo-900 border border-indigo-200 hover:bg-indigo-100 transition-colors cursor-pointer"
              >
                <ClipboardCheck className="w-4 h-4" />
                {t.takeExam}
              </button>
              <button
                type="button"
                onClick={onOpenNotebook}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-slate-100 text-slate-800 hover:bg-slate-200 transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                {t.openNotebook} ({totalTrialsLogged})
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:w-[440px] shrink-0">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <div className="text-2xl font-bold text-slate-900">6</div>
              <div className="text-xs font-medium text-slate-600 mt-0.5">{t.statSimulations}</div>
              <div className="text-[11px] text-slate-400 mt-1">{t.statSimulationsSub}</div>
            </div>
            <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-4">
              <div className="text-2xl font-bold text-amber-950">18</div>
              <div className="text-xs font-medium text-amber-900 mt-0.5">{t.statEquipment}</div>
              <div className="text-[11px] text-amber-800/80 mt-1">{t.statEquipmentSub}</div>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <div className="text-2xl font-bold text-slate-900">{totalTrialsLogged}</div>
              <div className="text-xs font-medium text-slate-600 mt-0.5">{t.statTrials}</div>
              <div className="text-[11px] text-slate-400 mt-1">{t.statTrialsSub}</div>
            </div>
          </div>
        </div>

        <div className="mt-7 pt-6 border-t border-slate-100">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {t.benchGalleryTitle}
            </span>
            <span className="text-xs text-slate-400">{t.benchGalleryHint}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {benchPhotos.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => onSelectExperiment(photo.id)}
                className="group text-left rounded-xl overflow-hidden border border-slate-200 bg-slate-50 hover:border-teal-400 transition-all cursor-pointer"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-200">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                <div className="p-3">
                  <div className="text-xs font-semibold text-slate-900 group-hover:text-teal-700 transition-colors">
                    {photo.caption}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{photo.sub}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {filterTabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onChangeFilter(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {tab.label}{' '}
                  <span
                    className={`ml-1 text-xs ${
                      active ? 'text-slate-300' : 'text-slate-400'
                    }`}
                  >
                    ({tab.count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((exp) => {
            const meta = DISCIPLINE_META[exp.discipline];
            const Icon = meta.icon;
            const entry = notebook[exp.id];
            const trialCount = entry.trials.length;
            const loc = exp[lang];

            return (
              <div
                key={exp.id}
                className={`bg-white border border-slate-200 ${meta.borderHover} rounded-2xl p-6 flex flex-col justify-between transition-all shadow-2xs hover:shadow-md`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold border ${meta.badgeBg} ${meta.badgeText}`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {discLabels[exp.discipline]}
                    </span>
                    {trialCount > 0 && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {trialCount} {trialCount === 1 ? t.trialSingular : t.trialPlural}
                      </span>
                    )}
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-slate-900">{loc.title}</h2>
                    <p className={`text-xs font-medium mt-0.5 ${meta.accentText}`}>
                      {loc.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">{loc.summary}</p>

                  <div className="bg-slate-50 border border-slate-200/80 rounded-lg px-3.5 py-2.5">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      {t.coreRelationship}
                    </div>
                    <div className="text-xs font-mono text-slate-800 mt-0.5">
                      {loc.formulaHint}
                    </div>
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">
                    {exp.parameters.length} {t.controlsCount} · {exp.columns.length}{' '}
                    {t.columnsCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectExperiment(exp.id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${meta.buttonBg}`}
                  >
                    {t.openLab}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-2">
            <p className="text-slate-700 font-medium">{t.noMatchTitle}</p>
            <p className="text-sm text-slate-500">{t.noMatchDesc}</p>
          </div>
        )}
      </section>
    </div>
  );
}
