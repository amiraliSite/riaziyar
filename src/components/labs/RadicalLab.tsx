import { useMemo, useState } from 'react';
import {
  computeNewtonSqrtSteps,
  formatAsciiNum,
  formatPersianNum,
  simplifyRadical,
} from '../../utils/mathEngine';
import { MathTex } from '../MathTex';

const PRESETS = [72, 144, 50, 2, 125, 98];

export function RadicalLab() {
  const [rawInput, setRawInput] = useState('72');
  const [guessRaw, setGuessRaw] = useState('10');

  const result = useMemo(() => simplifyRadical(rawInput), [rawInput]);
  const initialGuess = useMemo(() => {
    const g = Number(guessRaw);
    return Number.isFinite(g) && g > 0 ? g : undefined;
  }, [guessRaw]);

  const newtonSteps = useMemo(() => {
    if (!result.valid || result.input <= 0) return [];
    return computeNewtonSqrtSteps(result.input, initialGuess, 5);
  }, [result, initialGuess]);

  const factorLatex = useMemo(() => {
    if (!result.valid || !result.isInteger || result.factors.length === 0) return '';
    return `${result.input} = ${result.factors
      .map((f) => (f.count === 1 ? `${f.prime}` : `${f.prime}^{${f.count}}`))
      .join(' \\times ')}`;
  }, [result]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Main Interactive Simplifier + Iteration Table */}
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-slate-900">ساده‌ساز رادیکال و همگرایی نیوتن</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              هر عدد نامنفی وارد کنید تا شکل دقیق رادیکالی و مراحل تقریب سریع آن را ببینید.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="radical-input" className="block text-xs font-medium text-slate-700 mb-1.5">
              عدد زیر رادیکال (<span className="font-mono">S</span>)
            </label>
            <input
              id="radical-input"
              type="text"
              inputMode="decimal"
              dir="ltr"
              value={rawInput}
              onChange={(e) => setRawInput(e.target.value)}
              placeholder="مثلاً 72"
              className="w-full px-3.5 py-2 text-sm font-mono bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
            />
          </div>
          <div>
            <label htmlFor="radical-guess" className="block text-xs font-medium text-slate-700 mb-1.5">
              حدس اولیه در روش نیوتن (<span className="font-mono">x₀</span>)
            </label>
            <input
              id="radical-guess"
              type="text"
              inputMode="decimal"
              dir="ltr"
              value={guessRaw}
              onChange={(e) => setGuessRaw(e.target.value)}
              placeholder="خودکار"
              className="w-full px-3.5 py-2 text-sm font-mono bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-500">نمونه‌های سریع:</span>
          {PRESETS.map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => {
                setRawInput(String(num));
                setGuessRaw(String(Math.max(1, Math.round(Math.sqrt(num) + 3))));
              }}
              className={`px-2.5 py-1 text-xs font-mono rounded-md border transition-colors cursor-pointer ${
                rawInput === String(num)
                  ? 'bg-sky-50 border-sky-300 text-sky-800 font-semibold'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
              dir="ltr"
            >
              √{num}
            </button>
          ))}
        </div>

        {!result.valid ? (
          <div
            role="alert"
            className="bg-red-50 border border-red-200 text-red-800 rounded-lg px-4 py-3 text-sm"
          >
            {result.error}
          </div>
        ) : (
          <>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs text-slate-500 mb-1">
                  {result.isPerfectSquare
                    ? 'مربع کامل (ریشه دقیق صحیح)'
                    : result.isInteger
                    ? 'شکل دقیق ساده‌شده'
                    : 'مقدار تقریبی ریشه دوم'}
                </div>
                <MathTex tex={result.exactLatex} block className="!text-right sm:!text-center text-lg" />
              </div>
              <div className="text-right sm:text-left shrink-0 border-t sm:border-t-0 sm:border-r border-slate-200 pt-3 sm:pt-0 sm:pr-4">
                <div className="text-xs text-slate-500">مقدار اعشاری</div>
                <div className="font-mono tabular-nums text-lg font-semibold text-sky-700" dir="ltr">
                  {formatAsciiNum(result.decimalValue, 6)}
                </div>
              </div>
            </div>

            {factorLatex && (
              <div className="text-sm text-slate-700 flex flex-wrap items-center justify-between gap-2 px-1">
                <span>تجزیه به عامل‌های اول:</span>
                <MathTex tex={factorLatex} className="font-semibold text-slate-900" />
              </div>
            )}

            {newtonSteps.length > 0 && (
              <div className="border-t border-slate-100 pt-4">
                <div className="text-xs font-medium text-slate-600 mb-2.5">
                  جدول مراحل جذرگیری به روش نیوتن (هرون)
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500">
                        <th className="py-2 px-2 text-right font-medium">گام</th>
                        <th className="py-2 px-2 text-left font-medium" dir="ltr">xₙ</th>
                        <th className="py-2 px-2 text-left font-medium" dir="ltr">S / xₙ</th>
                        <th className="py-2 px-2 text-left font-medium" dir="ltr">xₙ₊₁</th>
                        <th className="py-2 px-2 text-left font-medium" dir="ltr">خطا</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {newtonSteps.map((s) => (
                        <tr key={s.step} className="hover:bg-slate-50">
                          <td className="py-2 px-2 font-medium text-slate-700">مرحله {formatPersianNum(s.step, 0)}</td>
                          <td className="py-2 px-2 font-mono tabular-nums text-left text-slate-700" dir="ltr">
                            {formatAsciiNum(s.guess, 5)}
                          </td>
                          <td className="py-2 px-2 font-mono tabular-nums text-left text-slate-700" dir="ltr">
                            {formatAsciiNum(s.quotient, 5)}
                          </td>
                          <td className="py-2 px-2 font-mono tabular-nums text-left font-semibold text-sky-700" dir="ltr">
                            {formatAsciiNum(s.nextGuess, 6)}
                          </td>
                          <td className="py-2 px-2 font-mono tabular-nums text-left text-emerald-700" dir="ltr">
                            {s.error < 1e-6 ? '< 0.000001' : formatAsciiNum(s.error, 6)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Geometric Convergence Visual */}
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-4 graph-paper-bg">
        <div>
          <h3 className="text-base font-semibold text-slate-900">تبدیل مستطیل به مربع هم‌مساحت</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            در هر گام از روش نیوتن، میانگین طول و عرض مستطیل به ضلع مربع (<span className="font-mono" dir="ltr">√S</span>) نزدیک‌تر می‌شود.
          </p>
        </div>

        <div className="flex-1 flex items-center justify-center min-h-[240px]" dir="ltr">
          {result.valid && result.input > 0 && newtonSteps.length > 0 ? (
            <svg viewBox="0 0 320 260" className="w-full max-w-[340px] h-auto" role="img" aria-label="نمودار همگرایی مستطیل به مربع در روش نیوتن">
              {(() => {
                const displaySteps = newtonSteps.slice(0, 3);
                const exactSide = result.decimalValue;
                const maxDim = Math.max(
                  exactSide,
                  ...displaySteps.flatMap((s) => [s.guess, s.quotient]),
                );
                const scale = 190 / maxDim;
                const ox = 65;
                const oy = 30;
                const colors = ['#94a3b8', '#0284c7', '#059669'];
                return (
                  <g>
                    {displaySteps.map((s, idx) => {
                      const w = Math.max(6, s.guess * scale);
                      const h = Math.max(6, s.quotient * scale);
                      return (
                        <rect
                          key={s.step}
                          x={ox}
                          y={oy}
                          width={w}
                          height={h}
                          fill="none"
                          stroke={colors[idx]}
                          strokeWidth={idx === displaySteps.length - 1 ? 2.2 : 1.5}
                          strokeDasharray={idx === 0 ? '5 4' : undefined}
                        />
                      );
                    })}
                    {/* Ideal square target */}
                    <rect
                      x={ox}
                      y={oy}
                      width={exactSide * scale}
                      height={exactSide * scale}
                      fill="#e0f2fe"
                      fillOpacity="0.35"
                      stroke="#0369a1"
                      strokeWidth="1.5"
                    />
                    <text
                      x={ox + (exactSide * scale) / 2}
                      y={oy + (exactSide * scale) / 2 + 4}
                      textAnchor="middle"
                      fill="#0369a1"
                      fontSize="12"
                      fontWeight="600"
                    >
                      √{formatAsciiNum(result.input, 1)} ≈ {formatAsciiNum(exactSide, 2)}
                    </text>
                    <g transform="translate(26, 242)">
                      <line x1="0" y1="0" x2="18" y2="0" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 3" />
                      <text x="40" y="4" fill="#475569" fontSize="10" textAnchor="middle">گام ۱</text>
                      <line x1="88" y1="0" x2="106" y2="0" stroke="#0284c7" strokeWidth="1.5" />
                      <text x="128" y="4" fill="#475569" fontSize="10" textAnchor="middle">گام ۲</text>
                      <line x1="176" y1="0" x2="194" y2="0" stroke="#059669" strokeWidth="2" />
                      <text x="216" y="4" fill="#475569" fontSize="10" textAnchor="middle">گام ۳</text>
                    </g>
                  </g>
                );
              })()}
            </svg>
          ) : (
            <div className="text-xs text-slate-500 text-center px-6">
              یک عدد مثبت وارد کنید تا نمودار همگرایی هندسی نمایش داده شود.
            </div>
          )}
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-xs text-slate-700 leading-relaxed">
          <div className="font-semibold text-slate-900 mb-1">رابطه بازگشتی نیوتن</div>
          <MathTex tex="x_{n+1} = \frac{1}{2}\left(x_n + \frac{S}{x_n}\right)" block />
        </div>
      </div>
    </div>
  );
}
