import React, { useMemo, useState } from 'react';
import { UI_TEXT } from '../i18n/translations';
import { ChartConfig, DataRow, Discipline, Lang } from '../types/lab';

interface DataChartProps {
  lang: Lang;
  chart: ChartConfig;
  rows: DataRow[];
  discipline: Discipline;
  showTrend?: boolean;
  height?: number;
}

const ACCENT_BY_DISCIPLINE: Record<Discipline, string> = {
  chemistry: '#0284C7',
  biology: '#059669',
  physics: '#D97706',
};

interface Point {
  x: number;
  y: number;
  trialNumber: number;
}

function computeLinearRegression(points: Point[]) {
  if (points.length < 2) return null;
  const n = points.length;
  let sumX = 0;
  let sumY = 0;
  let sumXY = 0;
  let sumXX = 0;
  for (const p of points) {
    sumX += p.x;
    sumY += p.y;
    sumXY += p.x * p.y;
    sumXX += p.x * p.x;
  }
  const denom = n * sumXX - sumX * sumX;
  if (Math.abs(denom) < 1e-12) return null;
  const slope = (n * sumXY - sumX * sumY) / denom;
  const intercept = (sumY - slope * sumX) / n;

  const meanY = sumY / n;
  let ssTot = 0;
  let ssRes = 0;
  for (const p of points) {
    const pred = slope * p.x + intercept;
    ssTot += (p.y - meanY) ** 2;
    ssRes += (p.y - pred) ** 2;
  }
  const r2 = ssTot > 1e-12 ? Math.max(0, 1 - ssRes / ssTot) : 1;
  return { slope, intercept, r2 };
}

export const DataChart: React.FC<DataChartProps> = ({
  lang,
  chart,
  rows,
  discipline,
  showTrend = true,
  height = 260,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const accent = ACCENT_BY_DISCIPLINE[discipline];
  const t = UI_TEXT[lang].chart;

  const points: Point[] = useMemo(() => {
    return rows
      .map((r) => {
        const xVal = Number(r.values[chart.xKey]);
        const yVal = Number(r.values[chart.yKey]);
        if (Number.isNaN(xVal) || Number.isNaN(yVal)) return null;
        return { x: xVal, y: yVal, trialNumber: r.trialNumber };
      })
      .filter((p): p is Point => p !== null);
  }, [rows, chart.xKey, chart.yKey]);

  const sortedPoints = useMemo(
    () => [...points].sort((a, b) => a.x - b.x),
    [points]
  );

  const regression = useMemo(
    () => (chart.fitMode === 'linear' ? computeLinearRegression(points) : null),
    [points, chart.fitMode]
  );

  const width = 560;
  const pad = { top: 20, right: 24, bottom: 44, left: 56 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const bounds = useMemo(() => {
    const xs = points.map((p) => p.x);
    const ys = points.map((p) => p.y);
    const minX = chart.xMin !== undefined ? chart.xMin : xs.length ? Math.min(...xs) : 0;
    let maxX = chart.xMax !== undefined ? chart.xMax : xs.length ? Math.max(...xs) : 10;
    const minY = chart.yMin !== undefined ? chart.yMin : ys.length ? Math.min(...ys) : 0;
    let maxY = chart.yMax !== undefined ? chart.yMax : ys.length ? Math.max(...ys) : 10;

    if (xs.length && chart.xMax === undefined) {
      maxX = Math.max(maxX * 1.15, minX + 1);
    }
    if (ys.length && chart.yMax === undefined) {
      maxY = Math.max(maxY * 1.15, minY + 1);
    }
    if (maxX <= minX) maxX = minX + 1;
    if (maxY <= minY) maxY = minY + 1;

    return { minX, maxX, minY, maxY };
  }, [points, chart]);

  const toPxX = (x: number) =>
    pad.left + ((x - bounds.minX) / (bounds.maxX - bounds.minX)) * plotW;
  const toPxY = (y: number) =>
    pad.top + plotH - ((y - bounds.minY) / (bounds.maxY - bounds.minY)) * plotH;

  const xTicks = 5;
  const yTicks = 5;

  const polylinePath = useMemo(() => {
    if (sortedPoints.length < 2) return '';
    return sortedPoints
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${toPxX(p.x).toFixed(1)} ${toPxY(p.y).toFixed(1)}`)
      .join(' ');
  }, [sortedPoints, bounds]);

  const hoveredPoint = hoveredIdx !== null ? sortedPoints[hoveredIdx] : null;

  return (
    <div className="w-full">
      <div className="relative w-full bg-white border border-slate-200 rounded-lg p-3">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto select-none"
          role="img"
          aria-label={`${chart.yLabel} — ${chart.xLabel}`}
        >
          {/* Grid lines */}
          {Array.from({ length: yTicks + 1 }).map((_, i) => {
            const frac = i / yTicks;
            const yVal = bounds.minY + frac * (bounds.maxY - bounds.minY);
            const py = toPxY(yVal);
            return (
              <g key={`y-${i}`}>
                <line
                  x1={pad.left}
                  y1={py}
                  x2={width - pad.right}
                  y2={py}
                  stroke="#E2E8F0"
                  strokeWidth="1"
                  strokeDasharray={i === 0 ? undefined : '3 3'}
                />
                <text
                  x={pad.left - 8}
                  y={py + 4}
                  textAnchor="end"
                  className="fill-slate-500 text-[10px] font-mono tabular-nums"
                >
                  {Math.abs(yVal) >= 100 ? yVal.toFixed(0) : yVal.toFixed(1)}
                </text>
              </g>
            );
          })}

          {Array.from({ length: xTicks + 1 }).map((_, i) => {
            const frac = i / xTicks;
            const xVal = bounds.minX + frac * (bounds.maxX - bounds.minX);
            const px = toPxX(xVal);
            return (
              <g key={`x-${i}`}>
                <line
                  x1={px}
                  y1={pad.top}
                  x2={px}
                  y2={pad.top + plotH}
                  stroke="#E2E8F0"
                  strokeWidth="1"
                  strokeDasharray={i === 0 ? undefined : '3 3'}
                />
                <text
                  x={px}
                  y={pad.top + plotH + 16}
                  textAnchor="middle"
                  className="fill-slate-500 text-[10px] font-mono tabular-nums"
                >
                  {Math.abs(xVal) >= 100 ? xVal.toFixed(0) : xVal.toFixed(1)}
                </text>
              </g>
            );
          })}

          {/* Primary Axes */}
          <line
            x1={pad.left}
            y1={pad.top}
            x2={pad.left}
            y2={pad.top + plotH}
            stroke="#64748B"
            strokeWidth="1.5"
          />
          <line
            x1={pad.left}
            y1={pad.top + plotH}
            x2={width - pad.right}
            y2={pad.top + plotH}
            stroke="#64748B"
            strokeWidth="1.5"
          />

          {/* Axis Labels */}
          <text
            x={pad.left + plotW / 2}
            y={height - 6}
            textAnchor="middle"
            className="fill-slate-600 text-[11px] font-medium"
          >
            {chart.xLabel}
          </text>
          <text
            x={14}
            y={pad.top + plotH / 2}
            textAnchor="middle"
            transform={`rotate(-90 14 ${pad.top + plotH / 2})`}
            className="fill-slate-600 text-[11px] font-medium"
          >
            {chart.yLabel}
          </text>

          {chart.fitMode === 'connect' && sortedPoints.length >= 2 && (
            <path
              d={polylinePath}
              fill="none"
              stroke={accent}
              strokeWidth="2"
              strokeLinejoin="round"
              strokeOpacity="0.75"
            />
          )}

          {showTrend && regression && (
            <line
              x1={toPxX(bounds.minX)}
              y1={toPxY(regression.slope * bounds.minX + regression.intercept)}
              x2={toPxX(bounds.maxX)}
              y2={toPxY(regression.slope * bounds.maxX + regression.intercept)}
              stroke="#0F172A"
              strokeWidth="1.5"
              strokeDasharray="6 4"
            />
          )}

          {hoveredPoint && (
            <g>
              <line
                x1={toPxX(hoveredPoint.x)}
                y1={pad.top}
                x2={toPxX(hoveredPoint.x)}
                y2={pad.top + plotH}
                stroke="#94A3B8"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
              <line
                x1={pad.left}
                y1={toPxY(hoveredPoint.y)}
                x2={width - pad.right}
                y2={toPxY(hoveredPoint.y)}
                stroke="#94A3B8"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
            </g>
          )}

          {sortedPoints.map((p, idx) => {
            const cx = toPxX(p.x);
            const cy = toPxY(p.y);
            const isHovered = hoveredIdx === idx;
            return (
              <g key={`${p.trialNumber}-${idx}`}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={isHovered ? 6 : 4.5}
                  fill={isHovered ? '#0F172A' : accent}
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  className="cursor-crosshair transition-all duration-150"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                />
              </g>
            );
          })}

          {sortedPoints.length === 0 && (
            <text
              x={pad.left + plotW / 2}
              y={pad.top + plotH / 2}
              textAnchor="middle"
              className="fill-slate-400 text-[12px]"
            >
              {t.emptyNotice}
            </text>
          )}
        </svg>

        <div className="mt-2 pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 font-mono tabular-nums">
          <div>
            {hoveredPoint
              ? t.trialPoint(
                  hoveredPoint.trialNumber,
                  hoveredPoint.x.toFixed(2),
                  hoveredPoint.y.toFixed(3)
                )
              : t.plottedCount(sortedPoints.length)}
          </div>
          {regression && (
            <div className="text-slate-700">
              {t.bestFit}: y = {regression.slope.toFixed(3)}x {regression.intercept >= 0 ? '+' : '−'}{' '}
              {Math.abs(regression.intercept).toFixed(3)} · R² = {regression.r2.toFixed(4)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
