import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  FlaskConical,
  Maximize2,
  Search,
  ShieldAlert,
  X,
} from 'lucide-react';
import { CHEMISTRY_EQUIPMENT } from '../data/equipment';
import { UI_TEXT } from '../i18n/translations';
import { EquipmentCategory, EquipmentItem, Lang } from '../types/lab';

interface EquipmentViewProps {
  lang: Lang;
  onGoToLabs: () => void;
  onGoToExam: () => void;
}

const CATEGORY_OPTIONS: Array<'all' | EquipmentCategory> = [
  'all',
  'glassware',
  'measuring',
  'heating',
  'support',
];

export const EquipmentView: React.FC<EquipmentViewProps> = ({
  lang,
  onGoToLabs,
  onGoToExam,
}) => {
  const t = UI_TEXT[lang].equipment;
  const [category, setCategory] = useState<'all' | EquipmentCategory>('all');
  const [query, setQuery] = useState('');
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [selectedItem, setSelectedItem] = useState<EquipmentItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedItem]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHEMISTRY_EQUIPMENT.filter((item) => {
      if (category !== 'all' && item.category !== category) {
        return false;
      }
      if (!q) return true;
      const localized = item[lang];
      return (
        localized.name.toLowerCase().includes(q) ||
        localized.shortRole.toLowerCase().includes(q) ||
        localized.description.toLowerCase().includes(q)
      );
    });
  }, [category, query, lang]);

  return (
    <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 space-y-8">
      {/* Section Header */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-3xl">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {t.title}
          </h1>
          <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onGoToLabs}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.goToLabs}
          </button>
          <button
            type="button"
            onClick={onGoToExam}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.goToExam}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Search & Category Filter Toolbar */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
          {CATEGORY_OPTIONS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                category === cat
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.categories[cat]}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <span className="text-xs font-mono text-slate-500 tabular-nums whitespace-nowrap">
            {t.itemCount(filteredItems.length, CHEMISTRY_EQUIPMENT.length)}
          </span>
          <div className="relative w-full sm:w-72">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            />
          </div>
        </div>
      </section>

      {/* Chemistry Equipment Grid — Names strictly positioned ABOVE their real-life photographs */}
      {filteredItems.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
          <p className="text-sm text-slate-600">{t.noResults}</p>
          <button
            type="button"
            onClick={() => {
              setCategory('all');
              setQuery('');
            }}
            className="px-4 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            {t.clearSearch}
          </button>
        </div>
      ) : (
        <section
          aria-label={t.title}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {filteredItems.map((item) => {
            const localized = item[lang];
            const hasImgError = Boolean(imgErrors[item.id]);

            return (
              <article
                key={item.id}
                className="bg-white border border-slate-200 hover:border-slate-300 rounded-xl overflow-hidden flex flex-col transition-colors duration-150"
              >
                {/* Equipment Name & Role placed ABOVE the photograph */}
                <div className="px-5 pt-5 pb-3.5 border-b border-slate-100">
                  <div className="text-[11px] font-medium text-sky-700 tracking-wide">
                    {t.categories[item.category]}
                  </div>
                  <h2 className="font-display text-lg font-semibold text-slate-900 leading-snug mt-1">
                    {localized.name}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {localized.shortRole}
                  </p>
                </div>

                {/* Real-life Photograph */}
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  aria-label={localized.name}
                  className="group relative aspect-[4/3] w-full bg-slate-100 overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-600"
                >
                  {!hasImgError ? (
                    <img
                      src={item.imagePath}
                      alt={localized.name}
                      loading="lazy"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-slate-100 to-slate-200">
                      <FlaskConical className="w-9 h-9 text-sky-600" />
                      <span className="mt-2 text-xs font-medium text-slate-600 text-center">
                        {localized.name}
                      </span>
                    </div>
                  )}
                  <span className="absolute right-2.5 bottom-2.5 inline-flex items-center justify-center w-8 h-8 rounded-md bg-slate-900/70 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>

                {/* Description, Common Sizes & Lab Safety Tip */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {localized.description}
                  </p>

                  <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
                    <div className="text-slate-700">
                      <span className="font-semibold text-slate-900">
                        {t.sizesLabel}:{' '}
                      </span>
                      <span className="font-mono text-[11px] text-slate-600">
                        {localized.typicalSizes}
                      </span>
                    </div>
                    <div className="flex items-start gap-2 text-slate-600 bg-amber-50/70 border border-amber-200/70 rounded-lg p-2.5">
                      <ShieldAlert
                        className="w-4 h-4 text-amber-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="font-semibold text-amber-900">
                          {t.safetyLabel}:{' '}
                        </span>
                        <span>{localized.safetyTip}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* Lightbox Modal for closer photo inspection */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="equipment-modal-title"
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full overflow-hidden shadow-xl"
          >
            {/* Name above the photo in modal too */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-sky-700">
                  {t.categories[selectedItem.category]}
                </p>
                <h2
                  id="equipment-modal-title"
                  className="font-display text-xl font-bold text-slate-900 mt-0.5"
                >
                  {selectedItem[lang].name}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {selectedItem[lang].shortRole}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close"
                className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-slate-100 max-h-[420px] flex items-center justify-center overflow-hidden">
              {!imgErrors[selectedItem.id] ? (
                <img
                  src={selectedItem.imagePath}
                  alt={selectedItem[lang].name}
                  className="w-full max-h-[420px] object-contain"
                />
              ) : (
                <div className="py-16 flex flex-col items-center justify-center text-slate-500">
                  <FlaskConical className="w-10 h-10 text-sky-600" />
                  <span className="mt-2 text-sm">{selectedItem[lang].name}</span>
                </div>
              )}
            </div>

            <div className="p-6 space-y-3 text-sm text-slate-700">
              <p className="leading-relaxed">{selectedItem[lang].description}</p>
              <div className="text-xs text-slate-600">
                <span className="font-semibold text-slate-900">
                  {t.sizesLabel}:{' '}
                </span>
                <span className="font-mono">{selectedItem[lang].typicalSizes}</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-700 bg-amber-50 border border-amber-200 rounded-lg p-3">
                <ShieldAlert
                  className="w-4 h-4 text-amber-700 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <span className="font-semibold text-amber-900">
                    {t.safetyLabel}:{' '}
                  </span>
                  <span>{selectedItem[lang].safetyTip}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
