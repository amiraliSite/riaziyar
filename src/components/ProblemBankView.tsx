import { useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Copy,
  Download,
  FileText,
  Search,
} from 'lucide-react';
import { DIFFICULTY_LABELS, TOPICS } from '../data/curriculum';
import {
  PROBLEM_BANK,
  type SolvedProblem,
} from '../utils/problemBank';
import {
  formatPersianNum,
  type DifficultyLevel,
  type TopicId,
} from '../utils/mathEngine';
import { MathTex } from './MathTex';

interface ProblemBankViewProps {
  initialTopic?: TopicId | 'all';
}

const PAGE_SIZE = 12;

export function ProblemBankView({ initialTopic = 'identities' }: ProblemBankViewProps) {
  const [topicFilter, setTopicFilter] = useState<TopicId | 'all'>(initialTopic);
  const [diffFilter, setDiffFilter] = useState<DifficultyLevel | 'all'>('all');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [printTarget, setPrintTarget] = useState<SolvedProblem[] | null>(null);
  const [printTitle, setPrintTitle] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROBLEM_BANK.filter((p) => {
      if (topicFilter !== 'all' && p.topic !== topicFilter) return false;
      if (diffFilter !== 'all' && p.difficulty !== diffFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.prompt.toLowerCase().includes(q) ||
        p.promptLatex.toLowerCase().includes(q)
      );
    });
  }, [topicFilter, diffFilter, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visible = useMemo(
    () => filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filtered, safePage],
  );

  const handleFilterTopic = (next: TopicId | 'all') => {
    setTopicFilter(next);
    setPage(1);
  };

  const handleCopy = async (problem: SolvedProblem) => {
    try {
      await navigator.clipboard.writeText(problem.plainText);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = problem.plainText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(problem.id);
    window.setTimeout(() => setCopiedId((cur) => (cur === problem.id ? null : cur)), 1800);
  };

  const triggerPdfPrint = (items: SolvedProblem[], title: string) => {
    setPrintTitle(title);
    setPrintTarget(items);
    window.setTimeout(() => {
      window.print();
      window.setTimeout(() => setPrintTarget(null), 500);
    }, 120);
  };

  const handleDownloadTxt = (items: SolvedProblem[], filename: string) => {
    const header = `ریاضی‌یار | ${filename}\nتوسعه‌دهنده: امیرعلی محمدی (دانشجوی مهندسی کامپیوتر)\n${'='.repeat(48)}\n\n`;
    const body = items.map((p, i) => `سوال ${i + 1}:\n${p.plainText}`).join('\n\n' + '-'.repeat(40) + '\n\n');
    const blob = new Blob(['\uFEFF' + header + body], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const activeTopicTitle =
    topicFilter === 'all'
      ? 'تمام فصل‌ها'
      : TOPICS.find((t) => t.id === topicFilter)?.title ?? '';

  return (
    <div className="space-y-6">
      {/* Main Screen UI (hidden when printing isolated PDF sheet) */}
      <div className={printTarget ? 'no-print space-y-6' : 'space-y-6'}>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-slate-200">
          <div>
            <div className="text-xs text-slate-500 mb-1">
              بانک کامل نمونه سوالات حل‌شده · ۵۵ سوال برای هر مبحث ({formatPersianNum(PROBLEM_BANK.length, 0)} سوال)
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              بانک نمونه سوالات با قابلیت کپی و دانلود PDF
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => triggerPdfPrint(filtered, `نمونه سوالات ${activeTopicTitle}`)}
              disabled={filtered.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors cursor-pointer disabled:opacity-40 whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              دانلود PDF این مبحث ({formatPersianNum(filtered.length, 0)})
            </button>
            <button
              type="button"
              onClick={() => handleDownloadTxt(filtered, `riaziyar-${topicFilter}`)}
              disabled={filtered.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer disabled:opacity-40 whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              فایل متنی قابل کپی
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto max-w-full" role="tablist" aria-label="فیلتر مبحث بانک سوال">
            <button
              type="button"
              role="tab"
              aria-selected={topicFilter === 'all'}
              onClick={() => handleFilterTopic('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                topicFilter === 'all' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              همه ({formatPersianNum(PROBLEM_BANK.length, 0)})
            </button>
            {TOPICS.map((t) => {
              const count = PROBLEM_BANK.filter((p) => p.topic === t.id).length;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={topicFilter === t.id}
                  onClick={() => handleFilterTopic(t.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    topicFilter === t.id ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.shortTitle} ({formatPersianNum(count, 0)})
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
              <label htmlFor="bank-search" className="sr-only">جستجو در نمونه سوالات</label>
              <input
                id="bank-search"
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="جستجو در سوالات (مثلاً: مزدوج، ریشه سوم، دلتا، سینوس)"
                className="w-full pr-9 pl-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg" role="tablist" aria-label="فیلتر سختی">
              {(['all', 'basic', 'medium', 'exam'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  role="tab"
                  aria-selected={diffFilter === lvl}
                  onClick={() => {
                    setDiffFilter(lvl);
                    setPage(1);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    diffFilter === lvl ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {lvl === 'all' ? 'همه سطوح' : DIFFICULTY_LABELS[lvl]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Summary readout */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span data-testid="bank-count">
            نمایش {formatPersianNum(visible.length, 0)} از {formatPersianNum(filtered.length, 0)} نمونه سوال · صفحه {formatPersianNum(safePage, 0)} از {formatPersianNum(totalPages, 0)}
          </span>
          <button
            type="button"
            onClick={() => {
              const allVisibleOpen = visible.every((v) => openSolutions[v.id]);
              const next: Record<string, boolean> = { ...openSolutions };
              for (const v of visible) next[v.id] = !allVisibleOpen;
              setOpenSolutions(next);
            }}
            className="font-medium text-sky-700 hover:underline cursor-pointer"
          >
            {visible.every((v) => openSolutions[v.id]) ? 'بستن حل‌های این صفحه' : 'باز کردن همه حل‌های این صفحه'}
          </button>
        </div>

        {/* Problems Grid */}
        {visible.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-slate-600">
            هیچ نمونه سوالی با این فیلتر پیدا نشد.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visible.map((problem) => {
              const isOpen = !!openSolutions[problem.id];
              const isCopied = copiedId === problem.id;
              const topicMeta = TOPICS.find((t) => t.id === problem.topic);
              return (
                <article
                  key={problem.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span>
                      {topicMeta?.shortTitle} · سوال {formatPersianNum(problem.number, 0)} · {DIFFICULTY_LABELS[problem.difficulty]}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleCopy(problem)}
                        aria-label={`کپی سوال ${problem.number} ${topicMeta?.shortTitle}`}
                        className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-700" aria-hidden="true" />
                            کپی شد
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" aria-hidden="true" />
                            کپی
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => triggerPdfPrint([problem], `${topicMeta?.shortTitle} - سوال ${formatPersianNum(problem.number, 0)}`)}
                        aria-label={`دانلود PDF سوال ${problem.number} ${topicMeta?.shortTitle}`}
                        className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-sky-700 hover:text-sky-900 bg-sky-50 hover:bg-sky-100 rounded-md transition-colors cursor-pointer"
                      >
                        <Download className="w-3 h-3" aria-hidden="true" />
                        PDF
                      </button>
                    </div>
                  </div>

                  <div>
                    <h2 className="text-sm font-semibold text-slate-900">{problem.title}</h2>
                    <p className="text-xs text-slate-600 mt-0.5">{problem.prompt}</p>
                  </div>

                  <div className="bg-slate-50 border border-slate-100 rounded-lg px-3 py-2.5">
                    <MathTex tex={problem.promptLatex} block className="text-base" />
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setOpenSolutions((prev) => ({ ...prev, [problem.id]: !prev[problem.id] }))
                    }
                    className="w-full flex items-center justify-between px-3 py-2 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer mt-auto"
                  >
                    <span>{isOpen ? 'مخفی کردن راه‌حل' : 'مشاهده راه‌حل قدم‌به‌قدم'}</span>
                    {isOpen ? <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" /> : <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />}
                  </button>

                  {isOpen && (
                    <div className="pt-2 border-t border-slate-100 space-y-2">
                      {problem.steps.map((s, idx) => (
                        <div key={idx} className="text-xs text-slate-700 space-y-1">
                          <div>
                            <strong className="text-sky-700 ml-1">گام {formatPersianNum(idx + 1, 0)}:</strong>
                            {s.text}
                          </div>
                          {s.latex && <MathTex tex={s.latex} block className="text-slate-900 text-xs" />}
                        </div>
                      ))}
                      <div className="bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-emerald-800">پاسخ نهایی</span>
                        <MathTex tex={problem.finalLatex} className="text-sm font-semibold text-emerald-900" />
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
              صفحه قبل
            </button>
            <span className="text-xs text-slate-600 tabular-nums">
              {formatPersianNum(safePage, 0)} از {formatPersianNum(totalPages, 0)}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
            >
              صفحه بعد
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Dedicated Isolated Printable PDF Sheet */}
      {printTarget && (
        <div className="print-only-sheet p-6 text-slate-900 bg-white space-y-5" dir="rtl">
          <div className="border-b-2 border-slate-900 pb-3 flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold">ریاضی‌یار · {printTitle}</h1>
              <p className="text-xs text-slate-600 mt-1">توسعه‌دهنده: امیرعلی محمدی · دانشجوی مهندسی کامپیوتر</p>
            </div>
            <div className="text-xs text-slate-600">تعداد سوال: {formatPersianNum(printTarget.length, 0)}</div>
          </div>

          <div className="space-y-4">
            {printTarget.map((p, idx) => (
              <div key={p.id} className="border border-slate-300 rounded-lg p-4 break-inside-avoid space-y-2">
                <div className="text-xs font-bold text-slate-700">
                  سوال {formatPersianNum(idx + 1, 0)}: {p.title}
                </div>
                <div className="text-xs text-slate-700">{p.prompt}</div>
                <MathTex tex={p.promptLatex} block />
                <div className="pt-2 border-t border-slate-200 space-y-1">
                  {p.steps.map((s, si) => (
                    <div key={si} className="text-xs text-slate-700">
                      <span>{formatPersianNum(si + 1, 0)}) {s.text}</span>
                      {s.latex && <MathTex tex={s.latex} block className="text-xs" />}
                    </div>
                  ))}
                  <div className="text-xs font-bold text-slate-900 pt-1">
                    پاسخ نهایی: <MathTex tex={p.finalLatex} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
