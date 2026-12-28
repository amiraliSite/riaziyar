import { useMemo, useState } from 'react';
import {
  computeFractionOperation,
  formatAsciiNum,
  type FractionOp,
} from '../../utils/mathEngine';
import { MathTex } from '../MathTex';

const OPS: Array<{ id: FractionOp; label: string }> = [
  { id: 'multiply', label: 'ضرب' },
  { id: 'divide', label: 'تقسیم' },
  { id: 'add', label: 'جمع' },
  { id: 'subtract', label: 'تفریق' },
];

export function FractionLab() {
  const [op, setOp] = useState<FractionOp>('multiply');
  const [n1, setN1] = useState(2);
  const [d1, setD1] = useState(3);
  const [n2, setN2] = useState(3);
  const [d2, setD2] = useState(4);

  const res = useMemo(() => computeFractionOperation(n1, d1, n2, d2, op), [n1, d1, n2, d2, op]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Interactive Stage */}
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-5 graph-paper-bg">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-slate-900">محاسبه‌گر و نمایش بصری کسرها</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              عمل را انتخاب کنید و صورت و مخرج دو کسر را تغییر دهید تا تمام مراحل ساده‌سازی را ببینید.
            </p>
          </div>
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg" role="tablist" aria-label="عملیات کسری">
            {OPS.map((item) => (
              <button
                key={item.id}
                role="tab"
                aria-selected={op === item.id}
                type="button"
                onClick={() => setOp(item.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  op === item.id ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Area / Fraction Bars */}
        <div className="flex-1 flex flex-col items-center justify-center py-4 gap-5" dir="ltr">
          {res.valid ? (
            <>
              <div className="w-full max-w-md space-y-4">
                {[
                  { label: `${n1}/${d1}`, num: Math.abs(n1), den: Math.abs(d1), color: '#0284c7' },
                  { label: `${n2}/${d2}`, num: Math.abs(n2), den: Math.abs(d2), color: '#059669' },
                ].map((bar, idx) => {
                  const segments = Math.min(12, Math.max(1, bar.den));
                  const filled = Math.min(segments, Math.round((bar.num / Math.max(1, bar.den)) * segments));
                  return (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs text-slate-600" dir="rtl">
                        <span className="font-medium">{idx === 0 ? 'کسر اول' : 'کسر دوم'}</span>
                        <span className="font-mono font-semibold text-slate-900" dir="ltr">{bar.label}</span>
                      </div>
                      <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${segments}, minmax(0, 1fr))` }}>
                        {Array.from({ length: segments }).map((_, sIdx) => (
                          <div
                            key={sIdx}
                            className="h-9 rounded-md border transition-colors"
                            style={{
                              backgroundColor: sIdx < filled ? bar.color : '#f1f5f9',
                              borderColor: sIdx < filled ? bar.color : '#cbd5e1',
                              opacity: sIdx < filled ? 0.85 : 1,
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3.5 text-center space-y-2">
                <MathTex tex={`${res.rawLatex} = ${res.simplified.latex}`} block className="text-lg" />
                <div className="text-xs text-slate-500" dir="rtl">
                  مقدار اعشاری تقریبی:{' '}
                  <span className="font-mono font-medium text-slate-700" dir="ltr">
                    {formatAsciiNum(res.decimal, 4)}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div role="alert" className="bg-red-50 border border-red-200 text-red-800 rounded-lg px-4 py-3 text-sm" dir="rtl">
              {res.error}
            </div>
          )}
        </div>
      </div>

      {/* Controls & Step Breakdown */}
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-5">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-3 bg-slate-50 border border-slate-200 rounded-lg p-3.5">
            <div className="text-xs font-semibold text-sky-700">کسر اول</div>
            <div>
              <label htmlFor="fr-n1" className="block text-[11px] text-slate-600 mb-1">صورت اول</label>
              <input
                id="fr-n1"
                type="number"
                min={-20}
                max={20}
                value={n1}
                onChange={(e) => setN1(Number(e.target.value))}
                dir="ltr"
                className="w-full px-2.5 py-1.5 text-sm font-mono bg-white border border-slate-300 rounded-md"
              />
            </div>
            <div>
              <label htmlFor="fr-d1" className="block text-[11px] text-slate-600 mb-1">مخرج اول</label>
              <input
                id="fr-d1"
                type="number"
                min={-20}
                max={20}
                value={d1}
                onChange={(e) => setD1(Number(e.target.value))}
                dir="ltr"
                className="w-full px-2.5 py-1.5 text-sm font-mono bg-white border border-slate-300 rounded-md"
              />
            </div>
          </div>

          <div className="space-y-3 bg-slate-50 border border-slate-200 rounded-lg p-3.5">
            <div className="text-xs font-semibold text-emerald-700">کسر دوم</div>
            <div>
              <label htmlFor="fr-n2" className="block text-[11px] text-slate-600 mb-1">صورت دوم</label>
              <input
                id="fr-n2"
                type="number"
                min={-20}
                max={20}
                value={n2}
                onChange={(e) => setN2(Number(e.target.value))}
                dir="ltr"
                className="w-full px-2.5 py-1.5 text-sm font-mono bg-white border border-slate-300 rounded-md"
              />
            </div>
            <div>
              <label htmlFor="fr-d2" className="block text-[11px] text-slate-600 mb-1">مخرج دوم</label>
              <input
                id="fr-d2"
                type="number"
                min={-20}
                max={20}
                value={d2}
                onChange={(e) => setD2(Number(e.target.value))}
                dir="ltr"
                className="w-full px-2.5 py-1.5 text-sm font-mono bg-white border border-slate-300 rounded-md"
              />
            </div>
          </div>
        </div>

        {res.valid && (
          <div className="border-t border-slate-100 pt-4 space-y-3">
            <div className="text-xs font-semibold text-slate-800">گام‌های محاسبه و ساده‌سازی:</div>
            <div className="bg-slate-50 border border-slate-100 rounded-lg p-3 text-sm">
              <MathTex tex={res.intermediateLatex} block />
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {res.simplified.divisor > 1
                ? `صورت و مخرج بر بزرگ‌ترین مقسوم‌علیه مشترک (${res.simplified.divisor}) تقسیم و ساده شدند.`
                : 'کسر حاصل از قبل در ساده‌ترین شکل خود قرار دارد.'}
            </p>
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            setOp('multiply');
            setN1(2);
            setD1(3);
            setN2(3);
            setD2(4);
          }}
          className="mt-auto w-full py-2 px-4 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
        >
          بازنشانی مثال پیش‌فرض
        </button>
      </div>
    </div>
  );
}
