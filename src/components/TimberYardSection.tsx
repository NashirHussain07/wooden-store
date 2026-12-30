import { Expand } from 'lucide-react';
import { YARD_GALLERY, type GalleryPhoto } from '../data/catalog';

interface TimberYardSectionProps {
  onOpenLightbox: (index: number) => void;
}

function PhotoTile({
  photo,
  aspectClass,
  onClick,
}: {
  photo: GalleryPhoto;
  aspectClass: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex w-full flex-col text-left focus-visible:outline-2"
      aria-label={`View larger photo: ${photo.title}`}
    >
      <div className={`relative w-full overflow-hidden bg-[var(--color-surface)] ${aspectClass}`}>
        <img
          src={photo.src}
          alt={photo.alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center bg-black/55 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
          <Expand className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-lg font-semibold text-[var(--color-ink)]">
          {photo.title}
        </h3>
        <span className="whitespace-nowrap shrink-0 text-xs text-[var(--color-muted)]">
          {photo.locationLabel}
        </span>
      </div>
      <p className="mt-1 text-xs leading-relaxed text-[var(--color-muted)]">
        {photo.caption}
      </p>
    </button>
  );
}

export default function TimberYardSection({ onOpenLightbox }: TimberYardSectionProps) {
  const [featured, second, third, fourth, fifth, sixth] = YARD_GALLERY;

  return (
    <section id="yard" className="border-b border-[var(--color-rule)] bg-[var(--color-canvas)] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--color-rule)] pb-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-[var(--color-muted)]">
              Yard &amp; Workshop Archive
            </p>
            <h2 className="font-display font-balance mt-2 text-[clamp(2rem,3.4vw,2.75rem)] font-semibold leading-[1.1] text-[var(--color-ink)]">
              Direct stock from our Pandalkudi Road yard.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[var(--color-muted)]">
            Click any photograph to inspect grain texture, yard stock, and finished carving work in full detail.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <PhotoTile
              photo={featured}
              aspectClass="aspect-[4/3]"
              onClick={() => onOpenLightbox(0)}
            />
          </div>
          <div className="flex flex-col gap-8 lg:col-span-4">
            <PhotoTile
              photo={second}
              aspectClass="aspect-[4/3]"
              onClick={() => onOpenLightbox(1)}
            />
            <PhotoTile
              photo={third}
              aspectClass="aspect-[4/3]"
              onClick={() => onOpenLightbox(2)}
            />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
          <PhotoTile
            photo={fourth}
            aspectClass="aspect-[4/3]"
            onClick={() => onOpenLightbox(3)}
          />
          <PhotoTile
            photo={fifth}
            aspectClass="aspect-[4/3]"
            onClick={() => onOpenLightbox(4)}
          />
          <PhotoTile
            photo={sixth}
            aspectClass="aspect-[4/3]"
            onClick={() => onOpenLightbox(5)}
          />
        </div>
      </div>
    </section>
  );
}
