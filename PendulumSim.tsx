import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, Plus, RotateCcw } from 'lucide-react';
import { UI_TEXT } from '../../i18n/translations';
import { Lang } from '../../types/lab';

interface PendulumSimProps {
  lang: Lang;
  onRecordTrial: (values: Record<string, number | string>, note?: string) => void;
}

type GravityPreset = 'earth' | 'moon' | 'mars';

const GRAVITY_VALS: Record<GravityPreset, number> = {
  earth: 9.81,
  moon: 1.62,
  mars: 3.72,
};

const BOB_SPECS = [
  { mass: 20, color: '#D97706', radius: 11 },
  { mass: 50, color: '#B45309', radius: 14 },
  { mass: 100, color: '#475569', radius: 16 },
];

export const PendulumSim: React.FC<PendulumSimProps> = ({ lang, onRecordTrial }) => {
  const [lengthM, setLengthM] = useState<number>(1.0);
  const [angleDeg, setAngleDeg] = useState<number>(12);
  const [bobIdx, setBobIdx] = useState<number>(1);
  const [gravityKey, setGravityKey] = useState<GravityPreset>('earth');
  const [isSwinging, setIsSwinging] = useState<boolean>(true);

  const [watchRunning, setWatchRunning] = useState<boolean>(false);
  const [watchSec, setWatchSec] = useState<number>(0);

  const [thetaRad, setThetaRad] = useState<number>((12 * Math.PI) / 180);
  const [oscCount, setOscCount] = useState<number>(0);
  const [photogateFlash, setPhotogateFlash] = useState<boolean>(false);

  const t = UI_TEXT[lang].sims.pendulum;
  const tc = UI_TEXT[lang].sims.common;
  const mUnit = lang === 'mn' ? 'м' : 'm';
  const sUnit = lang === 'mn' ? 'с' : 's';

  const physicsRef = useRef({
    theta: (12 * Math.PI) / 180,
    omega: 0,
    lastTheta: (12 * Math.PI) / 180,
    crossings: 0,
  });

  const g = GRAVITY_VALS[gravityKey];
  const bob = BOB_SPECS[bobIdx];

  const theoreticalPeriod = useMemo(() => {
    const theta0 = (angleDeg * Math.PI) / 180;
    const smallAngleT = 2 * Math.PI * Math.sqrt(lengthM / g);
    return smallAngleT * (1 + (1 / 16) * theta0 * theta0);
  }, [lengthM, g, angleDeg]);

  const resetSwing = (newAngleDeg = angleDeg) => {
    const rad = (newAngleDeg * Math.PI) / 180;
    physicsRef.current = {
      theta: rad,
      omega: 0,
      lastTheta: rad,
      crossings: 0,
    };
    setThetaRad(rad);
    setOscCount(0);
  };

  useEffect(() => {
    if (!isSwinging) return;
    let animId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.032, (now - lastTime) / 1000);
      lastTime = now;

      const subSteps = 6;
      const h = dt / subSteps;
      const state = physicsRef.current;

      for (let i = 0; i < subSteps; i++) {
        const alpha = -(g / lengthM) * Math.sin(state.theta);
        state.omega += alpha * h;
        state.theta += state.omega * h;

        if (state.lastTheta < 0 && state.theta >= 0) {
          state.crossings += 1;
          setOscCount(state.crossings);
          setPhotogateFlash(true);
          window.setTimeout(() => setPhotogateFlash(false), 140);
        }
        state.lastTheta = state.theta;
      }

      setThetaRad(state.theta);
      animId = window.requestAnimationFrame(step);
    };

    animId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animId);
  }, [isSwinging, lengthM, g]);

  useEffect(() => {
    if (!watchRunning) return;
    const start = performance.now() - watchSec * 1000;
    const id = window.setInterval(() => {
      setWatchSec((performance.now() - start) / 1000);
    }, 30);
    return () => window.clearInterval(id);
  }, [watchRunning]);

  const handleRecord = () => {
    const measuredT = theoreticalPeriod;
    const tSq = measuredT * measuredT;
    const calcG = (4 * Math.PI * Math.PI * lengthM) / tSq;
    onRecordTrial({
      length: Number(lengthM.toFixed(2)),
      mass: bob.mass,
      period: Number(measuredT.toFixed(3)),
      periodSq: Number(tSq.toFixed(3)),
      calcG: Number(calcG.toFixed(2)),
    });
  };

  const pivotX = 220;
  const pivotY = 46;
  const pxLength = 70 + ((lengthM - 0.2) / 1.8) * 165;
  const bobX = pivotX + Math.sin(thetaRad) * pxLength;
  const bobY = pivotY + Math.cos(thetaRad) * pxLength;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-900">
              {t.apparatusTitle}
            </h2>
            <p className="text-xs text-slate-500">
              {t.gravityFull[gravityKey]} · L = {lengthM.toFixed(2)} {mUnit} · θ₀ = {angleDeg}°
            </p>
          </div>
          <div className="text-xs font-semibold text-emerald-700 font-mono tabular-nums">
            ● {t.oscillations(oscCount)}
          </div>
        </div>

        <div className="my-4 bg-slate-50 border border-slate-200/80 rounded-lg p-3 flex items-center justify-center">
          <svg
            viewBox="0 0 440 320"
            className="w-full max-w-[440px] h-auto select-none"
            role="img"
            aria-label={t.apparatusTitle}
          >
            <rect x="40" y="294" width="360" height="12" rx="3" fill="#475569" />
            <rect x="64" y="34" width="10" height="260" fill="#64748B" />
            <rect x="64" y="34" width="166" height="8" rx="2" fill="#334155" />

            <path
              d={`M ${pivotX - 48} ${pivotY} A 48 48 0 0 0 ${pivotX + 48} ${pivotY}`}
              fill="#FFFFFF"
              fillOpacity="0.85"
              stroke="#94A3B8"
              strokeWidth="1.5"
            />
            <line
              x1={pivotX}
              y1={pivotY}
              x2={pivotX}
              y2={pivotY + 265}
              stroke="#CBD5E1"
              strokeWidth="1"
              strokeDasharray="4 4"
            />

            <rect x={pivotX - 18} y={pivotY + pxLength + 20} width="36" height="10" rx="2" fill="#1E293B" />
            <line
              x1={pivotX - 14}
              y1={pivotY + pxLength}
              x2={pivotX + 14}
              y2={pivotY + pxLength}
              stroke={photogateFlash ? '#10B981' : '#EF4444'}
              strokeWidth={photogateFlash ? '3' : '1.5'}
              strokeOpacity="0.85"
            />

            <line x1={pivotX} y1={pivotY} x2={bobX} y2={bobY} stroke="#334155" strokeWidth="2" />
            <circle cx={pivotX} cy={pivotY} r="4" fill="#0F172A" />

            <circle cx={bobX} cy={bobY} r={bob.radius} fill={bob.color} stroke="#1E293B" strokeWidth="1.5" />

            <rect x="306" y="48" width="114" height="64" rx="6" fill="#0F172A" />
            <text x="316" y="65" className="fill-slate-400 text-[9px] font-mono">
              {t.stopwatchSvg}
            </text>
            <text x="316" y="95" className="fill-amber-400 text-[20px] font-mono font-bold tabular-nums">
              {watchSec.toFixed(2)}{sUnit}
            </text>
          </svg>
        </div>

        <div className="grid grid-cols-3 gap-3 pt-2">
          <div className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500">{t.photogatePeriod}</p>
            <p className="font-mono text-xl font-semibold text-slate-900 tabular-nums mt-0.5">
              {theoreticalPeriod.toFixed(3)} <span className="text-xs font-normal text-slate-500">{sUnit}</span>
            </p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500">{t.periodSquared}</p>
            <p className="font-mono text-xl font-semibold text-slate-900 tabular-nums mt-0.5">
              {(theoreticalPeriod ** 2).toFixed(3)} <span className="text-xs font-normal text-slate-500">{sUnit}²</span>
            </p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500">{t.currentAngle}</p>
            <p className="font-mono text-xl font-semibold text-slate-900 tabular-nums mt-0.5">
              {((thetaRad * 180) / Math.PI).toFixed(1)}°
            </p>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-5">
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="pend-len" className="text-xs font-semibold text-slate-700">
                {t.lengthLabel}
              </label>
              <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                {lengthM.toFixed(2)} {mUnit}
              </span>
            </div>
            <input
              id="pend-len"
              type="range"
              min={0.2}
              max={2.0}
              step={0.1}
              value={lengthM}
              onChange={(e) => setLengthM(Number(e.target.value))}
              className="w-full lab-slider"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1">
              <span>0.20 {mUnit}</span>
              <span>1.10 {mUnit}</span>
              <span>2.00 {mUnit}</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="pend-ang" className="text-xs font-semibold text-slate-700">
                {t.angleLabel}
              </label>
              <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                {angleDeg}°
              </span>
            </div>
            <input
              id="pend-ang"
              type="range"
              min={5}
              max={45}
              step={1}
              value={angleDeg}
              onChange={(e) => {
                const v = Number(e.target.value);
                setAngleDeg(v);
                resetSwing(v);
              }}
              className="w-full lab-slider"
            />
          </div>

          <div>
            <h3 className="text-xs font-semibold text-slate-700 mb-2">{t.bobLabel}</h3>
            <div className="grid grid-cols-3 gap-2">
              {t.bobs.map((label, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setBobIdx(idx)}
                  className={`px-2.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer truncate ${
                    bobIdx === idx
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-slate-700 mb-2">{t.gravityLabel}</h3>
            <div className="grid grid-cols-3 gap-2">
              {(['earth', 'moon', 'mars'] as GravityPreset[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setGravityKey(k)}
                  className={`px-2 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer truncate ${
                    gravityKey === k
                      ? 'bg-amber-50 text-amber-900 border-amber-300'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {t.gravities[k]}
                </button>
              ))}
            </div>
          </div>

          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setWatchRunning((r) => !r)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer"
              >
                {watchRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {watchRunning ? t.stopWatch : t.startWatch}
              </button>
              <button
                type="button"
                onClick={() => {
                  setWatchRunning(false);
                  setWatchSec(0);
                }}
                className="px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 bg-white border border-slate-200 rounded-lg cursor-pointer"
              >
                {t.zero}
              </button>
            </div>
            <button
              type="button"
              onClick={() => setIsSwinging((s) => !s)}
              className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg cursor-pointer"
            >
              {isSwinging ? t.pauseSwing : t.resumeSwing}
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
            onClick={() => resetSwing(angleDeg)}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            {tc.release}
          </button>
        </div>
      </div>
    </div>
  );
};
