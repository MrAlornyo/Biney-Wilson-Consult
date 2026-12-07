import { Compass } from 'lucide-react';
import { useEffect, useState } from 'react';

interface SafeImageProps {
  src?: string | null;
  srcSet?: string;
  sizes?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  isStudioCutout?: boolean;
  sourcePhoto?: string | null;
  priorityReview?: boolean;
  priority?: boolean;
}

export function SafeImage({
  src,
  srcSet,
  sizes,
  alt,
  className = '',
  fallbackLabel,
  isStudioCutout = false,
  sourcePhoto,
  priorityReview = false,
  priority = false,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src, srcSet]);

  if (!src || failed) {
    if (isStudioCutout) {
      return (
        <div
          role="img"
          aria-label={alt}
          className={`flex flex-col justify-between bg-[#f6f4f0] text-[#171717] p-6 border border-[#B8B6B0]/35 text-left ${className}`}
        >
          <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-[0.12em] text-[#171717]/60">
            <span>Studio Documentation</span>
            {priorityReview && <span className="text-[#1B4D38] font-medium">Priority Review</span>}
          </div>

          <div className="my-auto py-4 space-y-2.5">
            {fallbackLabel && (
              <p className="font-serif text-xl sm:text-2xl text-[#171717] leading-snug">
                {fallbackLabel}
              </p>
            )}
            <p className="text-sm text-[#171717]/70 leading-relaxed line-clamp-4">{alt}</p>
          </div>

          <div className="pt-3 border-t border-[#B8B6B0]/35 text-xs text-[#171717]/55">
            {sourcePhoto && <p className="truncate">Ref: {sourcePhoto}</p>}
          </div>
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#D8D0C4]/50 text-[#171717]/70 p-6 text-center ${className}`}
      >
        <Compass className="w-7 h-7 mb-3 stroke-[1.25] text-[#1B4D38]" aria-hidden="true" />
        <span className="font-serif text-base tracking-wide text-[#171717]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
