import type { DifficultyLevel, TopicId } from '../utils/mathEngine';

export interface LessonRule {
  title: string;
  latex: string;
  note: string;
}

export interface WorkedExample {
  id: string;
  title: string;
  promptLatex: string;
  steps: Array<{ text: string; latex?: string }>;
  finalLatex: string;
}

export interface ExamTrap {
  title: string;
  wrongLatex: string;
  rightLatex: string;
  explanation: string;
}

export interface TopicCurriculum {
  id: TopicId;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  studyMinutes: number;
  formulaCount: number;
  keyLatex: string;
  rules: LessonRule[];
  examples: WorkedExample[];
  traps: ExamTrap[];
}

export interface QuizQuestion {
  id: string;
  topic: TopicId;
  difficulty: DifficultyLevel;
  prompt: string;
  promptLatex?: string;
  options: Array<{ text?: string; latex?: string }>;
  correctIndex: number;
  solutionSteps: Array<{ text: string; latex?: string }>;
}

export interface FormulaEntry {
  id: string;
  topic: TopicId;
  title: string;
  latex: string;
  description: string;
  keywords: string[];
}

export interface VideoLesson {
  id: string;
  topic: TopicId;
  title: string;
  teacher: string;
  platform: 'آپارات' | 'یوتیوب';
  durationLabel: string;
  description: string;
  highlights: string[];
  url: string;
  embedUrl: string;
}

export const DIFFICULTY_LABELS: Record<DifficultyLevel, string> = {
  basic: 'پایه',
  medium: 'متوسط',
  exam: 'امتحانی',
};

export const TOPICS: TopicCurriculum[] = [
  {
    id: 'identities',
    index: '۰۱',
    title: 'اتحادهای جبری و تجزیه',
    shortTitle: 'اتحادها',
    summary: 'بسط و تجزیه عبارت‌های جبری، مربع دو جمله‌ای، مزدوج، اتحاد جمله مشترک و مکعب دو جمله‌ای با بیش از ۵۵ نمونه سوال حل‌شده.',
    studyMinutes: 25,
    formulaCount: 6,
    keyLatex: '(a+b)^2 = a^2 + 2ab + b^2',
    rules: [
      {
        title: 'مربع مجموع و تفاضل دو جمله‌ای',
        latex: '(a \\pm b)^2 = a^2 \\pm 2ab + b^2',
        note: 'مربع جمله اول، به اضافه یا منهای دو برابر حاصل‌ضرب دو جمله، به اضافه مربع جمله دوم.',
      },
      {
        title: 'اتحاد مزدوج',
        latex: '(a - b)(a + b) = a^2 - b^2',
        note: 'پرکاربردترین اتحاد در رفع ابهام حدهای کسری و گویا کردن مخرج کسرهای رادیکالی.',
      },
      {
        title: 'اتحاد جمله مشترک',
        latex: '(x + a)(x + b) = x^2 + (a + b)x + ab',
        note: 'برای تجزیه سه جمله‌ای‌های درجه دوم زمانی که ضریب ایکس به توان دو برابر ۱ است.',
      },
      {
        title: 'مکعب مجموع و تفاضل',
        latex: '(a \\pm b)^3 = a^3 \\pm 3a^2b + 3ab^2 \\pm b^3',
        note: 'در بسط عبارت‌های درجه سه و محاسبات تقریبی کاربرد مستقیم دارد.',
      },
      {
        title: 'اتحاد چاق و لاغر (مجموع و تفاضل مکعب‌ها)',
        latex: 'a^3 \\pm b^3 = (a \\pm b)(a^2 \\mp ab + b^2)',
        note: 'علامت پرانتز کوچک مشابه اصل عبارت و علامت جمله میانی پرانتز بزرگ معکوس آن است.',
      },
      {
        title: 'مربع سه‌جمله‌ای',
        latex: '(a+b+c)^2 = a^2+b^2+c^2+2(ab+ac+bc)',
        note: 'مجموع مربع‌ها به اضافه دو برابر حاصل‌ضرب‌های دو به دو.',
      },
    ],
    examples: [
      {
        id: 'id-ex-1',
        title: 'بسط و ساده کردن یک عبارت ترکیبی',
        promptLatex: '(2x - 3)^2 - (x - 2)(x + 2)',
        steps: [
          { text: 'ابتدا جمله اول را با اتحاد مربع تفاضل باز می‌کنیم.', latex: '(2x - 3)^2 = 4x^2 - 12x + 9' },
          { text: 'سپس جمله دوم را با اتحاد مزدوج باز می‌کنیم.', latex: '(x - 2)(x + 2) = x^2 - 4' },
          { text: 'علامت منفی را اعمال کرده و جمله‌های متشابه را جمع می‌کنیم.', latex: '4x^2 - 12x + 9 - x^2 + 4' },
        ],
        finalLatex: '3x^2 - 12x + 13',
      },
      {
        id: 'id-ex-2',
        title: 'تجزیه کسر و ساده‌سازی سریع',
        promptLatex: '\\frac{x^3 - 8}{x^2 - 4}',
        steps: [
          { text: 'صورت را با اتحاد چاق و لاغر تجزیه می‌کنیم.', latex: 'x^3 - 8 = (x - 2)(x^2 + 2x + 4)' },
          { text: 'مخرج را با اتحاد مزدوج باز می‌کنیم.', latex: 'x^2 - 4 = (x - 2)(x + 2)' },
          { text: 'عامل مشترک را ساده می‌کنیم.', latex: 'x \\neq 2 \\implies \\frac{(x-2)(x^2+2x+4)}{(x-2)(x+2)}' },
        ],
        finalLatex: '\\frac{x^2 + 2x + 4}{x + 2}',
      },
    ],
    traps: [
      {
        title: 'حذف جمله میانی در مربع دوجمله‌ای',
        wrongLatex: '(x + 3)^2 \\neq x^2 + 9',
        rightLatex: '(x + 3)^2 = x^2 + 6x + 9',
        explanation: 'توان ۲ هرگز روی جمع پخش نمی‌شود؛ جمله 2ab را جا نیندازید.',
      },
      {
        title: 'اشتباه در علامت جمله میانی چاق و لاغر',
        wrongLatex: 'a^3 - b^3 \\neq (a-b)(a^2 - ab + b^2)',
        rightLatex: 'a^3 - b^3 = (a-b)(a^2 + ab + b^2)',
        explanation: 'در اتحاد تفاضل مکعب‌ها، تمام جمله‌های پرانتز بزرگ مثبت هستند.',
      },
    ],
  },
  {
    id: 'radicals',
    index: '۰۲',
    title: 'جذرگیری، ریشه‌گیری و رادیکال',
    shortTitle: 'جذر و ریشه',
    summary: 'ساده‌سازی جذر و ریشه‌های دوم و سوم، خواص رادیکال‌ها، گویا کردن مخرج با مزدوج و تقریب سریع جذر به روش نیوتن.',
    studyMinutes: 30,
    formulaCount: 6,
    keyLatex: '\\sqrt{a^2} = |a|, \\; \\sqrt[3]{a^3} = a',
    rules: [
      {
        title: 'تعریف ریشه زوج و قدرمطلق',
        latex: '\\sqrt{a^2} = |a|, \\qquad \\sqrt[2k]{a^{2k}} = |a|',
        note: 'خروجی رادیکال با فرجه زوج همواره نامنفی است.',
      },
      {
        title: 'ریشه‌گیری با فرجه فرد',
        latex: '\\sqrt[3]{a^3} = a, \\qquad \\sqrt[3]{-8} = -2',
        note: 'برای فرجه‌های فرد (۳، ۵، ...) اعداد منفی هم ریشه حقیقی دارند.',
      },
      {
        title: 'تبدیل رادیکال به توان کسری',
        latex: '\\sqrt[n]{a^m} = a^{m/n}',
        note: 'کلیدی‌ترین ترفند برای مشتق‌گیری و انتگرال‌گیری از توابع رادیکالی.',
      },
      {
        title: 'ضرب و تقسیم رادیکال‌های هم‌فرجه',
        latex: '\\sqrt[n]{a} \\cdot \\sqrt[n]{b} = \\sqrt[n]{ab}',
        note: 'برای فرجه زوج باید هر دو مقدار زیر رادیکال نامنفی باشند.',
      },
      {
        title: 'گویا کردن مخرج دوجمله‌ای',
        latex: '\\frac{c}{\\sqrt{a} + \\sqrt{b}} = \\frac{c(\\sqrt{a} - \\sqrt{b})}{a - b}',
        note: 'ضرب در مزدوج مخرج با کمک اتحاد مزدوج هر دو رادیکال را از بین می‌برد.',
      },
      {
        title: 'الگوریتم جذرگیری نیوتن (هرون)',
        latex: 'x_{n+1} = \\frac{1}{2}\\left(x_n + \\frac{S}{x_n}\\right)',
        note: 'با هر تکرار، تعداد رقم‌های صحیح اعشار تقریباً دو برابر می‌شود.',
      },
    ],
    examples: [
      {
        id: 'rad-ex-1',
        title: 'ساده‌سازی جمع و تفریق رادیکال‌ها',
        promptLatex: '\\sqrt{72} - 2\\sqrt{18} + \\sqrt{50}',
        steps: [
          { text: 'هر عدد را به مربع کامل و باقی‌مانده می‌شکنیم.', latex: '6\\sqrt{2} - 2(3\\sqrt{2}) + 5\\sqrt{2}' },
          { text: 'ضرایب رادیکال هم‌نام را جمع می‌کنیم.', latex: '(6 - 6 + 5)\\sqrt{2}' },
        ],
        finalLatex: '5\\sqrt{2}',
      },
      {
        id: 'rad-ex-2',
        title: 'گویا کردن مخرج کسر دوجمله‌ای',
        promptLatex: '\\frac{6}{\\sqrt{5} - \\sqrt{2}}',
        steps: [
          { text: 'در مزدوج مخرج ضرب می‌کنیم.', latex: '\\frac{6(\\sqrt{5} + \\sqrt{2})}{5 - 2} = \\frac{6(\\sqrt{5} + \\sqrt{2})}{3}' },
          { text: 'عدد ۶ صورت را با عدد ۳ مخرج ساده می‌کنیم.', latex: '2(\\sqrt{5} + \\sqrt{2})' },
        ],
        finalLatex: '2\\sqrt{5} + 2\\sqrt{2}',
      },
    ],
    traps: [
      {
        title: 'پخش کردن رادیکال روی جمع و تفریق',
        wrongLatex: '\\sqrt{a^2 + b^2} \\neq a + b',
        rightLatex: '\\sqrt{9 + 16} = \\sqrt{25} = 5',
        explanation: 'رادیکال هرگز روی جمع یا تفریق پخش نمی‌شود.',
      },
      {
        title: 'فراموش کردن قدرمطلق در فرجه زوج',
        wrongLatex: '\\sqrt{(-4)^2} \\neq -4',
        rightLatex: '\\sqrt{(-4)^2} = |-4| = 4',
        explanation: 'خروجی جذر مربع همیشه نامنفی است.',
      },
    ],
  },
  {
    id: 'fractions',
    index: '۰۳',
    title: 'ضرب و تقسیم اعداد کسری',
    shortTitle: 'کسرها',
    summary: 'ضرب با ساده‌سازی ضربدری، تقسیم به روش معکوس و دور در دور نزدیک در نزدیک، مخرج مشترک و عملیات ترکیبی روی کسرها.',
    studyMinutes: 20,
    formulaCount: 6,
    keyLatex: '\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}',
    rules: [
      {
        title: 'ضرب دو کسر',
        latex: '\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\cdot c}{b \\cdot d}',
        note: 'صورت‌ها در هم و مخرج‌ها در هم ضرب می‌شوند؛ قبل از ضرب می‌توانید ضربدری ساده کنید.',
      },
      {
        title: 'تقسیم دو کسر (معکوس کردن)',
        latex: '\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}',
        note: 'کسر اول ثابت می‌ماند، علامت تقسیم ضرب می‌شود و کسر دوم معکوس می‌گردد.',
      },
      {
        title: 'روش دور در دور، نزدیک در نزدیک',
        latex: '\\frac{\\frac{a}{b}}{\\frac{c}{d}} = \\frac{a \\cdot d}{b \\cdot c}',
        note: 'حاصل‌ضرب دو عدد بیرونی در صورت و دو عدد داخلی در مخرج قرار می‌گیرد.',
      },
      {
        title: 'جمع و تفریق با مخرج مشترک',
        latex: '\\frac{a}{b} \\pm \\frac{c}{d} = \\frac{ad \\pm bc}{bd}',
        note: 'ابتدا کوچک‌ترین مضرب مشترک مخرج‌ها (ک.م.م) را پیدا کنید تا محاسبه کوچک بماند.',
      },
      {
        title: 'تبدیل عدد مخلوط به کسر',
        latex: 'q\\frac{r}{d} = \\frac{q \\cdot d + r}{d}',
        note: 'پیش از ضرب یا تقسیم اعداد مخلوط، آن‌ها را به کسر بزرگ‌تر از واحد تبدیل کنید.',
      },
      {
        title: 'ساده‌سازی با بزرگ‌ترین مقسوم‌علیه مشترک',
        latex: '\\frac{a \\div g}{b \\div g}, \\quad g = \\gcd(a, b)',
        note: 'برای رسیدن به ساده‌ترین شکل، صورت و مخرج را بر ب.م.م تقسیم می‌کنیم.',
      },
    ],
    examples: [
      {
        id: 'fr-ex-1',
        title: 'ضرب کسرها با ساده‌سازی ضربدری',
        promptLatex: '\\frac{6}{15} \\times \\frac{5}{4}',
        steps: [
          { text: 'عدد ۵ با ۱۵ و عدد ۶ با ۴ ساده می‌شوند.', latex: '\\frac{3}{3} \\times \\frac{1}{2}' },
          { text: 'صورت‌ها و مخرج‌ها را ضرب می‌کنیم.', latex: '\\frac{3 \\times 1}{3 \\times 2} = \\frac{1}{2}' },
        ],
        finalLatex: '\\frac{1}{2}',
      },
      {
        id: 'fr-ex-2',
        title: 'تقسیم کسر در کسر',
        promptLatex: '\\frac{4}{9} \\div \\frac{2}{3}',
        steps: [
          { text: 'کسر دوم را معکوس و عمل را ضرب می‌کنیم.', latex: '\\frac{4}{9} \\times \\frac{3}{2}' },
          { text: 'ساده کرده و ضرب می‌کنیم.', latex: '\\frac{12}{18} = \\frac{2}{3}' },
        ],
        finalLatex: '\\frac{2}{3}',
      },
    ],
    traps: [
      {
        title: 'معکوس کردن کسر اول به جای کسر دوم',
        wrongLatex: '\\frac{a}{b} \\div \\frac{c}{d} \\neq \\frac{b}{a} \\times \\frac{c}{d}',
        rightLatex: '\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}',
        explanation: 'همیشه فقط مقسوم‌علیه (کسر دوم) معکوس می‌شود.',
      },
      {
        title: 'جمع مستقیم صورت‌ها و مخرج‌ها',
        wrongLatex: '\\frac{1}{2} + \\frac{1}{3} \\neq \\frac{2}{5}',
        rightLatex: '\\frac{1}{2} + \\frac{1}{3} = \\frac{3+2}{6} = \\frac{5}{6}',
        explanation: 'برای جمع و تفریق کسرها حتماً مخرج‌ها باید مساوی شوند.',
      },
    ],
  },
  {
    id: 'equations',
    index: '۰۴',
    title: 'معادله و نامعادلات',
    shortTitle: 'معادله و نامعادله',
    summary: 'حل معادلات خطی و درجه دوم با تجزیه و دلتا، تعیین علامت، حل نامعادلات و نمایش بازه جواب روی محور اعداد.',
    studyMinutes: 30,
    formulaCount: 6,
    keyLatex: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
    rules: [
      {
        title: 'معادله خطی (درجه اول)',
        latex: 'ax + b = c \\implies x = \\frac{c - b}{a}',
        note: 'معلوم‌ها یک سمت و مجهول‌ها سمت دیگر؛ سپس تقسیم بر ضریب x.',
      },
      {
        title: 'فرمول دلتا برای معادله درجه دوم',
        latex: '\\Delta = b^2 - 4ac, \\qquad x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}',
        note: 'دلتا مثبت: دو ریشه؛ صفر: یک ریشه مضاعف؛ منفی: بدون ریشه حقیقی.',
      },
      {
        title: 'مجموع و ضرب ریشه‌ها (روابط ویت)',
        latex: 'S = x_1 + x_2 = -\\frac{b}{a}, \\qquad P = x_1 x_2 = \\frac{c}{a}',
        note: 'برای چک سریع پاسخ‌ها و ساخت معادله درجه دوم کاربرد فراوان دارد.',
      },
      {
        title: 'قانون طلایی نامعادله',
        latex: 'a < 0 \\implies (ax > b \\iff x < \\frac{b}{a})',
        note: 'ضرب یا تقسیم طرفین نامعادله در یک عدد منفی، جهت علامت را برعکس می‌کند.',
      },
      {
        title: 'نامعادله قدرمطلق',
        latex: '|x| < a \\iff -a < x < a',
        note: 'برای علامت بزرگ‌تر، جواب اجتماع دو بازه بیرونی است.',
      },
      {
        title: 'رأس سهمی',
        latex: 'x_v = -\\frac{b}{2a}, \\qquad y_v = f(x_v)',
        note: 'نقطه ماکزیمم یا مینیمم نمودار درجه دوم در همین مختصات قرار دارد.',
      },
    ],
    examples: [
      {
        id: 'eq-ex-1',
        title: 'حل معادله درجه دوم با دلتا',
        promptLatex: 'x^2 - 5x + 6 = 0',
        steps: [
          { text: 'مقدار دلتا را حساب می‌کنیم.', latex: '\\Delta = (-5)^2 - 4(1)(6) = 25 - 24 = 1' },
          { text: 'ریشه‌ها را از فرمول کلی می‌یابیم.', latex: 'x = \\frac{5 \\pm 1}{2}' },
        ],
        finalLatex: 'x = 2,\\; x = 3',
      },
      {
        id: 'eq-ex-2',
        title: 'حل نامعادله با ضریب منفی',
        promptLatex: '-2x + 6 > 10',
        steps: [
          { text: 'عدد ۶ را به سمت راست می‌بریم.', latex: '-2x > 4' },
          { text: 'بر ۲- تقسیم کرده و جهت را برعکس می‌کنیم.', latex: 'x < -2' },
        ],
        finalLatex: '(-\\infty, -2)',
      },
    ],
    traps: [
      {
        title: 'برعکس نکردن جهت نامعادله با عدد منفی',
        wrongLatex: '-2x > 4 \\not\\Rightarrow x > -2',
        rightLatex: '-2x > 4 \\implies x < -2',
        explanation: 'هرگاه در عدد منفی ضرب یا تقسیم کنید، جهت نامعادله حتماً برعکس می‌شود.',
      },
      {
        title: 'از دست دادن ریشه صفر یا منفی در معادله درجه دو',
        wrongLatex: 'x^2 = 9 \\not\\Rightarrow x = 3',
        rightLatex: 'x^2 = 9 \\implies x = \\pm 3',
        explanation: 'معادله مربع برابر عدد مثبت همیشه دو جواب قرینه دارد.',
      },
    ],
  },
  {
    id: 'derivatives',
    index: '۰۵',
    title: 'مشتق و کاربرد آن',
    shortTitle: 'مشتق',
    summary: 'مفهوم هندسی مشتق به‌عنوان شیب خط مماس، قواعد مشتق‌گیری ضرب و خارج‌قسمت، قاعده زنجیره‌ای و توابع مثلثاتی و رادیکالی.',
    studyMinutes: 40,
    formulaCount: 6,
    keyLatex: "f'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}",
    rules: [
      {
        title: 'تعریف حدی مشتق',
        latex: "f'(x_0) = \\lim_{h \\to 0} \\frac{f(x_0+h) - f(x_0)}{h}",
        note: 'وقتی فاصله دو نقطه (h) به صفر میل کند، خط قاطع به مماس تبدیل می‌شود.',
      },
      {
        title: 'قانون توان',
        latex: '\\frac{d}{dx}(x^n) = n x^{n-1}',
        note: 'برای توان‌های صحیح، منفی و کسری برقرار است.',
      },
      {
        title: 'مشتق حاصل‌ضرب',
        latex: "(u \\cdot v)' = u'v + uv'",
        note: 'مشتق اولی در دومی، به اضافه اولی در مشتق دومی.',
      },
      {
        title: 'مشتق خارج‌قسمت',
        latex: "\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}",
        note: 'به شرط مخالف صفر بودن مخرج.',
      },
      {
        title: 'قاعده زنجیره‌ای',
        latex: "\\big(f(g(x))\\big)' = f'(g(x)) \\cdot g'(x)",
        note: 'مشتق تابع بیرونی ضرب در مشتق تابع درونی.',
      },
      {
        title: 'مشتق رادیکال و مثلثاتی',
        latex: "(\\sqrt{x})' = \\frac{1}{2\\sqrt{x}}, \\quad (\\sin x)' = \\cos x, \\quad (\\cos x)' = -\\sin x",
        note: 'سه فرمول بسیار پرتکرار امتحانی.',
      },
    ],
    examples: [
      {
        id: 'der-ex-1',
        title: 'یافتن معادله خط مماس در یک نقطه',
        promptLatex: 'f(x) = x^2 - 3x + 4, \\quad x_0 = 2',
        steps: [
          { text: 'مقدار تابع را در نقطه تماس حساب می‌کنیم.', latex: 'f(2) = 4 - 6 + 4 = 2' },
          { text: 'شیب خط مماس را با مشتق می‌یابیم.', latex: "f'(x) = 2x - 3 \\implies m = f'(2) = 1" },
          { text: 'در معادله خط قرار می‌دهیم.', latex: 'y - 2 = 1(x - 2)' },
        ],
        finalLatex: 'y = x',
      },
      {
        id: 'der-ex-2',
        title: 'مشتق‌گیری با قاعده زنجیره‌ای',
        promptLatex: 'g(x) = \\sqrt{3x^2 + 1}',
        steps: [
          { text: 'مشتق زیر رادیکال را حساب می‌کنیم.', latex: "u = 3x^2 + 1 \\implies u' = 6x" },
          { text: 'در فرمول مشتق رادیکال قرار می‌دهیم.', latex: "g'(x) = \\frac{6x}{2\\sqrt{3x^2 + 1}}" },
        ],
        finalLatex: "g'(x) = \\frac{3x}{\\sqrt{3x^2 + 1}}",
      },
    ],
    traps: [
      {
        title: 'مشتق ضرب را ضرب مشتق‌ها گرفتن',
        wrongLatex: "(x \\cdot \\sin x)' \\neq 1 \\cdot \\cos x",
        rightLatex: "(x \\cdot \\sin x)' = \\sin x + x\\cos x",
        explanation: 'برای ضرب حتماً از قانون حاصل‌ضرب استفاده کنید.',
      },
      {
        title: 'فراموش کردن مشتق درونی',
        wrongLatex: "(\\sin(2x))' \\neq \\cos(2x)",
        rightLatex: "(\\sin(2x))' = 2\\cos(2x)",
        explanation: 'ضرب در مشتق عبارت داخلی در قاعده زنجیره‌ای الزامی است.',
      },
    ],
  },
  {
    id: 'integrals',
    index: '۰۶',
    title: 'انتگرال و محاسبه سطح',
    shortTitle: 'انتگرال',
    summary: 'پادمشتق و انتگرال نامعین، قوانین پایه، انتگرال معین، قضیه اساسی حسابان، مجموع ریمان و محاسبه مساحت زیر منحنی.',
    studyMinutes: 45,
    formulaCount: 6,
    keyLatex: '\\int_a^b f(x)\\,dx = F(b) - F(a)',
    rules: [
      {
        title: 'قانون توان در انتگرال',
        latex: '\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C \\qquad (n \\neq -1)',
        note: 'یک واحد به توان اضافه می‌شود و بر توان جدید تقسیم می‌گردد.',
      },
      {
        title: 'خطی بودن انتگرال',
        latex: '\\int [\\alpha f(x) + \\beta g(x)]\\,dx = \\alpha \\int f(x)\\,dx + \\beta \\int g(x)\\,dx',
        note: 'ضریب ثابت به پشت انتگرال منتقل می‌شود.',
      },
      {
        title: 'قضیه اساسی حسابان',
        latex: '\\int_a^b f(x)\\,dx = F(b) - F(a)',
        note: 'پادمشتق در کران بالا منهای پادمشتق در کران پایین.',
      },
      {
        title: 'انتگرال سینوس و کسینوس',
        latex: '\\int \\sin(x)\\,dx = -\\cos(x) + C, \\qquad \\int \\cos(x)\\,dx = \\sin(x) + C',
        note: 'به علامت منفی انتگرال سینوس دقت کنید.',
      },
      {
        title: 'انتگرال معکوس و نمایی',
        latex: '\\int \\frac{1}{x}\\,dx = \\ln|x| + C, \\qquad \\int e^x\\,dx = e^x + C',
        note: 'حالت خاص توان منفی یک برابر لگاریتم طبیعی است.',
      },
      {
        title: 'تغییر متغیر',
        latex: "\\int f(g(x))g'(x)\\,dx = \\int f(u)\\,du",
        note: 'هرگاه مشتق بخشی از عبارت بیرون آن باشد، آن را u بنامید.',
      },
    ],
    examples: [
      {
        id: 'int-ex-1',
        title: 'محاسبه انتگرال معین یک چندجمله‌ای',
        promptLatex: '\\int_0^3 (x^2 + 1)\\,dx',
        steps: [
          { text: 'پادمشتق تابع را می‌نویسیم.', latex: 'F(x) = \\frac{x^3}{3} + x' },
          { text: 'حد بالا و پایین را جایگذاری می‌کنیم.', latex: '\\left(\\frac{27}{3} + 3\\right) - 0 = 12' },
        ],
        finalLatex: '12',
      },
      {
        id: 'int-ex-2',
        title: 'انتگرال تابع رادیکالی',
        promptLatex: '\\int \\sqrt{x}\\,dx',
        steps: [
          { text: 'رادیکال را به توان کسری تبدیل می‌کنیم.', latex: '\\int x^{1/2}\\,dx' },
          { text: 'قانون توان را اعمال می‌کنیم.', latex: '\\frac{2}{3}x^{3/2} + C' },
        ],
        finalLatex: '\\frac{2}{3}x^{3/2} + C',
      },
    ],
    traps: [
      {
        title: 'فراموش کردن ثابت C',
        wrongLatex: '\\int 2x\\,dx \\neq x^2',
        rightLatex: '\\int 2x\\,dx = x^2 + C',
        explanation: 'در انتگرال نامعین ثابت C همیشه باید نوشته شود.',
      },
      {
        title: 'اشتباه در علامت انتگرال سینوس',
        wrongLatex: '\\int \\sin x\\,dx \\neq \\cos x + C',
        rightLatex: '\\int \\sin x\\,dx = -\\cos x + C',
        explanation: 'مشتق منفی کسینوس برابر مثبت سینوس است.',
      },
    ],
  },
];

export const VIDEO_LESSONS: VideoLesson[] = [
  // --- Identities (اتحادها) ---
  {
    id: 'vid-id-karami-mozdavaj',
    topic: 'identities',
    title: 'ریاضی صفر: آموزش کامل اتحاد مزدوج و کاربرد آن',
    teacher: 'دکتر معین کرمی',
    platform: 'آپارات',
    durationLabel: '۸۰ دقیقه · پخش مستقیم',
    description: 'آموزش پایه‌ای و کامل اتحاد مزدوج با حل مثال‌های متنوع و آماده کردن ذهن برای تجزیه، گویا کردن مخرج و محاسبات سریع.',
    highlights: ['فرمول و تشخیص سریع مزدوج', 'کاربرد در ساده‌سازی کسرها', 'مثال‌های پرتکرار امتحانی'],
    url: 'https://www.aparat.com/v/aoqkzwp',
    embedUrl: 'https://www.aparat.com/video/video/embed/videohash/aoqkzwp/vt/frame',
  },
  {
    id: 'vid-id-heydari',
    topic: 'identities',
    title: 'تست اتحاد و عبارت‌های جبری ریاضی دهم',
    teacher: 'استاد آریان حیدری',
    platform: 'آپارات',
    durationLabel: '۷ دقیقه · پخش مستقیم',
    description: 'حل تستی و سریع عبارت‌های جبری و اتحادها با تکنیک‌های کاربردی کلاسینو و استاد آریان حیدری.',
    highlights: ['تکنیک‌های تشخیص سریع اتحاد', 'حل تست به روش کوتاه', 'نکات کلیدی کنکور و امتحان'],
    url: 'https://www.aparat.com/v/fky11k2',
    embedUrl: 'https://www.aparat.com/video/video/embed/videohash/fky11k2/vt/frame',
  },
  {
    id: 'vid-id-karami-moshtarak',
    topic: 'identities',
    title: 'ریاضی صفر: آموزش مبحث اتحاد جمله مشترک',
    teacher: 'دکتر معین کرمی',
    platform: 'آپارات',
    durationLabel: '۲۱ دقیقه · پخش مستقیم',
    description: 'آموزش روان اتحاد جمله مشترک و نحوه تجزیه سه‌جمله‌ای‌های درجه دوم برای آمادگی ورود به معادلات.',
    highlights: ['قانون اتحاد جمله مشترک', 'تجزیه سه‌جمله‌ای‌های جبری', 'حل تمرین قدم‌به‌قدم'],
    url: 'https://www.aparat.com/v/hxlt98w',
    embedUrl: 'https://www.aparat.com/video/video/embed/videohash/hxlt98w/vt/frame',
  },
  {
    id: 'vid-id-yt-tvriazi',
    topic: 'identities',
    title: 'معرفی کامل اتحادهای جبری و ساده‌سازی عبارت‌ها',
    teacher: 'Tv Riazi',
    platform: 'یوتیوب',
    durationLabel: 'آموزش ویدیویی · یوتیوب',
    description: 'آشنایی کامل و منظم با تمام اتحادهای جبری پرکاربرد و روش درست استفاده از آن‌ها در حل مسائل.',
    highlights: ['مربع مجموع و تفاضل', 'مزدوج و جمله مشترک', 'مثال‌های ساده تا امتحانی'],
    url: 'https://www.youtube.com/watch?v=FD6HDbJETM0',
    embedUrl: 'https://www.youtube-nocookie.com/embed/FD6HDbJETM0',
  },

  // --- Radicals (جذرگیری و ریشه‌گیری) ---
  {
    id: 'vid-rad-karami',
    topic: 'radicals',
    title: 'ریاضی صفر: تدریس توان، جذرگیری و رادیکال‌ها',
    teacher: 'دکتر معین کرمی',
    platform: 'آپارات',
    durationLabel: '۳۰ دقیقه · پخش مستقیم',
    description: 'آموزش گام‌به‌گام قوانین توان، ریشه‌گیری با فرجه زوج و فرد، ساده‌سازی رادیکال و گویا کردن مخرج کسر.',
    highlights: ['تفکیک فرجه زوج و فرد', 'تبدیل رادیکال به توان کسری', 'گویا کردن مخرج کسر'],
    url: 'https://www.aparat.com/v/knkz986',
    embedUrl: 'https://www.aparat.com/video/video/embed/videohash/knkz986/vt/frame',
  },
  {
    id: 'vid-rad-yt-zavaraghi',
    topic: 'radicals',
    title: 'عبارت‌های جبری: توان و رادیکال (جلسه اول)',
    teacher: 'استاد سعید زوارقی',
    platform: 'یوتیوب',
    durationLabel: 'آموزش ویدیویی · یوتیوب',
    description: 'تدریس مفهومی قوانین توان و رادیکال ویژه دانش‌آموزان و دانشجویان پیش‌دانشگاهی با حل مثال‌های استاندارد.',
    highlights: ['مرور خواص پایه توان', 'عملیات روی رادیکال‌ها', 'آمادگی برای حسابان و مشتق'],
    url: 'https://www.youtube.com/watch?v=fcRdql0kwag',
    embedUrl: 'https://www.youtube-nocookie.com/embed/fcRdql0kwag',
  },
  {
    id: 'vid-rad-yt-peymani',
    topic: 'radicals',
    title: 'تدریس کامل فصل توان و رادیکال (مرور شب امتحان)',
    teacher: 'محمد پیمانی',
    platform: 'یوتیوب',
    durationLabel: 'آموزش ویدیویی · یوتیوب',
    description: 'جمع‌بندی جامع تمام قواعد توان، جذرگیری، هم‌فرجه کردن و حل سوالات امتحانی پر تکرار.',
    highlights: ['جمع و تفریق رادیکال‌ها', 'ضرب و تقسیم هم‌فرجه', 'نکات شب امتحان'],
    url: 'https://www.youtube.com/watch?v=h1SUbB5m4p8',
    embedUrl: 'https://www.youtube-nocookie.com/embed/h1SUbB5m4p8',
  },

  // --- Fractions (ضرب و تقسیم اعداد کسری) ---
  {
    id: 'vid-fr-aparat-1',
    topic: 'fractions',
    title: 'آموزش ضرب و تقسیم اعداد کسری با مثال',
    teacher: 'تحصیلکده (آپارات)',
    platform: 'آپارات',
    durationLabel: '۷ دقیقه · پخش مستقیم',
    description: 'آموزش سریع و بدون پیچیدگی ضرب صورت در صورت و مخرج در مخرج، ساده‌سازی ضربدری و تقسیم کسرها.',
    highlights: ['ضرب مستقیم و ضربدری', 'معکوس کردن در تقسیم', 'ساده‌سازی نهایی کسر'],
    url: 'https://www.aparat.com/v/b18t132',
    embedUrl: 'https://www.aparat.com/video/video/embed/videohash/b18t132/vt/frame',
  },
  {
    id: 'vid-fr-aparat-2',
    topic: 'fractions',
    title: 'آموزش کامل ضرب و تقسیم کسرها به زبان ساده',
    teacher: 'آپارات آموزشی',
    platform: 'آپارات',
    durationLabel: '۸ دقیقه · پخش مستقیم',
    description: 'مرور دقیق نکات ضرب و تقسیم اعداد کسری با حل قدم‌به‌قدم چندین مثال کاربردی.',
    highlights: ['نکات مهم ساده‌سازی', 'روش دور در دور نزدیک در نزدیک', 'رفع اشتباهات رایج'],
    url: 'https://www.aparat.com/v/t248f98',
    embedUrl: 'https://www.aparat.com/video/video/embed/videohash/t248f98/vt/frame',
  },
  {
    id: 'vid-fr-yt-ezat',
    topic: 'fractions',
    title: 'جمع، تفریق، ضرب و تقسیم اعداد کسری و مخلوط در ۴ دقیقه',
    teacher: 'Ezat Academy',
    platform: 'یوتیوب',
    durationLabel: '۴ دقیقه · یوتیوب',
    description: 'مرور فشرده و کاملاً کاربردی هر چهار عمل اصلی روی کسرها و اعداد مخلوط در کمترین زمان.',
    highlights: ['مخرج مشترک سریع', 'ضرب و تقسیم کسرها', 'تبدیل عدد مخلوط به کسر'],
    url: 'https://www.youtube.com/watch?v=G-oRfWnNOiw',
    embedUrl: 'https://www.youtube-nocookie.com/embed/G-oRfWnNOiw',
  },

  // --- Equations (معادله و نامعادلات) ---
  {
    id: 'vid-eq-aparat-asadi',
    topic: 'equations',
    title: 'شب امتحان: معادله درجه ۲، نامعادله و سهمی',
    teacher: 'اسدی (آپارات)',
    platform: 'آپارات',
    durationLabel: '۳۱ دقیقه · پخش مستقیم',
    description: 'بررسی کامل معادله درجه دوم با دلتا، رسم سهمی، تعیین علامت و حل نامعادلات با مثال‌های امتحانی.',
    highlights: ['حل با تجزیه و دلتا', 'نمودار سهمی و رأس آن', 'نامعادله و تعیین علامت'],
    url: 'https://www.aparat.com/v/uva9jy7',
    embedUrl: 'https://www.aparat.com/video/video/embed/videohash/uva9jy7/vt/frame',
  },
  {
    id: 'vid-eq-yt-ahmadvand',
    topic: 'equations',
    title: 'همه روش‌های حل معادله درجه دوم در ۵ دقیقه',
    teacher: 'استاد مصطفی احمدوند (میخکوب)',
    platform: 'یوتیوب',
    durationLabel: '۵ دقیقه · یوتیوب',
    description: 'جمع‌بندی سریع تمام تکنیک‌های حل معادله درجه دوم از تجزیه و ریشه‌گیری تا فرمول کلی دلتا.',
    highlights: ['ریشه‌گیری و فاکتورگیری', 'فرمول کلی دلتا', 'مناسب مرور قبل امتحان'],
    url: 'https://www.youtube.com/watch?v=6yIjtYnluGM',
    embedUrl: 'https://www.youtube-nocookie.com/embed/6yIjtYnluGM',
  },

  // --- Derivatives (مشتق) ---
  {
    id: 'vid-der-karami',
    topic: 'derivatives',
    title: 'آموزش جامع مشتق و کاربرد مشتق',
    teacher: 'دکتر معین کرمی',
    platform: 'آپارات',
    durationLabel: 'کلاس کامل · پخش مستقیم',
    description: 'تدریس جامع و تشریحی مبحث مشتق و کاربرد آن ویژه امتحان نهایی و آمادگی ورود به دانشگاه با بیان روان استاد معین کرمی.',
    highlights: ['قواعد کامل مشتق‌گیری', 'مشتق ضرب، تقسیم و زنجیره‌ای', 'کاربرد مشتق و نقاط بحرانی'],
    url: 'https://www.aparat.com/v/yjudd30',
    embedUrl: 'https://www.aparat.com/video/video/embed/videohash/yjudd30/vt/frame',
  },
  {
    id: 'vid-der-yt-zavaraghi',
    topic: 'derivatives',
    title: 'تعریف هندسی مشتق | آموزش مفهومی + حل مثال (جلسه ۱)',
    teacher: 'استاد سعید زوارقی',
    platform: 'یوتیوب',
    durationLabel: 'آموزش دانشگاهی · یوتیوب',
    description: 'درک دقیق و مفهومی شیب خط مماس و تعریف حدی مشتق برای ریاضی پیش‌دانشگاهی و ریاضی عمومی ۱.',
    highlights: ['معنای هندسی شیب مماس', 'تعریف حدی مشتق', 'حل مثال‌های مفهومی'],
    url: 'https://www.youtube.com/watch?v=7B0QVASQcyc',
    embedUrl: 'https://www.youtube-nocookie.com/embed/7B0QVASQcyc',
  },

  // --- Integrals (انتگرال) ---
  {
    id: 'vid-int-yousefi',
    topic: 'integrals',
    title: 'آموزش انتگرال به زبان بسیار ساده',
    teacher: 'دکتر علی یوسفی (کانون نخبگان شریف)',
    platform: 'آپارات',
    durationLabel: '۱۸ دقیقه · پخش مستقیم',
    description: 'شروع بی‌دردسر انتگرال‌گیری از صفر با بیانی بسیار ساده، شفاف و پر از مثال‌های قابل لمس.',
    highlights: ['مفهوم پادمشتق و مساحت', 'فرمول‌های پایه انتگرال', 'حل مثال‌های ساده تا متوسط'],
    url: 'https://www.aparat.com/v/t42dp20',
    embedUrl: 'https://www.aparat.com/video/video/embed/videohash/t42dp20/vt/frame',
  },
  {
    id: 'vid-int-mathman',
    topic: 'integrals',
    title: 'آموزش انتگرال به زبان ساده (قسمت اول)',
    teacher: 'MathMan (آپارات)',
    platform: 'آپارات',
    durationLabel: '۳۰ دقیقه · پخش مستقیم',
    description: 'درسنامه خط‌به‌خط انتگرال نامعین و معین همراه با تمرین‌های امتحانی حل‌شده.',
    highlights: ['قوانین اصلی انتگرال نامعین', 'محاسبه انتگرال معین', 'نکات کلیدی امتحان ترم'],
    url: 'https://www.aparat.com/v/t16pg7t',
    embedUrl: 'https://www.aparat.com/video/video/embed/videohash/t16pg7t/vt/frame',
  },
  {
    id: 'vid-int-yt-zavaraghi-1',
    topic: 'integrals',
    title: 'انتگرال چیست؟ | آموزش مفهوم انتگرال از صفر + حل مثال',
    teacher: 'استاد سعید زوارقی',
    platform: 'یوتیوب',
    durationLabel: 'جلسه ۱ · یوتیوب',
    description: 'آموزش مفهومی انتگرال از صفر در مجموعه ریاضی عمومی ۱ به زبان ساده و کاملاً ساختاریافته.',
    highlights: ['مفهوم شهودی و هندسی انتگرال', 'ارتباط مشتق و انتگرال', 'حل مثال‌های پایه‌ای'],
    url: 'https://www.youtube.com/watch?v=K8r-gT8sumE',
    embedUrl: 'https://www.youtube-nocookie.com/embed/K8r-gT8sumE',
  },
  {
    id: 'vid-int-yt-zavaraghi-2',
    topic: 'integrals',
    title: 'حل مثال انتگرال | آموزش گام‌به‌گام از پایه (جلسه ۲)',
    teacher: 'استاد سعید زوارقی',
    platform: 'یوتیوب',
    durationLabel: 'جلسه ۲ · یوتیوب',
    description: 'تکمیل یادگیری جلسه اول با حل گام‌به‌گام چند نمونه سوال امتحانی و پرتکرار انتگرال.',
    highlights: ['تمرین‌های پایه تا متوسط', 'ساده‌سازی قبل از انتگرال‌گیری', 'بررسی اشتباهات متداول'],
    url: 'https://www.youtube.com/watch?v=Q5xQxZ-llPM',
    embedUrl: 'https://www.youtube-nocookie.com/embed/Q5xQxZ-llPM',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // Identities (5)
  {
    id: 'q-id-1',
    topic: 'identities',
    difficulty: 'basic',
    prompt: 'حاصل عبارت زیر پس از بسط کدام گزینه است؟',
    promptLatex: '(3x - 2)^2',
    options: [
      { latex: '9x^2 - 4' },
      { latex: '9x^2 - 6x + 4' },
      { latex: '9x^2 - 12x + 4' },
      { latex: '9x^2 + 12x + 4' },
    ],
    correctIndex: 2,
    solutionSteps: [
      { text: 'از اتحاد مربع تفاضل استفاده می‌کنیم.', latex: '(a-b)^2 = a^2 - 2ab + b^2' },
      { text: 'مقدارها را جایگذاری می‌کنیم.', latex: '9x^2 - 12x + 4' },
    ],
  },
  {
    id: 'q-id-2',
    topic: 'identities',
    difficulty: 'basic',
    prompt: 'کدام گزینه برابر حاصل‌ضرب زیر است؟',
    promptLatex: '(2\\sqrt{3} - 1)(2\\sqrt{3} + 1)',
    options: [{ latex: '11' }, { latex: '5' }, { latex: '13' }, { latex: '12 - 2\\sqrt{3}' }],
    correctIndex: 0,
    solutionSteps: [
      { text: 'با اتحاد مزدوج:', latex: '(2\\sqrt{3})^2 - 1^2 = 12 - 1 = 11' },
    ],
  },
  {
    id: 'q-id-3',
    topic: 'identities',
    difficulty: 'medium',
    prompt: 'اگر داشته باشیم:',
    promptLatex: 'x + \\frac{1}{x} = 4 \\implies x^2 + \\frac{1}{x^2} = \\,?',
    options: [{ latex: '16' }, { latex: '14' }, { latex: '12' }, { latex: '18' }],
    correctIndex: 1,
    solutionSteps: [
      { text: 'طرفین را به توان دو می‌رسانیم.', latex: 'x^2 + 2 + \\frac{1}{x^2} = 16 \\implies 14' },
    ],
  },
  {
    id: 'q-id-4',
    topic: 'identities',
    difficulty: 'medium',
    prompt: 'حاصل ساده‌شده کسر زیر کدام است؟',
    promptLatex: '\\frac{x^3 + 27}{x + 3}',
    options: [
      { latex: 'x^2 + 3x + 9' },
      { latex: 'x^2 - 3x + 9' },
      { latex: 'x^2 - 9' },
      { latex: 'x^2 + 9' },
    ],
    correctIndex: 1,
    solutionSteps: [
      { text: 'با اتحاد چاق و لاغر:', latex: '(x+3)(x^2 - 3x + 9)/(x+3) = x^2 - 3x + 9' },
    ],
  },
  {
    id: 'q-id-5',
    topic: 'identities',
    difficulty: 'exam',
    prompt: 'کدام گزینه تجزیه صحیح عبارت زیر است؟',
    promptLatex: 'x^2 - 5x - 14',
    options: [
      { latex: '(x - 7)(x + 2)' },
      { latex: '(x + 7)(x - 2)' },
      { latex: '(x - 7)(x - 2)' },
      { latex: '(x - 14)(x + 1)' },
    ],
    correctIndex: 0,
    solutionSteps: [
      { text: 'دو عدد با جمع ۵- و ضرب ۱۴- عبارتند از ۷- و ۲+.', latex: '(x - 7)(x + 2)' },
    ],
  },

  // Radicals (5)
  {
    id: 'q-rad-1',
    topic: 'radicals',
    difficulty: 'basic',
    prompt: 'شکل ساده‌شده عبارت زیر کدام است؟',
    promptLatex: '\\sqrt{50} + \\sqrt{18}',
    options: [{ latex: '\\sqrt{68}' }, { latex: '8\\sqrt{2}' }, { latex: '6\\sqrt{2}' }, { latex: '4\\sqrt{2}' }],
    correctIndex: 1,
    solutionSteps: [
      { text: 'هر رادیکال را جدا ساده می‌کنیم.', latex: '5\\sqrt{2} + 3\\sqrt{2} = 8\\sqrt{2}' },
    ],
  },
  {
    id: 'q-rad-2',
    topic: 'radicals',
    difficulty: 'basic',
    prompt: 'مقدار ریشه سوم زیر کدام است؟',
    promptLatex: '\\sqrt[3]{-27}',
    options: [{ latex: '3' }, { latex: '-3' }, { latex: '-9' }, { latex: '\\text{تعریف نشده}' }],
    correctIndex: 1,
    solutionSteps: [
      { text: 'چون فرجه فرد است عدد منفی ریشه دارد:', latex: '(-3)^3 = -27' },
    ],
  },
  {
    id: 'q-rad-3',
    topic: 'radicals',
    difficulty: 'medium',
    prompt: 'برای عدد منفی x، حاصل عبارت زیر کدام است؟',
    promptLatex: '\\sqrt{x^2} - x \\qquad (x < 0)',
    options: [{ latex: '0' }, { latex: '2x' }, { latex: '-2x' }, { latex: '|x|' }],
    correctIndex: 2,
    solutionSteps: [
      { text: 'برای x منفی، قدرمطلق برابر x- است.', latex: '|x| - x = -x - x = -2x' },
    ],
  },
  {
    id: 'q-rad-4',
    topic: 'radicals',
    difficulty: 'medium',
    prompt: 'حاصل گویاشده کسر زیر کدام است؟',
    promptLatex: '\\frac{4}{\\sqrt{7} - \\sqrt{3}}',
    options: [
      { latex: '\\sqrt{7} - \\sqrt{3}' },
      { latex: '\\sqrt{7} + \\sqrt{3}' },
      { latex: '4(\\sqrt{7} + \\sqrt{3})' },
      { latex: '\\frac{\\sqrt{7} + \\sqrt{3}}{4}' },
    ],
    correctIndex: 1,
    solutionSteps: [
      { text: 'در مزدوج مخرج ضرب می‌کنیم.', latex: '\\frac{4(\\sqrt{7}+\\sqrt{3})}{7-3} = \\sqrt{7}+\\sqrt{3}' },
    ],
  },
  {
    id: 'q-rad-5',
    topic: 'radicals',
    difficulty: 'exam',
    prompt: 'در الگوریتم نیوتن برای جذر ۲۵ با حدس اولیه ۲، حدس بعدی چیست؟',
    promptLatex: 'x_1 = \\frac{1}{2}\\left(2 + \\frac{25}{2}\\right)',
    options: [{ latex: '5.5' }, { latex: '7.25' }, { latex: '6.5' }, { latex: '4.75' }],
    correctIndex: 1,
    solutionSteps: [
      { text: 'محاسبه میانگین:', latex: '0.5 \\times 14.5 = 7.25' },
    ],
  },

  // Fractions (5)
  {
    id: 'q-fr-1',
    topic: 'fractions',
    difficulty: 'basic',
    prompt: 'حاصل ضرب دو کسر زیر به ساده‌ترین شکل کدام است؟',
    promptLatex: '\\frac{3}{5} \\times \\frac{10}{9}',
    options: [{ latex: '\\frac{2}{3}' }, { latex: '\\frac{3}{2}' }, { latex: '\\frac{13}{14}' }, { latex: '\\frac{1}{3}' }],
    correctIndex: 0,
    solutionSteps: [
      { text: 'ساده‌سازی ضربدری انجام می‌دهیم.', latex: '\\frac{30}{45} = \\frac{2}{3}' },
    ],
  },
  {
    id: 'q-fr-2',
    topic: 'fractions',
    difficulty: 'basic',
    prompt: 'حاصل تقسیم زیر برابر است با:',
    promptLatex: '\\frac{2}{3} \\div \\frac{4}{9}',
    options: [{ latex: '\\frac{8}{27}' }, { latex: '\\frac{3}{2}' }, { latex: '\\frac{2}{3}' }, { latex: '\\frac{6}{12}' }],
    correctIndex: 1,
    solutionSteps: [
      { text: 'کسر دوم را معکوس می‌کنیم.', latex: '\\frac{2}{3} \\times \\frac{9}{4} = \\frac{18}{12} = \\frac{3}{2}' },
    ],
  },
  {
    id: 'q-fr-3',
    topic: 'fractions',
    difficulty: 'medium',
    prompt: 'مقدار جمع کسرهای زیر کدام است؟',
    promptLatex: '\\frac{1}{2} + \\frac{1}{3}',
    options: [{ latex: '\\frac{2}{5}' }, { latex: '\\frac{5}{6}' }, { latex: '\\frac{1}{6}' }, { latex: '\\frac{3}{5}' }],
    correctIndex: 1,
    solutionSteps: [
      { text: 'مخرج مشترک برابر ۶ است.', latex: '\\frac{3+2}{6} = \\frac{5}{6}' },
    ],
  },
  {
    id: 'q-fr-4',
    topic: 'fractions',
    difficulty: 'medium',
    prompt: 'حاصل عبارت کسری مرکب زیر کدام است؟',
    promptLatex: '\\frac{\\frac{3}{4}}{\\frac{9}{8}}',
    options: [{ latex: '\\frac{2}{3}' }, { latex: '\\frac{3}{2}' }, { latex: '\\frac{27}{32}' }, { latex: '\\frac{1}{3}' }],
    correctIndex: 0,
    solutionSteps: [
      { text: 'روش دور در دور، نزدیک در نزدیک:', latex: '\\frac{3 \\times 8}{4 \\times 9} = \\frac{24}{36} = \\frac{2}{3}' },
    ],
  },
  {
    id: 'q-fr-5',
    topic: 'fractions',
    difficulty: 'exam',
    prompt: 'حاصل عبارت ترکیبی زیر چیست؟',
    promptLatex: '\\left(\\frac{5}{6} - \\frac{1}{3}\\right) \\div \\frac{1}{4}',
    options: [{ latex: '\\frac{1}{2}' }, { latex: '2' }, { latex: '\\frac{1}{8}' }, { latex: '4' }],
    correctIndex: 1,
    solutionSteps: [
      { text: 'ابتدا داخل پرانتز:', latex: '\\frac{5-2}{6} = \\frac{1}{2}' },
      { text: 'سپس تقسیم بر ۱/۴:', latex: '\\frac{1}{2} \\times 4 = 2' },
    ],
  },

  // Equations & Inequalities (5)
  {
    id: 'q-eq-1',
    topic: 'equations',
    difficulty: 'basic',
    prompt: 'جواب معادله خطی زیر کدام است؟',
    promptLatex: '3x - 5 = 10',
    options: [{ latex: 'x = 5' }, { latex: 'x = 3' }, { latex: 'x = \\frac{5}{3}' }, { latex: 'x = 15' }],
    correctIndex: 0,
    solutionSteps: [
      { text: 'عدد ۵ به سمت راست می‌رود.', latex: '3x = 15 \\implies x = 5' },
    ],
  },
  {
    id: 'q-eq-2',
    topic: 'equations',
    difficulty: 'basic',
    prompt: 'کدام گزینه جواب نامعادله زیر است؟',
    promptLatex: '2x + 4 > 10',
    options: [{ latex: 'x > 3' }, { latex: 'x < 3' }, { latex: 'x > 7' }, { latex: 'x > 2' }],
    correctIndex: 0,
    solutionSteps: [
      { text: 'معلوم‌ها یک سمت:', latex: '2x > 6 \\implies x > 3' },
    ],
  },
  {
    id: 'q-eq-3',
    topic: 'equations',
    difficulty: 'medium',
    prompt: 'بازه جواب نامعادله زیر چیست؟',
    promptLatex: '-3x + 6 > 12',
    options: [{ latex: 'x > -2' }, { latex: 'x < -2' }, { latex: 'x < 2' }, { latex: 'x > 2' }],
    correctIndex: 1,
    solutionSteps: [
      { text: 'پس از تقسیم بر عدد منفی جهت برعکس می‌شود.', latex: '-3x > 6 \\implies x < -2' },
    ],
  },
  {
    id: 'q-eq-4',
    topic: 'equations',
    difficulty: 'medium',
    prompt: 'ریشه‌های معادله درجه دوم زیر کدامند؟',
    promptLatex: 'x^2 - 7x + 12 = 0',
    options: [
      { latex: 'x = 3,\\; 4' },
      { latex: 'x = -3,\\; -4' },
      { latex: 'x = 2,\\; 6' },
      { latex: 'x = 1,\\; 12' },
    ],
    correctIndex: 0,
    solutionSteps: [
      { text: 'تجزیه معادله:', latex: '(x - 3)(x - 4) = 0 \\implies x=3, x=4' },
    ],
  },
  {
    id: 'q-eq-5',
    topic: 'equations',
    difficulty: 'exam',
    prompt: 'مقدار دلتا برای معادله زیر چقدر است و چند ریشه حقیقی دارد؟',
    promptLatex: '2x^2 + 3x + 5 = 0',
    options: [
      { latex: '\\Delta = -31 \\text{ (بدون ریشه)}' },
      { latex: '\\Delta = 49 \\text{ (دو ریشه)}' },
      { latex: '\\Delta = 0 \\text{ (یک ریشه)}' },
      { latex: '\\Delta = 9 \\text{ (دو ریشه)}' },
    ],
    correctIndex: 0,
    solutionSteps: [
      { text: 'محاسبه دلتا:', latex: '3^2 - 4(2)(5) = 9 - 40 = -31 < 0' },
    ],
  },

  // Derivatives (5)
  {
    id: 'q-der-1',
    topic: 'derivatives',
    difficulty: 'basic',
    prompt: 'مشتق تابع زیر کدام است؟',
    promptLatex: 'f(x) = 4x^3 - 5x + 7',
    options: [
      { latex: '12x^2 - 5' },
      { latex: '12x^2 - 5x' },
      { latex: '4x^2 - 5' },
      { latex: '12x^3 - 5' },
    ],
    correctIndex: 0,
    solutionSteps: [
      { text: 'قانون توان روی هر جمله:', latex: "f'(x) = 12x^2 - 5" },
    ],
  },
  {
    id: 'q-der-2',
    topic: 'derivatives',
    difficulty: 'basic',
    prompt: 'شیب خط مماس بر نمودار زیر در x = 2 چقدر است؟',
    promptLatex: 'f(x) = x^2 + 3x',
    options: [{ latex: '10' }, { latex: '7' }, { latex: '4' }, { latex: '6' }],
    correctIndex: 1,
    solutionSteps: [
      { text: 'مشتق در نقطه ۲:', latex: "f'(x) = 2x+3 \\implies f'(2) = 7" },
    ],
  },
  {
    id: 'q-der-3',
    topic: 'derivatives',
    difficulty: 'medium',
    prompt: 'مشتق تابع مرکب زیر برابر کدام گزینه است؟',
    promptLatex: 'f(x) = \\sin(3x + 1)',
    options: [
      { latex: '\\cos(3x + 1)' },
      { latex: '-3\\cos(3x + 1)' },
      { latex: '3\\cos(3x + 1)' },
      { latex: '3\\sin(3x + 1)' },
    ],
    correctIndex: 2,
    solutionSteps: [
      { text: 'قاعده زنجیره‌ای:', latex: "f'(x) = 3\\cos(3x + 1)" },
    ],
  },
  {
    id: 'q-der-4',
    topic: 'derivatives',
    difficulty: 'medium',
    prompt: 'مشتق تابع زیر در x = 4 کدام است؟',
    promptLatex: 'f(x) = \\sqrt{x^2 + 9}',
    options: [{ latex: '\\frac{4}{5}' }, { latex: '\\frac{2}{5}' }, { latex: '\\frac{8}{5}' }, { latex: '\\frac{1}{10}' }],
    correctIndex: 0,
    solutionSteps: [
      { text: 'جایگذاری در فرمول رادیکال:', latex: "f'(4) = \\frac{4}{\\sqrt{25}} = \\frac{4}{5}" },
    ],
  },
  {
    id: 'q-der-5',
    topic: 'derivatives',
    difficulty: 'exam',
    prompt: 'مشتق حاصل‌ضرب زیر کدام است؟',
    promptLatex: 'f(x) = x \\cdot \\cos(x)',
    options: [
      { latex: '-\\sin(x)' },
      { latex: '\\cos(x) - x\\sin(x)' },
      { latex: '\\cos(x) + x\\sin(x)' },
      { latex: 'x\\cos(x) - \\sin(x)' },
    ],
    correctIndex: 1,
    solutionSteps: [
      { text: 'قانون ضرب:', latex: "1\\cdot\\cos x + x(-\\sin x) = \\cos x - x\\sin x" },
    ],
  },

  // Integrals (5)
  {
    id: 'q-int-1',
    topic: 'integrals',
    difficulty: 'basic',
    prompt: 'حاصل انتگرال نامعین زیر کدام است؟',
    promptLatex: '\\int (3x^2 - 2x)\\,dx',
    options: [
      { latex: 'x^3 - x^2 + C' },
      { latex: '6x - 2 + C' },
      { latex: '3x^3 - x^2 + C' },
      { latex: 'x^3 - 2x^2 + C' },
    ],
    correctIndex: 0,
    solutionSteps: [
      { text: 'قانون توان:', latex: 'x^3 - x^2 + C' },
    ],
  },
  {
    id: 'q-int-2',
    topic: 'integrals',
    difficulty: 'basic',
    prompt: 'مقدار انتگرال معین زیر چقدر است؟',
    promptLatex: '\\int_0^2 3x^2\\,dx',
    options: [{ latex: '4' }, { latex: '6' }, { latex: '8' }, { latex: '12' }],
    correctIndex: 2,
    solutionSteps: [
      { text: 'پادمشتق در کران بالا:', latex: '2^3 - 0^3 = 8' },
    ],
  },
  {
    id: 'q-int-3',
    topic: 'integrals',
    difficulty: 'medium',
    prompt: 'حاصل انتگرال زیر کدام است؟',
    promptLatex: '\\int \\left(\\frac{1}{x} + \\sin x\\right)dx',
    options: [
      { latex: '\\ln|x| + \\cos x + C' },
      { latex: '\\ln|x| - \\cos x + C' },
      { latex: '-\\frac{1}{x^2} - \\cos x + C' },
      { latex: '\\ln|x| - \\sin x + C' },
    ],
    correctIndex: 1,
    solutionSteps: [
      { text: 'مشتق منفی کسینوس برابر مثبت سینوس است.', latex: '\\ln|x| - \\cos x + C' },
    ],
  },
  {
    id: 'q-int-4',
    topic: 'integrals',
    difficulty: 'medium',
    prompt: 'مساحت زیر منحنی زیر در بازه [۰, ۳] کدام است؟',
    promptLatex: 'f(x) = 2x + 1',
    options: [{ latex: '10' }, { latex: '12' }, { latex: '9' }, { latex: '15' }],
    correctIndex: 1,
    solutionSteps: [
      { text: 'جایگذاری حدود:', latex: '[x^2 + x]_0^3 = 9 + 3 = 12' },
    ],
  },
  {
    id: 'q-int-5',
    topic: 'integrals',
    difficulty: 'exam',
    prompt: 'با تغییر متغیر، حاصل انتگرال زیر کدام است؟',
    promptLatex: '\\int 2x(x^2 + 1)^3\\,dx',
    options: [
      { latex: '\\frac{(x^2+1)^4}{4} + C' },
      { latex: '(x^2+1)^4 + C' },
      { latex: '\\frac{x^2(x^2+1)^4}{4} + C' },
      { latex: '\\frac{(x^2+1)^3}{3} + C' },
    ],
    correctIndex: 0,
    solutionSteps: [
      { text: 'تغییر متغیر u = x^2 + 1:', latex: '\\int u^3\\,du = \\frac{(x^2+1)^4}{4} + C' },
    ],
  },
];

export const FORMULAS: FormulaEntry[] = [
  // Identities
  { id: 'f-id-1', topic: 'identities', title: 'مربع مجموع دو جمله‌ای', latex: '(a + b)^2 = a^2 + 2ab + b^2', description: 'مربع اول + دو برابر ضرب اول در دوم + مربع دوم', keywords: ['مربع', 'اتحاد', 'مجموع', 'بسط'] },
  { id: 'f-id-2', topic: 'identities', title: 'مربع تفاضل دو جمله‌ای', latex: '(a - b)^2 = a^2 - 2ab + b^2', description: 'علامت جمله میانی منفی است', keywords: ['مربع', 'تفاضل', 'منفی'] },
  { id: 'f-id-3', topic: 'identities', title: 'اتحاد مزدوج', latex: '(a - b)(a + b) = a^2 - b^2', description: 'مناسب برای تجزیه و گویا کردن مخرج', keywords: ['مزدوج', 'تجزیه', 'حد'] },
  { id: 'f-id-4', topic: 'identities', title: 'اتحاد جمله مشترک', latex: '(x + a)(x + b) = x^2 + (a + b)x + ab', description: 'ضریب x برابر جمع و عدد ثابت برابر ضرب', keywords: ['جمله مشترک', 'درجه دوم', 'تجزیه'] },
  { id: 'f-id-5', topic: 'identities', title: 'مکعب دوجمله‌ای', latex: '(a \\pm b)^3 = a^3 \\pm 3a^2b + 3ab^2 \\pm b^3', description: 'بسط توان سوم دو جمله', keywords: ['مکعب', 'توان سه'] },
  { id: 'f-id-6', topic: 'identities', title: 'اتحاد چاق و لاغر', latex: 'a^3 \\pm b^3 = (a \\pm b)(a^2 \\mp ab + b^2)', description: 'مجموع و تفاضل دو مکعب کامل', keywords: ['چاق و لاغر', 'مکعب', 'تجزیه'] },

  // Radicals
  { id: 'f-rad-1', topic: 'radicals', title: 'قدرمطلق در ریشه زوج', latex: '\\sqrt{a^2} = |a|', description: 'جواب رادیکال زوج همیشه نامنفی است', keywords: ['قدرمطلق', 'ریشه', 'جذر'] },
  { id: 'f-rad-2', topic: 'radicals', title: 'ضرب رادیکال‌های هم‌فرجه', latex: '\\sqrt[n]{a}\\cdot\\sqrt[n]{b} = \\sqrt[n]{ab}', description: 'ادغام دو رادیکال با فرجه یکسان', keywords: ['ضرب', 'هم‌فرجه'] },
  { id: 'f-rad-3', topic: 'radicals', title: 'توان کسری', latex: '\\sqrt[n]{a^m} = a^{m/n}', description: 'تبدیل رادیکال به توان گویا', keywords: ['توان کسری', 'ریشه'] },
  { id: 'f-rad-4', topic: 'radicals', title: 'گویا کردن مخرج تک‌جمله‌ای', latex: '\\frac{c}{\\sqrt{a}} = \\frac{c\\sqrt{a}}{a}', description: 'ضرب صورت و مخرج در رادیکال مخرج', keywords: ['گویا کردن', 'مخرج'] },
  { id: 'f-rad-5', topic: 'radicals', title: 'گویا کردن مخرج دوجمله‌ای', latex: '\\frac{c}{\\sqrt{a} \\pm \\sqrt{b}} = \\frac{c(\\sqrt{a} \\mp \\sqrt{b})}{a - b}', description: 'استفاده از مزدوج برای حذف رادیکال', keywords: ['گویا کردن', 'مزدوج'] },
  { id: 'f-rad-6', topic: 'radicals', title: 'روش نیوتن (هرون)', latex: 'x_{n+1} = \\frac{1}{2}\\left(x_n + \\frac{S}{x_n}\\right)', description: 'تقریب تکراری ریشه دوم اعداد', keywords: ['نیوتن', 'تقریب جذر'] },

  // Fractions
  { id: 'f-fr-1', topic: 'fractions', title: 'ضرب کسرها', latex: '\\frac{a}{b} \\times \\frac{c}{d} = \\frac{ac}{bd}', description: 'ضرب صورت در صورت و مخرج در مخرج', keywords: ['ضرب', 'کسر'] },
  { id: 'f-fr-2', topic: 'fractions', title: 'تقسیم کسرها', latex: '\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}', description: 'کسر اول در معکوس کسر دوم', keywords: ['تقسیم', 'معکوس', 'کسر'] },
  { id: 'f-fr-3', topic: 'fractions', title: 'دور در دور نزدیک در نزدیک', latex: '\\frac{a/b}{c/d} = \\frac{ad}{bc}', description: 'ساده‌سازی کسرهای چندطبقه', keywords: ['دور در دور', 'نزدیک در نزدیک'] },
  { id: 'f-fr-4', topic: 'fractions', title: 'جمع و تفریق کسرها', latex: '\\frac{a}{b} \\pm \\frac{c}{d} = \\frac{ad \\pm bc}{bd}', description: 'گرفتن مخرج مشترک', keywords: ['جمع', 'تفریق', 'مخرج مشترک'] },
  { id: 'f-fr-5', topic: 'fractions', title: 'تبدیل عدد مخلوط', latex: 'q\\frac{r}{d} = \\frac{qd + r}{d}', description: 'عدد صحیح ضرب در مخرج به اضافه صورت', keywords: ['مخلوط', 'تبدیل'] },
  { id: 'f-fr-6', topic: 'fractions', title: 'ساده‌سازی با ب.م.م', latex: '\\frac{a}{b} = \\frac{a \\div g}{b \\div g}', description: 'تقسیم صورت و مخرج بر بزرگ‌ترین مقسوم‌علیه مشترک', keywords: ['ساده کردن', 'ب.م.م'] },

  // Equations
  { id: 'f-eq-1', topic: 'equations', title: 'معادله خطی', latex: 'ax + b = c \\implies x = \\frac{c-b}{a}', description: 'به شرط مخالف صفر بودن ضریب x', keywords: ['معادله', 'خطی', 'درجه اول'] },
  { id: 'f-eq-2', topic: 'equations', title: 'دلتا و ریشه‌های درجه دوم', latex: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}', description: 'فرمول کلی حل معادله درجه دوم', keywords: ['دلتا', 'درجه دوم', 'ریشه'] },
  { id: 'f-eq-3', topic: 'equations', title: 'مجموع و ضرب ریشه‌ها', latex: 'S = -\\frac{b}{a}, \\qquad P = \\frac{c}{a}', description: 'روابط ویت برای معادله درجه دوم', keywords: ['مجموع ریشه', 'ضرب ریشه', 'ویت'] },
  { id: 'f-eq-4', topic: 'equations', title: 'نامعادله با ضریب منفی', latex: '-kx > b \\implies x < -\\frac{b}{k}', description: 'تقسیم بر منفی جهت را برعکس می‌کند', keywords: ['نامعادله', 'برعکس', 'منفی'] },
  { id: 'f-eq-5', topic: 'equations', title: 'نامعادله قدرمطلق', latex: '|x| < a \\iff -a < x < a', description: 'فاصله از مبدا کمتر از a', keywords: ['قدرمطلق', 'نامعادله', 'بازه'] },
  { id: 'f-eq-6', topic: 'equations', title: 'مختصات رأس سهمی', latex: 'x_v = -\\frac{b}{2a}, \\; y_v = f(x_v)', description: 'نقطه اکسترمم تابع درجه دوم', keywords: ['سهمی', 'رأس'] },

  // Derivatives
  { id: 'f-der-1', topic: 'derivatives', title: 'تعریف حدی مشتق', latex: "f'(x) = \\lim_{h \\to 0} \\frac{f(x+h)-f(x)}{h}", description: 'شیب خط مماس بر نمودار تابع', keywords: ['تعریف', 'حد', 'مماس', 'شیب'] },
  { id: 'f-der-2', topic: 'derivatives', title: 'قانون توان', latex: "(x^n)' = nx^{n-1}", description: 'برای هر توان حقیقی n', keywords: ['توان', 'چندجمله‌ای'] },
  { id: 'f-der-3', topic: 'derivatives', title: 'مشتق حاصل‌ضرب', latex: "(uv)' = u'v + uv'", description: 'مشتق اولی در دومی + اولی در مشتق دومی', keywords: ['ضرب', 'حاصل‌ضرب'] },
  { id: 'f-der-4', topic: 'derivatives', title: 'مشتق خارج‌قسمت', latex: "\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}", description: 'به شرط مخالف صفر بودن مخرج', keywords: ['کسری', 'خارج‌قسمت'] },
  { id: 'f-der-5', topic: 'derivatives', title: 'قاعده زنجیره‌ای', latex: "(f(g(x)))' = f'(g(x))\\cdot g'(x)", description: 'مشتق توابع مرکب و تودرتو', keywords: ['زنجیره‌ای', 'مرکب'] },
  { id: 'f-der-6', topic: 'derivatives', title: 'مشتق رادیکال و مثلثاتی', latex: "(\\sqrt{u})' = \\frac{u'}{2\\sqrt{u}},\\; (\\sin x)' = \\cos x", description: 'پرکاربردترین مشتق‌ها', keywords: ['سینوس', 'کسینوس', 'رادیکال'] },

  // Integrals
  { id: 'f-int-1', topic: 'integrals', title: 'قانون توان در انتگرال', latex: '\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C \\quad (n \\neq -1)', description: 'پادمشتق توابع توانی', keywords: ['توان', 'نامعین', 'پادمشتق'] },
  { id: 'f-int-2', topic: 'integrals', title: 'قضیه اساسی حسابان', latex: '\\int_a^b f(x)\\,dx = F(b) - F(a)', description: 'محاسبه دقیق انتگرال معین و مساحت', keywords: ['معین', 'مساحت', 'قضیه اساسی'] },
  { id: 'f-int-3', topic: 'integrals', title: 'انتگرال سینوس و کسینوس', latex: '\\int \\sin x\\,dx = -\\cos x + C,\\; \\int \\cos x\\,dx = \\sin x + C', description: 'به علامت منفی انتگرال سینوس دقت کنید', keywords: ['سینوس', 'کسینوس'] },
  { id: 'f-int-4', topic: 'integrals', title: 'انتگرال معکوس x', latex: '\\int \\frac{1}{x}\\,dx = \\ln|x| + C', description: 'حالت خاص n = -1', keywords: ['لگاریتم', 'معکوس', 'ln'] },
  { id: 'f-int-5', topic: 'integrals', title: 'تغییر متغیر', latex: "\\int f(g(x))g'(x)\\,dx = \\int f(u)\\,du", description: 'ساده‌سازی انتگرال‌های مرکب', keywords: ['تغییر متغیر'] },
  { id: 'f-int-6', topic: 'integrals', title: 'مجموع ریمان', latex: 'S_n = \\sum_{i=1}^n f(x_i^*)\\,\\Delta x', description: 'جمع مساحت n مستطیل زیر منحنی', keywords: ['ریمان', 'مستطیل'] },
];

export function getTopicById(id: TopicId): TopicCurriculum {
  return TOPICS.find((t) => t.id === id) ?? TOPICS[0];
}
