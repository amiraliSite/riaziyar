import { useMemo, useState } from 'react';
import {
  CALCULUS_FUNCTIONS,
  computeSecantSlope,
  computeTangentLine,
  formatAsciiNum,
  formatPersianNum,
  type CalculusFnId,
} from '../../utils/mathEngine';
import { MathTex } from '../MathTex';

const FN_IDS: CalculusFnId[] = ['quadratic', 'cubic', 'sine', 'sqrt'];

export function DerivativeLab() {
  const [fnId, setFnId] = useState<CalculusFnId>('quadratic');
  const def = CALCULUS_FUNCTIONS[fnId];
  const [x0, setX0] = useState(def.defaultX0);
  const [h, setH] = useState(1.2);
  const [showSecant, setShowSecant] = useState(true);
  const [showDerivCurve, setShowDerivCurve] = useState(false);

  const handleSelectFn = (nextId: CalculusFnId) => {
    setFnId(nextId);
    setX0(CALCULUS_FUNCTIONS[nextId].defaultX0);
    setH(1.0);
  };

  const tangent = useMemo(() => computeTangentLine(fnId, x0), [fnId, x0]);
  const secant = useMemo(() => computeSecantSlope(fnId, x0, h), [fnId, x0, h]);

  // SVG plot geometry
  const width = 560;
  const height = 340;
  const padL = 44;
  const padR = 20;
  const padT = 20;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const toSvgX = (x: number) => padL + ((x - def.xMin) / (def.xMax - def.xMin)) * plotW;
  const toSvgY = (y: number) => padT + ((def.yMax - y) / (def.yMax - def.yMin)) * plotH;

  const curvePath = useMemo(() => {
    const pts: string[] = [];
    const steps = 160;
    const startX = fnId === 'sqrt' ? 0 : def.xMin;
    for (let i = 0; i <= steps; i++) {
      const x = startX + (i / steps) * (def.xMax - startX);
      const y = def.eval(x);
      pts.push(`${i === 0 ? 'M' : 'L'} ${toSvgX(x).toFixed(2)} ${toSvgY(y).toFixed(2)}`);
    }
    return pts.join(' ');
  }, [fnId, def]);

  const derivPath = useMemo(() => {
    const pts: string[] = [];
    const steps = 160;
    const startX = fnId === 'sqrt' ? 0.1 : def.xMin;
    for (let i = 0; i <= steps; i++) {
      const x = startX + (i / steps) * (def.xMax - startX);
      const y = def.deriv(x);
      pts.push(`${i === 0 ? 'M' : 'L'} ${toSvgX(x).toFixed(2)} ${toSvgY(y).toFixed(2)}`);
    }
    return pts.join(' ');
  }, [fnId, def]);

  const xTicks = useMemo(() => {
    const ticks: number[] = [];
    for (let t = Math.ceil(def.xMin); t <= Math.floor(def.xMax); t++) ticks.push(t);
    return ticks;
  }, [def]);

  const yTicks = useMemo(() => {
    const ticks: number[] = [];
    for (let t = Math.ceil(def.yMin); t <= Math.floor(def.yMax); t++) ticks.push(t);
    return ticks;
  }, [def]);

  // Tangent line endpoints
  const tX1 = def.xMin;
  const tY1 = tangent.slope * tX1 + tangent.intercept;
  const tX2 = def.xMax;
  const tY2 = tangent.slope * tX2 + tangent.intercept;

  // Secant line endpoints
  const sB = secant.y0 - secant.slope * tangent.x0;
  const sX1 = def.xMin;
  const sY1 = secant.slope * sX1 + sB;
  const sX2 = def.xMax;
  const sY2 = secant.slope * sX2 + sB;

  const sliderMin = fnId === 'sqrt' ? 0.3 : def.xMin + 0.5;
  const sliderMax = def.xMax - 0.5;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* SVG Coordinate Stage */}
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-slate-900">نمودار خط مماس و میل خط قاطع</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              با کاهش مقدار <span className="font-mono">h</span> به صفر، شیب خط قاطع دقیقاً روی شیب مماس منطبق می‌شود.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {FN_IDS.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => handleSelectFn(id)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  fnId === id
                    ? 'bg-white text-sky-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {CALCULUS_FUNCTIONS[id].label}
              </button>
            ))}
          </div>
        </div>

        <div className="w-full overflow-hidden rounded-lg border border-slate-100 bg-slate-50/40" dir="ltr">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-auto block"
            role="img"
            aria-label={`نمودار مشتق و خط مماس تابع ${def.label}`}
            data-testid="derivative-svg"
          >
            <defs>
              <clipPath id="deriv-plot-clip">
                <rect x={padL} y={padT} width={plotW} height={plotH} />
              </clipPath>
            </defs>

            {/* Gridlines */}
            {xTicks.map((t) => (
              <line
                key={`gx-${t}`}
                x1={toSvgX(t)}
                y1={padT}
                x2={toSvgX(t)}
                y2={height - padB}
                stroke={t === 0 ? '#64748b' : '#e2e8f0'}
                strokeWidth={t === 0 ? 1.4 : 1}
              />
            ))}
            {yTicks.map((t) => (
              <line
                key={`gy-${t}`}
                x1={padL}
                y1={toSvgY(t)}
                x2={width - padR}
                y2={toSvgY(t)}
                stroke={t === 0 ? '#64748b' : '#e2e8f0'}
                strokeWidth={t === 0 ? 1.4 : 1}
              />
            ))}

            {/* Curves & lines clipped inside plot box */}
            <g clipPath="url(#deriv-plot-clip)">
              {showDerivCurve && (
                <path
                  d={derivPath}
                  fill="none"
                  stroke="#059669"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                />
              )}

              {/* Function curve */}
              <path d={curvePath} fill="none" stroke="#0369a1" strokeWidth="2.5" />

              {/* Secant line */}
              {showSecant && (
                <line
                  x1={toSvgX(sX1)}
                  y1={toSvgY(sY1)}
                  x2={toSvgX(sX2)}
                  y2={toSvgY(sY2)}
                  stroke="#94a3b8"
                  strokeWidth="1.6"
                  strokeDasharray="5 4"
                />
              )}

              {/* Tangent line */}
              <line
                x1={toSvgX(tX1)}
                y1={toSvgY(tY1)}
                x2={toSvgX(tX2)}
                y2={toSvgY(tY2)}
                stroke="#d97706"
                strokeWidth="2.2"
              />

              {/* Delta triangle */}
              {showSecant && (
                <>
                  <line
                    x1={toSvgX(tangent.x0)}
                    y1={toSvgY(tangent.y0)}
                    x2={toSvgX(secant.x1)}
                    y2={toSvgY(tangent.y0)}
                    stroke="#64748b"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1={toSvgX(secant.x1)}
                    y1={toSvgY(tangent.y0)}
                    x2={toSvgX(secant.x1)}
                    y2={toSvgY(secant.y1)}
                    stroke="#64748b"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <circle cx={toSvgX(secant.x1)} cy={toSvgY(secant.y1)} r="4.5" fill="#ffffff" stroke="#475569" strokeWidth="2" />
                </>
              )}

              {/* Contact point (x0, y0) */}
              <circle cx={toSvgX(tangent.x0)} cy={toSvgY(tangent.y0)} r="5.5" fill="#d97706" stroke="#ffffff" strokeWidth="2" />
            </g>

            {/* Axis ticks */}
            {xTicks.map((t) => (
              <text key={`tx-${t}`} x={toSvgX(t)} y={height - 12} textAnchor="middle" fill="#64748b" fontSize="11">
                {t}
              </text>
            ))}
            {yTicks.map((t) => (
              <text key={`ty-${t}`} x={padL - 8} y={toSvgY(t) + 4} textAnchor="end" fill="#64748b" fontSize="11">
                {t}
              </text>
            ))}
          </svg>
        </div>

        {/* Legend strip */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
          <span className="flex items-center gap-1.5">
            <span className="w-4 h-0.5 bg-sky-700 inline-block" /> منحنی تابع
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-4 h-0.5 bg-amber-600 inline-block" /> خط مماس در x₀
          </span>
          {showSecant && (
            <span className="flex items-center gap-1.5">
              <span className="w-4 h-0.5 bg-slate-400 border-t border-dashed border-slate-500 inline-block" /> خط قاطع
            </span>
          )}
          {showDerivCurve && (
            <span className="flex items-center gap-1.5">
              <span className="w-4 h-0.5 bg-emerald-600 inline-block" /> نمودار مشتق f&apos;(x)
            </span>
          )}
        </div>
      </div>

      {/* Controls & Readouts */}
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5">
            <div className="text-[11px] text-slate-500 mb-0.5">تابع</div>
            <MathTex tex={def.latex} className="text-xs font-semibold text-slate-900" />
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5">
            <div className="text-[11px] text-slate-500 mb-0.5">تابع مشتق</div>
            <MathTex tex={def.derivativeLatex} className="text-xs font-semibold text-emerald-700" />
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <label htmlFor="deriv-x0" className="font-medium text-slate-800">
                نقطه تماس (<span className="font-mono">x₀</span>)
              </label>
              <span className="font-mono tabular-nums font-semibold text-amber-700" dir="ltr">
                {formatAsciiNum(tangent.x0, 2)}
              </span>
            </div>
            <input
              id="deriv-x0"
              type="range"
              min={sliderMin}
              max={sliderMax}
              step={0.1}
              value={x0}
              onChange={(e) => setX0(Number(e.target.value))}
              className="math-slider"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <label htmlFor="deriv-h" className="font-medium text-slate-800">
                گام فاصله (<span className="font-mono">h</span>)
              </label>
              <span className="font-mono tabular-nums font-semibold text-slate-700" dir="ltr">
                {formatAsciiNum(h, 2)}
              </span>
            </div>
            <input
              id="deriv-h"
              type="range"
              min={0.05}
              max={2.0}
              step={0.05}
              value={h}
              onChange={(e) => setH(Number(e.target.value))}
              className="math-slider"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setShowSecant((v) => !v)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
              showSecant
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {showSecant ? 'مخفی کردن خط قاطع' : 'نمایش خط قاطع'}
          </button>
          <button
            type="button"
            onClick={() => setShowDerivCurve((v) => !v)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
              showDerivCurve
                ? 'bg-emerald-700 text-white border-emerald-700'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {showDerivCurve ? "مخفی کردن نمودار f'(x)" : "نمایش نمودار f'(x)"}
          </button>
        </div>

        <div className="border-t border-slate-100 pt-4 space-y-2.5 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-slate-600">شیب دقیق مماس (مشتق)</span>
            <span className="font-mono tabular-nums font-semibold text-amber-700" dir="ltr" data-testid="exact-slope">
              f&apos;({formatAsciiNum(tangent.x0, 2)}) = {formatAsciiNum(tangent.slope, 3)}
            </span>
          </div>
          {showSecant && (
            <>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">شیب تقریبی خط قاطع</span>
                <span className="font-mono tabular-nums font-semibold text-slate-800" dir="ltr">
                  {formatAsciiNum(secant.slope, 3)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">اختلاف تقریب با مقدار واقعی</span>
                <span className="font-mono tabular-nums text-emerald-700 font-semibold" dir="ltr">
                  {formatAsciiNum(secant.error, 4)}
                </span>
              </div>
            </>
          )}
          <div className="bg-amber-50 border border-amber-200 rounded-lg px-3 py-2.5 mt-2">
            <div className="text-[11px] text-amber-800 mb-1">معادله خط مماس در نقطه تماس</div>
            <MathTex tex={tangent.equationLatex} block className="!py-0 text-amber-950 font-semibold" />
          </div>
        </div>

        <div className="text-xs text-slate-500 mt-auto">
          مختصات نقطه تماس: <span className="font-mono tabular-nums" dir="ltr">({formatAsciiNum(tangent.x0, 2)}, {formatAsciiNum(tangent.y0, 2)})</span> · زاویه شیب حدود{' '}
          {formatPersianNum((Math.atan(tangent.slope) * 180) / Math.PI, 1)} درجه
        </div>
      </div>
    </div>
  );
}
