import { useMemo } from 'react';
import katex from 'katex';

interface MathTexProps {
  tex: string;
  block?: boolean;
  className?: string;
}

export function MathTex({ tex, block = false, className = '' }: MathTexProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: block,
        throwOnError: false,
        strict: false,
        trust: false,
      });
    } catch {
      return '';
    }
  }, [tex, block]);

  if (!html) {
    return (
      <span dir="ltr" className={`font-mono text-sm ${className}`}>
        {tex}
      </span>
    );
  }

  if (block) {
    return (
      <div
        dir="ltr"
        className={`math-block-ltr ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      dir="ltr"
      className={`math-ltr ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
