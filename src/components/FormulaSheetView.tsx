import { useMemo, useState } from 'react';
import { Bookmark, Printer, Search } from 'lucide-react';
import { FORMULAS, TOPICS } from '../data/curriculum';
import { formatPersianNum, type TopicId } from '../utils/mathEngine';
import { MathTex } from './MathTex';

interface FormulaSheetViewProps {
  bookmarkedIds: string[];
  onToggleBookmark: (id: string) => void;
}

export function FormulaSheetView({
  bookmarkedIds,
  onToggleBookmark,
}: FormulaSheetViewProps) {
  const [query, setQuery] = useState('');
  const [topicFilter, setTopicFilter] = useState<TopicId | 'all' | 'saved'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FORMULAS.filter((item) => {
      if (topicFilter === 'saved' && !bookmarkedIds.includes(item.id)) return false;
      if (topicFilter !== 'all' && topicFilter !== 'saved' && item.topic !== topicFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.keywords.some((kw) => kw.toLowerCase().includes(q)) ||
        item.latex.toLowerCase().includes(q)
      );
    });
  }, [query, topicFilter, bookmarkedIds]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            فرمول‌نامه سریع ترم یک
          </h1>
          <p className="text-sm text-slate-600 mt-1.5">
            تمام فرمول‌های کلیدی اتحاد، جذرگیری و ریشه‌گیری، کسرها، معادله و نامعادله، مشتق و انتگرال با قابلیت جستجو، نشان‌گذاری و چاپ.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5" aria-hidden="true" />
          چاپ فرمول‌نامه
        </button>
      </div>

      {/* Search & Filters */}
      <div className="no-print flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
          <label htmlFor="formula-search" className="sr-only">جستجو در فرمول‌ها</label>
          <input
            id="formula-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجو (مثلاً: مزدوج، زنجیره‌ای، سینوس، ریمان)"
            className="w-full pr-9 pl-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
          />
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto max-w-full" role="tablist" aria-label="فیلتر فرمول‌ها">
          <button
            type="button"
            role="tab"
            aria-selected={topicFilter === 'all'}
            onClick={() => setTopicFilter('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              topicFilter === 'all' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            همه
          </button>
          {TOPICS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={topicFilter === t.id}
              onClick={() => setTopicFilter(t.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                topicFilter === t.id ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.shortTitle}
            </button>
          ))}
          <button
            type="button"
            role="tab"
            aria-selected={topicFilter === 'saved'}
            onClick={() => setTopicFilter('saved')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              topicFilter === 'saved' ? 'bg-white text-amber-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            نشان‌شده‌ها ({formatPersianNum(bookmarkedIds.length, 0)})
          </button>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-2">
          <p className="text-sm font-medium text-slate-800">
            {topicFilter === 'saved'
              ? 'هنوز هیچ فرمولی را نشان‌گذاری نکرده‌اید.'
              : 'فرمولی با این عبارت پیدا نشد.'}
          </p>
          <p className="text-xs text-slate-500">
            {topicFilter === 'saved'
              ? 'روی آیکون نشان‌گذاری کنار هر فرمول کلیک کنید تا برای مرور شب امتحان ذخیره شود.'
              : 'عبارت جستجو را تغییر دهید یا فیلتر «همه» را انتخاب کنید.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => {
            const saved = bookmarkedIds.includes(item.id);
            const topicMeta = TOPICS.find((t) => t.id === item.topic);
            return (
              <article
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px] text-slate-500 mb-0.5">{topicMeta?.shortTitle}</div>
                    <h2 className="text-sm font-semibold text-slate-900">{item.title}</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(item.id)}
                    aria-label={saved ? `حذف نشان ${item.title}` : `نشان‌گذاری ${item.title}`}
                    aria-pressed={saved}
                    className={`no-print p-1.5 rounded-lg transition-colors cursor-pointer shrink-0 ${
                      saved
                        ? 'text-amber-600 bg-amber-50 hover:bg-amber-100'
                        : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <Bookmark className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
                  </button>
                </div>

                <div className="bg-slate-50 border border-slate-100 rounded-lg px-3 py-2.5">
                  <MathTex tex={item.latex} block className="text-sm" />
                </div>

                <p className="text-xs text-slate-600 leading-relaxed mt-auto">{item.description}</p>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
