import { useState } from 'react';
import {
  computeIdentityMetrics,
  formatAsciiNum,
  formatPersianNum,
  type IdentityMode,
} from '../../utils/mathEngine';
import { MathTex } from '../MathTex';

const MODES: Array<{ id: IdentityMode; label: string }> = [
  { id: 'sumSquare', label: 'مربع مجموع' },
  { id: 'diffSquare', label: 'مربع تفاضل' },
  { id: 'diffOfSquares', label: 'اتحاد مزدوج' },
];

export function IdentityLab() {
  const [mode, setMode] = useState<IdentityMode>('sumSquare');
  const [a, setA] = useState(4);
  const [b, setB] = useState(2);

  const metrics = computeIdentityMetrics(mode, a, b);
  const big = metrics.a;
  const small = metrics.b;

  // SVG drawing coordinate space (square frame 320x320)
  const pad = 42;
  const inner = 260;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Interactive Geometric Stage */}
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between graph-paper-bg">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-base font-semibold text-slate-900">اثبات هندسی با مساحت مربع و مستطیل</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              مقدار <span className="font-mono">a</span> و <span className="font-mono">b</span> را تغییر دهید تا سهم هر جمله به‌صورت زنده محاسبه شود.
            </p>
          </div>
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg" role="tablist" aria-label="انتخاب نوع اتحاد">
            {MODES.map((item) => (
              <button
                key={item.id}
                role="tab"
                aria-selected={mode === item.id}
                onClick={() => setMode(item.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === item.id
                    ? 'bg-white text-sky-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center py-2" dir="ltr">
          <svg
            viewBox="0 0 360 350"
            className="w-full max-w-[390px] h-auto select-none"
            role="img"
            aria-label={`نمودار هندسی ${MODES.find((m) => m.id === mode)?.label}`}
            data-testid="identity-svg"
          >
            {mode === 'sumSquare' && (() => {
              const total = a + b;
              const aPx = (a / total) * inner;
              const bPx = (b / total) * inner;
              return (
                <g>
                  {/* a^2 */}
                  <rect x={pad} y={pad} width={aPx} height={aPx} fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
                  <text x={pad + aPx / 2} y={pad + aPx / 2 - 4} textAnchor="middle" fill="#0369a1" fontSize="14" fontWeight="600">
                    a² = {formatAsciiNum(a * a, 1)}
                  </text>
                  <text x={pad + aPx / 2} y={pad + aPx / 2 + 13} textAnchor="middle" fill="#0284c7" fontSize="11">
                    {formatAsciiNum(a, 1)}×{formatAsciiNum(a, 1)}
                  </text>

                  {/* top-right ab */}
                  <rect x={pad + aPx} y={pad} width={bPx} height={aPx} fill="#d1fae5" stroke="#059669" strokeWidth="1.5" />
                  {bPx >= 36 && aPx >= 32 && (
                    <text x={pad + aPx + bPx / 2} y={pad + aPx / 2 + 4} textAnchor="middle" fill="#047857" fontSize="12" fontWeight="600">
                      ab = {formatAsciiNum(a * b, 1)}
                    </text>
                  )}

                  {/* bottom-left ab */}
                  <rect x={pad} y={pad + aPx} width={aPx} height={bPx} fill="#d1fae5" stroke="#059669" strokeWidth="1.5" />
                  {aPx >= 42 && bPx >= 30 && (
                    <text x={pad + aPx / 2} y={pad + aPx + bPx / 2 + 4} textAnchor="middle" fill="#047857" fontSize="12" fontWeight="600">
                      ab = {formatAsciiNum(a * b, 1)}
                    </text>
                  )}

                  {/* bottom-right b^2 */}
                  <rect x={pad + aPx} y={pad + aPx} width={bPx} height={bPx} fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
                  {bPx >= 34 && (
                    <text x={pad + aPx + bPx / 2} y={pad + aPx + bPx / 2 + 4} textAnchor="middle" fill="#b45309" fontSize="12" fontWeight="600">
                      b² = {formatAsciiNum(b * b, 1)}
                    </text>
                  )}

                  {/* dimension labels */}
                  <text x={pad + aPx / 2} y={pad - 12} textAnchor="middle" fill="#334155" fontSize="12" fontWeight="600">a = {formatAsciiNum(a, 1)}</text>
                  <text x={pad + aPx + bPx / 2} y={pad - 12} textAnchor="middle" fill="#334155" fontSize="12" fontWeight="600">b = {formatAsciiNum(b, 1)}</text>
                  <text x={pad - 14} y={pad + aPx / 2 + 4} textAnchor="end" fill="#334155" fontSize="12" fontWeight="600">a</text>
                  <text x={pad - 14} y={pad + aPx + bPx / 2 + 4} textAnchor="end" fill="#334155" fontSize="12" fontWeight="600">b</text>
                  <text x={pad + inner / 2} y={pad + inner + 28} textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="600">
                    a + b = {formatAsciiNum(a + b, 1)}
                  </text>
                </g>
              );
            })()}

            {mode === 'diffSquare' && (() => {
              const total = Math.max(big, 0.5);
              const diff = Math.max(big - small, 0);
              const diffPx = (diff / total) * inner;
              const bPx = (small / total) * inner;
              return (
                <g>
                  {/* Outer big square a^2 */}
                  <rect x={pad} y={pad} width={inner} height={inner} fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 3" />
                  {/* Resulting (a-b)^2 */}
                  <rect x={pad} y={pad} width={diffPx} height={diffPx} fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
                  {diffPx >= 52 && (
                    <text x={pad + diffPx / 2} y={pad + diffPx / 2 + 4} textAnchor="middle" fill="#0369a1" fontSize="13" fontWeight="600">
                      (a−b)² = {formatAsciiNum(diff * diff, 1)}
                    </text>
                  )}
                  {/* Subtracted right strip */}
                  <rect x={pad + diffPx} y={pad} width={bPx} height={inner} fill="#fee2e2" fillOpacity="0.65" stroke="#dc2626" strokeWidth="1" />
                  {/* Subtracted bottom strip */}
                  <rect x={pad} y={pad + diffPx} width={inner} height={bPx} fill="#fee2e2" fillOpacity="0.45" stroke="#dc2626" strokeWidth="1" />
                  {/* Overlap b^2 added back */}
                  <rect x={pad + diffPx} y={pad + diffPx} width={bPx} height={bPx} fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
                  {bPx >= 36 && (
                    <text x={pad + diffPx + bPx / 2} y={pad + diffPx + bPx / 2 + 4} textAnchor="middle" fill="#b45309" fontSize="11" fontWeight="600">
                      +b²
                    </text>
                  )}
                  <text x={pad + diffPx / 2} y={pad - 12} textAnchor="middle" fill="#0369a1" fontSize="12" fontWeight="600">a−b = {formatAsciiNum(diff, 1)}</text>
                  <text x={pad + diffPx + bPx / 2} y={pad - 12} textAnchor="middle" fill="#dc2626" fontSize="12" fontWeight="600">b = {formatAsciiNum(small, 1)}</text>
                  <text x={pad + inner / 2} y={pad + inner + 28} textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="600">
                    a² − 2ab + b² = {formatAsciiNum(metrics.rhs, 1)}
                  </text>
                </g>
              );
            })()}

            {mode === 'diffOfSquares' && (() => {
              const scale = inner / Math.max(big, 1);
              const bigPx = big * scale;
              const smallPx = small * scale;
              const diffPx = (big - small) * scale;
              return (
                <g>
                  {/* Main remaining L-shape split into two rectangles */}
                  <rect x={pad} y={pad} width={diffPx} height={bigPx} fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
                  {diffPx >= 42 && (
                    <text x={pad + diffPx / 2} y={pad + bigPx / 2 + 4} textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="600">
                      a(a−b)
                    </text>
                  )}
                  <rect x={pad + diffPx} y={pad} width={smallPx} height={diffPx} fill="#d1fae5" stroke="#059669" strokeWidth="1.5" />
                  {smallPx >= 36 && diffPx >= 28 && (
                    <text x={pad + diffPx + smallPx / 2} y={pad + diffPx / 2 + 4} textAnchor="middle" fill="#047857" fontSize="11" fontWeight="600">
                      b(a−b)
                    </text>
                  )}
                  {/* Removed b^2 */}
                  <rect x={pad + diffPx} y={pad + diffPx} width={smallPx} height={smallPx} fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 4" />
                  {smallPx >= 36 && (
                    <text x={pad + diffPx + smallPx / 2} y={pad + diffPx + smallPx / 2 + 4} textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="600">
                      −b²
                    </text>
                  )}
                  <text x={pad + diffPx / 2} y={pad - 12} textAnchor="middle" fill="#0369a1" fontSize="12" fontWeight="600">a−b = {formatAsciiNum(big - small, 1)}</text>
                  <text x={pad + diffPx + smallPx / 2} y={pad - 12} textAnchor="middle" fill="#64748b" fontSize="12" fontWeight="600">b = {formatAsciiNum(small, 1)}</text>
                  <text x={pad - 12} y={pad + bigPx / 2 + 4} textAnchor="end" fill="#334155" fontSize="12" fontWeight="600">a</text>
                  <text x={pad + inner / 2} y={pad + inner + 28} textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="600">
                    (a − b)(a + b) = {formatAsciiNum(big - small, 1)} × {formatAsciiNum(big + small, 1)} = {formatAsciiNum(metrics.lhs, 1)}
                  </text>
                </g>
              );
            })()}
          </svg>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 mt-2">
          <MathTex tex={metrics.expandedLatex} block />
        </div>
      </div>

      {/* Control & Concept Deck */}
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-5">
        <div>
          <div className="text-xs font-medium text-slate-500 mb-1">فرمول اصلی</div>
          <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3">
            <MathTex tex={metrics.formulaLatex} block />
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <label htmlFor="identity-a" className="font-medium text-slate-800">
                طول ضلع اول (<span className="font-mono">a</span>)
              </label>
              <span className="font-mono tabular-nums text-sky-700 font-semibold">{formatPersianNum(a, 1)} واحد</span>
            </div>
            <input
              id="identity-a"
              type="range"
              min={1}
              max={8}
              step={0.5}
              value={a}
              onChange={(e) => setA(Number(e.target.value))}
              className="math-slider"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <label htmlFor="identity-b" className="font-medium text-slate-800">
                طول ضلع دوم (<span className="font-mono">b</span>)
              </label>
              <span className="font-mono tabular-nums text-emerald-700 font-semibold">{formatPersianNum(b, 1)} واحد</span>
            </div>
            <input
              id="identity-b"
              type="range"
              min={0.5}
              max={6}
              step={0.5}
              value={b}
              onChange={(e) => setB(Number(e.target.value))}
              className="math-slider"
            />
          </div>
        </div>

        {metrics.validationError && (
          <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
            {metrics.validationError}
          </p>
        )}

        <div className="border-t border-slate-100 pt-4 space-y-2.5">
          <div className="text-xs font-medium text-slate-500">تفکیک عددی جمله‌ها</div>
          {metrics.terms.map((term) => (
            <div key={term.latex} className="flex items-center justify-between text-sm py-1.5 border-b border-slate-100 last:border-b-0">
              <div className="flex items-center gap-2 text-slate-700">
                <MathTex tex={term.latex} className="text-slate-900 font-semibold" />
                <span className="text-xs text-slate-500">{term.label}</span>
              </div>
              <span className="font-mono tabular-nums font-semibold text-slate-900">
                {formatPersianNum(term.value, 2)}
              </span>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setMode('sumSquare');
            setA(4);
            setB(2);
          }}
          className="mt-auto w-full py-2 px-4 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
        >
          بازنشانی مقادیر پیش‌فرض
        </button>
      </div>
    </div>
  );
}
