import { Code2, GraduationCap } from 'lucide-react';

export const CREATOR_PHOTO = `${import.meta.env.BASE_URL}assets/aistudio/14023849-7a43-452c-8f02-3184667ae09a_3858ef31.png`;

export function CreatorSpotlight() {
  return (
    <section
      aria-label="معرفی توسعه‌دهنده سایت"
      className="relative overflow-hidden rounded-2xl bg-slate-900 text-white border border-slate-800"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
        {/* Bold Portrait Frame */}
        <div className="md:col-span-5 relative min-h-[300px] md:min-h-[360px] bg-slate-950">
          <img
            src={CREATOR_PHOTO}
            alt="امیرعلی محمدی - توسعه‌دهنده وبسایت ریاضی‌یار"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top"
          />
          <div className="hidden md:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-slate-900 to-transparent pointer-events-none" />
          <div className="md:hidden absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-900 to-transparent pointer-events-none" />
        </div>

        {/* Bold Editorial Typography */}
        <div className="md:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-5">
          <div className="text-xs font-medium text-sky-400 tracking-wide">
            سازنده و توسعه‌دهنده وبسایت
          </div>

          <div className="space-y-2.5">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold leading-tight tracking-tight text-white">
              توسعه‌دهنده: امیرعلی محمدی
            </h2>
            <p className="text-lg sm:text-xl font-semibold text-sky-300">
              دانشجوی مهندسی کامپیوتر
            </p>
          </div>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
            طراحی و پیاده‌سازی‌شده با هدف یادگیری سریع‌تر، تصویری و بدون استرس مباحث ریاضی پیش‌دانشگاهی ترم اول — شامل شبیه‌سازهای زنده، بیش از ۳۳۰ نمونه سوال حل‌شده با خروجی PDF و دسترسی مستقیم به بهترین منابع آموزشی.
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-3 border-t border-slate-800 text-xs sm:text-sm text-slate-300">
            <span className="inline-flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-sky-400" aria-hidden="true" />
              مهندسی کامپیوتر
            </span>
            <span className="inline-flex items-center gap-2">
              <Code2 className="w-4 h-4 text-sky-400" aria-hidden="true" />
              طراحی وب تعاملی و ابزارهای آموزشی
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
