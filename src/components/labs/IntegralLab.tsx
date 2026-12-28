import { useMemo, useState } from 'react';
import {
  CALCULUS_FUNCTIONS,
  computeRiemannSum,
  formatAsciiNum,
  formatPersianNum,
  type CalculusFnId,
  type RiemannMethod,
} from '../../utils/mathEngine';
import { MathTex } from '../MathTex';

const FN_IDS: CalculusFnId[] = ['quadratic', 'cubic', 'sine', 'sqrt'];
const METHODS: Array<{ id: RiemannMethod; label: string }> = [
  { id: 'left', label: 'چپ' },
  { id: 'midpoint', label: 'میانی' },
  { id: 'right', label: 'راست' },
  { id: 'exact', label: 'دقیق' },
];

export function IntegralLab() {
  const [fnId, setFnId] = useState<CalculusFnId>('quadratic');
  const def = CALCULUS_FUNCTIONS[fnId];
  const [a, setA] = useState(def.defaultA);
  const [b, setB] = useState(def.defaultB);
  const [n, setN] = useState(8);
  const [method, setMethod] = useState<RiemannMethod>('midpoint');

  const handleSelectFn = (nextId: CalculusFnId) => {
    const nextDef = CALCULUS_FUNCTIONS[nextId];
    setFnId(nextId);
    setA(nextDef.defaultA);
    setB(nextDef.defaultB);
  };

  const riemann = useMemo(() => computeRiemannSum(fnId, a, b, n, method), [fnId, a, b, n, method]);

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

  const exactAreaPath = useMemo(() => {
    if (riemann.b - riemann.a < 1e-6) return '';
    const steps = 80;
    const pts: string[] = [`M ${toSvgX(riemann.a).toFixed(2)} ${toSvgY(0).toFixed(2)}`];
    for (let i = 0; i <= steps; i++) {
      const x = riemann.a + (i / steps) * (riemann.b - riemann.a);
      const y = def.eval(x);
      pts.push(`L ${toSvgX(x).toFixed(2)} ${toSvgY(y).toFixed(2)}`);
    }
    pts.push(`L ${toSvgX(riemann.b).toFixed(2)} ${toSvgY(0).toFixed(2)} Z`);
    return pts.join(' ');
  }, [riemann.a, riemann.b, def]);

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

  const integralLatex = `\\int_{${formatAsciiNum(riemann.a, 1)}}^{${formatAsciiNum(riemann.b, 1)}} f(x)\\,dx = ${formatAsciiNum(riemann.exact, 3)}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Interactive SVG Stage */}
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-slate-900">مجموع ریمان و مساحت زیر منحنی</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              تعداد مستطیل‌ها (<span className="font-mono">n</span>) را زیاد کنید تا تقریب ریمان به انتگرال دقیق نزدیک شود.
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
            aria-label={`نمودار انتگرال و مستطیل‌های ریمان تابع ${def.label}`}
            data-testid="integral-svg"
          >
            <defs>
              <clipPath id="int-plot-clip">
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

            <g clipPath="url(#int-plot-clip)">
              {/* Exact shaded area */}
              {method === 'exact' && exactAreaPath && (
                <path d={exactAreaPath} fill="#10b981" fillOpacity="0.24" stroke="none" />
              )}

              {/* Riemann rectangles */}
              {method !== 'exact' &&
                riemann.rectangles.map((rect, idx) => {
                  const x = toSvgX(rect.x);
                  const w = toSvgX(rect.x + rect.width) - x;
                  const yZero = toSvgY(0);
                  const yTop = toSvgY(rect.height);
                  const rectY = Math.min(yZero, yTop);
                  const rectH = Math.abs(yZero - yTop);
                  return (
                    <rect
                      key={idx}
                      x={x}
                      y={rectY}
                      width={Math.max(1, w)}
                      height={rectH}
                      fill={rect.height >= 0 ? '#0284c7' : '#dc2626'}
                      fillOpacity="0.22"
                      stroke={rect.height >= 0 ? '#0284c7' : '#dc2626'}
                      strokeWidth="1"
                    />
                  );
                })}

              {/* Main curve */}
              <path d={curvePath} fill="none" stroke="#0f172a" strokeWidth="2.4" />

              {/* Limit vertical guides */}
              <line
                x1={toSvgX(riemann.a)}
                y1={padT}
                x2={toSvgX(riemann.a)}
                y2={height - padB}
                stroke="#059669"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              <line
                x1={toSvgX(riemann.b)}
                y1={padT}
                x2={toSvgX(riemann.b)}
                y2={height - padB}
                stroke="#059669"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
            </g>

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

        <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-slate-600">انتگرال دقیق در بازه انتخابی:</span>
          <MathTex tex={integralLatex} className="text-sm font-semibold text-emerald-700" />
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
            <div className="text-[11px] text-slate-500 mb-0.5">پادمشتق</div>
            <MathTex tex={def.antiderivativeLatex} className="text-xs font-semibold text-sky-700" />
          </div>
        </div>

        <div>
          <div className="text-xs font-medium text-slate-700 mb-2">روش تقریب‌زنی مساحت</div>
          <div className="grid grid-cols-4 gap-1 p-1 bg-slate-100 rounded-lg" role="tablist" aria-label="روش مجموع ریمان">
            {METHODS.map((m) => (
              <button
                key={m.id}
                role="tab"
                aria-selected={method === m.id}
                type="button"
                onClick={() => setMethod(m.id)}
                className={`py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  method === m.id
                    ? 'bg-white text-sky-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <label htmlFor="int-a" className="font-medium text-slate-800">کران پایین (a)</label>
                <span className="font-mono tabular-nums font-semibold text-emerald-700" dir="ltr">{formatAsciiNum(a, 1)}</span>
              </div>
              <input
                id="int-a"
                type="range"
                min={def.xMin}
                max={def.xMax}
                step={0.5}
                value={a}
                onChange={(e) => setA(Number(e.target.value))}
                className="math-slider"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <label htmlFor="int-b" className="font-medium text-slate-800">کران بالا (b)</label>
                <span className="font-mono tabular-nums font-semibold text-emerald-700" dir="ltr">{formatAsciiNum(b, 1)}</span>
              </div>
              <input
                id="int-b"
                type="range"
                min={def.xMin}
                max={def.xMax}
                step={0.5}
                value={b}
                onChange={(e) => setB(Number(e.target.value))}
                className="math-slider"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <label htmlFor="int-n" className="font-medium text-slate-800">
                تعداد مستطیل‌ها (<span className="font-mono">n</span>)
              </label>
              <span className="font-mono tabular-nums font-semibold text-sky-700" data-testid="riemann-n">
                {formatPersianNum(n, 0)} مستطیل
              </span>
            </div>
            <input
              id="int-n"
              type="range"
              min={1}
              max={50}
              step={1}
              value={n}
              disabled={method === 'exact'}
              onChange={(e) => setN(Number(e.target.value))}
              className={`math-slider ${method === 'exact' ? 'opacity-40 cursor-not-allowed' : ''}`}
            />
          </div>
        </div>

        <div className="border-t border-slate-100 pt-4 space-y-2.5 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-slate-600">مقدار تقریبی ریمان</span>
            <span className="font-mono tabular-nums font-semibold text-sky-700" dir="ltr" data-testid="riemann-approx">
              {formatAsciiNum(riemann.approx, 4)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-600">مقدار دقیق انتگرال</span>
            <span className="font-mono tabular-nums font-semibold text-emerald-700" dir="ltr" data-testid="riemann-exact">
              {formatAsciiNum(riemann.exact, 4)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-600">خطای تقریب</span>
            <span className="font-mono tabular-nums font-semibold text-slate-800" dir="ltr">
              {formatAsciiNum(riemann.error, 4)}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
            <span>عرض هر مستطیل (<span className="font-mono">Δx</span>)</span>
            <span className="font-mono tabular-nums" dir="ltr">{formatAsciiNum(riemann.dx, 3)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
