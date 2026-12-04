import React, { useEffect, useMemo, useState } from 'react';
import { Plus, Power, RotateCcw } from 'lucide-react';
import { UI_TEXT } from '../../i18n/translations';
import { Lang } from '../../types/lab';

interface OhmsLawSimProps {
  lang: Lang;
  onRecordTrial: (values: Record<string, number | string>, note?: string) => void;
}

type ComponentType = '10' | '22' | '47' | '100' | 'lamp';
type CircuitMode = 'single' | 'series' | 'parallel';

export const OhmsLawSim: React.FC<OhmsLawSimProps> = ({ lang, onRecordTrial }) => {
  const [voltage, setVoltage] = useState<number>(6.0);
  const [component, setComponent] = useState<ComponentType>('47');
  const [mode, setMode] = useState<CircuitMode>('single');
  const [switchClosed, setSwitchClosed] = useState<boolean>(true);
  const [fuseTripped, setFuseTripped] = useState<boolean>(false);
  const [flowOffset, setFlowOffset] = useState<number>(0);

  const t = UI_TEXT[lang].sims.ohms;
  const tc = UI_TEXT[lang].sims.common;
  const vUnit = lang === 'mn' ? 'В' : 'V';
  const aUnit = lang === 'mn' ? 'А' : 'A';
  const ohmUnit = lang === 'mn' ? 'Ом' : 'Ω';
  const wUnit = lang === 'mn' ? 'Вт' : 'W';

  const effectiveResistance = useMemo(() => {
    let baseR = 47;
    if (component === 'lamp') {
      baseR = 14 + 3.4 * Math.pow(voltage, 1.2);
    } else {
      baseR = Number(component);
    }
    if (mode === 'series') return baseR * 2;
    if (mode === 'parallel') return baseR / 2;
    return baseR;
  }, [component, mode, voltage]);

  const rawCurrent = useMemo(() => {
    if (!switchClosed || fuseTripped) return 0;
    return voltage / effectiveResistance;
  }, [switchClosed, fuseTripped, voltage, effectiveResistance]);

  useEffect(() => {
    if (switchClosed && !fuseTripped && voltage / effectiveResistance > 1.0) {
      setFuseTripped(true);
    }
  }, [switchClosed, fuseTripped, voltage, effectiveResistance]);

  useEffect(() => {
    if (rawCurrent <= 0.001) return;
    const id = window.setInterval(() => {
      setFlowOffset((prev) => (prev + Math.max(0.5, rawCurrent * 5)) % 24);
    }, 45);
    return () => window.clearInterval(id);
  }, [rawCurrent]);

  const power = voltage * rawCurrent;

  const handleRecord = () => {
    const labelMap: Record<ComponentType, string> = {
      '10': `10 ${ohmUnit}`,
      '22': `22 ${ohmUnit}`,
      '47': `47 ${ohmUnit}`,
      '100': `100 ${ohmUnit}`,
      lamp: t.lampBtn,
    };
    const modeLabel =
      mode === 'single'
        ? ''
        : mode === 'series'
          ? ` (${t.topologies.series})`
          : ` (${t.topologies.parallel})`;
    onRecordTrial({
      voltage: Number(voltage.toFixed(1)),
      current: Number(rawCurrent.toFixed(3)),
      resistance:
        rawCurrent > 0
          ? Number((voltage / rawCurrent).toFixed(1))
          : Number(effectiveResistance.toFixed(1)),
      power: Number(power.toFixed(2)),
      component: `${labelMap[component]}${modeLabel}`,
    });
  };

  const handleReset = () => {
    setFuseTripped(false);
    setSwitchClosed(true);
    setVoltage(6.0);
  };

  const circuitState = fuseTripped
    ? { glyph: '✖', text: t.fuseTripped, cls: 'text-rose-700' }
    : !switchClosed
      ? { glyph: '○', text: t.openCircuit, cls: 'text-slate-600' }
      : { glyph: '●', text: t.closedCircuit, cls: 'text-emerald-700' };

  const lampGlow =
    component === 'lamp' && rawCurrent > 0 ? Math.min(1, rawCurrent / 0.35) : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-900">
              {t.apparatusTitle}
            </h2>
            <p className="text-xs text-slate-500">
              {t.apparatusSub(voltage.toFixed(1), effectiveResistance.toFixed(1))}
            </p>
          </div>
          <div className={`text-xs font-semibold ${circuitState.cls}`}>
            <span aria-hidden="true" className="mr-1">{circuitState.glyph}</span>
            {circuitState.text}
          </div>
        </div>

        <div className="my-4 bg-slate-50 border border-slate-200/80 rounded-lg p-3 flex items-center justify-center">
          <svg
            viewBox="0 0 480 300"
            className="w-full max-w-[480px] h-auto select-none"
            role="img"
            aria-label={t.apparatusTitle}
          >
            <rect x="74" y="56" width="320" height="182" rx="10" fill="none" stroke="#334155" strokeWidth="4" />
            {rawCurrent > 0 && (
              <rect
                x="74"
                y="56"
                width="320"
                height="182"
                rx="10"
                fill="none"
                stroke="#F59E0B"
                strokeWidth="3"
                strokeDasharray="6 18"
                strokeDashoffset={-flowOffset}
                strokeLinecap="round"
              />
            )}

            <rect x="34" y="108" width="80" height="78" rx="6" fill="#0F172A" />
            <text x="74" y="128" textAnchor="middle" className="fill-slate-400 text-[8.5px] font-mono">
              {t.dcSupply}
            </text>
            <text x="74" y="156" textAnchor="middle" className="fill-amber-400 text-[16px] font-mono font-bold tabular-nums">
              {voltage.toFixed(1)}{vUnit}
            </text>
            <text x="74" y="176" textAnchor="middle" className="fill-slate-400 text-[9px] font-mono">
              + / −
            </text>

            <circle cx="194" cy="56" r="24" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
            <text x="194" y="53" textAnchor="middle" className="fill-sky-700 text-[11px] font-mono font-bold">
              A
            </text>
            <text x="194" y="67" textAnchor="middle" className="fill-slate-800 text-[9px] font-mono tabular-nums">
              {rawCurrent.toFixed(2)}{aUnit}
            </text>

            <rect x="280" y="44" width="60" height="24" fill="#F8FAFC" />
            <circle cx="286" cy="56" r="4" fill="#334155" />
            <circle cx="334" cy="56" r="4" fill="#334155" />
            <line
              x1="286"
              y1="56"
              x2={switchClosed ? 334 : 324}
              y2={switchClosed ? 56 : 32}
              stroke={switchClosed ? '#059669' : '#DC2626'}
              strokeWidth="4"
              strokeLinecap="round"
            />

            <rect x="364" y="104" width="60" height="90" fill="#F8FAFC" />
            {component === 'lamp' ? (
              <g>
                <circle
                  cx="394"
                  cy="148"
                  r="24"
                  fill={lampGlow > 0 ? `rgba(250, 204, 21, ${(0.25 + lampGlow * 0.7).toFixed(2)})` : '#FFFFFF'}
                  stroke="#334155"
                  strokeWidth="2.5"
                />
                <path
                  d="M 382 148 Q 388 136 394 148 Q 400 160 406 148"
                  fill="none"
                  stroke={lampGlow > 0.3 ? '#B45309' : '#475569'}
                  strokeWidth="2.5"
                />
              </g>
            ) : (
              <g>
                <rect x="378" y="120" width="32" height="58" rx="4" fill="#FEF3C7" stroke="#92400E" strokeWidth="2" />
                <line x1="378" y1="134" x2="410" y2="134" stroke="#B45309" strokeWidth="3" />
                <line x1="378" y1="146" x2="410" y2="146" stroke="#1E293B" strokeWidth="3" />
                <line x1="378" y1="158" x2="410" y2="158" stroke="#DC2626" strokeWidth="3" />
                <text x="394" y="194" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-mono font-semibold">
                  {mode === 'single'
                    ? `${component} ${ohmUnit}`
                    : mode === 'series'
                      ? `2×${component} (${t.seriesShort})`
                      : `2×${component} (${t.parallelShort})`}
                </text>
              </g>
            )}

            <path d="M 394 94 L 308 94 L 308 206 L 394 206" fill="none" stroke="#64748B" strokeWidth="1.5" strokeDasharray="4 3" />
            <circle cx="308" cy="148" r="24" fill="#FFFFFF" stroke="#059669" strokeWidth="2.5" />
            <text x="308" y="145" textAnchor="middle" className="fill-emerald-700 text-[11px] font-mono font-bold">
              V
            </text>
            <text x="308" y="159" textAnchor="middle" className="fill-slate-800 text-[9px] font-mono tabular-nums">
              {switchClosed && !fuseTripped ? voltage.toFixed(1) : '0.0'}{vUnit}
            </text>

            <rect x="206" y="226" width="56" height="24" rx="4" fill="#FFFFFF" stroke={fuseTripped ? '#DC2626' : '#64748B'} strokeWidth="2" />
            {fuseTripped ? (
              <text x="234" y="242" textAnchor="middle" className="fill-rose-600 text-[8.5px] font-mono font-bold">
                {t.blown}
              </text>
            ) : (
              <line x1="214" y1="238" x2="254" y2="238" stroke="#D97706" strokeWidth="2" />
            )}
          </svg>
        </div>

        <div className="grid grid-cols-3 gap-3 pt-2">
          <div className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500">{t.ammeter}</p>
            <p className="font-mono text-xl font-semibold text-slate-900 tabular-nums mt-0.5">
              {rawCurrent.toFixed(3)} <span className="text-xs font-normal text-slate-500">{aUnit}</span>
            </p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500">{t.eqResistance}</p>
            <p className="font-mono text-xl font-semibold text-slate-900 tabular-nums mt-0.5">
              {effectiveResistance.toFixed(1)} <span className="text-xs font-normal text-slate-500">{ohmUnit}</span>
            </p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500">{t.powerLabel}</p>
            <p className="font-mono text-xl font-semibold text-slate-900 tabular-nums mt-0.5">
              {power.toFixed(2)} <span className="text-xs font-normal text-slate-500">{wUnit}</span>
            </p>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-5">
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="ohm-volt" className="text-xs font-semibold text-slate-700">
                {t.voltageLabel}
              </label>
              <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                {voltage.toFixed(1)} {vUnit}
              </span>
            </div>
            <input
              id="ohm-volt"
              type="range"
              min={0}
              max={12}
              step={0.5}
              value={voltage}
              onChange={(e) => setVoltage(Number(e.target.value))}
              className="w-full lab-slider"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1">
              <span>0.0 {vUnit}</span>
              <span>6.0 {vUnit}</span>
              <span>12.0 {vUnit}</span>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-slate-700 mb-2">{t.loadLabel}</h3>
            <div className="grid grid-cols-3 gap-2">
              {(['10', '22', '47', '100', 'lamp'] as ComponentType[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    setComponent(c);
                    setFuseTripped(false);
                  }}
                  className={`px-2.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer truncate ${
                    component === c
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {c === 'lamp' ? t.lampBtn : `${c} ${ohmUnit}`}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-slate-700 mb-2">{t.topologyLabel}</h3>
            <div className="grid grid-cols-3 gap-2">
              {(['single', 'series', 'parallel'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setMode(m);
                    setFuseTripped(false);
                  }}
                  className={`px-2.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap truncate ${
                    mode === m
                      ? 'bg-blue-50 text-blue-800 border-blue-300'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {t.topologies[m]}
                </button>
              ))}
            </div>
          </div>

          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setSwitchClosed((s) => !s)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                switchClosed
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-white text-slate-700 border border-slate-300'
              }`}
            >
              <Power className="w-3.5 h-3.5" />
              {switchClosed ? t.switchClosed : t.switchOpen}
            </button>

            {fuseTripped && (
              <button
                type="button"
                onClick={() => setFuseTripped(false)}
                className="px-3.5 py-2 text-xs font-medium text-white bg-rose-600 hover:bg-rose-700 rounded-lg cursor-pointer"
              >
                {t.resetFuse}
              </button>
            )}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center gap-2.5">
          <button
            type="button"
            disabled={!switchClosed || fuseTripped}
            onClick={handleRecord}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-45 rounded-lg transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            {tc.recordReading}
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
