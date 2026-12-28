import { useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  formatAsciiNum,
  formatPersianNum,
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

const QUADRATIC_PRESETS = [
  { label: 'دو ریشه متمایز', a: 1, b: -3, c: -4 },
  { label: 'ریشه مضاعف', mathLabel: 'Δ = 0', a: 1, b: -4, c: 4 },
  { label: 'بدون ریشه حقیقی', a: 1, b: 2, c: 5 },
  { label: 'دهانه رو به پایین', a: -1, b: 2, c: 3 },
];

export function EquationLab() {
  const [mode, setMode] = useState<EquationMode>('quadratic');
  const [a, setA] = useState(1);
  const [b, setB] = useState(-3);
  const [c, setC] = useState(-4);
  const [copied, setCopied] = useState(false);

  const linRes = useMemo(() => solveLinearEq(a, b, c), [a, b, c]);
  const ineqRes = useMemo(() => solveLinearInequality(a, b, c), [a, b, c]);
  const quadRes = useMemo(() => solveQuadraticEq(a, b, c), [a, b, c]);

  const safeNum = (raw: string, fallback: number) => {
    const parsed = Number(raw);
    return Number.isFinite(parsed) ? parsed : fallback;
  };

  const handleCopySolution = async () => {
    try {
      await navigator.clipboard.writeText(quadRes.plainText);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = quadRes.plainText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  // Dynamic SVG plot bounds for quadratic parabola so typed equations always stay centered cleanly
  const w = 520;
  const h = 280;
  const pad = 32;
  const xCenter = mode === 'quadratic' && quadRes.status !== 'linear' ? Math.max(-20, Math.min(20, quadRes.vertexX)) : 0;
  const xSpan = useMemo(() => {
    if (quadRes.roots.length === 2) {
      const half = Math.max(Math.abs(quadRes.roots[0] - xCenter), Math.abs(quadRes.roots[1] - xCenter));
      return Math.max(6, Math.ceil(half + 2.5));
    }
    return 6;
  }, [quadRes.roots, xCenter]);
  const xMin = Math.floor(xCenter - xSpan);
  const xMax = Math.ceil(xCenter + xSpan);
  const yMin = -8;
  const yMax = 8;
  const toX = (x: number) => pad + ((x - xMin) / Math.max(1, xMax - xMin)) * (w - 2 * pad);
  const toY = (y: number) => pad + ((yMax - y) / (yMax - yMin)) * (h - 2 * pad);

  const xTicks = useMemo(() => {
    const step = Math.max(1, Math.round((xMax - xMin) / 6));
    const arr: number[] = [];
    const start = Math.ceil(xMin / step) * step;
    for (let tx = start; tx <= xMax; tx += step) arr.push(tx);
    return arr;
  }, [xMin, xMax]);

  const parabolaPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 140; i++) {
      const x = xMin + (i / 140) * (xMax - xMin);
      const y = a * x * x + b * x + c;
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(2)} ${toY(y).toFixed(2)}`);
    }
    return pts.join(' ');
  }, [a, b, c, xMin, xMax]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Visual Stage */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-4 graph-paper-bg">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                {mode === 'quadratic' ? 'حل‌کننده و نمودار معادله درجه دوم' : 'نمایش هندسی جواب معادله و نامعادله'}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                ضرایب <span className="font-mono inline-block" dir="ltr">a, b, c</span> را با اسلایدر یا عدد دلخواه وارد کنید.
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
                {xTicks.map((tx) => (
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
                  {quadRes.status !== 'linear' && quadRes.vertexY >= yMin && quadRes.vertexY <= yMax && (
                    <circle cx={toX(quadRes.vertexX)} cy={toY(quadRes.vertexY)} r="4" fill="#0284c7" stroke="#ffffff" strokeWidth="1.5" />
                  )}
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
          {mode === 'quadratic' && (
            <div className="space-y-2">
              <div className="text-xs font-medium text-slate-500">مثال‌های سریع:</div>
              <div className="flex flex-wrap gap-1.5">
                {QUADRATIC_PRESETS.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => {
                      setA(p.a);
                      setB(p.b);
                      setC(p.c);
                    }}
                    className="px-2.5 py-1 text-[11px] font-medium text-slate-700 bg-slate-100 hover:bg-sky-50 hover:text-sky-700 rounded-md transition-colors cursor-pointer"
                  >
                    {p.label}
                    {'mathLabel' in p && p.mathLabel && (
                      <>
                        {' '}
                        <span className="inline-block font-mono" dir="ltr">({p.mathLabel})</span>
                      </>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-4">
            {[
              { id: 'eq-a', label: 'ضریب a', val: a, setter: setA, min: -6, max: 6 },
              { id: 'eq-b', label: 'ضریب b', val: b, setter: setB, min: -10, max: 10 },
              { id: 'eq-c', label: 'عدد ثابت c', val: c, setter: setC, min: -12, max: 12 },
            ].map((ctrl) => (
              <div key={ctrl.id}>
                <div className="flex items-center justify-between gap-3 text-sm mb-1.5">
                  <label htmlFor={ctrl.id} className="font-medium text-slate-800">{ctrl.label}</label>
                  <input
                    type="number"
                    step={0.5}
                    value={ctrl.val}
                    aria-label={`مقدار عددی ${ctrl.label}`}
                    onChange={(e) => ctrl.setter(safeNum(e.target.value, ctrl.val))}
                    dir="ltr"
                    className="w-20 px-2 py-1 text-center font-mono text-xs font-semibold text-sky-700 bg-slate-50 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
                <input
                  id={ctrl.id}
                  type="range"
                  min={ctrl.min}
                  max={ctrl.max}
                  step={0.5}
                  value={Math.max(ctrl.min, Math.min(ctrl.max, ctrl.val))}
                  onChange={(e) => ctrl.setter(Number(e.target.value))}
                  className="math-slider"
                />
              </div>
            ))}
          </div>

          <div className="border-t border-slate-100 pt-4 space-y-3 text-sm mt-auto">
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
                {quadRes.roots.length > 0 ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                    <MathTex
                      tex={
                        quadRes.roots.length === 1
                          ? `x = ${formatAsciiNum(quadRes.roots[0], 3)}`
                          : `x_1 = ${formatAsciiNum(quadRes.roots[0], 3)}, \\quad x_2 = ${formatAsciiNum(quadRes.roots[1], 3)}`
                      }
                      block
                    />
                  </div>
                ) : (
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-center">
                    <MathTex
                      tex={`x = ${formatAsciiNum(quadRes.complexReal ?? 0, 2)} \\pm ${formatAsciiNum(quadRes.complexImag ?? 0, 2)}i`}
                      block
                      className="text-sm text-amber-900"
                    />
                    <div className="text-[11px] text-amber-800 mt-1">ریشه‌های مختلط (بدون جواب در اعداد حقیقی)</div>
                  </div>
                )}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span>
                    رأس سهمی:{' '}
                    <span className="font-mono tabular-nums" dir="ltr">
                      ({formatAsciiNum(quadRes.vertexX, 2)}, {formatAsciiNum(quadRes.vertexY, 2)})
                    </span>
                  </span>
                  {quadRes.status !== 'linear' && (
                    <span>{a > 0 ? 'دهانه رو به بالا' : 'دهانه رو به پایین'}</span>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Full Step-by-Step Quadratic Solver Breakdown */}
      {mode === 'quadratic' && (
        <section
          aria-label="حل تشریحی قدم‌به‌قدم معادله درجه دوم"
          className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <h4 className="text-base font-bold text-slate-900">
                حل تشریحی قدم‌به‌قدم معادله درجه دوم
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">
                مراحل کامل محاسبه دلتا، جایگذاری در فرمول کلی، تجزیه و روابط ریشه‌ها
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopySolution}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-sky-700 bg-sky-50 border border-sky-200 hover:bg-sky-100 rounded-lg transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                  کپی شد
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  کپی راه‌حل کامل
                </>
              )}
            </button>
          </div>

          <ol className="space-y-3">
            {quadRes.steps.map((step, idx) => (
              <li key={idx} className="space-y-2 pb-3 border-b border-slate-100 last:border-b-0 last:pb-0">
                <div className="text-sm text-slate-700">
                  <span className="font-semibold text-sky-700 ml-1.5">
                    گام {formatPersianNum(idx + 1, 0)}:
                  </span>
                  {step.text}
                </div>
                {step.latex && (
                  <div className="bg-slate-50 border border-slate-100 rounded-lg px-4 py-2.5 overflow-x-auto">
                    <MathTex tex={step.latex} block />
                  </div>
                )}
              </li>
            ))}
          </ol>

          {quadRes.status !== 'linear' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-1">
                <div className="text-xs text-slate-500">مجموع ریشه‌ها (S)</div>
                <MathTex tex={`S = -\\frac{b}{a} = ${formatAsciiNum(quadRes.sumOfRoots ?? 0, 3)}`} block className="text-sm" />
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-1">
                <div className="text-xs text-slate-500">حاصل‌ضرب ریشه‌ها (P)</div>
                <MathTex tex={`P = \\frac{c}{a} = ${formatAsciiNum(quadRes.productOfRoots ?? 0, 3)}`} block className="text-sm" />
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-1">
                <div className="text-xs text-slate-500">محور تقارن سهمی</div>
                <MathTex tex={`x = -\\frac{b}{2a} = ${formatAsciiNum(quadRes.vertexX, 3)}`} block className="text-sm" />
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
