import { useMemo, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { TOPICS, VIDEO_LESSONS, type VideoLesson } from '../data/curriculum';
import { formatPersianNum, type TopicId } from '../utils/mathEngine';

interface VideoPageProps {
  initialVideoId?: string;
  initialTopic?: TopicId | 'all';
}

export function VideoPage({ initialVideoId, initialTopic = 'all' }: VideoPageProps) {
  const [topicFilter, setTopicFilter] = useState<TopicId | 'all'>(initialTopic);
  const [platformFilter, setPlatformFilter] = useState<'all' | 'آپارات' | 'یوتیوب'>('all');
  const [activeId, setActiveId] = useState<string>(() => {
    if (initialVideoId && VIDEO_LESSONS.some((v) => v.id === initialVideoId)) {
      return initialVideoId;
    }
    if (initialTopic !== 'all') {
      const firstForTopic = VIDEO_LESSONS.find((v) => v.topic === initialTopic);
      if (firstForTopic) return firstForTopic.id;
    }
    return VIDEO_LESSONS[0].id;
  });

  const activeVideo: VideoLesson = useMemo(
    () => VIDEO_LESSONS.find((v) => v.id === activeId) ?? VIDEO_LESSONS[0],
    [activeId],
  );

  const playlist = useMemo(
    () =>
      VIDEO_LESSONS.filter((v) => {
        if (topicFilter !== 'all' && v.topic !== topicFilter) return false;
        if (platformFilter !== 'all' && v.platform !== platformFilter) return false;
        return true;
      }),
    [topicFilter, platformFilter],
  );

  const activeTopic = TOPICS.find((t) => t.id === activeVideo.topic);

  const handleSelectVideo = (id: string) => {
    setActiveId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-8">
      <div className="pb-5 border-b border-slate-200 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-xs text-slate-500 mb-1">
            ویدیوهای برگزیده · اساتید برتر ریاضی ایران
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            صفحه نمایش فیلم‌های آموزشی
          </h1>
        </div>
        <div className="text-xs text-slate-500">
          {formatPersianNum(VIDEO_LESSONS.length, 0)} جلسه و منبع ویدیویی منتخب
        </div>
      </div>

      {/* Main Player + Details Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-4">
          <div className="w-full aspect-video rounded-xl overflow-hidden bg-slate-900 border border-slate-800 relative flex items-center justify-center">
            <iframe
              key={activeVideo.id}
              src={activeVideo.embedUrl}
              title={activeVideo.title}
              className="w-full h-full border-0"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            />
          </div>

          {/* Active Video Details */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="text-xs text-slate-500">
                  {activeTopic?.shortTitle} · {activeVideo.teacher} · {activeVideo.platform}
                </div>
                <h2 className="text-xl font-bold text-slate-900">{activeVideo.title}</h2>
              </div>

              <a
                href={activeVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-sky-700 bg-sky-50 border border-sky-200 hover:bg-sky-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                تماشا در {activeVideo.platform}
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">{activeVideo.description}</p>

            <div className="border-t border-slate-100 pt-3">
              <div className="text-xs font-semibold text-slate-800 mb-2">سرفصل‌های این ویدیو:</div>
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-600">
                {activeVideo.highlights.map((h) => (
                  <li key={h} className="bg-slate-50 border border-slate-100 rounded-lg px-3 py-2">
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Playlist Column */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-4 space-y-4">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="text-sm font-bold text-slate-900">لیست ویدیوهای آموزشی</div>
              <span className="text-[11px] text-slate-500">{formatPersianNum(playlist.length, 0)} ویدیو</span>
            </div>

            <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg" role="tablist" aria-label="فیلتر پلتفرم ویدیو">
              {(['all', 'آپارات', 'یوتیوب'] as const).map((plat) => (
                <button
                  key={plat}
                  type="button"
                  role="tab"
                  aria-selected={platformFilter === plat}
                  onClick={() => setPlatformFilter(plat)}
                  className={`px-2 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    platformFilter === plat
                      ? plat === 'یوتیوب'
                        ? 'bg-white text-red-700 shadow-xs'
                        : 'bg-white text-sky-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {plat === 'all' ? 'همه منابع' : plat}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg" role="tablist" aria-label="فیلتر مبحث ویدیو">
              <button
                type="button"
                role="tab"
                aria-selected={topicFilter === 'all'}
                onClick={() => setTopicFilter('all')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer ${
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
                  className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer ${
                    topicFilter === t.id ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.shortTitle}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2 max-h-[540px] overflow-y-auto pl-1">
            {playlist.map((vid) => {
              const selected = vid.id === activeVideo.id;
              return (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => handleSelectVideo(vid.id)}
                  className={`w-full text-right p-3 rounded-lg border transition-colors cursor-pointer space-y-1 ${
                    selected
                      ? 'bg-sky-50 border-sky-300'
                      : 'bg-white border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
                    <span>{vid.teacher}</span>
                    <span className={selected ? 'text-sky-700 font-semibold' : ''}>{vid.platform}</span>
                  </div>
                  <div className="text-xs font-semibold text-slate-900 leading-relaxed">
                    {vid.title}
                  </div>
                  <div className="text-[11px] text-slate-500">{vid.durationLabel}</div>
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}
