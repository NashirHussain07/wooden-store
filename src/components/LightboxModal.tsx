import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/catalog';

export interface LightboxSlide {
  src: string;
  alt: string;
  title: string;
  caption: string;
  whatsappPrompt: string;
}

interface LightboxModalProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export default function LightboxModal({
  slides,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (slides.length > 1 && event.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % slides.length);
      }
      if (slides.length > 1 && event.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, slides.length, onClose, onChangeIndex]);

  if (activeIndex === null || !slides[activeIndex]) {
    return null;
  }

  const current = slides[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#110f0d]/95 p-4 text-[#f5f2ed] sm:p-8"
      onClick={onClose}
    >
      <div
        className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="text-xs text-[#b5ada3] tabular-nums">
            {slides.length > 1 ? `${activeIndex + 1} / ${slides.length} · ` : ''}
            Mannar Timbers &amp; Furniture
          </p>
          <h3 className="font-display truncate text-2xl font-semibold text-white">
            {current.title}
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#3a332d] text-white transition-colors hover:bg-white/10"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div
        className="relative mx-auto my-4 flex w-full max-w-5xl flex-1 items-center justify-center overflow-hidden"
        onClick={(event) => event.stopPropagation()}
      >
        {slides.length > 1 && (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + slides.length) % slides.length)}
            aria-label="Previous photo"
            className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center bg-black/60 text-white transition-colors hover:bg-black/85 sm:left-4"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <img
          src={current.src}
          alt={current.alt}
          referrerPolicy="no-referrer"
          className="max-h-[70vh] w-auto max-w-full object-contain"
        />

        {slides.length > 1 && (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % slides.length)}
            aria-label="Next photo"
            className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center bg-black/60 text-white transition-colors hover:bg-black/85 sm:right-4"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      <div
        className="mx-auto flex w-full max-w-5xl flex-col items-start justify-between gap-4 border-t border-[#2d2722] pt-4 sm:flex-row sm:items-center"
        onClick={(event) => event.stopPropagation()}
      >
        <p className="max-w-2xl text-sm text-[#c7bfb5]">{current.caption}</p>
        <a
          href={buildWhatsAppUrl(current.whatsappPrompt)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap bg-[#f5f2ed] px-5 py-2.5 text-xs font-semibold text-[#171412] transition-colors hover:bg-[#e5dfd6]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Inquire on WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
