import { useMemo, useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import {
  DIFFICULTY_LABELS,
  QUIZ_QUESTIONS,
  TOPICS,
} from '../data/curriculum';
import {
  computeQuizStats,
  formatPersianNum,
  type DifficultyLevel,
  type TopicId,
} from '../utils/mathEngine';
import { MathTex } from './MathTex';

interface QuizViewProps {
  initialTopic: TopicId | 'all';
  answers: Record<string, number>;
  onSelectAnswer: (questionId: string, optionIndex: number) => void;
  onResetAll: () => void;
}

export function QuizView({
  initialTopic,
  answers,
  onSelectAnswer,
  onResetAll,
}: QuizViewProps) {
  const [topicFilter, setTopicFilter] = useState<TopicId | 'all'>(initialTopic);
  const [diffFilter, setDiffFilter] = useState<DifficultyLevel | 'all'>('all');
  const [confirmReset, setConfirmReset] = useState(false);

  const filteredQuestions = useMemo(() => {
    return QUIZ_QUESTIONS.filter((q) => {
      if (topicFilter !== 'all' && q.topic !== topicFilter) return false;
      if (diffFilter !== 'all' && q.difficulty !== diffFilter) return false;
      return true;
    });
  }, [topicFilter, diffFilter]);

  const stats = useMemo(() => computeQuizStats(QUIZ_QUESTIONS, answers), [answers]);

  return (
    <div className="space-y-8">
      {/* Header & Summary Strip */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            تمرین و آزمون تعاملی
          </h1>
          <p className="text-sm text-slate-600 mt-1.5">
            پاسخ هر سوال به‌صورت خودکار ذخیره می‌شود تا پیشرفت شما در هر فصل مشخص بماند.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              disabled={stats.answeredCount === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              شروع مجدد آزمون
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-1.5">
              <span className="text-xs text-red-800">همه پاسخ‌ها پاک شوند؟</span>
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                }}
                className="text-xs font-semibold text-white bg-red-600 hover:bg-red-700 px-2.5 py-1 rounded-md cursor-pointer"
              >
                بله، پاک کن
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="text-xs text-slate-700 hover:text-slate-900 px-2 py-1 cursor-pointer"
              >
                انصراف
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mastery Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pb-6 border-b border-slate-200">
        {TOPICS.map((t) => {
          const s = stats.byTopic[t.id];
          return (
            <div key={t.id} className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>{t.shortTitle}</span>
                <span className="font-mono tabular-nums">
                  {formatPersianNum(s.correct, 0)}/{formatPersianNum(s.total, 0)}
                </span>
              </div>
              <div className="text-xl font-bold text-slate-900 tabular-nums">
                {s.answered > 0 ? `${formatPersianNum(s.accuracy, 0)}٪` : '—'}
              </div>
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-sky-700 rounded-full transition-transform origin-right"
                  style={{ width: `${(s.correct / Math.max(1, s.total)) * 100}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto max-w-full" role="tablist" aria-label="فیلتر فصل">
          <button
            type="button"
            role="tab"
            aria-selected={topicFilter === 'all'}
            onClick={() => setTopicFilter('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              topicFilter === 'all' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            همه فصل‌ها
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
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg" role="tablist" aria-label="فیلتر سطح سختی">
          {(['all', 'basic', 'medium', 'exam'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              role="tab"
              aria-selected={diffFilter === lvl}
              onClick={() => setDiffFilter(lvl)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                diffFilter === lvl ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {lvl === 'all' ? 'همه سطوح' : DIFFICULTY_LABELS[lvl]}
            </button>
          ))}
        </div>
      </div>

      {/* Overall Score Inline Readout */}
      <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
        <span data-testid="quiz-summary">
          پاسخ داده‌شده: <strong className="text-slate-900 tabular-nums">{formatPersianNum(stats.answeredCount, 0)} از {formatPersianNum(stats.totalQuestions, 0)}</strong>
        </span>
        <span aria-hidden="true">·</span>
        <span>
          پاسخ صحیح: <strong className="text-emerald-700 tabular-nums">{formatPersianNum(stats.correctCount, 0)}</strong>
        </span>
        <span aria-hidden="true">·</span>
        <span>
          دقت کل: <strong className="text-sky-700 tabular-nums">{formatPersianNum(stats.accuracy, 0)}٪</strong>
        </span>
      </div>

      {/* Question List */}
      <div className="space-y-5">
        {filteredQuestions.map((q, index) => {
          const selected = answers[q.id];
          const isAnswered = typeof selected === 'number';
          const isCorrect = selected === q.correctIndex;
          const topicMeta = TOPICS.find((t) => t.id === q.topic);

          return (
            <article key={q.id} className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <div className="flex items-center gap-2">
                  <span>سوال {formatPersianNum(index + 1, 0)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{topicMeta?.shortTitle}</span>
                  <span aria-hidden="true">·</span>
                  <span>سطح {DIFFICULTY_LABELS[q.difficulty]}</span>
                </div>
                {isAnswered && (
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      isCorrect ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        پاسخ صحیح
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" aria-hidden="true" />
                        نیاز به مرور
                      </>
                    )}
                  </span>
                )}
              </div>

              <div className="space-y-3">
                <h2 className="text-base font-semibold text-slate-900 leading-relaxed">{q.prompt}</h2>
                {q.promptLatex && (
                  <div className="bg-slate-50 border border-slate-100 rounded-lg px-4 py-3">
                    <MathTex tex={q.promptLatex} block className="text-lg" />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {q.options.map((opt, optIdx) => {
                  const chosen = selected === optIdx;
                  const rightChoice = optIdx === q.correctIndex;
                  let btnClass =
                    'bg-white border-slate-200 text-slate-800 hover:border-sky-400 hover:bg-sky-50/40';
                  if (isAnswered) {
                    if (rightChoice) {
                      btnClass = 'bg-emerald-50 border-emerald-400 text-emerald-950 font-semibold';
                    } else if (chosen) {
                      btnClass = 'bg-red-50 border-red-400 text-red-900';
                    } else {
                      btnClass = 'bg-slate-50 border-slate-200 text-slate-500 opacity-75';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => onSelectAnswer(q.id, optIdx)}
                      className={`w-full text-right px-4 py-3 rounded-lg border transition-colors flex items-center justify-between gap-3 cursor-pointer ${btnClass}`}
                      aria-label={`گزینه ${formatPersianNum(optIdx + 1, 0)} برای سوال ${formatPersianNum(index + 1, 0)}`}
                    >
                      <span className="text-xs font-semibold text-slate-500 shrink-0 w-6 text-center">
                        {['الف', 'ب', 'ج', 'د'][optIdx] ?? formatPersianNum(optIdx + 1, 0)}
                      </span>
                      <div className="flex-1 flex justify-center">
                        {opt.latex ? <MathTex tex={opt.latex} /> : <span className="text-sm">{opt.text}</span>}
                      </div>
                      <span className="w-4 shrink-0 flex justify-center">
                        {isAnswered && rightChoice && <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />}
                        {isAnswered && chosen && !rightChoice && <XCircle className="w-4 h-4 text-red-700" aria-hidden="true" />}
                      </span>
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2 mt-2">
                  <div className="text-xs font-semibold text-slate-800">پاسخ تشریحی:</div>
                  <ol className="space-y-2">
                    {q.solutionSteps.map((step, sIdx) => (
                      <li key={sIdx} className="text-sm text-slate-700 space-y-1">
                        <div>{step.text}</div>
                        {step.latex && <MathTex tex={step.latex} block className="text-slate-900" />}
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
