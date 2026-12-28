import { useState } from 'react';
import { MathTex } from './MathTex';

type PreviewMode = 'integral' | 'derivative' | 'identity';

export function HeroPreview({ onOpenTopic }: { onOpenTopic: (topic: 'integrals' | 'derivatives' | 'identities') => void }) {
  const [mode, setMode] = useState<PreviewMode>('integral');

  const handleOpen = () => {
    if (mode === 'integral') onOpenTopic('integrals');
    else if (mode === 'derivative') onOpenTopic('derivatives');
    else onOpenTopic('identities');
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between h-full graph-paper-bg">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg" role="tablist" aria-label="پیش‌نمایش تعاملی">
          <button
            role="tab"
            aria-selected={mode === 'integral'}
            type="button"
            onClick={() => setMode('integral')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'integral' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            انتگرال
          </button>
          <button
            role="tab"
            aria-selected={mode === 'derivative'}
            type="button"
            onClick={() => setMode('derivative')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'derivative' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            مشتق
          </button>
          <button
            role="tab"
            aria-selected={mode === 'identity'}
            type="button"
            onClick={() => setMode('identity')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'identity' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            اتحاد
          </button>
        </div>

        <button
          type="button"
          onClick={handleOpen}
          className="text-xs font-medium text-sky-700 hover:text-sky-900 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
        >
          باز کردن آزمایشگاه
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center py-2" dir="ltr">
        {mode === 'integral' && (
          <svg viewBox="0 0 360 210" className="w-full h-auto max-w-[380px]" role="img" aria-label="پیش‌نمایش مساحت زیر منحنی انتگرال">
            <line x1="36" y1="176" x2="338" y2="176" stroke="#94a3b8" strokeWidth="1.2" />
            <line x1="60" y1="18" x2="60" y2="192" stroke="#94a3b8" strokeWidth="1.2" />
            <path d="M 96 176 L 96 146 L 136 146 L 136 176 Z" fill="#0284c7" fillOpacity="0.22" stroke="#0284c7" strokeWidth="1.2" />
            <path d="M 136 176 L 136 118 L 176 118 L 176 176 Z" fill="#0284c7" fillOpacity="0.22" stroke="#0284c7" strokeWidth="1.2" />
            <path d="M 176 176 L 176 86 L 216 86 L 216 176 Z" fill="#0284c7" fillOpacity="0.22" stroke="#0284c7" strokeWidth="1.2" />
            <path d="M 216 176 L 216 56 L 256 56 L 256 176 Z" fill="#0284c7" fillOpacity="0.22" stroke="#0284c7" strokeWidth="1.2" />
            <path d="M 256 176 L 256 38 L 296 38 L 296 176 Z" fill="#0284c7" fillOpacity="0.22" stroke="#0284c7" strokeWidth="1.2" />
            <path d="M 60 162 Q 160 150 315 24" fill="none" stroke="#0f172a" strokeWidth="2.4" />
            <text x="96" y="192" textAnchor="middle" fill="#059669" fontSize="11" fontWeight="600">a</text>
            <text x="296" y="192" textAnchor="middle" fill="#059669" fontSize="11" fontWeight="600">b</text>
          </svg>
        )}

        {mode === 'derivative' && (
          <svg viewBox="0 0 360 210" className="w-full h-auto max-w-[380px]" role="img" aria-label="پیش‌نمایش خط مماس مشتق">
            <line x1="36" y1="176" x2="338" y2="176" stroke="#94a3b8" strokeWidth="1.2" />
            <line x1="60" y1="18" x2="60" y2="192" stroke="#94a3b8" strokeWidth="1.2" />
            <path d="M 55 168 Q 165 160 308 26" fill="none" stroke="#0369a1" strokeWidth="2.5" />
            <line x1="108" y1="168" x2="300" y2="42" stroke="#d97706" strokeWidth="2.2" />
            <line x1="204" y1="105" x2="262" y2="105" stroke="#64748b" strokeWidth="1.1" strokeDasharray="3 3" />
            <line x1="262" y1="105" x2="262" y2="67" stroke="#64748b" strokeWidth="1.1" strokeDasharray="3 3" />
            <circle cx="204" cy="105" r="5.5" fill="#d97706" stroke="#ffffff" strokeWidth="2" />
            <text x="234" y="120" textAnchor="middle" fill="#475569" fontSize="11">Δx</text>
            <text x="278" y="90" textAnchor="middle" fill="#475569" fontSize="11">Δy</text>
          </svg>
        )}

        {mode === 'identity' && (
          <svg viewBox="0 0 360 210" className="w-full h-auto max-w-[380px]" role="img" aria-label="پیش‌نمایش هندسی اتحاد مربع مجموع">
            <g transform="translate(95, 16)">
              <rect x="0" y="0" width="110" height="110" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
              <text x="55" y="60" textAnchor="middle" fill="#0369a1" fontSize="15" fontWeight="600">a²</text>
              <rect x="110" y="0" width="62" height="110" fill="#d1fae5" stroke="#059669" strokeWidth="1.5" />
              <text x="141" y="60" textAnchor="middle" fill="#047857" fontSize="13" fontWeight="600">ab</text>
              <rect x="0" y="110" width="110" height="62" fill="#d1fae5" stroke="#059669" strokeWidth="1.5" />
              <text x="55" y="146" textAnchor="middle" fill="#047857" fontSize="13" fontWeight="600">ab</text>
              <rect x="110" y="110" width="62" height="62" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
              <text x="141" y="146" textAnchor="middle" fill="#b45309" fontSize="13" fontWeight="600">b²</text>
            </g>
          </svg>
        )}
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5">
        <MathTex
          tex={
            mode === 'integral'
              ? '\\int_a^b f(x)\\,dx = F(b) - F(a)'
              : mode === 'derivative'
              ? "f'(x_0) = \\lim_{h \\to 0} \\frac{f(x_0+h)-f(x_0)}{h}"
              : '(a+b)^2 = a^2 + 2ab + b^2'
          }
          block
        />
      </div>
    </div>
  );
}
