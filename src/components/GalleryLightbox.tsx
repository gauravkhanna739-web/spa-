import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../data/spaContent';
import { ResilientImage } from './ResilientImage';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (idx: number) => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
}: GalleryLightboxProps) {
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, items.length, onClose, onSelectIndex]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const current = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0A08]/95 backdrop-blur-sm p-4 md:p-8"
      onClick={onClose}
      onTouchStart={(e) => setTouchStartX(e.touches[0]?.clientX ?? null)}
      onTouchEnd={(e) => {
        if (touchStartX === null) return;
        const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX;
        if (delta > 50) onSelectIndex((activeIndex - 1 + items.length) % items.length);
        if (delta < -50) onSelectIndex((activeIndex + 1) % items.length);
        setTouchStartX(null);
      }}
    >
      <div
        className="relative w-full max-w-5xl bg-[#15120E] border border-[#C9A45C]/30 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#C9A45C]/15">
          <div>
            <p className="font-display text-xl text-[#F7F2E8]">{current.title}</p>
            <p className="text-xs text-[#A99E8D]">{current.subtitle}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-[#A99E8D] tabular-nums">
              {activeIndex + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close gallery viewer"
              className="p-2 text-[#E2C585] hover:text-[#F7F2E8] hover:bg-[#C9A45C]/10 transition-colors focus-visible:outline-2 focus-visible:outline-[#C9A45C]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="relative aspect-[16/10] w-full bg-[#0B0A08]">
          <ResilientImage
            src={current.imageUrl}
            alt={current.title}
            title={current.title}
            loading="eager"
            className="w-full h-full object-cover"
          />

          <button
            type="button"
            aria-label="Previous sanctuary photograph"
            onClick={() => onSelectIndex((activeIndex - 1 + items.length) % items.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-[#0B0A08]/80 border border-[#C9A45C]/40 text-[#E2C585] hover:bg-[#C9A45C] hover:text-[#0B0A08] transition-colors focus-visible:outline-2 focus-visible:outline-[#C9A45C]"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            aria-label="Next sanctuary photograph"
            onClick={() => onSelectIndex((activeIndex + 1) % items.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-[#0B0A08]/80 border border-[#C9A45C]/40 text-[#E2C585] hover:bg-[#C9A45C] hover:text-[#0B0A08] transition-colors focus-visible:outline-2 focus-visible:outline-[#C9A45C]"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
