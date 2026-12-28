import {
  formatAsciiNum,
  simplifyFraction,
  simplifyRadical,
  type DifficultyLevel,
  type TopicId,
} from './mathEngine';

export interface SolvedProblem {
  id: string;
  topic: TopicId;
  number: number;
  difficulty: DifficultyLevel;
  title: string;
  prompt: string;
  promptLatex: string;
  steps: Array<{ text: string; latex?: string }>;
  finalLatex: string;
  plainText: string;
}

function makePlainText(
  title: string,
  prompt: string,
  promptLatex: string,
  steps: Array<{ text: string; latex?: string }>,
  finalLatex: string,
): string {
  const lines = [
    `عنوان: ${title}`,
    `سوال: ${prompt}`,
    `عبارت: ${promptLatex}`,
    'مراحل حل:',
    ...steps.map((s, i) => `  ${i + 1}) ${s.text}${s.latex ? `  |  ${s.latex}` : ''}`),
    `پاسخ نهایی: ${finalLatex}`,
  ];
  return lines.join('\n');
}

function generateIdentityProblems(): SolvedProblem[] {
  const out: SolvedProblem[] = [];
  let num = 1;

  // 1) Square of sum: (ax + b)^2  (12 problems)
  const sumPairs: Array<[number, number]> = [
    [1, 3], [1, 5], [1, 7], [2, 1], [2, 3], [2, 5],
    [3, 1], [3, 2], [3, 4], [4, 1], [4, 3], [5, 2],
  ];
  for (const [a, b] of sumPairs) {
    const aTerm = a === 1 ? 'x' : `${a}x`;
    const a2 = a * a;
    const mid = 2 * a * b;
    const b2 = b * b;
    const promptLatex = `(${aTerm} + ${b})^2`;
    const finalLatex = `${a2 === 1 ? '' : a2}x^2 + ${mid}x + ${b2}`;
    const steps = [
      { text: 'از اتحاد مربع مجموع دو جمله‌ای استفاده می‌کنیم.', latex: '(A + B)^2 = A^2 + 2AB + B^2' },
      { text: 'جمله اول و دوم را جایگذاری می‌کنیم.', latex: `(${aTerm})^2 + 2(${aTerm})(${b}) + ${b}^2` },
      { text: 'هر جمله را ساده می‌کنیم.', latex: finalLatex },
    ];
    out.push({
      id: `id-p-${num}`,
      topic: 'identities',
      number: num,
      difficulty: a === 1 ? 'basic' : 'medium',
      title: 'بسط مربع مجموع',
      prompt: 'عبارت زیر را با کمک اتحاد مربع مجموع بسط دهید.',
      promptLatex,
      steps,
      finalLatex,
      plainText: makePlainText('بسط مربع مجموع', 'عبارت زیر را با کمک اتحاد مربع مجموع بسط دهید.', promptLatex, steps, finalLatex),
    });
    num++;
  }

  // 2) Square of difference: (ax - b)^2  (12 problems)
  const diffPairs: Array<[number, number]> = [
    [1, 2], [1, 4], [1, 6], [1, 9], [2, 3], [2, 5],
    [3, 2], [3, 5], [4, 3], [5, 1], [5, 3], [6, 1],
  ];
  for (const [a, b] of diffPairs) {
    const aTerm = a === 1 ? 'x' : `${a}x`;
    const a2 = a * a;
    const mid = 2 * a * b;
    const b2 = b * b;
    const promptLatex = `(${aTerm} - ${b})^2`;
    const finalLatex = `${a2 === 1 ? '' : a2}x^2 - ${mid}x + ${b2}`;
    const steps = [
      { text: 'از اتحاد مربع تفاضل استفاده می‌کنیم و علامت جمله میانی منفی است.', latex: '(A - B)^2 = A^2 - 2AB + B^2' },
      { text: 'مقادیر را جایگذاری کرده و محاسبه می‌کنیم.', latex: `(${aTerm})^2 - 2(${aTerm})(${b}) + ${b}^2 = ${finalLatex}` },
    ];
    out.push({
      id: `id-p-${num}`,
      topic: 'identities',
      number: num,
      difficulty: a === 1 ? 'basic' : 'medium',
      title: 'بسط مربع تفاضل',
      prompt: 'حاصل مربع تفاضل مقابل را پیدا کنید.',
      promptLatex,
      steps,
      finalLatex,
      plainText: makePlainText('بسط مربع تفاضل', 'حاصل مربع تفاضل مقابل را پیدا کنید.', promptLatex, steps, finalLatex),
    });
    num++;
  }

  // 3) Difference of squares expansion & factoring: (ax-b)(ax+b)  (12 problems)
  const conjPairs: Array<[number, number]> = [
    [1, 4], [1, 6], [1, 8], [2, 1], [2, 5], [2, 7],
    [3, 2], [3, 4], [4, 5], [5, 3], [6, 5], [7, 2],
  ];
  for (const [a, b] of conjPairs) {
    const aTerm = a === 1 ? 'x' : `${a}x`;
    const promptLatex = `(${aTerm} - ${b})(${aTerm} + ${b})`;
    const finalLatex = `${a * a === 1 ? '' : a * a}x^2 - ${b * b}`;
    const steps = [
      { text: 'این عبارت حاصل‌ضرب دو پرانتز مزدوج است.', latex: '(A - B)(A + B) = A^2 - B^2' },
      { text: 'مربع جمله اول منهای مربع جمله دوم را می‌نویسیم.', latex: `(${aTerm})^2 - ${b}^2 = ${finalLatex}` },
    ];
    out.push({
      id: `id-p-${num}`,
      topic: 'identities',
      number: num,
      difficulty: 'basic',
      title: 'اتحاد مزدوج',
      prompt: 'حاصل‌ضرب عبارت مزدوج زیر را به‌صورت خلاصه بنویسید.',
      promptLatex,
      steps,
      finalLatex,
      plainText: makePlainText('اتحاد مزدوج', 'حاصل‌ضرب عبارت مزدوج زیر را به‌صورت خلاصه بنویسید.', promptLatex, steps, finalLatex),
    });
    num++;
  }

  // 4) Common term identity (x + p)(x + q)  (10 problems)
  const commonPairs: Array<[number, number]> = [
    [2, 5], [3, 4], [1, 8], [-2, 6], [-3, 5],
    [-4, -2], [-5, 3], [7, -4], [-6, -1], [5, -2],
  ];
  for (const [p, q] of commonPairs) {
    const pStr = p >= 0 ? `+ ${p}` : `- ${Math.abs(p)}`;
    const qStr = q >= 0 ? `+ ${q}` : `- ${Math.abs(q)}`;
    const sum = p + q;
    const prod = p * q;
    const sumPart = sum === 0 ? '' : sum > 0 ? ` + ${sum === 1 ? '' : sum}x` : ` - ${Math.abs(sum) === 1 ? '' : Math.abs(sum)}x`;
    const prodPart = prod > 0 ? ` + ${prod}` : ` - ${Math.abs(prod)}`;
    const promptLatex = `(x ${pStr})(x ${qStr})`;
    const finalLatex = `x^2${sumPart}${prodPart}`;
    const steps = [
      { text: 'از اتحاد جمله مشترک استفاده می‌کنیم: ضریب x جمع اعداد و عدد ثابت ضرب آن‌هاست.', latex: '(x + p)(x + q) = x^2 + (p+q)x + pq' },
      { text: `جمع: ${p} + (${q}) = ${sum} و ضرب: ${p} × (${q}) = ${prod}`, latex: finalLatex },
    ];
    out.push({
      id: `id-p-${num}`,
      topic: 'identities',
      number: num,
      difficulty: 'medium',
      title: 'اتحاد جمله مشترک',
      prompt: 'با اتحاد جمله مشترک حاصل‌ضرب زیر را بسط دهید.',
      promptLatex,
      steps,
      finalLatex,
      plainText: makePlainText('اتحاد جمله مشترک', 'با اتحاد جمله مشترک حاصل‌ضرب زیر را بسط دهید.', promptLatex, steps, finalLatex),
    });
    num++;
  }

  // 5) Fast mental arithmetic with identities + sum/diff of cubes (9 problems -> total 55!)
  const mentalNums: Array<[number, number, 'sum' | 'diff' | 'conj']> = [
    [20, 1, 'sum'], [30, 1, 'diff'], [40, 2, 'sum'], [50, 2, 'diff'],
    [100, 3, 'sum'], [100, 4, 'diff'], [30, 2, 'conj'], [50, 3, 'conj'], [100, 5, 'conj'],
  ];
  for (const [base, d, kind] of mentalNums) {
    if (kind === 'sum') {
      const n = base + d;
      const ans = n * n;
      const promptLatex = `${n}^2`;
      const steps = [
        { text: `عدد ${n} را به صورت مجموع دو عدد ساده می‌نویسیم.`, latex: `(${base} + ${d})^2 = ${base}^2 + 2(${base})(${d}) + ${d}^2` },
        { text: 'مقدارها را با هم جمع می‌کنیم.', latex: `${base * base} + ${2 * base * d} + ${d * d} = ${ans}` },
      ];
      out.push({
        id: `id-p-${num}`,
        topic: 'identities',
        number: num,
        difficulty: 'exam',
        title: 'محاسبه سریع با اتحاد',
        prompt: 'مربع عدد زیر را بدون ضرب مستقیم و با کمک اتحاد به دست آورید.',
        promptLatex,
        steps,
        finalLatex: `${ans}`,
        plainText: makePlainText('محاسبه سریع با اتحاد', 'مربع عدد زیر را با کمک اتحاد به دست آورید.', promptLatex, steps, `${ans}`),
      });
    } else if (kind === 'diff') {
      const n = base - d;
      const ans = n * n;
      const promptLatex = `${n}^2`;
      const steps = [
        { text: `عدد ${n} را به صورت تفاضل می‌نویسیم.`, latex: `(${base} - ${d})^2 = ${base}^2 - 2(${base})(${d}) + ${d}^2` },
        { text: 'حاصل را ساده می‌کنیم.', latex: `${base * base} - ${2 * base * d} + ${d * d} = ${ans}` },
      ];
      out.push({
        id: `id-p-${num}`,
        topic: 'identities',
        number: num,
        difficulty: 'exam',
        title: 'محاسبه سریع با مربع تفاضل',
        prompt: 'مربع عدد زیر را با اتحاد مربع تفاضل حساب کنید.',
        promptLatex,
        steps,
        finalLatex: `${ans}`,
        plainText: makePlainText('محاسبه سریع با مربع تفاضل', 'مربع عدد زیر را با اتحاد مربع تفاضل حساب کنید.', promptLatex, steps, `${ans}`),
      });
    } else {
      const a = base - d;
      const b = base + d;
      const ans = a * b;
      const promptLatex = `${a} \\times ${b}`;
      const steps = [
        { text: 'دو عدد را حول عدد رُند میانی به شکل مزدوج بازنویسی می‌کنیم.', latex: `(${base} - ${d})(${base} + ${d}) = ${base}^2 - ${d}^2` },
        { text: 'تفاضل دو مربع را حساب می‌کنیم.', latex: `${base * base} - ${d * d} = ${ans}` },
      ];
      out.push({
        id: `id-p-${num}`,
        topic: 'identities',
        number: num,
        difficulty: 'exam',
        title: 'ضرب ذهنی با اتحاد مزدوج',
        prompt: 'حاصل‌ضرب زیر را با کمک اتحاد مزدوج سریع محاسبه کنید.',
        promptLatex,
        steps,
        finalLatex: `${ans}`,
        plainText: makePlainText('ضرب ذهنی با اتحاد مزدوج', 'حاصل‌ضرب زیر را با اتحاد مزدوج محاسبه کنید.', promptLatex, steps, `${ans}`),
      });
    }
    num++;
  }

  return out;
}

function generateRadicalProblems(): SolvedProblem[] {
  const out: SolvedProblem[] = [];
  let num = 1;

  // 1) Simplify square roots (25 problems)
  const rads = [
    12, 18, 20, 24, 27, 28, 32, 40, 44, 45, 48, 50, 52, 54,
    63, 72, 75, 80, 96, 98, 108, 125, 147, 162, 200,
  ];
  for (const val of rads) {
    const s = simplifyRadical(val);
    const promptLatex = `\\sqrt{${val}}`;
    const sq = s.outer * s.outer;
    const finalLatex = `${s.outer}\\sqrt{${s.inner}}`;
    const steps = [
      { text: 'عدد زیر رادیکال را به حاصل‌ضرب بزرگ‌ترین مربع کامل و عدد باقی‌مانده تجزیه می‌کنیم.', latex: `${val} = ${sq} \\times ${s.inner}` },
      { text: `جذر مربع کامل (${sq}) را از زیر رادیکال خارج می‌کنیم.`, latex: `\\sqrt{${sq}}\\cdot\\sqrt{${s.inner}} = ${finalLatex}` },
    ];
    out.push({
      id: `rad-p-${num}`,
      topic: 'radicals',
      number: num,
      difficulty: val <= 50 ? 'basic' : 'medium',
      title: 'ساده‌سازی جذر',
      prompt: 'عبارت رادیکالی زیر را تا حد امکان ساده کنید.',
      promptLatex,
      steps,
      finalLatex,
      plainText: makePlainText('ساده‌سازی جذر', 'عبارت رادیکالی زیر را ساده کنید.', promptLatex, steps, finalLatex),
    });
    num++;
  }

  // 2) Cube roots (10 problems)
  const cubeBases = [2, 3, 4, 5, 6, 7, -2, -3, -4, -5];
  for (const base of cubeBases) {
    const cubed = base * base * base;
    const promptLatex = `\\sqrt[3]{${cubed}}`;
    const finalLatex = `${base}`;
    const steps = [
      { text: 'عددی را می‌یابیم که توان سوم آن برابر عدد زیر رادیکال شود.', latex: `(${base})^3 = ${cubed}` },
      { text: 'چون فرجه فرد است، علامت عدد زیر رادیکال حفظ می‌شود.', latex: `\\sqrt[3]{${cubed}} = ${base}` },
    ];
    out.push({
      id: `rad-p-${num}`,
      topic: 'radicals',
      number: num,
      difficulty: 'basic',
      title: 'ریشه‌گیری سوم',
      prompt: 'مقدار ریشه سوم زیر را محاسبه کنید.',
      promptLatex,
      steps,
      finalLatex,
      plainText: makePlainText('ریشه‌گیری سوم', 'مقدار ریشه سوم زیر را محاسبه کنید.', promptLatex, steps, finalLatex),
    });
    num++;
  }

  // 3) Adding/subtracting like radicals (10 problems)
  const sumRadList: Array<[number, number, number]> = [
    [2, 2, 3], [3, 2, 2], [2, 4, 5], [5, 2, 3], [3, 3, 4],
    [2, 5, 2], [3, 5, 2], [5, 3, 2], [2, 6, 4], [7, 2, 3],
  ];
  for (const [k, a, b] of sumRadList) {
    const left = a * a * k;
    const right = b * b * k;
    const ansCoeff = a + b;
    const promptLatex = `\\sqrt{${left}} + \\sqrt{${right}}`;
    const finalLatex = `${ansCoeff}\\sqrt{${k}}`;
    const steps = [
      { text: 'هر رادیکال را جداگانه ساده می‌کنیم تا هم‌نام شوند.', latex: `${a}\\sqrt{${k}} + ${b}\\sqrt{${k}}` },
      { text: 'ضریب‌های رادیکال هم‌نام را جمع می‌کنیم.', latex: `(${a} + ${b})\\sqrt{${k}} = ${finalLatex}` },
    ];
    out.push({
      id: `rad-p-${num}`,
      topic: 'radicals',
      number: num,
      difficulty: 'medium',
      title: 'جمع رادیکال‌ها',
      prompt: 'مجموع دو رادیکال زیر را به ساده‌ترین شکل بنویسید.',
      promptLatex,
      steps,
      finalLatex,
      plainText: makePlainText('جمع رادیکال‌ها', 'مجموع دو رادیکال زیر را ساده کنید.', promptLatex, steps, finalLatex),
    });
    num++;
  }

  // 4) Rationalizing denominators (10 problems -> total 55!)
  const ratPairs: Array<[number, number]> = [
    [6, 2], [9, 3], [10, 5], [14, 7], [12, 3],
    [15, 5], [8, 2], [18, 3], [20, 5], [21, 7],
  ];
  for (const [c, a] of ratPairs) {
    const ratio = c / a;
    const promptLatex = `\\frac{${c}}{\\sqrt{${a}}}`;
    const finalLatex = `${ratio}\\sqrt{${a}}`;
    const steps = [
      { text: 'صورت و مخرج را در رادیکال مخرج ضرب می‌کنیم.', latex: `\\frac{${c}\\sqrt{${a}}}{\\sqrt{${a}}\\cdot\\sqrt{${a}}} = \\frac{${c}\\sqrt{${a}}}{${a}}` },
      { text: 'کسر عددی را ساده می‌کنیم.', latex: finalLatex },
    ];
    out.push({
      id: `rad-p-${num}`,
      topic: 'radicals',
      number: num,
      difficulty: 'exam',
      title: 'گویا کردن مخرج',
      prompt: 'مخرج کسر رادیکالی زیر را گویا و ساده کنید.',
      promptLatex,
      steps,
      finalLatex,
      plainText: makePlainText('گویا کردن مخرج', 'مخرج کسر را گویا کنید.', promptLatex, steps, finalLatex),
    });
    num++;
  }

  return out;
}

function generateFractionProblems(): SolvedProblem[] {
  const out: SolvedProblem[] = [];
  let num = 1;

  // 1) Multiplication (20 problems)
  const mults: Array<[number, number, number, number]> = [
    [2, 3, 3, 4], [3, 5, 10, 9], [4, 7, 7, 8], [5, 6, 3, 10], [2, 9, 3, 4],
    [7, 8, 4, 21], [5, 12, 6, 25], [3, 4, 8, 15], [9, 10, 5, 6], [6, 7, 14, 15],
    [4, 9, 3, 8], [5, 8, 12, 15], [7, 9, 3, 14], [8, 11, 22, 16], [5, 4, 2, 15],
    [3, 7, 21, 12], [9, 14, 7, 18], [4, 5, 15, 16], [6, 11, 22, 9], [10, 13, 26, 25],
  ];
  for (const [n1, d1, n2, d2] of mults) {
    const res = simplifyFraction(n1 * n2, d1 * d2);
    const promptLatex = `\\frac{${n1}}{${d1}} \\times \\frac{${n2}}{${d2}}`;
    const steps = [
      { text: 'صورت‌ها را در هم و مخرج‌ها را در هم ضرب می‌کنیم.', latex: `\\frac{${n1} \\times ${n2}}{${d1} \\times ${d2}} = \\frac{${n1 * n2}}{${d1 * d2}}` },
      { text: res.divisor > 1 ? `صورت و مخرج را بر ${res.divisor} ساده می‌کنیم.` : 'کسر در ساده‌ترین حالت است.', latex: res.latex },
    ];
    out.push({
      id: `fr-p-${num}`,
      topic: 'fractions',
      number: num,
      difficulty: num <= 10 ? 'basic' : 'medium',
      title: 'ضرب اعداد کسری',
      prompt: 'حاصل ضرب دو کسر زیر را به ساده‌ترین شکل بیابید.',
      promptLatex,
      steps,
      finalLatex: res.latex,
      plainText: makePlainText('ضرب اعداد کسری', 'حاصل ضرب دو کسر زیر را ساده کنید.', promptLatex, steps, res.latex),
    });
    num++;
  }

  // 2) Division (20 problems)
  const divs: Array<[number, number, number, number]> = [
    [2, 3, 4, 9], [3, 5, 6, 10], [5, 6, 10, 9], [4, 7, 8, 21], [3, 4, 9, 8],
    [7, 10, 14, 5], [5, 8, 15, 16], [2, 5, 4, 15], [6, 7, 3, 14], [9, 10, 3, 5],
    [4, 9, 2, 3], [8, 15, 4, 5], [7, 12, 7, 4], [5, 9, 10, 3], [11, 12, 22, 6],
    [3, 8, 9, 16], [5, 7, 15, 14], [6, 11, 12, 33], [8, 9, 4, 27], [12, 5, 4, 15],
  ];
  for (const [n1, d1, n2, d2] of divs) {
    const res = simplifyFraction(n1 * d2, d1 * n2);
    const promptLatex = `\\frac{${n1}}{${d1}} \\div \\frac{${n2}}{${d2}}`;
    const steps = [
      { text: 'کسر اول را ثابت نگه داشته و در معکوس کسر دوم ضرب می‌کنیم.', latex: `\\frac{${n1}}{${d1}} \\times \\frac{${d2}}{${n2}}` },
      { text: 'ضرب را انجام داده و کسر نهایی را ساده می‌کنیم.', latex: `\\frac{${n1 * d2}}{${d1 * n2}} = ${res.latex}` },
    ];
    out.push({
      id: `fr-p-${num}`,
      topic: 'fractions',
      number: num,
      difficulty: num <= 30 ? 'basic' : 'medium',
      title: 'تقسیم اعداد کسری',
      prompt: 'حاصل تقسیم کسرها را به ساده‌ترین صورت محاسبه کنید.',
      promptLatex,
      steps,
      finalLatex: res.latex,
      plainText: makePlainText('تقسیم اعداد کسری', 'حاصل تقسیم کسرها را محاسبه کنید.', promptLatex, steps, res.latex),
    });
    num++;
  }

  // 3) Common denominator add/sub (15 problems -> total 55!)
  const addSubs: Array<[number, number, number, number, '+' | '-']> = [
    [1, 2, 1, 3, '+'], [2, 3, 1, 6, '+'], [3, 4, 1, 2, '-'], [5, 6, 1, 3, '-'],
    [1, 4, 2, 5, '+'], [3, 5, 1, 2, '+'], [7, 8, 1, 4, '-'], [5, 9, 1, 3, '+'],
    [4, 5, 1, 2, '-'], [2, 7, 3, 14, '+'], [5, 12, 1, 4, '+'], [7, 10, 2, 5, '-'],
    [3, 8, 1, 6, '+'], [5, 6, 3, 4, '-'], [2, 5, 3, 10, '+'],
  ];
  for (const [n1, d1, n2, d2, op] of addSubs) {
    const rawNum = op === '+' ? n1 * d2 + n2 * d1 : n1 * d2 - n2 * d1;
    const rawDen = d1 * d2;
    const res = simplifyFraction(rawNum, rawDen);
    const promptLatex = `\\frac{${n1}}{${d1}} ${op} \\frac{${n2}}{${d2}}`;
    const steps = [
      { text: 'با مخرج مشترک، دو کسر را هم‌مخرج می‌کنیم.', latex: `\\frac{${n1 * d2}}{${rawDen}} ${op} \\frac{${n2 * d1}}{${rawDen}}` },
      { text: 'صورت‌ها را جمع یا تفریق کرده و ساده می‌کنیم.', latex: `\\frac{${rawNum}}{${rawDen}} = ${res.latex}` },
    ];
    out.push({
      id: `fr-p-${num}`,
      topic: 'fractions',
      number: num,
      difficulty: 'exam',
      title: op === '+' ? 'جمع کسرها' : 'تفریق کسرها',
      prompt: 'با گرفتن مخرج مشترک حاصل عبارت کسری زیر را بیابید.',
      promptLatex,
      steps,
      finalLatex: res.latex,
      plainText: makePlainText(op === '+' ? 'جمع کسرها' : 'تفریق کسرها', 'حاصل عبارت کسری را بیابید.', promptLatex, steps, res.latex),
    });
    num++;
  }

  return out;
}

function generateEquationProblems(): SolvedProblem[] {
  const out: SolvedProblem[] = [];
  let num = 1;

  // 1) Linear equations ax + b = c (25 problems)
  const linParams: Array<[number, number, number]> = [
    [2, 3, 11], [3, -5, 10], [4, 2, 18], [5, -7, 13], [2, 9, 1],
    [3, 4, -5], [6, -12, 18], [4, -8, 12], [7, 5, 26], [5, 10, -15],
    [2, -6, 14], [8, 4, 28], [3, 9, 0], [9, -3, 15], [4, 7, -9],
    [-2, 5, 11], [-3, 4, 13], [-4, 10, 2], [-5, -2, 18], [6, 3, 21],
    [2, 11, 25], [3, -12, 9], [5, 3, 28], [7, -14, 7], [4, 1, 17],
  ];
  for (const [a, b, c] of linParams) {
    const x = (c - b) / a;
    const xStr = formatAsciiNum(x, 2);
    const bStr = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
    const promptLatex = `${a}x ${bStr} = ${c}`;
    const rhs = c - b;
    const steps = [
      { text: 'عدد ثابت را با تغییر علامت به سمت راست منتقل می‌کنیم.', latex: `${a}x = ${c} - (${b}) = ${rhs}` },
      { text: `طرفین را بر ضریب x (${a}) تقسیم می‌کنیم.`, latex: `x = \\frac{${rhs}}{${a}} = ${xStr}` },
    ];
    out.push({
      id: `eq-p-${num}`,
      topic: 'equations',
      number: num,
      difficulty: a > 0 && Number.isInteger(x) ? 'basic' : 'medium',
      title: 'حل معادله درجه اول',
      prompt: 'مقدار x را در معادله خطی زیر پیدا کنید.',
      promptLatex,
      steps,
      finalLatex: `x = ${xStr}`,
      plainText: makePlainText('حل معادله درجه اول', 'مقدار x را در معادله پیدا کنید.', promptLatex, steps, `x = ${xStr}`),
    });
    num++;
  }

  // 2) Quadratic equations factored: (x - r1)(x - r2) = 0  (15 problems)
  const rootsList: Array<[number, number]> = [
    [1, 3], [2, 4], [1, 5], [2, 5], [3, 6],
    [-1, 4], [-2, 3], [-3, 5], [-4, 2], [-5, 1],
    [-1, -4], [-2, -5], [-3, -6], [2, 2], [3, -3],
  ];
  for (const [r1, r2] of rootsList) {
    const s = r1 + r2;
    const p = r1 * r2;
    const bPart = s === 0 ? '' : s > 0 ? ` - ${s === 1 ? '' : s}x` : ` + ${Math.abs(s) === 1 ? '' : Math.abs(s)}x`;
    const cPart = p === 0 ? '' : p > 0 ? ` + ${p}` : ` - ${Math.abs(p)}`;
    const promptLatex = `x^2${bPart}${cPart} = 0`;
    const f1 = r1 === 0 ? 'x' : r1 > 0 ? `(x - ${r1})` : `(x + ${Math.abs(r1)})`;
    const f2 = r2 === 0 ? 'x' : r2 > 0 ? `(x - ${r2})` : `(x + ${Math.abs(r2)})`;
    const finalLatex = r1 === r2 ? `x = ${r1}` : `x = ${r1},\\; x = ${r2}`;
    const steps = [
      { text: 'چندجمله‌ای را به کمک اتحاد تجزیه می‌کنیم.', latex: `${f1}${f2} = 0` },
      { text: 'هر عامل را برابر صفر قرار می‌دهیم.', latex: finalLatex },
    ];
    out.push({
      id: `eq-p-${num}`,
      topic: 'equations',
      number: num,
      difficulty: 'medium',
      title: 'حل معادله درجه دوم',
      prompt: 'ریشه‌های معادله درجه دوم زیر را به دست آورید.',
      promptLatex,
      steps,
      finalLatex,
      plainText: makePlainText('حل معادله درجه دوم', 'ریشه‌های معادله را به دست آورید.', promptLatex, steps, finalLatex),
    });
    num++;
  }

  // 3) Linear inequalities (15 problems -> total 55!)
  const ineqList: Array<[number, number, number, '>' | '<']> = [
    [2, 4, 10, '>'], [3, -3, 9, '>'], [4, 2, 14, '<'], [5, -5, 10, '<'], [2, 6, 2, '>'],
    [-2, 6, 10, '>'], [-3, 9, 0, '<'], [-4, 4, 12, '>'], [-2, -4, 6, '<'], [-5, 10, 0, '>'],
    [3, 5, 14, '<'], [4, -8, 4, '>'], [-3, 6, 15, '<'], [2, -7, 3, '>'], [-6, 12, 0, '<'],
  ];
  for (const [a, b, c, sym] of ineqList) {
    const bStr = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
    const rhs = c - b;
    const bound = rhs / a;
    const boundStr = formatAsciiNum(bound, 2);
    const outSym = a < 0 ? (sym === '>' ? '<' : '>') : sym;
    const promptLatex = `${a}x ${bStr} ${sym} ${c}`;
    const finalLatex = outSym === '>' ? `x > ${boundStr}` : `x < ${boundStr}`;
    const steps = [
      { text: 'عدد ثابت را به سمت راست منتقل می‌کنیم.', latex: `${a}x ${sym} ${rhs}` },
      {
        text: a < 0 ? `طرفین را بر ${a} تقسیم می‌کنیم و چون منفی است جهت نامعادله برعکس می‌شود.` : `طرفین را بر ${a} تقسیم می‌کنیم.`,
        latex: finalLatex,
      },
    ];
    out.push({
      id: `eq-p-${num}`,
      topic: 'equations',
      number: num,
      difficulty: a < 0 ? 'exam' : 'basic',
      title: 'حل نامعادله خطی',
      prompt: 'بازه جواب نامعادله زیر را مشخص کنید.',
      promptLatex,
      steps,
      finalLatex,
      plainText: makePlainText('حل نامعادله خطی', 'بازه جواب نامعادله را مشخص کنید.', promptLatex, steps, finalLatex),
    });
    num++;
  }

  return out;
}

function generateDerivativeProblems(): SolvedProblem[] {
  const out: SolvedProblem[] = [];
  let num = 1;

  // 1) Power rule polynomials (25 problems)
  for (let i = 0; i < 25; i++) {
    const a = (i % 5) + 1;
    const n = (i % 4) + 2;
    const b = ((i * 2) % 7) + 1;
    const c = (i % 6) + 1;
    const sign = i % 2 === 0 ? '+' : '-';
    const promptLatex = `f(x) = ${a === 1 ? '' : a}x^${n} ${sign} ${b === 1 ? '' : b}x + ${c}`;
    const da = a * n;
    const np = n - 1;
    const xPow = np === 1 ? 'x' : `x^${np}`;
    const finalLatex = `f'(x) = ${da}${xPow} ${sign} ${b}`;
    const steps = [
      { text: 'قانون توان را برای جمله اول اعمال می‌کنیم.', latex: `(${a === 1 ? '' : a}x^${n})' = ${da}${xPow}` },
      { text: `مشتق ${sign === '+' ? '' : '-'}${b}x برابر ${sign === '+' ? '' : '-'}${b} و مشتق عدد ثابت (${c}) برابر صفر است.`, latex: finalLatex },
    ];
    out.push({
      id: `der-p-${num}`,
      topic: 'derivatives',
      number: num,
      difficulty: n <= 3 ? 'basic' : 'medium',
      title: 'مشتق چندجمله‌ای',
      prompt: 'مشتق تابع زیر را با قانون توان حساب کنید.',
      promptLatex,
      steps,
      finalLatex,
      plainText: makePlainText('مشتق چندجمله‌ای', 'مشتق تابع زیر را حساب کنید.', promptLatex, steps, finalLatex),
    });
    num++;
  }

  // 2) Slope at a point x0 (15 problems)
  const slopes: Array<[number, number, number]> = [
    [1, 2, 1], [1, 3, 2], [2, -1, 1], [2, 1, 2], [3, -2, 1],
    [1, -4, 3], [2, 3, 0], [1, 1, 4], [3, 1, 2], [2, -5, 3],
    [1, 5, -1], [2, 2, -1], [1, -2, 2], [4, -1, 1], [3, -6, 2],
  ];
  for (const [a, b, x0] of slopes) {
    const bStr = b >= 0 ? `+ ${b === 1 ? '' : b}x` : `- ${Math.abs(b) === 1 ? '' : Math.abs(b)}x`;
    const slope = 2 * a * x0 + b;
    const promptLatex = `f(x) = ${a === 1 ? '' : a}x^2 ${bStr}, \\quad x_0 = ${x0}`;
    const steps = [
      { text: 'مشتق تابع را محاسبه می‌کنیم.', latex: `f'(x) = ${2 * a}x ${b >= 0 ? '+' : '-'} ${Math.abs(b)}` },
      { text: `مقدار x = ${x0} را در مشتق قرار می‌دهیم.`, latex: `f'(${x0}) = ${2 * a}(${x0}) ${b >= 0 ? '+' : '-'} ${Math.abs(b)} = ${slope}` },
    ];
    out.push({
      id: `der-p-${num}`,
      topic: 'derivatives',
      number: num,
      difficulty: 'medium',
      title: 'شیب خط مماس',
      prompt: 'شیب خط مماس بر نمودار تابع را در نقطه داده‌شده بیابید.',
      promptLatex,
      steps,
      finalLatex: `m = ${slope}`,
      plainText: makePlainText('شیب خط مماس', 'شیب خط مماس را در نقطه داده‌شده بیابید.', promptLatex, steps, `m = ${slope}`),
    });
    num++;
  }

  // 3) Chain rule trig & radical (15 problems -> total 55!)
  const chains: Array<{ p: string; u: string; du: string; ans: string }> = [
    { p: '\\sin(2x)', u: '2x', du: '2', ans: '2\\cos(2x)' },
    { p: '\\sin(3x)', u: '3x', du: '3', ans: '3\\cos(3x)' },
    { p: '\\sin(4x)', u: '4x', du: '4', ans: '4\\cos(4x)' },
    { p: '\\cos(2x)', u: '2x', du: '2', ans: '-2\\sin(2x)' },
    { p: '\\cos(3x)', u: '3x', du: '3', ans: '-3\\sin(3x)' },
    { p: '\\cos(5x)', u: '5x', du: '5', ans: '-5\\sin(5x)' },
    { p: '\\sin(2x + 1)', u: '2x + 1', du: '2', ans: '2\\cos(2x + 1)' },
    { p: '\\cos(4x - 1)', u: '4x - 1', du: '4', ans: '-4\\sin(4x - 1)' },
    { p: '\\sqrt{2x + 3}', u: '2x + 3', du: '2', ans: '\\frac{1}{\\sqrt{2x + 3}}' },
    { p: '\\sqrt{4x + 1}', u: '4x + 1', du: '4', ans: '\\frac{2}{\\sqrt{4x + 1}}' },
    { p: '\\sqrt{6x - 5}', u: '6x - 5', du: '6', ans: '\\frac{3}{\\sqrt{6x - 5}}' },
    { p: '\\sqrt{x^2 + 1}', u: 'x^2 + 1', du: '2x', ans: '\\frac{x}{\\sqrt{x^2 + 1}}' },
    { p: '\\sqrt{x^2 + 4}', u: 'x^2 + 4', du: '2x', ans: '\\frac{x}{\\sqrt{x^2 + 4}}' },
    { p: '(2x + 1)^3', u: '2x + 1', du: '2', ans: '6(2x + 1)^2' },
    { p: '(3x - 2)^4', u: '3x - 2', du: '3', ans: '12(3x - 2)^3' },
  ];
  for (const c of chains) {
    const promptLatex = `g(x) = ${c.p}`;
    const steps = [
      { text: 'با قاعده زنجیره‌ای عبارت داخلی را u می‌نامیم.', latex: `u = ${c.u} \\implies u' = ${c.du}` },
      { text: 'مشتق بیرونی را در مشتق داخلی ضرب و ساده می‌کنیم.', latex: `g'(x) = ${c.ans}` },
    ];
    out.push({
      id: `der-p-${num}`,
      topic: 'derivatives',
      number: num,
      difficulty: 'exam',
      title: 'مشتق با قاعده زنجیره‌ای',
      prompt: 'مشتق تابع مرکب زیر را پیدا کنید.',
      promptLatex,
      steps,
      finalLatex: `g'(x) = ${c.ans}`,
      plainText: makePlainText('مشتق با قاعده زنجیره‌ای', 'مشتق تابع مرکب زیر را پیدا کنید.', promptLatex, steps, `g'(x) = ${c.ans}`),
    });
    num++;
  }

  return out;
}

function generateIntegralProblems(): SolvedProblem[] {
  const out: SolvedProblem[] = [];
  let num = 1;

  // 1) Indefinite power rule (20 problems)
  for (let i = 0; i < 20; i++) {
    const n = (i % 4) + 1;
    const k = n + 1;
    const mult = (Math.floor(i / 4) + 1) * k;
    const coeff = mult / k;
    const promptLatex = `\\int ${mult}x^${n}\\,dx`;
    const finalLatex = `${coeff === 1 ? '' : coeff}x^${k} + C`;
    const steps = [
      { text: 'یک واحد به توان x اضافه کرده و بر توان جدید تقسیم می‌کنیم.', latex: `\\frac{${mult}x^${k}}{${k}} + C` },
      { text: 'کسر را ساده کرده و ثابت انتگرال را نگه می‌داریم.', latex: finalLatex },
    ];
    out.push({
      id: `int-p-${num}`,
      topic: 'integrals',
      number: num,
      difficulty: 'basic',
      title: 'انتگرال نامعین توانی',
      prompt: 'حاصل انتگرال نامعین زیر را به دست آورید.',
      promptLatex,
      steps,
      finalLatex,
      plainText: makePlainText('انتگرال نامعین توانی', 'حاصل انتگرال نامعین را بیابید.', promptLatex, steps, finalLatex),
    });
    num++;
  }

  // 2) Definite integrals [0, b] of k*x^n (20 problems)
  const defs: Array<[number, number, number]> = [
    [2, 1, 3], [2, 1, 4], [2, 1, 5], [3, 2, 2], [3, 2, 3],
    [4, 1, 2], [4, 1, 3], [6, 2, 2], [4, 3, 2], [2, 1, 6],
    [6, 1, 2], [6, 1, 3], [9, 2, 2], [8, 3, 1], [8, 3, 2],
    [2, 1, 2], [3, 2, 1], [3, 2, 4], [5, 4, 2], [4, 1, 4],
  ];
  for (const [m, n, b] of defs) {
    const k = n + 1;
    const val = (m / k) * Math.pow(b, k);
    const valStr = formatAsciiNum(val, 2);
    const coeffFrac = simplifyFraction(m, k);
    const promptLatex = `\\int_0^{${b}} ${m}x^${n}\\,dx`;
    const steps = [
      { text: 'پادمشتق عبارت را پیدا می‌کنیم.', latex: `F(x) = ${coeffFrac.num === 1 && coeffFrac.den === 1 ? '' : coeffFrac.latex}x^${k}` },
      { text: `حد بالا (${b}) منهای حد پایین (0) را جایگذاری می‌کنیم.`, latex: `F(${b}) - F(0) = ${valStr} - 0 = ${valStr}` },
    ];
    out.push({
      id: `int-p-${num}`,
      topic: 'integrals',
      number: num,
      difficulty: b <= 2 ? 'basic' : 'medium',
      title: 'انتگرال معین',
      prompt: 'مقدار عددی انتگرال معین زیر را محاسبه کنید.',
      promptLatex,
      steps,
      finalLatex: valStr,
      plainText: makePlainText('انتگرال معین', 'مقدار انتگرال معین را محاسبه کنید.', promptLatex, steps, valStr),
    });
    num++;
  }

  // 3) Mixed trig, linear & substitution (15 problems -> total 55!)
  const mixed: Array<{ p: string; step: string; ans: string }> = [
    { p: '\\int \\sin(x)\\,dx', step: 'پادمشتق سینوس برابر منفی کسینوس است.', ans: '-\\cos(x) + C' },
    { p: '\\int \\cos(x)\\,dx', step: 'پادمشتق کسینوس برابر مثبت سینوس است.', ans: '\\sin(x) + C' },
    { p: '\\int 2\\cos(x)\\,dx', step: 'ضریب ۲ به پشت انتگرال می‌آید.', ans: '2\\sin(x) + C' },
    { p: '\\int 3\\sin(x)\\,dx', step: 'ضریب ۳ در انتگرال سینوس ضرب می‌شود.', ans: '-3\\cos(x) + C' },
    { p: '\\int \\frac{1}{x}\\,dx', step: 'حالت خاص توان منفی یک برابر لگاریتم طبیعی است.', ans: '\\ln|x| + C' },
    { p: '\\int e^x\\,dx', step: 'مشتق و انتگرال تابع نمایی طبیعی برابر خودش است.', ans: 'e^x + C' },
    { p: '\\int 5\\,dx', step: 'انتگرال عدد ثابت برابر همان عدد ضرب در x است.', ans: '5x + C' },
    { p: '\\int (2x + 3)\\,dx', step: 'از هر جمله به‌صورت جداگانه انتگرال می‌گیریم.', ans: 'x^2 + 3x + C' },
    { p: '\\int (3x^2 - 4x)\\,dx', step: 'قانون توان را روی هر دو جمله اعمال می‌کنیم.', ans: 'x^3 - 2x^2 + C' },
    { p: '\\int \\sqrt{x}\\,dx', step: 'ابتدا رادیکال را به توان ۱/۲ تبدیل می‌کنیم.', ans: '\\frac{2}{3}x^{3/2} + C' },
    { p: '\\int_0^1 (2x + 1)\\,dx', step: '[x^2 + x]_0^1 = (1 + 1) - 0', ans: '2' },
    { p: '\\int_1^2 (2x)\\,dx', step: '[x^2]_1^2 = 4 - 1', ans: '3' },
    { p: '\\int_0^2 (3x^2 + 1)\\,dx', step: '[x^3 + x]_0^2 = (8 + 2) - 0', ans: '10' },
    { p: '\\int 2x(x^2 + 1)^2\\,dx', step: 'با تغییر متغیر u = x^2 + 1 داریم du = 2x dx.', ans: '\\frac{(x^2+1)^3}{3} + C' },
    { p: '\\int \\sin(2x)\\,dx', step: 'با تغییر متغیر u = 2x، ضریب ۱/۲ ظاهر می‌شود.', ans: '-\\frac{1}{2}\\cos(2x) + C' },
  ];
  for (const item of mixed) {
    const steps = [
      { text: item.step },
      { text: 'حاصل نهایی به صورت زیر است.', latex: item.ans },
    ];
    out.push({
      id: `int-p-${num}`,
      topic: 'integrals',
      number: num,
      difficulty: 'exam',
      title: 'انتگرال ترکیبی و کاربردی',
      prompt: 'حاصل انتگرال زیر را پیدا کنید.',
      promptLatex: item.p,
      steps,
      finalLatex: item.ans,
      plainText: makePlainText('انتگرال ترکیبی و کاربردی', 'حاصل انتگرال زیر را پیدا کنید.', item.p, steps, item.ans),
    });
    num++;
  }

  return out;
}

export const PROBLEM_BANK: SolvedProblem[] = [
  ...generateIdentityProblems(),
  ...generateRadicalProblems(),
  ...generateFractionProblems(),
  ...generateEquationProblems(),
  ...generateDerivativeProblems(),
  ...generateIntegralProblems(),
];

export function getProblemsByTopic(topic: TopicId): SolvedProblem[] {
  return PROBLEM_BANK.filter((p) => p.topic === topic);
}
