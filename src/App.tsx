import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ClipboardCheck,
  FileText,
  FlaskConical,
  Home,
  Play,
  PlayCircle,
} from 'lucide-react';
import { FORMULAS, QUIZ_QUESTIONS, TOPICS, VIDEO_LESSONS } from './data/curriculum';
import { PROBLEM_BANK } from './utils/problemBank';
import {
  computeQuizStats,
  formatPersianNum,
  type TopicId,
} from './utils/mathEngine';
import { HeroPreview } from './components/HeroPreview';
import { TopicView } from './components/TopicView';
import { QuizView } from './components/QuizView';
import { FormulaSheetView } from './components/FormulaSheetView';
import { ProblemBankView } from './components/ProblemBankView';
import { VideoPage } from './components/VideoPage';
import { CREATOR_PHOTO, CreatorSpotlight } from './components/CreatorSpotlight';
import { MathTex } from './components/MathTex';

type AppRoute = 'home' | 'topic' | 'problems' | 'videos' | 'quiz' | 'formulas';

const STORAGE_QUIZ_KEY = 'riaziyar_quiz_answers_v1';
const STORAGE_BOOKMARKS_KEY = 'riaziyar_bookmarks_v1';

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => {
    if (typeof window !== 'undefined' && window.location.search.includes('autostart=1')) {
      return 'topic';
    }
    return 'home';
  });
  const [activeTopic, setActiveTopic] = useState<TopicId>('integrals');
  const [problemsInitialTopic, setProblemsInitialTopic] = useState<TopicId | 'all'>('identities');
  const [videoLaunch, setVideoLaunch] = useState<{ topic?: TopicId | 'all'; videoId?: string }>({});
  const [quizInitialTopic, setQuizInitialTopic] = useState<TopicId | 'all'>('all');

  const [answers, setAnswers] = useState<Record<string, number>>(() =>
    typeof window !== 'undefined' ? readJson(STORAGE_QUIZ_KEY, {}) : {},
  );
  const [bookmarks, setBookmarks] = useState<string[]>(() =>
    typeof window !== 'undefined' ? readJson(STORAGE_BOOKMARKS_KEY, []) : [],
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_QUIZ_KEY, JSON.stringify(answers));
    } catch {
      // Ignore storage quota errors
    }
  }, [answers]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarks]);

  const quizStats = useMemo(() => computeQuizStats(QUIZ_QUESTIONS, answers), [answers]);

  const navigate = (nextRoute: AppRoute) => {
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openTopic = (topicId: TopicId) => {
    setActiveTopic(topicId);
    setRoute('topic');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openQuizForTopic = (topicId: TopicId | 'all') => {
    setQuizInitialTopic(topicId);
    setRoute('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProblems = (topicId: TopicId | 'all' = 'identities') => {
    setProblemsInitialTopic(topicId);
    setRoute('problems');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openVideos = (opts: { topic?: TopicId | 'all'; videoId?: string } = {}) => {
    setVideoLaunch(opts);
    setRoute('videos');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const featuredVideos = useMemo(() => {
    const seen = new Set<TopicId>();
    const list = [];
    for (const v of VIDEO_LESSONS) {
      if (!seen.has(v.topic)) {
        seen.add(v.topic);
        list.push(v);
      }
      if (list.length === 6) break;
    }
    return list;
  }, []);

  const handleSelectAnswer = (questionId: string, optionIndex: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleToggleBookmark = (formulaId: string) => {
    setBookmarks((prev) =>
      prev.includes(formulaId) ? prev.filter((id) => id !== formulaId) : [...prev, formulaId],
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-6 sm:gap-8">
          {/* Zone 1: Enlarged brand logo avatar + wordmark */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="inline-flex items-center gap-3 text-xl font-bold tracking-tight text-slate-900 hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <img
              src={CREATOR_PHOTO}
              alt="لوگوی ریاضی‌یار"
              referrerPolicy="no-referrer"
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover object-top border-2 border-white ring-2 ring-sky-600/25 shadow-sm shrink-0"
            />
            <span>ریاضی‌یار</span>
          </button>

          {/* Zone 2: 5 clean single-line navigation links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600" aria-label="منوی اصلی">
            <button
              type="button"
              onClick={() => openTopic(activeTopic)}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 pb-0.5 border-b-2 cursor-pointer ${
                route === 'topic' ? 'text-sky-700 border-sky-700' : 'border-transparent'
              }`}
            >
              آزمایشگاه
            </button>
            <button
              type="button"
              onClick={() => openProblems('identities')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 pb-0.5 border-b-2 cursor-pointer ${
                route === 'problems' ? 'text-sky-700 border-sky-700' : 'border-transparent'
              }`}
            >
              بانک سوالات
            </button>
            <button
              type="button"
              onClick={() => openVideos({ topic: 'all' })}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 pb-0.5 border-b-2 cursor-pointer ${
                route === 'videos' ? 'text-sky-700 border-sky-700' : 'border-transparent'
              }`}
            >
              ویدیوها
            </button>
            <button
              type="button"
              onClick={() => openQuizForTopic('all')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 pb-0.5 border-b-2 cursor-pointer ${
                route === 'quiz' ? 'text-sky-700 border-sky-700' : 'border-transparent'
              }`}
            >
              آزمون
            </button>
            <button
              type="button"
              onClick={() => navigate('formulas')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 pb-0.5 border-b-2 cursor-pointer ${
                route === 'formulas' ? 'text-sky-700 border-sky-700' : 'border-transparent'
              }`}
            >
              فرمول‌نامه
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => openTopic('identities')}
              className="inline-flex items-center px-3.5 sm:px-4 py-2 text-xs font-medium text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              شروع یادگیری
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 print:p-0 print:max-w-none">
        {route === 'home' && (
          <div className="space-y-12">
            {/* Hero Split Section */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center space-y-6 py-2">
                <div className="text-xs font-medium text-sky-700">
                  ریاضی پیش‌دانشگاهی · ترم اول
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-slate-900 leading-[1.3] tracking-tight">
                  ریاضی پیش‌دانشگاهی را تصویری، ساده و با بیش از ۳۳۰ نمونه سوال یاد بگیرید
                </h1>
                <p className="text-base text-slate-600 leading-relaxed max-w-xl">
                  شامل اتحادها، جذرگیری و ریشه‌گیری، ضرب و تقسیم کسرها، معادله و نامعادله، مشتق و انتگرال — همراه با شبیه‌ساز زنده، ویدیوهای اساتید برتر ایران، کپی سریع و خروجی PDF.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => openProblems('identities')}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    بانک ۳۳۰ نمونه سوال
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openVideos({ topic: 'all' })}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Play className="w-4 h-4 text-sky-700" aria-hidden="true" />
                    ویدیوهای اساتید برتر
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <HeroPreview onOpenTopic={(t) => openTopic(t)} />
              </div>
            </section>

            {/* Clean 4-column Summary Strip */}
            <section
              aria-label="خلاصه محتوای آموزشی"
              className="grid grid-cols-2 lg:grid-cols-4 border-y border-slate-200 divide-x divide-x-reverse divide-slate-200 bg-white rounded-xl border"
            >
              <div className="p-5 space-y-1">
                <div className="text-2xl font-bold text-slate-900 tabular-nums">{formatPersianNum(TOPICS.length, 0)}</div>
                <div className="text-xs text-slate-500">فصل اصلی ترم اول</div>
              </div>
              <div className="p-5 space-y-1">
                <div className="text-2xl font-bold text-slate-900 tabular-nums">{formatPersianNum(PROBLEM_BANK.length, 0)}</div>
                <div className="text-xs text-slate-500">نمونه سوال حل‌شده با PDF</div>
              </div>
              <div className="p-5 space-y-1">
                <div className="text-2xl font-bold text-slate-900 tabular-nums">{formatPersianNum(FORMULAS.length, 0)}</div>
                <div className="text-xs text-slate-500">فرمول کلیدی و نشان‌پذیر</div>
              </div>
              <div className="p-5 space-y-1">
                <div className="text-2xl font-bold text-sky-700 tabular-nums">
                  {quizStats.answeredCount > 0 ? `${formatPersianNum(quizStats.accuracy, 0)}٪` : formatPersianNum(QUIZ_QUESTIONS.length, 0)}
                </div>
                <div className="text-xs text-slate-500">
                  {quizStats.answeredCount > 0
                    ? `دقت آزمون (${formatPersianNum(quizStats.answeredCount, 0)} پاسخ)`
                    : 'سوال تستی با پاسخ تشریحی'}
                </div>
              </div>
            </section>

            {/* Chapters Grid */}
            <section aria-labelledby="chapters-heading" className="space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 id="chapters-heading" className="text-2xl font-bold text-slate-900">
                    سرفصل‌های آموزشی
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    روی هر فصل کلیک کنید تا وارد آزمایشگاه تعاملی و درسنامه همان مبحث شوید.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('formulas')}
                  className="text-sm font-medium text-sky-700 hover:text-sky-900 hover:underline cursor-pointer"
                >
                  مشاهده فرمول‌نامه کامل
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {TOPICS.map((topic) => {
                  const tStat = quizStats.byTopic[topic.id];
                  return (
                    <article
                      key={topic.id}
                      className="bg-white border border-slate-200 hover:border-sky-300 rounded-xl p-5 flex flex-col gap-3.5 transition-colors"
                    >
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span>
                          فصل {topic.index} · {formatPersianNum(topic.studyMinutes, 0)} دقیقه
                        </span>
                        <span className="tabular-nums">
                          {tStat.answered > 0
                            ? `آزمون: ${formatPersianNum(tStat.correct, 0)}/${formatPersianNum(tStat.total, 0)}`
                            : `${formatPersianNum(55, 0)} نمونه سوال`}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-lg font-bold text-slate-900 mb-1.5">{topic.title}</h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{topic.summary}</p>
                      </div>

                      <div className="bg-slate-50 border border-slate-100 rounded-lg px-3 py-2.5">
                        <MathTex tex={topic.keyLatex} block className="text-sm" />
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 mt-auto">
                        <button
                          type="button"
                          onClick={() => openTopic(topic.id)}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-sky-700 hover:text-sky-900 cursor-pointer"
                        >
                          {topic.id === 'equations' ? 'حل‌کننده درجه دوم و درسنامه' : 'درسنامه و آزمایشگاه'}
                          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openProblems(topic.id)}
                          className="text-xs font-medium text-slate-600 hover:text-slate-900 hover:underline cursor-pointer"
                        >
                          ۵۵ سوال و PDF
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* Curated Iranian Math Teachers Video Links */}
            <section aria-labelledby="videos-heading" className="space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 id="videos-heading" className="text-2xl font-bold text-slate-900">
                    ویدیوهای واقعی از آپارات و یوتیوب
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    تمام ویدیوها از آپارات و یوتیوب بررسی و تأیید شده‌اند؛ با کلیک روی هر کارت مستقیم داخل سایت پخش می‌شوند.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openVideos({ topic: 'all' })}
                  className="text-sm font-medium text-sky-700 hover:text-sky-900 hover:underline cursor-pointer"
                >
                  مشاهده همه ویدیوها ({formatPersianNum(VIDEO_LESSONS.length, 0)})
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {featuredVideos.map((vid) => {
                  const tMeta = TOPICS.find((t) => t.id === vid.topic);
                  return (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => openVideos({ videoId: vid.id, topic: 'all' })}
                      className="text-right bg-white border border-slate-200 hover:border-sky-300 rounded-xl p-5 flex flex-col gap-3 transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span>{tMeta?.shortTitle} · {vid.platform}</span>
                        <span className="w-8 h-8 rounded-full bg-sky-50 text-sky-700 group-hover:bg-sky-700 group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                          <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 leading-relaxed">
                        {vid.title}
                      </h3>
                      <div className="text-xs text-slate-600 mt-auto pt-2 border-t border-slate-100 flex items-center justify-between">
                        <span>{vid.teacher}</span>
                        <span className="text-sky-700 font-medium">پخش در سایت</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Prominent Creator Spotlight */}
            <CreatorSpotlight />
          </div>
        )}

        {route === 'topic' && (
          <TopicView
            topicId={activeTopic}
            onSelectTopic={setActiveTopic}
            onStartQuizForTopic={openQuizForTopic}
            onOpenProblems={openProblems}
            onOpenVideos={(t) => openVideos({ topic: t })}
          />
        )}

        {route === 'problems' && (
          <ProblemBankView key={problemsInitialTopic} initialTopic={problemsInitialTopic} />
        )}

        {route === 'videos' && (
          <VideoPage
            key={`${videoLaunch.topic ?? 'all'}-${videoLaunch.videoId ?? 'first'}`}
            initialVideoId={videoLaunch.videoId}
            initialTopic={videoLaunch.topic}
          />
        )}

        {route === 'quiz' && (
          <QuizView
            initialTopic={quizInitialTopic}
            answers={answers}
            onSelectAnswer={handleSelectAnswer}
            onResetAll={() => setAnswers({})}
          />
        )}

        {route === 'formulas' && (
          <FormulaSheetView
            bookmarkedIds={bookmarks}
            onToggleBookmark={handleToggleBookmark}
          />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="no-print border-t border-slate-200 bg-white mt-12 pb-20 md:pb-0">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <img
              src={CREATOR_PHOTO}
              alt="امیرعلی محمدی"
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full object-cover object-top border-2 border-white ring-1 ring-slate-300 shadow-xs"
            />
            <span>ریاضی‌یار · توسعه‌دهنده: امیرعلی محمدی (دانشجوی مهندسی کامپیوتر)</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {TOPICS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => openTopic(t.id)}
                className="hover:text-slate-900 cursor-pointer"
              >
                {t.shortTitle}
              </button>
            ))}
            <button type="button" onClick={() => openProblems('identities')} className="hover:text-slate-900 cursor-pointer">بانک سوالات</button>
            <button type="button" onClick={() => openVideos({ topic: 'all' })} className="hover:text-slate-900 cursor-pointer">ویدیوها</button>
          </div>
        </div>
      </footer>

      {/* Fixed Mobile Bottom Navigation Bar */}
      <nav
        aria-label="منوی پایین موبایل"
        className="md:hidden no-print fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_20px_rgba(15,23,42,0.07)] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-6 h-16">
          {[
            { id: 'home', label: 'خانه', icon: Home, active: route === 'home', action: () => navigate('home') },
            { id: 'topic', label: 'آزمایشگاه', icon: FlaskConical, active: route === 'topic', action: () => openTopic(activeTopic) },
            { id: 'problems', label: 'سوالات', icon: FileText, active: route === 'problems', action: () => openProblems('identities') },
            { id: 'videos', label: 'ویدیو', icon: PlayCircle, active: route === 'videos', action: () => openVideos({ topic: 'all' }) },
            { id: 'quiz', label: 'آزمون', icon: ClipboardCheck, active: route === 'quiz', action: () => openQuizForTopic('all') },
            { id: 'formulas', label: 'فرمول', icon: BookOpen, active: route === 'formulas', action: () => navigate('formulas') },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.action}
                aria-current={item.active ? 'page' : undefined}
                className={`relative flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                  item.active ? 'text-sky-700' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {item.active && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 inset-x-3 h-[2.5px] rounded-b-full bg-sky-700"
                  />
                )}
                <Icon className="w-5 h-5" strokeWidth={item.active ? 2.25 : 1.75} aria-hidden="true" />
                <span className={`text-[10px] leading-none whitespace-nowrap ${item.active ? 'font-bold' : 'font-medium'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
