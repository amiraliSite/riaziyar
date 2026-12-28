export type TopicId =
  | 'identities'
  | 'radicals'
  | 'fractions'
  | 'equations'
  | 'derivatives'
  | 'integrals';

export type DifficultyLevel = 'basic' | 'medium' | 'exam';

export type CalculusFnId = 'quadratic' | 'cubic' | 'sine' | 'sqrt';

export type RiemannMethod = 'left' | 'midpoint' | 'right' | 'exact';

export type IdentityMode = 'sumSquare' | 'diffSquare' | 'diffOfSquares';

export type FractionOp = 'multiply' | 'divide' | 'add' | 'subtract';

export type EquationMode = 'linear' | 'inequality' | 'quadratic';

export const ALL_TOPIC_IDS: TopicId[] = [
  'identities',
  'radicals',
  'fractions',
  'equations',
  'derivatives',
  'integrals',
];

export interface CalculusFunctionDef {
  id: CalculusFnId;
  label: string;
  latex: string;
  derivativeLatex: string;
  antiderivativeLatex: string;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  defaultX0: number;
  defaultA: number;
  defaultB: number;
  eval: (x: number) => number;
  deriv: (x: number) => number;
  antideriv: (x: number) => number;
}

export const CALCULUS_FUNCTIONS: Record<CalculusFnId, CalculusFunctionDef> = {
  quadratic: {
    id: 'quadratic',
    label: 'سهمی درجه دوم',
    latex: 'f(x) = 0.5x^2 + 0.5',
    derivativeLatex: "f'(x) = x",
    antiderivativeLatex: 'F(x) = \\frac{1}{6}x^3 + 0.5x',
    xMin: -3,
    xMax: 4,
    yMin: -1,
    yMax: 7,
    defaultX0: 1.5,
    defaultA: 0,
    defaultB: 3,
    eval: (x) => 0.5 * x * x + 0.5,
    deriv: (x) => x,
    antideriv: (x) => (x * x * x) / 6 + 0.5 * x,
  },
  cubic: {
    id: 'cubic',
    label: 'تابع درجه سوم',
    latex: 'f(x) = 0.25x^3 - x + 2',
    derivativeLatex: "f'(x) = 0.75x^2 - 1",
    antiderivativeLatex: 'F(x) = \\frac{1}{16}x^4 - 0.5x^2 + 2x',
    xMin: -3,
    xMax: 3.5,
    yMin: -1,
    yMax: 6,
    defaultX0: 1.2,
    defaultA: -1.5,
    defaultB: 2.5,
    eval: (x) => 0.25 * x * x * x - x + 2,
    deriv: (x) => 0.75 * x * x - 1,
    antideriv: (x) => (x * x * x * x) / 16 - 0.5 * x * x + 2 * x,
  },
  sine: {
    id: 'sine',
    label: 'تابع مثلثاتی',
    latex: 'f(x) = 1.5\\sin(x) + 2',
    derivativeLatex: "f'(x) = 1.5\\cos(x)",
    antiderivativeLatex: 'F(x) = -1.5\\cos(x) + 2x',
    xMin: -1,
    xMax: 6.5,
    yMin: -0.5,
    yMax: 4.5,
    defaultX0: 1.0,
    defaultA: 0,
    defaultB: 4.5,
    eval: (x) => 1.5 * Math.sin(x) + 2,
    deriv: (x) => 1.5 * Math.cos(x),
    antideriv: (x) => -1.5 * Math.cos(x) + 2 * x,
  },
  sqrt: {
    id: 'sqrt',
    label: 'تابع رادیکالی',
    latex: 'f(x) = 2\\sqrt{x}',
    derivativeLatex: "f'(x) = \\frac{1}{\\sqrt{x}}",
    antiderivativeLatex: 'F(x) = \\frac{4}{3}x^{3/2}',
    xMin: 0,
    xMax: 6.5,
    yMin: -0.5,
    yMax: 6,
    defaultX0: 2.0,
    defaultA: 0.5,
    defaultB: 5,
    eval: (x) => (x < 0 ? 0 : 2 * Math.sqrt(x)),
    deriv: (x) => (x <= 0.01 ? 10 : 1 / Math.sqrt(x)),
    antideriv: (x) => (x < 0 ? 0 : (4 / 3) * Math.pow(x, 1.5)),
  },
};

export const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(input: string | number): string {
  return String(input).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);
}

export function roundNum(value: number, decimals = 2): number {
  const factor = Math.pow(10, decimals);
  const rounded = Math.round((value + Number.EPSILON) * factor) / factor;
  return Object.is(rounded, -0) ? 0 : rounded;
}

export function formatAsciiNum(value: number, decimals = 2): string {
  const rounded = roundNum(value, decimals);
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(decimals).replace(/\.?0+$/, '');
}

export function formatPersianNum(value: number, decimals = 2): string {
  return toPersianDigits(formatAsciiNum(value, decimals));
}

export function gcd(rawA: number, rawB: number): number {
  let a = Math.abs(Math.round(rawA));
  let b = Math.abs(Math.round(rawB));
  if (a === 0 && b === 0) return 1;
  while (b !== 0) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a || 1;
}

export function lcm(a: number, b: number): number {
  const absA = Math.abs(Math.round(a));
  const absB = Math.abs(Math.round(b));
  if (absA === 0 || absB === 0) return 0;
  return (absA / gcd(absA, absB)) * absB;
}

export interface SimplifiedFraction {
  num: number;
  den: number;
  divisor: number;
  latex: string;
}

export function simplifyFraction(rawNum: number, rawDen: number): SimplifiedFraction {
  if (rawDen === 0) {
    return { num: NaN, den: 0, divisor: 1, latex: '\\text{تعریف نشده}' };
  }
  const sign = rawNum * rawDen < 0 ? -1 : 1;
  const absN = Math.abs(Math.round(rawNum));
  const absD = Math.abs(Math.round(rawDen));
  const d = gcd(absN, absD);
  const num = absN === 0 ? 0 : (sign * absN) / d;
  const den = absD / d;
  const latex = den === 1 ? `${num}` : num < 0 ? `-\\frac{${Math.abs(num)}}{${den}}` : `\\frac{${num}}{${den}}`;
  return { num, den, divisor: d, latex };
}

export function computeFractionOperation(
  n1: number,
  d1: number,
  n2: number,
  d2: number,
  op: FractionOp,
): {
  valid: boolean;
  error?: string;
  opSymbol: string;
  rawLatex: string;
  intermediateLatex: string;
  simplified: SimplifiedFraction;
  decimal: number;
} {
  if (d1 === 0 || d2 === 0) {
    return {
      valid: false,
      error: 'مخرج کسر نمی‌تواند صفر باشد.',
      opSymbol: '',
      rawLatex: '',
      intermediateLatex: '',
      simplified: { num: NaN, den: 0, divisor: 1, latex: '' },
      decimal: NaN,
    };
  }
  if (op === 'divide' && n2 === 0) {
    return {
      valid: false,
      error: 'تقسیم بر کسر صفر مجاز نیست.',
      opSymbol: '\\div',
      rawLatex: '',
      intermediateLatex: '',
      simplified: { num: NaN, den: 0, divisor: 1, latex: '' },
      decimal: NaN,
    };
  }

  const f1 = `\\frac{${n1}}{${d1}}`;
  const f2 = `\\frac{${n2}}{${d2}}`;

  if (op === 'multiply') {
    const resNum = n1 * n2;
    const resDen = d1 * d2;
    const simplified = simplifyFraction(resNum, resDen);
    return {
      valid: true,
      opSymbol: '\\times',
      rawLatex: `${f1} \\times ${f2}`,
      intermediateLatex: `\\frac{${n1} \\times ${n2}}{${d1} \\times ${d2}} = \\frac{${resNum}}{${resDen}}`,
      simplified,
      decimal: simplified.num / simplified.den,
    };
  }

  if (op === 'divide') {
    const resNum = n1 * d2;
    const resDen = d1 * n2;
    const simplified = simplifyFraction(resNum, resDen);
    return {
      valid: true,
      opSymbol: '\\div',
      rawLatex: `${f1} \\div ${f2}`,
      intermediateLatex: `\\frac{${n1}}{${d1}} \\times \\frac{${d2}}{${n2}} = \\frac{${resNum}}{${resDen}}`,
      simplified,
      decimal: simplified.num / simplified.den,
    };
  }

  const common = lcm(d1, d2);
  const m1 = common / Math.abs(d1);
  const m2 = common / Math.abs(d2);
  const s1 = n1 * m1 * (d1 < 0 ? -1 : 1);
  const s2 = n2 * m2 * (d2 < 0 ? -1 : 1);
  const resNum = op === 'add' ? s1 + s2 : s1 - s2;
  const opSign = op === 'add' ? '+' : '-';
  const simplified = simplifyFraction(resNum, common);

  return {
    valid: true,
    opSymbol: opSign,
    rawLatex: `${f1} ${opSign} ${f2}`,
    intermediateLatex: `\\frac{${s1}}{${common}} ${opSign} \\frac{${s2}}{${common}} = \\frac{${resNum}}{${common}}`,
    simplified,
    decimal: simplified.num / simplified.den,
  };
}

export interface LinearSolution {
  valid: boolean;
  message: string;
  solution?: number;
  equationLatex: string;
  intervalLatex?: string;
}

export function solveLinearEq(a: number, b: number, c: number): LinearSolution {
  const bStr = b >= 0 ? `+ ${formatAsciiNum(b, 2)}` : `- ${formatAsciiNum(Math.abs(b), 2)}`;
  const eqLatex = `${formatAsciiNum(a, 2)}x ${bStr} = ${formatAsciiNum(c, 2)}`;

  if (Math.abs(a) < 1e-9) {
    if (Math.abs(b - c) < 1e-9) {
      return { valid: true, message: 'تعداد بی‌شمار جواب (اتحاد هم‌ارز)', equationLatex: eqLatex };
    }
    return { valid: false, message: 'معادله جواب ندارد (ناسازگار)', equationLatex: eqLatex };
  }

  const x = (c - b) / a;
  return {
    valid: true,
    message: 'یک جواب حقیقی یکتا',
    solution: x,
    equationLatex: eqLatex,
  };
}

export function solveLinearInequality(a: number, b: number, c: number): LinearSolution {
  const bStr = b >= 0 ? `+ ${formatAsciiNum(b, 2)}` : `- ${formatAsciiNum(Math.abs(b), 2)}`;
  const eqLatex = `${formatAsciiNum(a, 2)}x ${bStr} > ${formatAsciiNum(c, 2)}`;

  if (Math.abs(a) < 1e-9) {
    return {
      valid: b > c,
      message: b > c ? 'برای تمام اعداد حقیقی برقرار است.' : 'نامعادله جواب ندارد.',
      equationLatex: eqLatex,
      intervalLatex: b > c ? '(-\\infty, +\\infty)' : '\\varnothing',
    };
  }

  const bound = (c - b) / a;
  const boundStr = formatAsciiNum(bound, 2);
  const flips = a < 0;

  return {
    valid: true,
    message: flips
      ? 'چون ضریب x منفی است، هنگام تقسیم جهت نامعادله برعکس می‌شود.'
      : 'چون ضریب x مثبت است، جهت نامعادله تغییر نمی‌کند.',
    solution: bound,
    equationLatex: eqLatex,
    intervalLatex: flips ? `x < ${boundStr} \\;\\iff\\; (-\\infty, ${boundStr})` : `x > ${boundStr} \\;\\iff\\; (${boundStr}, +\\infty)`,
  };
}

export interface QuadraticSolution {
  discriminant: number;
  status: 'two_real' | 'one_real' | 'no_real' | 'linear';
  roots: number[];
  equationLatex: string;
  vertexX: number;
  vertexY: number;
  sumOfRoots?: number;
  productOfRoots?: number;
  factoredLatex?: string;
  complexReal?: number;
  complexImag?: number;
  steps: Array<{ text: string; latex?: string }>;
  plainText: string;
  message: string;
}

function fmtSignedFactor(r: number): string {
  const absStr = formatAsciiNum(Math.abs(r), 2);
  if (Math.abs(r) < 1e-9) return 'x';
  return r > 0 ? `(x - ${absStr})` : `(x + ${absStr})`;
}

export function solveQuadraticEq(a: number, b: number, c: number): QuadraticSolution {
  const aCoeff = Math.abs(a - 1) < 1e-9 ? '' : Math.abs(a + 1) < 1e-9 ? '-' : formatAsciiNum(a, 2);
  const bAbs = Math.abs(b);
  const bCoeff = Math.abs(bAbs - 1) < 1e-9 ? '' : formatAsciiNum(bAbs, 2);
  const bPart = b === 0 ? '' : b > 0 ? `+ ${bCoeff}x` : `- ${bCoeff}x`;
  const cPart = c === 0 ? '' : c > 0 ? `+ ${formatAsciiNum(c, 2)}` : `- ${formatAsciiNum(Math.abs(c), 2)}`;
  const rawEq = `${Math.abs(a) < 1e-9 ? '' : `${aCoeff}x^2`} ${bPart} ${cPart}`.replace(/\s+/g, ' ').trim();
  const cleanEq = rawEq.startsWith('+ ') ? rawEq.slice(2) : rawEq || '0';
  const equationLatex = `${cleanEq} = 0`;

  const aStr = formatAsciiNum(a, 2);
  const bStr = formatAsciiNum(b, 2);
  const cStr = formatAsciiNum(c, 2);

  if (Math.abs(a) < 1e-9) {
    const lin = solveLinearEq(b, c, 0);
    const roots = typeof lin.solution === 'number' ? [lin.solution] : [];
    const steps: Array<{ text: string; latex?: string }> = [
      { text: 'چون ضریب x² برابر صفر است، معادله به یک معادله خطی تبدیل می‌شود.', latex: equationLatex },
    ];
    if (roots.length === 1) {
      steps.push({ text: 'با انتقال عدد ثابت و تقسیم بر ضریب x:', latex: `x = ${formatAsciiNum(roots[0], 3)}` });
    }
    const plainText = `معادله: ${equationLatex}\nبا صفر شدن a معادله خطی است.\n${roots.length === 1 ? `جواب: x = ${formatAsciiNum(roots[0], 3)}` : lin.message}`;
    return {
      discriminant: 0,
      status: 'linear',
      roots,
      equationLatex,
      vertexX: 0,
      vertexY: c,
      steps,
      plainText,
      message: 'با صفر شدن ضریب x²، معادله به درجه اول تبدیل شد.',
    };
  }

  const b2 = b * b;
  const fourAC = 4 * a * c;
  const delta = b2 - fourAC;
  const vertexX = -b / (2 * a);
  const vertexY = a * vertexX * vertexX + b * vertexX + c;
  const sumOfRoots = -b / a;
  const productOfRoots = c / a;
  const twoA = 2 * a;

  const steps: Array<{ text: string; latex?: string }> = [
    {
      text: 'ضرایب معادله استاندارد را مشخص می‌کنیم:',
      latex: `a = ${aStr}, \\quad b = ${bStr}, \\quad c = ${cStr}`,
    },
    {
      text: 'مقدار مبین (دلتا) را با فرمول آن محاسبه می‌کنیم:',
      latex: `\\Delta = b^2 - 4ac = (${bStr})^2 - 4(${aStr})(${cStr}) = ${formatAsciiNum(b2, 2)} - (${formatAsciiNum(fourAC, 2)}) = ${formatAsciiNum(delta, 2)}`,
    },
  ];

  const aPrefix = Math.abs(a - 1) < 1e-9 ? '' : Math.abs(a + 1) < 1e-9 ? '-' : aStr;

  if (delta > 1e-9) {
    const sq = Math.sqrt(delta);
    const r1 = (-b - sq) / twoA;
    const r2 = (-b + sq) / twoA;
    const sorted = [r1, r2].sort((p, q) => p - q);
    const factoredLatex = `${aPrefix}${fmtSignedFactor(sorted[0])}${fmtSignedFactor(sorted[1])} = 0`;
    steps.push(
      {
        text: 'چون دلتا مثبت است (\u2066Δ > 0\u2069)، معادله دو ریشه حقیقی متمایز دارد. در فرمول کلی جایگذاری می‌کنیم:',
        latex: `x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a} = \\frac{-(${bStr}) \\pm \\sqrt{${formatAsciiNum(delta, 2)}}}{${formatAsciiNum(twoA, 2)}} = \\frac{${formatAsciiNum(-b, 2)} \\pm ${formatAsciiNum(sq, 3)}}{${formatAsciiNum(twoA, 2)}}`,
      },
      {
        text: 'دو ریشه نهایی معادله به‌صورت زیر به دست می‌آیند:',
        latex: `x_1 = ${formatAsciiNum(sorted[0], 3)}, \\qquad x_2 = ${formatAsciiNum(sorted[1], 3)}`,
      },
      {
        text: 'شکل تجزیه‌شده معادله:',
        latex: factoredLatex,
      },
    );
    const plainText = [
      `حل معادله درجه دوم: ${equationLatex}`,
      `ضرایب: a=${aStr}, b=${bStr}, c=${cStr}`,
      `دلتا: Δ = (${bStr})² - 4(${aStr})(${cStr}) = ${formatAsciiNum(delta, 2)}`,
      `ریشه‌ها: x1 = ${formatAsciiNum(sorted[0], 3)} , x2 = ${formatAsciiNum(sorted[1], 3)}`,
      `مجموع ریشه‌ها (S): ${formatAsciiNum(sumOfRoots, 3)} | حاصل‌ضرب ریشه‌ها (P): ${formatAsciiNum(productOfRoots, 3)}`,
      `رأس سهمی: (${formatAsciiNum(vertexX, 2)}, ${formatAsciiNum(vertexY, 2)})`,
    ].join('\n');

    return {
      discriminant: delta,
      status: 'two_real',
      roots: sorted,
      equationLatex,
      vertexX,
      vertexY,
      sumOfRoots,
      productOfRoots,
      factoredLatex,
      steps,
      plainText,
      message: 'دلتا مثبت است؛ معادله دو ریشه حقیقی متمایز دارد.',
    };
  }

  if (Math.abs(delta) <= 1e-9) {
    const factoredLatex = `${aPrefix}${fmtSignedFactor(vertexX)}^2 = 0`;
    steps.push(
      {
        text: 'چون دلتا برابر صفر است (\u2066Δ = 0\u2069)، معادله یک ریشه مضاعف دارد:',
        latex: `x = \\frac{-b}{2a} = \\frac{-(${bStr})}{${formatAsciiNum(twoA, 2)}} = ${formatAsciiNum(vertexX, 3)}`,
      },
      {
        text: 'شکل تجزیه‌شده (مربع کامل):',
        latex: factoredLatex,
      },
    );
    const plainText = [
      `حل معادله درجه دوم: ${equationLatex}`,
      `ضرایب: a=${aStr}, b=${bStr}, c=${cStr}`,
      `دلتا: Δ = 0 (ریشه مضاعف)`,
      `جواب: x = ${formatAsciiNum(vertexX, 3)}`,
      `رأس سهمی: (${formatAsciiNum(vertexX, 2)}, ${formatAsciiNum(vertexY, 2)})`,
    ].join('\n');

    return {
      discriminant: 0,
      status: 'one_real',
      roots: [vertexX],
      equationLatex,
      vertexX,
      vertexY,
      sumOfRoots,
      productOfRoots,
      factoredLatex,
      steps,
      plainText,
      message: 'دلتا صفر است؛ معادله یک ریشه مضاعف دارد.',
    };
  }

  const complexReal = -b / twoA;
  const complexImag = Math.sqrt(Math.abs(delta)) / Math.abs(twoA);
  steps.push(
    {
      text: 'چون دلتا منفی است (\u2066Δ < 0\u2069)، معادله در مجموعه اعداد حقیقی (ℝ) هیچ ریشه‌ای ندارد و نمودار سهمی محور x را قطع نمی‌کند.',
      latex: `\\Delta = ${formatAsciiNum(delta, 2)} < 0 \\implies \\text{بدون ریشه حقیقی}`,
    },
    {
      text: 'در مجموعه اعداد مختلط (ℂ)، دو ریشه مزدوج دارد:',
      latex: `x = ${formatAsciiNum(complexReal, 2)} \\pm ${formatAsciiNum(complexImag, 2)}i`,
    },
  );
  const plainText = [
    `حل معادله درجه دوم: ${equationLatex}`,
    `ضرایب: a=${aStr}, b=${bStr}, c=${cStr}`,
    `دلتا: Δ = ${formatAsciiNum(delta, 2)} < 0`,
    `در اعداد حقیقی ریشه ندارد.`,
    `ریشه‌های مختلط: x = ${formatAsciiNum(complexReal, 2)} ± ${formatAsciiNum(complexImag, 2)}i`,
    `رأس سهمی: (${formatAsciiNum(vertexX, 2)}, ${formatAsciiNum(vertexY, 2)})`,
  ].join('\n');

  return {
    discriminant: delta,
    status: 'no_real',
    roots: [],
    equationLatex,
    vertexX,
    vertexY,
    sumOfRoots,
    productOfRoots,
    complexReal,
    complexImag,
    steps,
    plainText,
    message: 'دلتا منفی است؛ معادله در مجموعه اعداد حقیقی ریشه ندارد.',
  };
}

export interface TangentResult {
  x0: number;
  y0: number;
  slope: number;
  intercept: number;
  equationLatex: string;
}

export function computeTangentLine(fnId: CalculusFnId, x0: number): TangentResult {
  const def = CALCULUS_FUNCTIONS[fnId];
  const safeX = fnId === 'sqrt' ? Math.max(0.15, x0) : x0;
  const y0 = def.eval(safeX);
  const slope = def.deriv(safeX);
  const intercept = y0 - slope * safeX;
  const mStr = formatAsciiNum(slope, 2);
  const bAbs = formatAsciiNum(Math.abs(intercept), 2);
  const sign = intercept >= 0 ? '+' : '-';
  const equationLatex =
    Math.abs(slope) < 0.005
      ? `y = ${formatAsciiNum(intercept, 2)}`
      : `y = ${mStr}x ${sign} ${bAbs}`;

  return { x0: safeX, y0, slope, intercept, equationLatex };
}

export function computeSecantSlope(fnId: CalculusFnId, x0: number, h: number): {
  x1: number;
  y0: number;
  y1: number;
  slope: number;
  exactSlope: number;
  error: number;
} {
  const def = CALCULUS_FUNCTIONS[fnId];
  const safeX0 = fnId === 'sqrt' ? Math.max(0.15, x0) : x0;
  const safeH = Math.abs(h) < 0.02 ? (h >= 0 ? 0.02 : -0.02) : h;
  const x1 = fnId === 'sqrt' ? Math.max(0.05, safeX0 + safeH) : safeX0 + safeH;
  const y0 = def.eval(safeX0);
  const y1 = def.eval(x1);
  const actualH = x1 - safeX0;
  const slope = actualH === 0 ? def.deriv(safeX0) : (y1 - y0) / actualH;
  const exactSlope = def.deriv(safeX0);

  return { x1, y0, y1, slope, exactSlope, error: Math.abs(slope - exactSlope) };
}

export interface RiemannRectangle {
  x: number;
  width: number;
  height: number;
  sampleX: number;
}

export interface RiemannResult {
  a: number;
  b: number;
  n: number;
  method: RiemannMethod;
  dx: number;
  approx: number;
  exact: number;
  error: number;
  rectangles: RiemannRectangle[];
}

export function computeRiemannSum(
  fnId: CalculusFnId,
  rawA: number,
  rawB: number,
  rawN: number,
  method: RiemannMethod,
): RiemannResult {
  const def = CALCULUS_FUNCTIONS[fnId];
  const a = Math.min(rawA, rawB);
  const b = Math.max(rawA, rawB);
  const n = Math.max(1, Math.min(60, Math.round(rawN)));
  const dx = (b - a) / n;
  const exact = def.antideriv(b) - def.antideriv(a);

  if (b - a < 1e-9) {
    return { a, b, n, method, dx: 0, approx: 0, exact: 0, error: 0, rectangles: [] };
  }

  const rectangles: RiemannRectangle[] = [];
  let sum = 0;

  for (let i = 0; i < n; i++) {
    const xStart = a + i * dx;
    let sampleX = xStart;
    if (method === 'midpoint') sampleX = xStart + dx / 2;
    else if (method === 'right') sampleX = xStart + dx;
    else if (method === 'exact') sampleX = xStart + dx / 2;

    const height = def.eval(sampleX);
    sum += height * dx;
    rectangles.push({ x: xStart, width: dx, height, sampleX });
  }

  const approx = method === 'exact' ? exact : sum;
  return { a, b, n, method, dx, approx, exact, error: Math.abs(approx - exact), rectangles };
}

export interface IdentityMetrics {
  mode: IdentityMode;
  a: number;
  b: number;
  lhs: number;
  rhs: number;
  terms: Array<{ label: string; value: number; latex: string }>;
  formulaLatex: string;
  expandedLatex: string;
  validationError: string | null;
}

export function computeIdentityMetrics(mode: IdentityMode, a: number, b: number): IdentityMetrics {
  if (mode === 'sumSquare') {
    const lhs = (a + b) * (a + b);
    const a2 = a * a;
    const ab2 = 2 * a * b;
    const b2 = b * b;
    return {
      mode,
      a,
      b,
      lhs,
      rhs: a2 + ab2 + b2,
      terms: [
        { label: 'مربع جمله اول', value: a2, latex: 'a^2' },
        { label: 'دو برابر حاصل‌ضرب', value: ab2, latex: '2ab' },
        { label: 'مربع جمله دوم', value: b2, latex: 'b^2' },
      ],
      formulaLatex: '(a + b)^2 = a^2 + 2ab + b^2',
      expandedLatex: `(${formatAsciiNum(a, 1)} + ${formatAsciiNum(b, 1)})^2 = ${formatAsciiNum(a2, 2)} + ${formatAsciiNum(ab2, 2)} + ${formatAsciiNum(b2, 2)} = ${formatAsciiNum(lhs, 2)}`,
      validationError: null,
    };
  }

  if (mode === 'diffSquare') {
    const big = Math.max(a, b);
    const small = Math.min(a, b);
    const lhs = (big - small) * (big - small);
    const big2 = big * big;
    const mid = 2 * big * small;
    const small2 = small * small;
    return {
      mode,
      a: big,
      b: small,
      lhs,
      rhs: big2 - mid + small2,
      terms: [
        { label: 'مربع جمله اول', value: big2, latex: 'a^2' },
        { label: 'منهای دو برابر حاصل‌ضرب', value: -mid, latex: '-2ab' },
        { label: 'مربع جمله دوم', value: small2, latex: 'b^2' },
      ],
      formulaLatex: '(a - b)^2 = a^2 - 2ab + b^2',
      expandedLatex: `(${formatAsciiNum(big, 1)} - ${formatAsciiNum(small, 1)})^2 = ${formatAsciiNum(big2, 2)} - ${formatAsciiNum(mid, 2)} + ${formatAsciiNum(small2, 2)} = ${formatAsciiNum(lhs, 2)}`,
      validationError: a < b ? 'برای نمایش هندسی مثبت، مقدار بزرگ‌تر به عنوان a در نظر گرفته شد.' : null,
    };
  }

  const big = Math.max(a, b);
  const small = Math.min(a, b);
  const lhs = big * big - small * small;
  return {
    mode,
    a: big,
    b: small,
    lhs,
    rhs: (big - small) * (big + small),
    terms: [
      { label: 'تفاضل دو عدد', value: big - small, latex: 'a - b' },
      { label: 'مجموع دو عدد', value: big + small, latex: 'a + b' },
      { label: 'مساحت نهایی', value: lhs, latex: 'a^2 - b^2' },
    ],
    formulaLatex: 'a^2 - b^2 = (a - b)(a + b)',
    expandedLatex: `${formatAsciiNum(big, 1)}^2 - ${formatAsciiNum(small, 1)}^2 = (${formatAsciiNum(big - small, 1)})(${formatAsciiNum(big + small, 1)}) = ${formatAsciiNum(lhs, 2)}`,
    validationError: a < b ? 'برای جلوگیری از مساحت منفی، مقدار بزرگ‌تر به عنوان a قرار داده شد.' : null,
  };
}

export interface PrimeFactor {
  prime: number;
  count: number;
}

export interface RadicalSimplification {
  valid: boolean;
  error?: string;
  input: number;
  isInteger: boolean;
  isPerfectSquare: boolean;
  outer: number;
  inner: number;
  decimalValue: number;
  exactLatex: string;
  factors: PrimeFactor[];
}

export function factorizePositiveInt(n: number): PrimeFactor[] {
  const result: PrimeFactor[] = [];
  let remaining = Math.floor(n);
  if (remaining <= 1) return result;

  for (let p = 2; p * p <= remaining; p++) {
    let count = 0;
    while (remaining % p === 0) {
      remaining /= p;
      count++;
    }
    if (count > 0) result.push({ prime: p, count });
  }
  if (remaining > 1) result.push({ prime: remaining, count: 1 });
  return result;
}

export function simplifyRadical(rawInput: string | number): RadicalSimplification {
  const parsed = typeof rawInput === 'string' ? Number(rawInput.trim()) : rawInput;

  if (typeof rawInput === 'string' && rawInput.trim() === '') {
    return {
      valid: false,
      error: 'یک عدد مثبت وارد کنید (مثلاً 72 یا 144).',
      input: NaN,
      isInteger: false,
      isPerfectSquare: false,
      outer: 0,
      inner: 0,
      decimalValue: NaN,
      exactLatex: '',
      factors: [],
    };
  }

  if (!Number.isFinite(parsed)) {
    return {
      valid: false,
      error: 'مقدار واردشده یک عدد معتبر نیست.',
      input: NaN,
      isInteger: false,
      isPerfectSquare: false,
      outer: 0,
      inner: 0,
      decimalValue: NaN,
      exactLatex: '',
      factors: [],
    };
  }

  if (parsed < 0) {
    return {
      valid: false,
      error: 'جذر اعداد منفی در مجموعه اعداد حقیقی تعریف نمی‌شود.',
      input: parsed,
      isInteger: false,
      isPerfectSquare: false,
      outer: 0,
      inner: 0,
      decimalValue: NaN,
      exactLatex: '',
      factors: [],
    };
  }

  if (parsed === 0) {
    return {
      valid: true,
      input: 0,
      isInteger: true,
      isPerfectSquare: true,
      outer: 0,
      inner: 1,
      decimalValue: 0,
      exactLatex: '\\sqrt{0} = 0',
      factors: [],
    };
  }

  if (parsed > 1_000_000) {
    return {
      valid: false,
      error: 'لطفاً عددی کوچک‌تر یا مساوی ۱٬۰۰۰٬۰۰۰ وارد کنید.',
      input: parsed,
      isInteger: false,
      isPerfectSquare: false,
      outer: 0,
      inner: 0,
      decimalValue: NaN,
      exactLatex: '',
      factors: [],
    };
  }

  const decimalValue = Math.sqrt(parsed);

  if (Number.isInteger(parsed)) {
    const factors = factorizePositiveInt(parsed);
    let outer = 1;
    let inner = 1;
    for (const f of factors) {
      outer *= Math.pow(f.prime, Math.floor(f.count / 2));
      if (f.count % 2 === 1) inner *= f.prime;
    }

    const isPerfectSquare = inner === 1;
    let exactLatex = '';
    if (isPerfectSquare) exactLatex = `\\sqrt{${parsed}} = ${outer}`;
    else if (outer === 1) exactLatex = `\\sqrt{${parsed}}`;
    else exactLatex = `\\sqrt{${parsed}} = ${outer}\\sqrt{${inner}}`;

    return {
      valid: true,
      input: parsed,
      isInteger: true,
      isPerfectSquare,
      outer,
      inner,
      decimalValue,
      exactLatex,
      factors,
    };
  }

  return {
    valid: true,
    input: parsed,
    isInteger: false,
    isPerfectSquare: false,
    outer: 1,
    inner: parsed,
    decimalValue,
    exactLatex: `\\sqrt{${formatAsciiNum(parsed, 4)}} \\approx ${formatAsciiNum(decimalValue, 6)}`,
    factors: [],
  };
}

export interface NewtonStep {
  step: number;
  guess: number;
  quotient: number;
  nextGuess: number;
  error: number;
}

export function computeNewtonSqrtSteps(
  target: number,
  initialGuess?: number,
  maxSteps = 6,
): NewtonStep[] {
  if (!Number.isFinite(target) || target <= 0) return [];
  const exact = Math.sqrt(target);
  let x =
    initialGuess && Number.isFinite(initialGuess) && initialGuess > 0
      ? initialGuess
      : Math.max(1, Math.round(target / 2));

  if (target < 1 && !initialGuess) x = 1;

  const steps: NewtonStep[] = [];
  for (let i = 1; i <= maxSteps; i++) {
    const quotient = target / x;
    const nextGuess = 0.5 * (x + quotient);
    const error = Math.abs(nextGuess - exact);
    steps.push({ step: i, guess: x, quotient, nextGuess, error });
    x = nextGuess;
    if (error < 1e-8) break;
  }
  return steps;
}

export interface QuizQuestionRef {
  id: string;
  topic: TopicId;
  difficulty: DifficultyLevel;
  correctIndex: number;
}

export interface TopicStat {
  topic: TopicId;
  total: number;
  answered: number;
  correct: number;
  accuracy: number;
}

export function computeQuizStats(
  questions: QuizQuestionRef[],
  answers: Record<string, number>,
): {
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
  accuracy: number;
  byTopic: Record<TopicId, TopicStat>;
} {
  const byTopic = ALL_TOPIC_IDS.reduce(
    (acc, topic) => {
      acc[topic] = { topic, total: 0, answered: 0, correct: 0, accuracy: 0 };
      return acc;
    },
    {} as Record<TopicId, TopicStat>,
  );

  let answeredCount = 0;
  let correctCount = 0;

  for (const q of questions) {
    byTopic[q.topic].total++;
    const selected = answers[q.id];
    if (typeof selected === 'number') {
      answeredCount++;
      byTopic[q.topic].answered++;
      if (selected === q.correctIndex) {
        correctCount++;
        byTopic[q.topic].correct++;
      }
    }
  }

  for (const topic of ALL_TOPIC_IDS) {
    const stat = byTopic[topic];
    stat.accuracy = stat.answered > 0 ? Math.round((stat.correct / stat.answered) * 100) : 0;
  }

  return {
    totalQuestions: questions.length,
    answeredCount,
    correctCount,
    accuracy: answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0,
    byTopic,
  };
}
