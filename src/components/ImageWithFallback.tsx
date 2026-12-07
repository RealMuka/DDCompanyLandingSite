import { useState } from 'react';
import { Flame } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackTitle = 'DD-Company',
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);
  const base = import.meta.env.BASE_URL;

  const resolvedSrc = src.startsWith('/') ? `${base}${src.slice(1)}` : src;

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1A202C] to-[#12161F] text-white/80 p-6 ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F25C05]/15 text-[#F25C05]">
          <Flame className="h-6 w-6" />
        </div>
        <span className="text-sm font-medium text-white/90 text-center">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
