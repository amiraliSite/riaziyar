import { useMemo, useState } from 'react';
import {
  formatAsciiNum,
  solveLinearEq,
  solveLinearInequality,
  solveQuadraticEq,
  type EquationMode,
} from '../../utils/mathEngine';
import { MathTex } from '../MathTex';

const MODES: Array<{ id: EquationMode; label: string }> = [
  { id: 'linear', label: 'معادله خطی' },
  { id: 'inequality', label: 'نامعادله' },
  { id: 'quadratic', label: 'درجه دوم' },
];

export function EquationLab() {
  const [mode, setMode] = useState<EquationMode>('quadratic');
  const [a, setA] = useState(1);
  const [b, setB] = useState(-3);
  const [c, setC] = useState(-4);

  const linRes = useMemo(() => solveLinearEq(a, b, c), [a, b, c]);
  const ineqRes = useMemo(() => solveLinearInequality(a, b, c), [a, b, c]);
  const quadRes = useMemo(() => solveQuadraticEq(a, b, c), [a, b, c]);

  // SVG plot for quadratic parabola
  const w = 520;
  const h = 280;
  const xMin = -6;
  const xMax = 6;
  const yMin = -8;
  const yMax = 8;
  const pad = 32;
  const toX = (x: number) => pad + ((x - xMin) / (xMax - xMin)) * (w - 2 * pad);
  const toY = (y: number) => pad + ((yMax - y) / (yMax - yMin)) * (h - 2 * pad);

  const parabolaPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 140; i++) {
      const x = xMin + (i / 140) * (xMax - xMin);
      const y = a * x * x + b * x + c;
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(2)} ${toY(y).toFixed(2)}`);
    }
    return pts.join(' ');
  }, [a, b, c]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Visual Stage */}
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-4 graph-paper-bg">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-slate-900">نمایش هندسی جواب معادله و نامعادله</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              ضرایب <span className="font-mono">a, b, c</span> را تغییر دهید تا ریشه‌ها و بازه جواب روی محور به‌صورت زنده رسم شوند.
            </p>
          </div>
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg" role="tablist" aria-label="نوع معادله">
            {MODES.map((m) => (
              <button
                key={m.id}
                role="tab"
                aria-selected={mode === m.id}
                type="button"
                onClick={() => {
                  setMode(m.id);
                  if (m.id === 'quadratic') {
                    setA(1); setB(-3); setC(-4);
                  } else if (m.id === 'linear') {
                    setA(2); setB(4); setC(10);
                  } else {
                    setA(-2); setB(4); setC(8);
                  }
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  mode === m.id ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center" dir="ltr">
          {mode === 'quadratic' ? (
            <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto bg-white/80 border border-slate-200 rounded-lg" role="img" aria-label="نمودار سهمی معادله درجه دوم">
              <defs>
                <clipPath id="eq-clip">
                  <rect x={pad} y={pad} width={w - 2 * pad} height={h - 2 * pad} />
                </clipPath>
              </defs>
              {/* Grid */}
              {[-6, -4, -2, 0, 2, 4, 6].map((tx) => (
                <g key={tx}>
                  <line x1={toX(tx)} y1={pad} x2={toX(tx)} y2={h - pad} stroke={tx === 0 ? '#64748b' : '#e2e8f0'} strokeWidth={tx === 0 ? 1.4 : 1} />
                  <text x={toX(tx)} y={h - 12} textAnchor="middle" fill="#64748b" fontSize="11">{tx}</text>
                </g>
              ))}
              {[-8, -4, 0, 4, 8].map((ty) => (
                <g key={ty}>
                  <line x1={pad} y1={toY(ty)} x2={w - pad} y2={toY(ty)} stroke={ty === 0 ? '#64748b' : '#e2e8f0'} strokeWidth={ty === 0 ? 1.4 : 1} />
                  <text x={pad - 8} y={toY(ty) + 4} textAnchor="end" fill="#64748b" fontSize="11">{ty}</text>
                </g>
              ))}
              <g clipPath="url(#eq-clip)">
                <path d={parabolaPath} fill="none" stroke="#0369a1" strokeWidth="2.5" />
                {quadRes.roots.map((r, i) => (
                  <g key={i}>
                    <circle cx={toX(r)} cy={toY(0)} r="6" fill="#059669" stroke="#ffffff" strokeWidth="2" />
                    <text
                      x={toX(r)}
                      y={toY(0) + (a >= 0 ? 22 : -14)}
                      textAnchor="middle"
                      fill="#047857"
                      fontSize="11"
                      fontWeight="700"
                      stroke="#ffffff"
                      strokeWidth="4"
                      paintOrder="stroke"
                    >
                      x = {formatAsciiNum(r, 2)}
                    </text>
                  </g>
                ))}
              </g>
            </svg>
          ) : (
            <svg viewBox="0 0 520 170" className="w-full h-auto bg-white/80 border border-slate-200 rounded-lg" role="img" aria-label="محور اعداد حقیقی جواب معادله یا نامعادله">
              {(() => {
                const nMin = -8;
                const nMax = 8;
                const nToX = (x: number) => 40 + ((Math.max(nMin, Math.min(nMax, x)) - nMin) / (nMax - nMin)) * 440;
                const target = mode === 'linear' ? linRes.solution : ineqRes.solution;
                return (
                  <g>
                    <line x1="25" y1="88" x2="495" y2="88" stroke="#475569" strokeWidth="2" />
                    {Array.from({ length: 17 }).map((_, idx) => {
                      const val = -8 + idx;
                      const x = nToX(val);
                      return (
                        <g key={val}>
                          <line x1={x} y1="82" x2={x} y2="94" stroke="#64748b" strokeWidth={val === 0 ? 2 : 1} />
                          {val % 2 === 0 && (
                            <text x={x} y="114" textAnchor="middle" fill="#64748b" fontSize="11">{val}</text>
                          )}
                        </g>
                      );
                    })}
                    {mode === 'inequality' && typeof target === 'number' && (
                      <>
                        {a < 0 ? (
                          <line x1="30" y1="88" x2={nToX(target)} y2="88" stroke="#0284c7" strokeWidth="6" strokeOpacity="0.65" />
                        ) : (
                          <line x1={nToX(target)} y1="88" x2="490" y2="88" stroke="#0284c7" strokeWidth="6" strokeOpacity="0.65" />
                        )}
                        <circle cx={nToX(target)} cy="88" r="7" fill="#ffffff" stroke="#0369a1" strokeWidth="2.5" />
                        <text x={nToX(target)} y="62" textAnchor="middle" fill="#0369a1" fontSize="12" fontWeight="600">
                          {a < 0 ? `x < ${formatAsciiNum(target, 2)}` : `x > ${formatAsciiNum(target, 2)}`}
                        </text>
                      </>
                    )}
                    {mode === 'linear' && typeof target === 'number' && (
                      <>
                        <circle cx={nToX(target)} cy="88" r="7" fill="#059669" stroke="#ffffff" strokeWidth="2" />
                        <text x={nToX(target)} y="62" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="600">
                          x = {formatAsciiNum(target, 2)}
                        </text>
                      </>
                    )}
                  </g>
                );
              })()}
            </svg>
          )}
        </div>

        <div className="bg-white border border-slate-200 rounded-lg px-4 py-3">
          <MathTex
            tex={
              mode === 'linear'
                ? linRes.equationLatex
                : mode === 'inequality'
                ? ineqRes.equationLatex
                : quadRes.equationLatex
            }
            block
            className="text-lg"
          />
        </div>
      </div>

      {/* Controls & Readouts */}
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-5">
        <div className="space-y-4">
          {[
            { id: 'eq-a', label: 'ضریب a', val: a, setter: setA, min: -6, max: 6 },
            { id: 'eq-b', label: 'ضریب b', val: b, setter: setB, min: -10, max: 10 },
            { id: 'eq-c', label: 'عدد ثابت c', val: c, setter: setC, min: -12, max: 12 },
          ].map((ctrl) => (
            <div key={ctrl.id}>
              <div className="flex items-center justify-between text-sm mb-1.5">
                <label htmlFor={ctrl.id} className="font-medium text-slate-800">{ctrl.label}</label>
                <span className="font-mono tabular-nums font-semibold text-sky-700" dir="ltr">
                  {formatAsciiNum(ctrl.val, 1)}
                </span>
              </div>
              <input
                id={ctrl.id}
                type="range"
                min={ctrl.min}
                max={ctrl.max}
                step={0.5}
                value={ctrl.val}
                onChange={(e) => ctrl.setter(Number(e.target.value))}
                className="math-slider"
              />
            </div>
          ))}
        </div>

        <div className="border-t border-slate-100 pt-4 space-y-3 text-sm">
          {mode === 'linear' && (
            <>
              <div className="text-xs text-slate-500">{linRes.message}</div>
              {typeof linRes.solution === 'number' && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                  <MathTex tex={`x = ${formatAsciiNum(linRes.solution, 3)}`} block />
                </div>
              )}
            </>
          )}

          {mode === 'inequality' && (
            <>
              <div className="text-xs text-slate-600 leading-relaxed">{ineqRes.message}</div>
              {ineqRes.intervalLatex && (
                <div className="bg-sky-50 border border-sky-200 rounded-lg p-3">
                  <MathTex tex={ineqRes.intervalLatex} block />
                </div>
              )}
            </>
          )}

          {mode === 'quadratic' && (
            <>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">مقدار دلتا (Δ)</span>
                <span className="font-mono tabular-nums font-semibold text-slate-900" dir="ltr">
                  {formatAsciiNum(quadRes.discriminant, 2)}
                </span>
              </div>
              <div className="text-xs text-slate-600">{quadRes.message}</div>
              {quadRes.roots.length > 0 && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                  <MathTex
                    tex={
                      quadRes.roots.length === 1
                        ? `x = ${formatAsciiNum(quadRes.roots[0], 2)}`
                        : `x_1 = ${formatAsciiNum(quadRes.roots[0], 2)}, \\quad x_2 = ${formatAsciiNum(quadRes.roots[1], 2)}`
                    }
                    block
                  />
                </div>
              )}
              <div className="text-xs text-slate-500">
                مختصات رأس سهمی:{' '}
                <span className="font-mono tabular-nums" dir="ltr">
                  ({formatAsciiNum(quadRes.vertexX, 2)}, {formatAsciiNum(quadRes.vertexY, 2)})
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
