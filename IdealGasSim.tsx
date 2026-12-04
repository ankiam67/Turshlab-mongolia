import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Plus, RotateCcw } from 'lucide-react';
import { UI_TEXT } from '../../i18n/translations';
import { Lang } from '../../types/lab';

interface IdealGasSimProps {
  lang: Lang;
  onRecordTrial: (values: Record<string, number | string>, note?: string) => void;
}

type LockMode = 'isothermal' | 'isochoric' | 'isobaric';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

const R_ATM = 0.08206;

export const IdealGasSim: React.FC<IdealGasSimProps> = ({ lang, onRecordTrial }) => {
  const [mode, setMode] = useState<LockMode>('isothermal');
  const [volume, setVolume] = useState<number>(5.0);
  const [temp, setTemp] = useState<number>(300);
  const [moles, setMoles] = useState<number>(1.0);
  const [lockedPressure] = useState<number>(2.5);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);

  const t = UI_TEXT[lang].sims.idealGas;
  const tc = UI_TEXT[lang].sims.common;
  const lUnit = lang === 'mn' ? 'л' : 'L';
  const molUnit = lang === 'mn' ? 'моль' : 'mol';
  const atmUnit = lang === 'mn' ? 'атм' : 'atm';
  const speedUnit = lang === 'mn' ? 'м/с' : 'm/s';

  const effectiveVolume = useMemo(() => {
    if (mode === 'isobaric') {
      return Math.min(10.0, Math.max(1.0, (moles * R_ATM * temp) / lockedPressure));
    }
    return volume;
  }, [mode, volume, moles, temp, lockedPressure]);

  const pressure = useMemo(() => {
    if (mode === 'isobaric') {
      return (moles * R_ATM * temp) / effectiveVolume;
    }
    return (moles * R_ATM * temp) / volume;
  }, [mode, moles, temp, volume, effectiveVolume]);

  const rmsSpeed = useMemo(() => {
    return Math.sqrt((3 * 8.314 * temp) / 0.028);
  }, [temp]);

  useEffect(() => {
    const targetCount = Math.round(moles * 28);
    const current = particlesRef.current;
    if (current.length < targetCount) {
      for (let i = current.length; i < targetCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        current.push({
          x: 60 + Math.random() * 240,
          y: 180 + Math.random() * 80,
          vx: Math.cos(angle),
          vy: Math.sin(angle),
        });
      }
    } else if (current.length > targetCount) {
      particlesRef.current = current.slice(0, targetCount);
    }
  }, [moles]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const chamberLeft = 64;
    const chamberRight = 316;
    const chamberBottom = 290;
    const maxChamberHeight = 220;

    const render = () => {
      const h = (effectiveVolume / 10.0) * maxChamberHeight;
      const pistonY = chamberBottom - h;
      const speedFactor = Math.sqrt(temp / 300) * 2.4;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#F8FAFC';
      ctx.fillRect(chamberLeft, pistonY, chamberRight - chamberLeft, h);

      if (temp > 340) {
        const heatAlpha = Math.min(0.45, (temp - 340) / 500);
        ctx.fillStyle = `rgba(239, 68, 68, ${heatAlpha})`;
        ctx.fillRect(chamberLeft, chamberBottom - 10, chamberRight - chamberLeft, 10);
      } else if (temp < 273) {
        const coldAlpha = Math.min(0.45, (273 - temp) / 180);
        ctx.fillStyle = `rgba(14, 165, 233, ${coldAlpha})`;
        ctx.fillRect(chamberLeft, chamberBottom - 10, chamberRight - chamberLeft, 10);
      }

      const particles = particlesRef.current;
      const r = 3.5;
      ctx.fillStyle = temp > 420 ? '#DC2626' : temp < 260 ? '#0284C7' : '#2563EB';
      for (const p of particles) {
        p.x += p.vx * speedFactor;
        p.y += p.vy * speedFactor;

        if (p.x - r < chamberLeft) {
          p.x = chamberLeft + r;
          p.vx = Math.abs(p.vx);
        } else if (p.x + r > chamberRight) {
          p.x = chamberRight - r;
          p.vx = -Math.abs(p.vx);
        }
        if (p.y - r < pistonY + 12) {
          p.y = pistonY + 12 + r;
          p.vy = Math.abs(p.vy);
        } else if (p.y + r > chamberBottom) {
          p.y = chamberBottom - r;
          p.vy = -Math.abs(p.vy);
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(chamberLeft, 50);
      ctx.lineTo(chamberLeft, chamberBottom);
      ctx.lineTo(chamberRight, chamberBottom);
      ctx.lineTo(chamberRight, 50);
      ctx.stroke();

      ctx.fillStyle = '#475569';
      ctx.fillRect(chamberLeft + 2, pistonY, chamberRight - chamberLeft - 4, 12);
      ctx.fillStyle = '#64748B';
      ctx.fillRect(184, 16, 12, Math.max(0, pistonY - 16));

      ctx.fillStyle = '#64748B';
      ctx.font = '10px "IBM Plex Mono", monospace';
      for (let v = 2; v <= 10; v += 2) {
        const ty = chamberBottom - (v / 10) * maxChamberHeight;
        ctx.fillRect(chamberRight, ty, 6, 1.5);
        ctx.fillText(`${v}${lUnit}`, chamberRight + 10, ty + 3);
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(animId);
  }, [effectiveVolume, temp, lUnit]);

  const handleRecord = () => {
    onRecordTrial({
      volume: Number(effectiveVolume.toFixed(2)),
      temp,
      moles: Number(moles.toFixed(2)),
      pressure: Number(pressure.toFixed(2)),
      pvProduct: Number((pressure * effectiveVolume).toFixed(1)),
    });
  };

  const handleReset = () => {
    setMode('isothermal');
    setVolume(5.0);
    setTemp(300);
    setMoles(1.0);
  };

  const pressureState =
    pressure > 8.0
      ? { glyph: '▲', label: t.highPressure, cls: 'text-rose-700' }
      : { glyph: '●', label: t.nominalChamber, cls: 'text-emerald-700' };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-900">
              {t.apparatusTitle}
            </h2>
            <p className="text-xs text-slate-500">
              {t.modeSub[mode]}
            </p>
          </div>
          <div className={`text-xs font-semibold ${pressureState.cls}`}>
            <span aria-hidden="true" className="mr-1">{pressureState.glyph}</span>
            {pressureState.label}
          </div>
        </div>

        <div className="my-4 bg-slate-50 border border-slate-200/80 rounded-lg p-3 flex items-center justify-center">
          <canvas
            ref={canvasRef}
            width={400}
            height={320}
            className="w-full max-w-[400px] h-auto"
          />
        </div>

        <div className="grid grid-cols-3 gap-3 pt-2">
          <div className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500">{t.chamberPressure}</p>
            <p className="font-mono text-xl font-semibold text-slate-900 tabular-nums mt-0.5">
              {pressure.toFixed(2)} <span className="text-xs font-normal text-slate-500">{atmUnit}</span>
            </p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500">{t.pvProduct}</p>
            <p className="font-mono text-xl font-semibold text-slate-900 tabular-nums mt-0.5">
              {(pressure * effectiveVolume).toFixed(1)}{' '}
              <span className="text-xs font-normal text-slate-500">{lUnit}·{atmUnit}</span>
            </p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500">{t.rmsSpeed}</p>
            <p className="font-mono text-xl font-semibold text-slate-900 tabular-nums mt-0.5">
              {rmsSpeed.toFixed(0)} <span className="text-xs font-normal text-slate-500">{speedUnit}</span>
            </p>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-5">
        <div className="space-y-5">
          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900 mb-2">
              {t.step1}
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {(['isothermal', 'isochoric', 'isobaric'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`px-2.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap truncate ${
                    mode === m
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {t.modes[m]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="gas-vol" className="text-xs font-semibold text-slate-700">
                {t.volumeLabel}
              </label>
              <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                {effectiveVolume.toFixed(2)} {lUnit}
              </span>
            </div>
            <input
              id="gas-vol"
              type="range"
              min={1.0}
              max={10.0}
              step={0.25}
              disabled={mode === 'isochoric' || mode === 'isobaric'}
              value={effectiveVolume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-full lab-slider disabled:opacity-45"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1">
              <span>1.0 {lUnit}</span>
              <span>5.0 {lUnit}</span>
              <span>10.0 {lUnit}</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="gas-temp" className="text-xs font-semibold text-slate-700">
                {t.tempLabel}
              </label>
              <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                {temp} K ({(temp - 273.15).toFixed(0)} °C)
              </span>
            </div>
            <input
              id="gas-temp"
              type="range"
              min={180}
              max={600}
              step={10}
              disabled={mode === 'isothermal'}
              value={temp}
              onChange={(e) => setTemp(Number(e.target.value))}
              className="w-full lab-slider disabled:opacity-45"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1">
              <span>180 K</span>
              <span>300 K</span>
              <span>600 K</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="gas-moles" className="text-xs font-semibold text-slate-700">
                {t.molesLabel}
              </label>
              <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                {moles.toFixed(2)} {molUnit}
              </span>
            </div>
            <input
              id="gas-moles"
              type="range"
              min={0.5}
              max={3.0}
              step={0.25}
              value={moles}
              onChange={(e) => setMoles(Number(e.target.value))}
              className="w-full lab-slider"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1">
              <span>0.50 {molUnit}</span>
              <span>1.75 {molUnit}</span>
              <span>3.00 {molUnit}</span>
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
