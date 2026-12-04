import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Droplets, Plus, RotateCcw, Waves } from 'lucide-react';
import { UI_TEXT } from '../../i18n/translations';
import { Lang } from '../../types/lab';

interface TitrationSimProps {
  lang: Lang;
  onRecordTrial: (values: Record<string, number | string>, note?: string) => void;
}

type AnalyteType = 'HCl' | 'CH3COOH';
type IndicatorType = 'phenolphthalein' | 'methyl-orange' | 'bromothymol';

function solveExactPH(analyte: AnalyteType, volumeNaOH: number): number {
  const Va = 25.0;
  const Ca = 0.1;
  const Cb = 0.1;
  const Vtot = Va + volumeNaOH;
  const naPlus = (Cb * volumeNaOH) / Vtot;
  const caEff = (Ca * Va) / Vtot;
  const Kw = 1e-14;

  if (analyte === 'HCl') {
    const net = caEff - naPlus;
    if (net > 1e-9) {
      const h = (net + Math.sqrt(net * net + 4 * Kw)) / 2;
      return -Math.log10(h);
    }
    const oh = (-net + Math.sqrt(net * net + 4 * Kw)) / 2;
    return 14 + Math.log10(oh);
  }

  const Ka = 1.8e-5;
  let lo = 0;
  let hi = 14;
  for (let i = 0; i < 42; i++) {
    const mid = (lo + hi) / 2;
    const h = Math.pow(10, -mid);
    const oh = Kw / h;
    const aMinus = caEff * (Ka / (Ka + h));
    const charge = h + naPlus - oh - aMinus;
    if (charge > 0) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return (lo + hi) / 2;
}

function getIndicatorAppearance(
  indicator: IndicatorType,
  ph: number,
  colors: (typeof UI_TEXT)['en']['sims']['titration']['colors'] | (typeof UI_TEXT)['mn']['sims']['titration']['colors']
) {
  if (indicator === 'phenolphthalein') {
    if (ph < 8.1) {
      return { color: 'rgba(226, 232, 240, 0.35)', label: colors.colorless };
    }
    if (ph < 9.2) {
      const t = (ph - 8.1) / 1.1;
      const alpha = 0.15 + t * 0.35;
      return { color: `rgba(236, 72, 153, ${alpha.toFixed(2)})`, label: colors.faintPink };
    }
    return { color: 'rgba(219, 39, 119, 0.72)', label: colors.magenta };
  }
  if (indicator === 'methyl-orange') {
    if (ph < 3.1) {
      return { color: 'rgba(225, 29, 72, 0.65)', label: colors.red };
    }
    if (ph < 4.4) {
      return { color: 'rgba(249, 115, 22, 0.65)', label: colors.orange };
    }
    return { color: 'rgba(250, 204, 21, 0.65)', label: colors.yellowBase };
  }
  if (ph < 6.0) {
    return { color: 'rgba(250, 204, 21, 0.65)', label: colors.yellowAcid };
  }
  if (ph < 7.6) {
    return { color: 'rgba(16, 185, 129, 0.65)', label: colors.green };
  }
  return { color: 'rgba(37, 99, 235, 0.68)', label: colors.blue };
}

export const TitrationSim: React.FC<TitrationSimProps> = ({ lang, onRecordTrial }) => {
  const [analyte, setAnalyte] = useState<AnalyteType>('HCl');
  const [indicator, setIndicator] = useState<IndicatorType>('phenolphthalein');
  const [volumeAdded, setVolumeAdded] = useState<number>(0);
  const [isDripping, setIsDripping] = useState<boolean>(false);
  const [autoRecord, setAutoRecord] = useState<boolean>(false);
  const [isSwirling, setIsSwirling] = useState<boolean>(false);
  const [dropActive, setDropActive] = useState<boolean>(false);
  const dropTimeoutRef = useRef<number | null>(null);

  const t = UI_TEXT[lang].sims.titration;
  const tc = UI_TEXT[lang].sims.common;
  const mlUnit = lang === 'mn' ? 'мл' : 'mL';

  const ph = useMemo(() => solveExactPH(analyte, volumeAdded), [analyte, volumeAdded]);
  const appearance = useMemo(
    () => getIndicatorAppearance(indicator, ph, t.colors),
    [indicator, ph, t.colors]
  );

  const dispense = (delta: number, recordOverride?: boolean) => {
    setVolumeAdded((prev) => {
      const next = Math.min(40.0, Math.round((prev + delta) * 10) / 10);
      if (next >= 40.0) {
        setIsDripping(false);
      }
      if ((recordOverride ?? autoRecord) && next !== prev) {
        const nextPh = solveExactPH(analyte, next);
        const nextApp = getIndicatorAppearance(indicator, nextPh, t.colors);
        onRecordTrial({
          volume: next,
          ph: Number(nextPh.toFixed(2)),
          analyte: analyte === 'HCl' ? '0.10 M HCl' : '0.10 M CH₃COOH',
          colorState: nextApp.label,
        });
      }
      return next;
    });

    setDropActive(true);
    if (dropTimeoutRef.current) window.clearTimeout(dropTimeoutRef.current);
    dropTimeoutRef.current = window.setTimeout(() => setDropActive(false), 220);
  };

  useEffect(() => {
    if (!isDripping) return;
    const id = window.setInterval(() => {
      dispense(0.2);
    }, 350);
    return () => window.clearInterval(id);
  }, [isDripping, analyte, indicator, autoRecord, t.colors]);

  useEffect(() => {
    return () => {
      if (dropTimeoutRef.current) window.clearTimeout(dropTimeoutRef.current);
    };
  }, []);

  const handleReset = () => {
    setIsDripping(false);
    setVolumeAdded(0);
  };

  const handleRecordCurrent = () => {
    onRecordTrial({
      volume: volumeAdded,
      ph: Number(ph.toFixed(2)),
      analyte: analyte === 'HCl' ? '0.10 M HCl' : '0.10 M CH₃COOH',
      colorState: appearance.label,
    });
  };

  const triggerSwirl = () => {
    setIsSwirling(true);
    window.setTimeout(() => setIsSwirling(false), 600);
  };

  const buretteFillPct = Math.max(0, 100 - (volumeAdded / 40) * 85);
  const flaskFillHeight = 36 + (volumeAdded / 40) * 32;

  const statusBadge =
    Math.abs(volumeAdded - 25.0) <= 0.3
      ? { glyph: '●', text: t.statusEquiv, cls: 'text-emerald-700' }
      : ph < 7
        ? { glyph: '▼', text: t.statusAcid, cls: 'text-sky-700' }
        : { glyph: '▲', text: t.statusBase, cls: 'text-rose-700' };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left: Interactive Apparatus Stage */}
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-900">
              {t.apparatusTitle}
            </h2>
            <p className="text-xs text-slate-500">
              {t.apparatusSub(analyte === 'HCl' ? t.strongAcidName : t.weakAcidName)}
            </p>
          </div>
          <div className={`text-xs font-semibold ${statusBadge.cls}`}>
            <span aria-hidden="true" className="mr-1">{statusBadge.glyph}</span>
            {statusBadge.text}
          </div>
        </div>

        <div className="relative my-4 flex items-center justify-center bg-slate-50 border border-slate-200/80 rounded-lg py-4 px-2">
          <svg
            viewBox="0 0 460 360"
            className="w-full max-w-[460px] h-auto select-none"
            role="img"
            aria-label={t.apparatusTitle}
          >
            <rect x="20" y="328" width="420" height="12" rx="3" fill="#CBD5E1" />
            <rect x="82" y="314" width="120" height="14" rx="2" fill="#475569" />
            <rect x="98" y="24" width="8" height="292" rx="2" fill="#64748B" />
            <rect x="106" y="102" width="104" height="6" rx="2" fill="#64748B" />
            <rect x="204" y="96" width="16" height="18" rx="3" fill="#334155" />

            <rect
              x="206"
              y="22"
              width="20"
              height="194"
              rx="2"
              fill="#FFFFFF"
              stroke="#64748B"
              strokeWidth="1.5"
            />
            <rect
              x="207.5"
              y={22 + (192 * (100 - buretteFillPct)) / 100}
              width="17"
              height={(192 * buretteFillPct) / 100}
              fill="#BAE6FD"
              opacity="0.75"
            />
            {Array.from({ length: 9 }).map((_, idx) => {
              const y = 34 + idx * 20;
              const ml = idx * 5;
              return (
                <g key={ml}>
                  <line x1="206" y1={y} x2="213" y2={y} stroke="#475569" strokeWidth="1" />
                  <text x="198" y={y + 3} textAnchor="end" className="fill-slate-500 text-[9px] font-mono">
                    {ml}
                  </text>
                </g>
              );
            })}

            <polygon points="212,216 220,216 218,238 214,238" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.2" />
            <rect
              x={isDripping ? 212 : 202}
              y={isDripping ? 218 : 221}
              width={isDripping ? 8 : 28}
              height={isDripping ? 16 : 6}
              rx="2"
              fill={isDripping ? '#2563EB' : '#475569'}
            />

            {dropActive && <circle cx="216" cy="250" r="3.5" fill="#0284C7" />}

            <rect x="166" y="302" width="100" height="26" rx="4" fill="#334155" />
            <circle cx="246" cy="315" r="5" fill="#94A3B8" />
            <rect x="176" y="298" width="80" height="4" rx="1" fill="#E2E8F0" />

            <g transform={isSwirling ? 'rotate(-3 216 290)' : undefined}>
              <path
                d={`M ${216 - 38} 296 L ${216 + 38} 296 L ${216 + (38 - flaskFillHeight * 0.36)} ${296 - flaskFillHeight} L ${216 - (38 - flaskFillHeight * 0.36)} ${296 - flaskFillHeight} Z`}
                fill={appearance.color}
                className="transition-colors duration-200"
              />
              <rect x="206" y="290" width="20" height="4" rx="2" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.8" />
              <path
                d="M 204 236 L 204 252 L 176 293 Q 174 298 180 298 L 252 298 Q 258 298 256 293 L 228 252 L 228 236 Z"
                fill="none"
                stroke="#475569"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <line x1="201" y1="236" x2="231" y2="236" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
            </g>

            <path
              d="M 222 238 L 258 212 L 320 212"
              fill="none"
              stroke="#1E293B"
              strokeWidth="2"
            />
            <rect x="308" y="156" width="128" height="84" rx="8" fill="#0F172A" />
            <rect x="318" y="168" width="108" height="42" rx="4" fill="#1E293B" />
            <text x="324" y="182" className="fill-slate-400 text-[8.5px] font-mono">
              {t.meterTitle}
            </text>
            <text x="418" y="203" textAnchor="end" className="fill-cyan-400 text-[20px] font-mono font-bold tabular-nums">
              {ph.toFixed(2)}
            </text>
            <text x="372" y="229" textAnchor="middle" className="fill-slate-400 text-[8.5px] font-mono">
              {t.meterCalibrated}
            </text>
          </svg>
        </div>

        {/* Live Telemetry Strip */}
        <div className="grid grid-cols-3 gap-3 pt-2">
          <div className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500">{t.dispensed}</p>
            <p className="font-mono text-xl font-semibold text-slate-900 tabular-nums mt-0.5">
              {volumeAdded.toFixed(1)} <span className="text-xs font-normal text-slate-500">{mlUnit}</span>
            </p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500">{t.measuredPh}</p>
            <p className="font-mono text-xl font-semibold text-slate-900 tabular-nums mt-0.5">
              {ph.toFixed(2)}
            </p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500">{t.indicatorState}</p>
            <p className="text-xs font-medium text-slate-800 mt-1.5 truncate" title={appearance.label}>
              {appearance.label}
            </p>
          </div>
        </div>
      </div>

      {/* Right: Control & Recording Deck */}
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-5">
        <div className="space-y-5">
          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900 mb-2">
              {t.step1}
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setAnalyte('HCl');
                  handleReset();
                }}
                className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                  analyte === 'HCl'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                {t.strongAcidBtn}
              </button>
              <button
                type="button"
                onClick={() => {
                  setAnalyte('CH3COOH');
                  handleReset();
                }}
                className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                  analyte === 'CH3COOH'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                {t.weakAcidBtn}
              </button>
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900 mb-2">
              {t.step2}
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {(['phenolphthalein', 'methyl-orange', 'bromothymol'] as const).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setIndicator(id)}
                  title={t.indicators[id]}
                  className={`px-2.5 py-2 text-xs font-medium rounded-lg border transition-colors truncate cursor-pointer ${
                    indicator === id
                      ? 'bg-blue-50 text-blue-800 border-blue-300'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {t.indicators[id]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-display text-sm font-semibold text-slate-900">
                {t.step3}
              </h3>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                {volumeAdded.toFixed(1)} / 40.0 {mlUnit}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 mb-3">
              <button
                type="button"
                disabled={volumeAdded >= 40}
                onClick={() => dispense(0.1)}
                className="px-2.5 py-2.5 text-xs font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 rounded-lg transition-colors cursor-pointer font-mono tabular-nums truncate"
              >
                {t.dropBtn}
              </button>
              <button
                type="button"
                disabled={volumeAdded >= 40}
                onClick={() => dispense(1.0)}
                className="px-3 py-2.5 text-xs font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 rounded-lg transition-colors cursor-pointer font-mono tabular-nums"
              >
                +1.0 {mlUnit}
              </button>
              <button
                type="button"
                disabled={volumeAdded >= 40}
                onClick={() => dispense(5.0)}
                className="px-3 py-2.5 text-xs font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 rounded-lg transition-colors cursor-pointer font-mono tabular-nums"
              >
                +5.0 {mlUnit}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={volumeAdded >= 40}
                onClick={() => setIsDripping((v) => !v)}
                className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                  isDripping
                    ? 'bg-sky-600 text-white border-sky-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                <Droplets className="w-3.5 h-3.5" />
                {isDripping ? t.closeStopcock : t.slowDrip}
              </button>
              <button
                type="button"
                onClick={triggerSwirl}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors cursor-pointer"
              >
                <Waves className="w-3.5 h-3.5" />
                {t.swirlFlask}
              </button>
            </div>
          </div>

          <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer select-none pt-1">
            <input
              type="checkbox"
              checked={autoRecord}
              onChange={(e) => setAutoRecord(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
            {t.autoRecord}
          </label>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleRecordCurrent}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            {tc.recordTrial}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            {tc.reset}
          </button>
        </div>
      </div>
    </div>
  );
};
