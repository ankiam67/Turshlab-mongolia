import React, { useEffect, useMemo, useState } from 'react';
import { Hand, Play, Plus, RotateCcw, Square } from 'lucide-react';
import { UI_TEXT } from '../../i18n/translations';
import { Lang } from '../../types/lab';

interface PhotosynthesisSimProps {
  lang: Lang;
  onRecordTrial: (values: Record<string, number | string>, note?: string) => void;
}

type LightFilter = 'White' | 'Blue 450nm' | 'Red 660nm' | 'Green 530nm';

const FILTER_STYLE: Record<LightFilter, { efficiency: number; beamColor: string }> = {
  White: { efficiency: 1.0, beamColor: 'rgba(254, 240, 138, 0.55)' },
  'Blue 450nm': { efficiency: 0.92, beamColor: 'rgba(59, 130, 246, 0.45)' },
  'Red 660nm': { efficiency: 0.85, beamColor: 'rgba(239, 68, 68, 0.45)' },
  'Green 530nm': { efficiency: 0.14, beamColor: 'rgba(34, 197, 94, 0.42)' },
};

export const PhotosynthesisSim: React.FC<PhotosynthesisSimProps> = ({ lang, onRecordTrial }) => {
  const [distance, setDistance] = useState<number>(25);
  const [filter, setFilter] = useState<LightFilter>('White');
  const [bicarbPct, setBicarbPct] = useState<number>(1.0);
  const [tempC, setTempC] = useState<number>(25);

  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [manualCount, setManualCount] = useState<number>(0);
  const [tickPhase, setTickPhase] = useState<number>(0);

  const t = UI_TEXT[lang].sims.photosynthesis;
  const tc = UI_TEXT[lang].sims.common;
  const cmUnit = lang === 'mn' ? 'см' : 'cm';
  const bpmUnit = lang === 'mn' ? 'б/мин' : 'bpm';

  const relIntensity = useMemo(() => 10000 / (distance * distance), [distance]);

  const bubblesPerMin = useMemo(() => {
    const lightFactor = relIntensity / (16 + relIntensity);
    const co2Factor = bicarbPct / (0.35 + bicarbPct);
    const tempFactor =
      tempC > 43 ? 0.1 : Math.exp(-Math.pow((tempC - 28) / 14, 2));
    const filterFactor = FILTER_STYLE[filter].efficiency;
    return Math.round(92 * lightFactor * co2Factor * tempFactor * filterFactor);
  }, [relIntensity, bicarbPct, tempC, filter]);

  useEffect(() => {
    if (bubblesPerMin <= 0) return;
    const id = window.setInterval(() => {
      setTickPhase((p) => (p + 1) % 10000);
    }, 60);
    return () => window.clearInterval(id);
  }, [bubblesPerMin]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setElapsedSec((prev) => {
        const next = prev + 0.1;
        if (next >= 30) {
          setTimerRunning(false);
          return 30;
        }
        return next;
      });
    }, 100);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const handleRecord = () => {
    onRecordTrial({
      distance,
      intensity: Number(relIntensity.toFixed(1)),
      filter: t.filters[filter],
      bubblesPerMin,
    });
  };

  const handleReset = () => {
    setTimerRunning(false);
    setElapsedSec(0);
    setManualCount(0);
  };

  const lampX = 240 + ((distance - 10) / 90) * 185;
  const visibleBubbles = Math.min(10, Math.max(bubblesPerMin > 0 ? 1 : 0, Math.round(bubblesPerMin / 9)));
  const speedScale = Math.max(0.4, bubblesPerMin / 35);

  const stateIndicator =
    bubblesPerMin === 0
      ? { glyph: '✖', text: t.noO2, cls: 'text-rose-700' }
      : bubblesPerMin >= 40
        ? { glyph: '●', text: t.highRate, cls: 'text-emerald-700' }
        : { glyph: '▲', text: t.limited, cls: 'text-amber-700' };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-900">
              {t.apparatusTitle}
            </h2>
            <p className="text-xs text-slate-500">
              {t.apparatusSub(t.filters[filter], distance)}
            </p>
          </div>
          <div className={`text-xs font-semibold ${stateIndicator.cls}`}>
            <span aria-hidden="true" className="mr-1">{stateIndicator.glyph}</span>
            {stateIndicator.text}
          </div>
        </div>

        <div className="my-4 bg-slate-50 border border-slate-200/80 rounded-lg p-3 flex items-center justify-center">
          <svg
            viewBox="0 0 480 290"
            className="w-full max-w-[480px] h-auto select-none"
            role="img"
            aria-label={t.apparatusTitle}
          >
            <rect x="30" y="246" width="420" height="12" rx="2" fill="#334155" />
            {[10, 25, 40, 60, 80, 100].map((cm) => {
              const rx = 240 + ((cm - 10) / 90) * 185;
              return (
                <g key={cm}>
                  <line x1={rx} y1="246" x2={rx} y2="254" stroke="#CBD5E1" strokeWidth="1" />
                  <text x={rx} y="272" textAnchor="middle" className="fill-slate-500 text-[9px] font-mono">
                    {cm}{cmUnit}
                  </text>
                </g>
              );
            })}

            <polygon
              points={`${lampX - 18},125 ${lampX - 18},165 130,210 130,88`}
              fill={FILTER_STYLE[filter].beamColor}
              opacity={Math.max(0.18, Math.min(0.85, 22 / distance))}
            />

            <rect x="64" y="84" width="110" height="162" rx="6" fill="#E0F2FE" fillOpacity="0.65" stroke="#64748B" strokeWidth="2" />
            <rect x="96" y="66" width="46" height="164" rx="20" fill="#F0F9FF" stroke="#475569" strokeWidth="1.5" />

            <path d="M 119 218 Q 116 175 119 135" stroke="#15803D" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            {[146, 160, 174, 188, 202].map((ly, idx) => (
              <g key={ly}>
                <ellipse
                  cx={111 - (idx % 2) * 2}
                  cy={ly}
                  rx="9"
                  ry="3.5"
                  transform={`rotate(-24 111 ${ly})`}
                  fill="#22C55E"
                />
                <ellipse
                  cx={127 + (idx % 2) * 2}
                  cy={ly - 4}
                  rx="9"
                  ry="3.5"
                  transform={`rotate(24 127 ${ly - 4})`}
                  fill="#16A34A"
                />
              </g>
            ))}

            {Array.from({ length: visibleBubbles }).map((_, i) => {
              const offset = ((tickPhase * speedScale * 2.2 + i * (65 / visibleBubbles)) % 65);
              const by = 132 - offset;
              const bx = 119 + Math.sin((by + i) * 0.25) * 3;
              return (
                <circle
                  key={i}
                  cx={bx}
                  cy={by}
                  r={2.4}
                  fill="#FFFFFF"
                  stroke="#0284C7"
                  strokeWidth="1"
                />
              );
            })}

            <g>
              <rect x={lampX - 18} y="232" width="36" height="14" rx="2" fill="#475569" />
              <rect x={lampX - 4} y="150" width="8" height="82" fill="#64748B" />
              <polygon
                points={`${lampX - 20},122 ${lampX + 12},132 ${lampX + 12},158 ${lampX - 20},168`}
                fill="#1E293B"
              />
              <rect x={lampX - 23} y="124" width="4" height="42" rx="1" fill={FILTER_STYLE[filter].beamColor} />
            </g>
          </svg>
        </div>

        <div className="grid grid-cols-3 gap-3 pt-2">
          <div className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500">{t.relLight}</p>
            <p className="font-mono text-xl font-semibold text-slate-900 tabular-nums mt-0.5">
              {relIntensity.toFixed(1)}
            </p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500">{t.trueRate}</p>
            <p className="font-mono text-xl font-semibold text-slate-900 tabular-nums mt-0.5">
              {bubblesPerMin} <span className="text-xs font-normal text-slate-500">{bpmUnit}</span>
            </p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500">{t.manualCount}</p>
            <p className="font-mono text-xl font-semibold text-slate-900 tabular-nums mt-0.5">
              {manualCount} <span className="text-xs font-normal text-slate-500">{t.inTime(elapsedSec.toFixed(0))}</span>
            </p>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-5">
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="photo-dist" className="text-xs font-semibold text-slate-700">
                {t.distLabel}
              </label>
              <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                {distance} {cmUnit}
              </span>
            </div>
            <input
              id="photo-dist"
              type="range"
              min={10}
              max={100}
              step={5}
              value={distance}
              onChange={(e) => setDistance(Number(e.target.value))}
              className="w-full lab-slider"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1">
              <span>{t.bright}</span>
              <span>55 {cmUnit}</span>
              <span>{t.dim}</span>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-slate-700 mb-2">
              {t.wavelengthLabel}
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(FILTER_STYLE) as LightFilter[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                    filter === key
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {t.filters[key]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="photo-co2" className="text-xs font-semibold text-slate-700">
                {t.co2Label}
              </label>
              <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                {bicarbPct.toFixed(1)} %
              </span>
            </div>
            <input
              id="photo-co2"
              type="range"
              min={0}
              max={2.0}
              step={0.2}
              value={bicarbPct}
              onChange={(e) => setBicarbPct(Number(e.target.value))}
              className="w-full lab-slider"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="photo-temp" className="text-xs font-semibold text-slate-700">
                {t.tempLabel}
              </label>
              <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                {tempC} °C
              </span>
            </div>
            <input
              id="photo-temp"
              type="range"
              min={10}
              max={45}
              step={1}
              value={tempC}
              onChange={(e) => setTempC(Number(e.target.value))}
              className="w-full lab-slider"
            />
          </div>

          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setManualCount((c) => c + 1)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-800 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg cursor-pointer"
            >
              <Hand className="w-3.5 h-3.5" />
              {t.countBubble(manualCount)}
            </button>
            <button
              type="button"
              onClick={() => {
                if (timerRunning) {
                  setTimerRunning(false);
                } else {
                  if (elapsedSec >= 30) {
                    setElapsedSec(0);
                    setManualCount(0);
                  }
                  setTimerRunning(true);
                }
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg cursor-pointer ${
                timerRunning
                  ? 'bg-amber-600 text-white'
                  : 'bg-emerald-600 text-white hover:bg-emerald-700'
              }`}
            >
              {timerRunning ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {timerRunning ? t.pause : t.timer30s} ({elapsedSec.toFixed(1)}{lang === 'mn' ? 'с' : 's'})
            </button>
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
