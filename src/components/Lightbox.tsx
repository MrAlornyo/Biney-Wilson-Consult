import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect } from 'react';
import { SafeImage } from './SafeImage';
import { classifyAssetStage } from '../utils/mediaStage';

interface LightboxProps {
  images: string[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
  title?: string;
  isStudioCutout?: boolean;
}

export function Lightbox({
  images,
  activeIndex,
  onClose,
  onChangeIndex,
  title,
  isStudioCutout = false,
}: LightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % images.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, images.length, onChangeIndex, onClose]);

  if (activeIndex === null || images.length === 0) return null;

  const currentSrc = images[activeIndex];
  const currentStage = classifyAssetStage(currentSrc);
  const useStudioPlaster = isStudioCutout && currentStage === 'Finished Piece';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Full-screen project photograph viewer"
      className="fixed inset-0 z-50 bg-black/95 text-[#F5F3EF] flex flex-col justify-between p-4 sm:p-8"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="text-xs sm:text-sm font-sans tracking-wider text-[#B8B6B0] tabular-nums">
          {title ? `${title} · ` : ''}
          <span className="text-[#D4AF5A]">{currentStage}</span>
          {' · '}
          {String(activeIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery viewer"
          className="inline-flex items-center gap-2 min-h-[44px] px-3 py-2 text-xs uppercase tracking-[0.12em] text-[#F5F3EF] hover:text-[#D4AF5A] transition-colors focus-visible:outline-2 focus-visible:outline-[#D4AF5A]"
        >
          <span>Close</span>
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
        <SafeImage
          src={currentSrc}
          alt={`${title || 'Project'} — ${currentStage} plate ${activeIndex + 1}`}
          fallbackLabel={title}
          isStudioCutout={useStudioPlaster}
          className={`max-h-[78vh] max-w-full object-contain select-none ${
            useStudioPlaster ? 'bg-[#f6f4f0] p-4 rounded-sm' : ''
          }`}
        />

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex - 1 + images.length) % images.length)}
              aria-label="Previous image"
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-black/60 border border-white/20 text-[#F5F3EF] hover:bg-[#1B4D38] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex + 1) % images.length)}
              aria-label="Next image"
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-black/60 border border-white/20 text-[#F5F3EF] hover:bg-[#1B4D38] transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="flex items-center justify-center gap-2 overflow-x-auto py-1">
          {images.map((img, idx) => (
            <button
              key={`${img}-${idx}`}
              type="button"
              onClick={() => onChangeIndex(idx)}
              aria-label={`View image ${idx + 1}`}
              className={`w-14 h-12 overflow-hidden border transition-opacity ${
                idx === activeIndex ? 'border-[#1B4D38] opacity-100' : 'border-white/20 opacity-50 hover:opacity-80'
              } ${isStudioCutout ? 'bg-[#f6f4f0] p-0.5' : ''}`}
            >
              <SafeImage
                src={img}
                alt={`Thumbnail ${idx + 1}`}
                className={`w-full h-full ${isStudioCutout ? 'object-contain' : 'object-cover'}`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
