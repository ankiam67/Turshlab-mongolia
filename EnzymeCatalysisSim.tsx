import React, { useEffect, useMemo, useState } from 'react';
import { Play, Plus, RotateCcw, Square } from 'lucide-react';
import { UI_TEXT } from '../../i18n/translations';
import { Lang } from '../../types/lab';

interface EnzymeCatalysisSimProps {
  lang: Lang;
  onRecordTrial: (values: Record<string, number | string>, note?: string) => void;
}

function computeCatalaseRate(tempC: number, ph: number, substratePct: number, enzymeDrops: number): number {
  let tempFactor = 0;
  if (tempC <= 37) {
    tempFactor = Math.exp(-Math.pow((tempC - 37) / 18, 2));
  } else if (tempC <= 64) {
    tempFactor = Math.exp(-Math.pow((tempC - 37) / 10, 2));
  } else {
    tempFactor = 0;
  }

  const phFactor = ph < 2.2 || ph > 11.8 ? 0 : Math.exp(-Math.pow((ph - 7.0) / 2.2, 2));
  const substrateFactor = substratePct / (1.2 + substratePct);
  const rawRate = 4.4 * tempFactor * phFactor * substrateFactor * (enzymeDrops / 3);
  return Math.max(0, Number(rawRate.toFixed(3)));
}

export const EnzymeCatalysisSim: React.FC<EnzymeCatalysisSimProps> = ({ lang, onRecordTrial }) => {
  const [tempC, setTempC] = useState<number>(37);
  const [ph, setPh] = useState<number>(7.0);
  const [substrate, setSubstrate] = useState<number>(3.0);
  const [enzymeDrops, setEnzymeDrops] = useState<number>(3);

  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [speedMultiplier, setSpeedMultiplier] = useState<1 | 5>(5);

  const t = UI_TEXT[lang].sims.enzyme;
  const tc = UI_TEXT[lang].sims.common;
  const mlUnit = lang === 'mn' ? 'мл' : 'mL';
  const rateUnit = lang === 'mn' ? 'мл/с' : 'mL/s';
  const secUnit = lang === 'mn' ? 'с' : 's';

  const rate = useMemo(
    () => computeCatalaseRate(tempC, ph, substrate, enzymeDrops),
    [tempC, ph, substrate, enzymeDrops]
  );

  const o2Collected = useMemo(() => {
    return Math.min(100, rate * elapsedSec);
  }, [rate, elapsedSec]);

  useEffect(() => {
    if (!isRunning) return;
    const stepMs = 50;
    const id = window.setInterval(() => {
      setElapsedSec((prev) => {
        const next = prev + (stepMs / 1000) * speedMultiplier;
        if (next >= 30) {
          setIsRunning(false);
          return 30;
        }
        return next;
      });
    }, stepMs);
    return () => window.clearInterval(id);
  }, [isRunning, speedMultiplier]);

  const handleStartResetTimer = () => {
    if (isRunning) {
      setIsRunning(false);
    } else {
      if (elapsedSec >= 30) setElapsedSec(0);
      setIsRunning(true);
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    setElapsedSec(0);
  };

  const handleRecord = () => {
    const projected30s = Math.min(100, rate * 30);
    const vol = elapsedSec > 0 ? o2Collected : projected30s;
    const effectiveRate = elapsedSec > 0 ? o2Collected / elapsedSec : rate;
    onRecordTrial({
      temp: tempC,
      ph: Number(ph.toFixed(1)),
      substrate: Number(substrate.toFixed(1)),
      o2Volume: Number(vol.toFixed(1)),
      rate: Number(effectiveRate.toFixed(2)),
    });
  };

  const activityState =
    rate === 0
      ? { glyph: '✖', text: t.denatured, cls: 'text-rose-700' }
      : rate >= 1.5
        ? { glyph: '●', text: t.optimal, cls: 'text-emerald-700' }
        : { glyph: '▲', text: t.suboptimal, cls: 'text-amber-700' };

  const bubbleCount = rate === 0 ? 0 : Math.min(12, Math.max(2, Math.round(rate * 4)));
  const plungerOffset = (o2Collected / 100) * 110;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-900">
              {t.apparatusTitle}
            </h2>
            <p className="text-xs text-slate-500">
              {t.apparatusSub}
            </p>
          </div>
          <div className={`text-xs font-semibold ${activityState.cls}`}>
            <span aria-hidden="true" className="mr-1">{activityState.glyph}</span>
            {activityState.text}
          </div>
        </div>

        <div className="my-4 bg-slate-50 border border-slate-200/80 rounded-lg p-3 flex items-center justify-center">
          <svg
            viewBox="0 0 480 300"
            className="w-full max-w-[480px] h-auto select-none"
            role="img"
            aria-label={t.apparatusTitle}
          >
            <rect x="34" y="160" width="150" height="106" rx="6" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="1.5" />
            <text x="109" y="254" textAnchor="middle" className="fill-sky-800 text-[9.5px] font-mono">
              {t.waterBath}: {tempC} °C
            </text>

            <path
              d="M 94 114 L 94 140 L 62 216 Q 60 224 68 224 L 150 224 Q 158 224 156 216 L 124 140 L 124 114 Z"
              fill="#FFFFFF"
              stroke="#334155"
              strokeWidth="2"
            />
            <path
              d="M 74 190 L 144 190 L 154 216 Q 156 222 148 222 L 70 222 Q 62 222 64 216 Z"
              fill={rate === 0 ? '#FECDD3' : '#BAE6FD'}
            />
            {(isRunning || rate > 0) &&
              Array.from({ length: bubbleCount }).map((_, idx) => {
                const bx = 82 + ((idx * 17) % 52);
                const by = 212 - ((idx * 23 + Math.floor(elapsedSec * 40)) % 45);
                return (
                  <circle
                    key={idx}
                    cx={bx}
                    cy={by}
                    r={2.5}
                    fill="#FFFFFF"
                    stroke="#0284C7"
                    strokeWidth="1"
                  />
                );
              })}

            <rect x="91" y="106" width="36" height="12" rx="2" fill="#475569" />
            <path
              d="M 109 106 L 109 74 Q 109 64 119 64 L 240 64 L 240 120"
              fill="none"
              stroke="#64748B"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <rect x="240" y="102" width="170" height="36" rx="3" fill="#FFFFFF" stroke="#334155" strokeWidth="2" />
            <rect x="242" y="104" width={Math.max(4, plungerOffset)} height="32" fill="#ECFDF5" />
            <rect x={244 + plungerOffset} y="105" width="12" height="30" fill="#334155" />
            <rect x={256 + plungerOffset} y="117" width="86" height="6" fill="#64748B" />
            <rect x={342 + plungerOffset} y="108" width="6" height="24" rx="1" fill="#334155" />
            {[0, 20, 40, 60, 80, 100].map((val) => {
              const x = 244 + (val / 100) * 110;
              return (
                <g key={val}>
                  <line x1={x} y1="102" x2={x} y2="110" stroke="#475569" strokeWidth="1" />
                  <text x={x} y="96" textAnchor="middle" className="fill-slate-500 text-[9px] font-mono">
                    {val}
                  </text>
                </g>
              );
            })}
            <text x="325" y="158" textAnchor="middle" className="fill-slate-600 text-[10px] font-mono">
              {t.gasSyringe}
            </text>

            <rect x="240" y="182" width="194" height="72" rx="8" fill="#0F172A" />
            <text x="254" y="202" className="fill-slate-400 text-[9px] font-mono">
              {t.stopwatch} ({speedMultiplier}×)
            </text>
            <text x="254" y="236" className="fill-emerald-400 text-[22px] font-mono font-bold tabular-nums">
              {elapsedSec.toFixed(1)}{secUnit} / 30.0{secUnit}
            </text>
          </svg>
        </div>

        <div className="grid grid-cols-3 gap-3 pt-2">
          <div className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500">{t.o2Collected}</p>
            <p className="font-mono text-xl font-semibold text-slate-900 tabular-nums mt-0.5">
              {o2Collected.toFixed(1)} <span className="text-xs font-normal text-slate-500">{mlUnit}</span>
            </p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500">{t.instantRate}</p>
            <p className="font-mono text-xl font-semibold text-slate-900 tabular-nums mt-0.5">
              {rate.toFixed(2)} <span className="text-xs font-normal text-slate-500">{rateUnit}</span>
            </p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500">{t.projectedYield}</p>
            <p className="font-mono text-xl font-semibold text-slate-900 tabular-nums mt-0.5">
              {Math.min(100, rate * 30).toFixed(1)} <span className="text-xs font-normal text-slate-500">{mlUnit}</span>
            </p>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-5">
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="enz-temp" className="text-xs font-semibold text-slate-700">
                {t.tempLabel}
              </label>
              <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                {tempC} °C
              </span>
            </div>
            <input
              id="enz-temp"
              type="range"
              min={5}
              max={75}
              step={1}
              value={tempC}
              onChange={(e) => setTempC(Number(e.target.value))}
              className="w-full lab-slider"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1">
              <span>5 °C</span>
              <span>{t.optLabel}</span>
              <span>75 °C</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="enz-ph" className="text-xs font-semibold text-slate-700">
                {t.phLabel}
              </label>
              <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                pH {ph.toFixed(1)}
              </span>
            </div>
            <input
              id="enz-ph"
              type="range"
              min={2.0}
              max={12.0}
              step={0.5}
              value={ph}
              onChange={(e) => setPh(Number(e.target.value))}
              className="w-full lab-slider"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1">
              <span>2.0</span>
              <span>{t.neutralLabel}</span>
              <span>12.0</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="enz-sub" className="text-xs font-semibold text-slate-700">
                {t.substrateLabel}
              </label>
              <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                {substrate.toFixed(1)} %
              </span>
            </div>
            <input
              id="enz-sub"
              type="range"
              min={0.5}
              max={5.0}
              step={0.5}
              value={substrate}
              onChange={(e) => setSubstrate(Number(e.target.value))}
              className="w-full lab-slider"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="enz-drops" className="text-xs font-semibold text-slate-700">
                {t.enzymeLabel}
              </label>
              <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                {enzymeDrops} {t.dropsUnit}
              </span>
            </div>
            <input
              id="enz-drops"
              type="range"
              min={1}
              max={5}
              step={1}
              value={enzymeDrops}
              onChange={(e) => setEnzymeDrops(Number(e.target.value))}
              className="w-full lab-slider"
            />
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleStartResetTimer}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                isRunning
                  ? 'bg-amber-600 text-white hover:bg-amber-700'
                  : 'bg-emerald-600 text-white hover:bg-emerald-700'
              }`}
            >
              {isRunning ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {isRunning ? t.pauseTimer : elapsedSec >= 30 ? t.restartRun : t.runTrial}
            </button>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {([1, 5] as const).map((spd) => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => setSpeedMultiplier(spd)}
                  className={`px-2.5 py-1 text-xs font-mono font-medium rounded-md cursor-pointer ${
                    speedMultiplier === spd
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600'
                  }`}
                >
                  {spd}×
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleRecord}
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
