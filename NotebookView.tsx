import React, { useState } from 'react';
import { ArrowRight, Check, Download, FileJson, Printer, Trash2 } from 'lucide-react';
import { EXPERIMENTS, getLocalizedExperiment } from '../data/experiments';
import { UI_TEXT } from '../i18n/translations';
import { ExperimentId, Lang, NotebookStore } from '../types/lab';
import { DataChart } from './DataChart';
import { LanguageToggle } from './LanguageToggle';

interface NotebookViewProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  notebook: NotebookStore;
  onOpenExperiment: (id: ExperimentId) => void;
  onUpdateNote: (expId: ExperimentId, rowId: string, note: string) => void;
  onDeleteRow: (expId: ExperimentId, rowId: string) => void;
  onUpdateReflection: (
    expId: ExperimentId,
    field: 'hypothesis' | 'conclusion',
    text: string
  ) => void;
  onExportCSV: (expId: ExperimentId) => void;
  onExportAllJSON: () => void;
}

export const NotebookView: React.FC<NotebookViewProps> = ({
  lang,
  onChangeLang,
  notebook,
  onOpenExperiment,
  onUpdateNote,
  onDeleteRow,
  onUpdateReflection,
  onExportCSV,
  onExportAllJSON,
}) => {
  const defaultSelected =
    EXPERIMENTS.find((e) => notebook[e.id].rows.length > 0)?.id ?? 'titration';
  const [selectedId, setSelectedId] = useState<ExperimentId>(defaultSelected);

  const meta = getLocalizedExperiment(selectedId, lang);
  const entry = notebook[selectedId];
  const t = UI_TEXT[lang].notebook;
  const tLog = UI_TEXT[lang].dataLog;

  const totalTrials = EXPERIMENTS.reduce(
    (sum, e) => sum + notebook[e.id].rows.length,
    0
  );
  const completedLabs = EXPERIMENTS.filter(
    (e) => notebook[e.id].rows.length > 0
  ).length;

  return (
    <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            {t.title}
          </h1>
          <p className="text-sm text-slate-600 mt-1 tabular-nums">
            {t.subtitle(totalTrials, completedLabs, EXPERIMENTS.length)}
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2.5">
          <LanguageToggle lang={lang} onChange={onChangeLang} />
          <button
            type="button"
            onClick={onExportAllJSON}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors cursor-pointer"
          >
            <FileJson className="w-3.5 h-3.5" />
            {t.backupJson}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            {t.printReport}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Experiment Tracker List */}
        <aside className="no-print lg:col-span-4 bg-white border border-slate-200 rounded-xl divide-y divide-slate-100 overflow-hidden">
          {EXPERIMENTS.map((exp) => {
            const loc = getLocalizedExperiment(exp.id, lang);
            const expEntry = notebook[exp.id];
            const isSelected = exp.id === selectedId;
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => setSelectedId(exp.id)}
                className={`w-full text-left px-4 py-3.5 transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                  isSelected ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-xs text-slate-500">
                    {loc.disciplineLabel} · {expEntry.completedSteps.length}/{loc.procedureSteps.length} {t.stepsUnit}
                  </p>
                  <p
                    className={`text-sm font-semibold truncate mt-0.5 ${
                      isSelected ? 'text-blue-900' : 'text-slate-900'
                    }`}
                  >
                    {loc.shortTitle}
                  </p>
                </div>
                <span className="font-mono text-xs text-slate-600 tabular-nums shrink-0">
                  {expEntry.rows.length} {t.rowsUnit}
                </span>
              </button>
            );
          })}
        </aside>

        {/* Right Detailed Lab Report Sheet */}
        <section className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <p className="text-xs text-slate-500">
                {meta.disciplineLabel} · {meta.gradeRange} · {meta.equation}
              </p>
              <h2 className="font-display text-xl font-bold text-slate-900 mt-1 bg-white">
                {meta.title}
              </h2>
            </div>

            <div className="no-print flex items-center gap-2">
              {entry.rows.length > 0 && (
                <button
                  type="button"
                  onClick={() => onExportCSV(selectedId)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  {t.exportCsv}
                </button>
              )}
              <button
                type="button"
                onClick={() => onOpenExperiment(selectedId)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg cursor-pointer"
              >
                {t.openSim}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Hypothesis & Conclusion */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="nb-hyp"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                {t.hypothesis}
              </label>
              <textarea
                id="nb-hyp"
                rows={3}
                value={entry.hypothesis}
                onChange={(e) =>
                  onUpdateReflection(selectedId, 'hypothesis', e.target.value)
                }
                placeholder={t.hypothesisPlaceholder}
                className="w-full px-3 py-2 text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-blue-600"
              />
            </div>
            <div>
              <label
                htmlFor="nb-conc"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                {t.conclusion}
              </label>
              <textarea
                id="nb-conc"
                rows={3}
                value={entry.conclusion}
                onChange={(e) =>
                  onUpdateReflection(selectedId, 'conclusion', e.target.value)
                }
                placeholder={t.conclusionPlaceholder}
                className="w-full px-3 py-2 text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-blue-600"
              />
            </div>
          </div>

          {/* Graph */}
          <div>
            <h3 className="text-xs font-semibold text-slate-700 mb-2">
              {t.plottedRelationship(meta.chart.yLabel, meta.chart.xLabel)}
            </h3>
            <DataChart
              lang={lang}
              chart={meta.chart}
              rows={entry.rows}
              discipline={meta.discipline}
              height={260}
            />
          </div>

          {/* Recorded Data Table */}
          <div>
            <h3 className="text-xs font-semibold text-slate-700 mb-2">
              {t.recordedTrials(entry.rows.length)}
            </h3>
            {entry.rows.length === 0 ? (
              <div className="p-6 border border-dashed border-slate-200 rounded-lg text-center">
                <p className="text-sm text-slate-600">
                  {t.noTrialsYet(meta.shortTitle)}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                    <tr>
                      <th className="py-2 px-3 font-medium">#</th>
                      <th className="py-2 px-3 font-medium">{t.timeHeader}</th>
                      {meta.columns.map((col) => (
                        <th
                          key={col.key}
                          className={`py-2 px-3 font-medium whitespace-nowrap ${
                            col.align === 'right' ? 'text-right' : 'text-left'
                          }`}
                        >
                          {col.label}
                          {col.unit ? ` (${col.unit})` : ''}
                        </th>
                      ))}
                      <th className="py-2 px-3 font-medium">{tLog.observationHeader}</th>
                      <th className="no-print py-2 px-2 w-8">
                        <span className="sr-only">{tLog.deleteSr}</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {entry.rows.map((row) => (
                      <tr key={row.id}>
                        <td className="py-2 px-3 font-mono text-slate-500 tabular-nums">
                          {row.trialNumber}
                        </td>
                        <td className="py-2 px-3 font-mono text-slate-500 tabular-nums whitespace-nowrap">
                          {row.timestamp}
                        </td>
                        {meta.columns.map((col) => {
                          const raw = row.values[col.key];
                          const val =
                            typeof raw === 'number' && col.decimals !== undefined
                              ? raw.toFixed(col.decimals)
                              : String(raw ?? '—');
                          return (
                            <td
                              key={col.key}
                              className={`py-2 px-3 font-mono text-slate-900 tabular-nums whitespace-nowrap ${
                                col.align === 'right' ? 'text-right' : 'text-left'
                              }`}
                            >
                              {val}
                            </td>
                          );
                        })}
                        <td className="py-1.5 px-3">
                          <input
                            type="text"
                            value={row.note}
                            onChange={(e) =>
                              onUpdateNote(selectedId, row.id, e.target.value)
                            }
                            placeholder={tLog.observationPlaceholder}
                            className="w-full px-2 py-1 text-xs text-slate-700 bg-transparent border border-transparent hover:border-slate-200 focus:border-blue-500 focus:bg-white rounded outline-none"
                          />
                        </td>
                        <td className="no-print py-2 px-2 text-right">
                          <button
                            type="button"
                            onClick={() => onDeleteRow(selectedId, row.id)}
                            aria-label={tLog.deleteTrialAria(row.trialNumber)}
                            className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Checklist Summary */}
          <div className="pt-2 border-t border-slate-100">
            <h3 className="text-xs font-semibold text-slate-700 mb-2">
              {t.procedureProgress(entry.completedSteps.length, meta.procedureSteps.length)}
            </h3>
            <ul className="space-y-1.5">
              {meta.procedureSteps.map((step, idx) => {
                const done = entry.completedSteps.includes(idx);
                return (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                    <span
                      className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                        done
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {done && <Check className="w-3 h-3" />}
                    </span>
                    <span className={done ? 'line-through text-slate-400' : ''}>{step}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
};
