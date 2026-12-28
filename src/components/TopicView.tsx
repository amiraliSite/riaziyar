import { useState } from 'react';
import { ChevronDown, ChevronUp, AlertTriangle, CheckCircle2, FileText, PlayCircle } from 'lucide-react';
import { getTopicById, TOPICS } from '../data/curriculum';
import type { TopicId } from '../utils/mathEngine';
import { MathTex } from './MathTex';
import { IdentityLab } from './labs/IdentityLab';
import { RadicalLab } from './labs/RadicalLab';
import { FractionLab } from './labs/FractionLab';
import { EquationLab } from './labs/EquationLab';
import { DerivativeLab } from './labs/DerivativeLab';
import { IntegralLab } from './labs/IntegralLab';
import { formatPersianNum } from '../utils/mathEngine';

interface TopicViewProps {
  topicId: TopicId;
  onSelectTopic: (id: TopicId) => void;
  onStartQuizForTopic: (id: TopicId) => void;
  onOpenProblems: (id: TopicId) => void;
  onOpenVideos: (id: TopicId) => void;
}

type LessonTab = 'rules' | 'examples' | 'traps';

export function TopicView({
  topicId,
  onSelectTopic,
  onStartQuizForTopic,
  onOpenProblems,
  onOpenVideos,
}: TopicViewProps) {
  const topic = getTopicById(topicId);
  const [activeTab, setActiveTab] = useState<LessonTab>('rules');
  const [revealedSteps, setRevealedSteps] = useState<Record<string, number>>({});

  const revealNextStep = (exampleId: string, maxSteps: number) => {
    setRevealedSteps((prev) => ({
      ...prev,
      [exampleId]: Math.min(maxSteps, (prev[exampleId] ?? 0) + 1),
    }));
  };

  const revealAllSteps = (exampleId: string, maxSteps: number) => {
    setRevealedSteps((prev) => ({ ...prev, [exampleId]: maxSteps }));
  };

  const resetSteps = (exampleId: string) => {
    setRevealedSteps((prev) => ({ ...prev, [exampleId]: 0 }));
  };

  const handleTopicChange = (id: TopicId) => {
    onSelectTopic(id);
    setActiveTab('rules');
  };

  return (
    <div className="space-y-8">
      {/* Chapter Switcher Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-1.5">
            <span>فصل {topic.index}</span>
            <span aria-hidden="true">·</span>
            <span>مطالعه حدود {formatPersianNum(topic.studyMinutes, 0)} دقیقه</span>
            <span aria-hidden="true">·</span>
            <span>{formatPersianNum(topic.formulaCount, 0)} قانون کلیدی</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            {topic.title}
          </h1>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto max-w-full" role="tablist" aria-label="انتخاب فصل درسی">
          {TOPICS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={t.id === topicId}
              onClick={() => handleTopicChange(t.id)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                t.id === topicId
                  ? 'bg-white text-sky-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.shortTitle}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Simulation Stage */}
      <section aria-label={`آزمایشگاه تعاملی ${topic.shortTitle}`}>
        {topicId === 'identities' && <IdentityLab />}
        {topicId === 'radicals' && <RadicalLab />}
        {topicId === 'fractions' && <FractionLab />}
        {topicId === 'equations' && <EquationLab />}
        {topicId === 'derivatives' && <DerivativeLab />}
        {topicId === 'integrals' && <IntegralLab />}
      </section>

      {/* Structured Lesson Tabs */}
      <section className="pt-2">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 mb-6">
          <div className="flex items-center gap-6" role="tablist" aria-label="بخش‌های درسنامه">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'rules'}
              onClick={() => setActiveTab('rules')}
              className={`pb-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'rules'
                  ? 'border-sky-700 text-sky-800'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              مفاهیم و قوانین
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'examples'}
              onClick={() => setActiveTab('examples')}
              className={`pb-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'examples'
                  ? 'border-sky-700 text-sky-800'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              مثال‌های حل‌شده
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'traps'}
              onClick={() => setActiveTab('traps')}
              className={`pb-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'traps'
                  ? 'border-sky-700 text-sky-800'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              تله‌های امتحانی
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 mb-2">
            <button
              type="button"
              onClick={() => onOpenProblems(topicId)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              ۵۵ نمونه سوال و PDF
            </button>
            <button
              type="button"
              onClick={() => onOpenVideos(topicId)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-sky-700 bg-sky-50 border border-sky-200 hover:bg-sky-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <PlayCircle className="w-3.5 h-3.5" aria-hidden="true" />
              ویدیوهای این فصل
            </button>
            <button
              type="button"
              onClick={() => onStartQuizForTopic(topicId)}
              className="px-3.5 py-2 text-xs font-medium text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              آزمون فصل {topic.shortTitle}
            </button>
          </div>
        </div>

        {/* Tab Panel 1: Rules */}
        {activeTab === 'rules' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {topic.rules.map((rule, idx) => (
              <article
                key={rule.title}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-3"
              >
                <div className="text-xs text-slate-500">قانون {formatPersianNum(idx + 1, 0)}</div>
                <h3 className="text-base font-semibold text-slate-900">{rule.title}</h3>
                <div className="bg-slate-50 border border-slate-100 rounded-lg px-3 py-2.5">
                  <MathTex tex={rule.latex} block />
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{rule.note}</p>
              </article>
            ))}
          </div>
        )}

        {/* Tab Panel 2: Worked Examples with Step Reveal */}
        {activeTab === 'examples' && (
          <div className="space-y-5">
            {topic.examples.map((ex) => {
              const count = revealedSteps[ex.id] ?? 0;
              const allShown = count >= ex.steps.length;
              return (
                <article
                  key={ex.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-semibold text-slate-900">{ex.title}</h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        ابتدا خودتان حل کنید، سپس مراحل را یکی‌یکی باز کنید.
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {!allShown ? (
                        <>
                          <button
                            type="button"
                            onClick={() => revealNextStep(ex.id, ex.steps.length)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors cursor-pointer"
                          >
                            <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                            نمایش مرحله بعد
                          </button>
                          <button
                            type="button"
                            onClick={() => revealAllSteps(ex.id, ex.steps.length)}
                            className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                          >
                            حل کامل
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => resetSteps(ex.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                        >
                          <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                          مخفی کردن راه‌حل
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3">
                    <MathTex tex={ex.promptLatex} block className="text-lg" />
                  </div>

                  {count > 0 && (
                    <ol className="space-y-3 pt-1">
                      {ex.steps.slice(0, count).map((step, i) => (
                        <li
                          key={i}
                          className="flex flex-col gap-2 pb-3 border-b border-slate-100 last:border-b-0"
                        >
                          <div className="text-sm text-slate-700">
                            <span className="font-semibold text-sky-700 ml-1.5">
                              گام {formatPersianNum(i + 1, 0)}:
                            </span>
                            {step.text}
                          </div>
                          {step.latex && (
                            <div className="bg-slate-50/70 rounded-lg px-3 py-2">
                              <MathTex tex={step.latex} block />
                            </div>
                          )}
                        </li>
                      ))}
                    </ol>
                  )}

                  {allShown && (
                    <div className="bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        پاسخ نهایی
                      </span>
                      <MathTex tex={ex.finalLatex} className="text-base font-semibold text-emerald-900" />
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {/* Tab Panel 3: Common Exam Traps */}
        {activeTab === 'traps' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {topic.traps.map((trap) => (
              <article key={trap.title} className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                <div className="flex items-center gap-2 text-amber-800">
                  <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <h3 className="text-base font-semibold text-slate-900">{trap.title}</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                    <div className="text-[11px] font-medium text-red-700 mb-1">اشتباه رایج</div>
                    <MathTex tex={trap.wrongLatex} block className="text-xs text-red-900" />
                  </div>
                  <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                    <div className="text-[11px] font-medium text-emerald-700 mb-1">روش صحیح</div>
                    <MathTex tex={trap.rightLatex} block className="text-xs text-emerald-900" />
                  </div>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{trap.explanation}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
