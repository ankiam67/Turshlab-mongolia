import React, { useState } from 'react';
import { Check, Download, Trash2 } from 'lucide-react';
import { UI_TEXT } from '../i18n/translations';
import { ExperimentMeta, Lang, NotebookEntry } from '../types/lab';
import { DataChart } from './DataChart';

interface DataLogPanelProps {
  lang: Lang;
  experiment: ExperimentMeta;
  entry: NotebookEntry;
  onUpdateNote: (rowId: string, note: string) => void;
  onDeleteRow: (rowId: string) => void;
  onClearRows: () => void;
  onExportCSV: () => void;
  onToggleStep: (stepIndex: number) => void;
  onUpdateReflection: (field: 'hypothesis' | 'conclusion', text: string) => void;
}

export const DataLogPanel: React.FC<DataLogPanelProps> = ({
  lang,
  experiment,
  entry,
  onUpdateNote,
  onDeleteRow,
  onClearRows,
  onExportCSV,
  onToggleStep,
  onUpdateReflection,
}) => {
  const [activeTab, setActiveTab] = useState<'data' | 'procedure'>('data');
  const [confirmClear, setConfirmClear] = useState(false);
  const t = UI_TEXT[lang].dataLog;

  return (
    <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      {/* Header bar */}
      <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
          <button
            type="button"
            onClick={() => setActiveTab('data')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'data'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.tabData(entry.rows.length)}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('procedure')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'procedure'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.tabProcedure(entry.completedSteps.length, experiment.procedureSteps.length)}
          </button>
        </div>

        <div className="flex items-center gap-2.5">
          {entry.rows.length > 0 && (
            <>
              {confirmClear ? (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      onClearRows();
                      setConfirmClear(false);
                    }}
                    className="px-3 py-1.5 text-xs font-medium text-white bg-rose-600 hover:bg-rose-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.confirmClear}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 rounded-lg cursor-pointer"
                  >
                    {t.cancel}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-rose-700 hover:bg-rose-50 border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t.clearTrials}
                </button>
              )}
              <button
                type="button"
                onClick={onExportCSV}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-slate-800 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                {t.exportCsv}
              </button>
            </>
          )}
        </div>
      </div>

      {activeTab === 'data' ? (
        <div className="p-5 grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Table Column */}
          <div className="xl:col-span-7 overflow-x-auto">
            {entry.rows.length === 0 ? (
              <div className="border border-dashed border-slate-200 rounded-lg p-8 text-center">
                <p className="text-sm font-medium text-slate-700">{t.emptyTitle}</p>
                <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
                  {t.emptyPrefix}{' '}
                  <span className="font-medium text-slate-700">{t.emptyActionName}</span>{' '}
                  {t.emptySuffix}
                </p>
              </div>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                    <th className="py-2 pr-3 font-medium whitespace-nowrap">#</th>
                    {experiment.columns.map((col) => (
                      <th
                        key={col.key}
                        className={`py-2 px-3 font-medium whitespace-nowrap ${
                          col.align === 'right' ? 'text-right' : 'text-left'
                        }`}
                      >
                        {col.label}
                        {col.unit ? <span className="text-slate-400 font-normal"> ({col.unit})</span> : null}
                      </th>
                    ))}
                    <th className="py-2 px-3 font-medium">{t.observationHeader}</th>
                    <th className="py-2 pl-2 text-right font-medium w-8">
                      <span className="sr-only">{t.deleteSr}</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {entry.rows.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-2.5 pr-3 font-mono text-xs text-slate-500 tabular-nums">
                        {row.trialNumber}
                      </td>
                      {experiment.columns.map((col) => {
                        const raw = row.values[col.key];
                        const formatted =
                          typeof raw === 'number' && col.decimals !== undefined
                            ? raw.toFixed(col.decimals)
                            : String(raw ?? '—');
                        return (
                          <td
                            key={col.key}
                            className={`py-2.5 px-3 font-mono text-xs text-slate-900 tabular-nums whitespace-nowrap ${
                              col.align === 'right' ? 'text-right' : 'text-left'
                            }`}
                          >
                            {formatted}
                          </td>
                        );
                      })}
                      <td className="py-1.5 px-3 min-w-[140px]">
                        <input
                          type="text"
                          value={row.note}
                          onChange={(e) => onUpdateNote(row.id, e.target.value)}
                          placeholder={t.observationPlaceholder}
                          aria-label={t.noteAria(row.trialNumber)}
                          className="w-full px-2 py-1 text-xs text-slate-700 bg-transparent border border-transparent hover:border-slate-200 focus:border-blue-500 focus:bg-white rounded outline-none transition-colors"
                        />
                      </td>
                      <td className="py-2 pl-2 text-right">
                        <button
                          type="button"
                          onClick={() => onDeleteRow(row.id)}
                          aria-label={t.deleteTrialAria(row.trialNumber)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 rounded transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* Live Graph Column */}
          <div className="xl:col-span-5">
            <DataChart
              lang={lang}
              chart={experiment.chart}
              rows={entry.rows}
              discipline={experiment.discipline}
              height={250}
            />
          </div>
        </div>
      ) : (
        <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Guided Procedure Checklist */}
          <div className="lg:col-span-6 space-y-3">
            <h3 className="text-sm font-semibold text-slate-900">{t.guidedProcedure}</h3>
            <ul className="space-y-2">
              {experiment.procedureSteps.map((step, idx) => {
                const done = entry.completedSteps.includes(idx);
                return (
                  <li key={idx}>
                    <button
                      type="button"
                      onClick={() => onToggleStep(idx)}
                      className={`w-full text-left flex items-start gap-3 p-3 rounded-lg border transition-colors duration-150 cursor-pointer ${
                        done
                          ? 'bg-emerald-50/50 border-emerald-200 text-slate-600'
                          : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                      }`}
                    >
                      <span
                        className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center shrink-0 border ${
                          done
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {done && <Check className="w-3.5 h-3.5" />}
                      </span>
                      <span className={`text-sm leading-relaxed ${done ? 'line-through' : ''}`}>
                        <span className="font-mono text-xs text-slate-400 mr-2">0{idx + 1}.</span>
                        {step}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Hypothesis & Conclusion Notes */}
          <div className="lg:col-span-6 space-y-4">
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
              <p className="text-xs font-semibold text-slate-700">{t.investigationQuestion}</p>
              <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                {experiment.inquiryPrompt}
              </p>
            </div>
            <div>
              <label
                htmlFor={`hyp-${experiment.id}`}
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                {t.hypothesisLabel}
              </label>
              <textarea
                id={`hyp-${experiment.id}`}
                rows={3}
                value={entry.hypothesis}
                onChange={(e) => onUpdateReflection('hypothesis', e.target.value)}
                placeholder={t.hypothesisPlaceholder}
                className="w-full px-3 py-2 text-sm text-slate-800 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 resize-y"
              />
            </div>
            <div>
              <label
                htmlFor={`conc-${experiment.id}`}
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                {t.conclusionLabel}
              </label>
              <textarea
                id={`conc-${experiment.id}`}
                rows={3}
                value={entry.conclusion}
                onChange={(e) => onUpdateReflection('conclusion', e.target.value)}
                placeholder={t.conclusionPlaceholder}
                className="w-full px-3 py-2 text-sm text-slate-800 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 resize-y"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
