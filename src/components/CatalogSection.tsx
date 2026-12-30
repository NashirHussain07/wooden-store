import { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import {
  CATALOG_CATEGORIES,
  CATALOG_ITEMS,
  buildWhatsAppUrl,
  type CatalogCategory,
  type CatalogItem,
} from '../data/catalog';
import FurnitureGlyph from './FurnitureGlyph';

interface CatalogSectionProps {
  onSelectPhoto: (imageSrc: string, title: string, caption: string, whatsappPrompt: string) => void;
  onOpenQuote: (defaultCategory?: string) => void;
  onJumpToVideo: () => void;
}

export default function CatalogSection({
  onSelectPhoto,
  onOpenQuote,
  onJumpToVideo,
}: CatalogSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CatalogCategory>('All');

  const filteredItems =
    activeCategory === 'All'
      ? CATALOG_ITEMS
      : CATALOG_ITEMS.filter((item) => item.category === activeCategory);

  const handleCardMediaClick = (item: CatalogItem) => {
    if (item.isVideo) {
      onJumpToVideo();
      return;
    }
    if (item.image) {
      onSelectPhoto(item.image, item.title, item.description, item.whatsappPrompt);
      return;
    }
    onOpenQuote(item.title);
  };

  return (
    <section id="collection" className="border-b border-[var(--color-rule)] bg-[var(--color-canvas)] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--color-rule)] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-[var(--color-muted)]">
              Offerings &amp; Workshop Catalog
            </p>
            <h2 className="font-display font-balance mt-2 text-[clamp(2rem,3.4vw,2.75rem)] font-semibold leading-[1.1] text-[var(--color-ink)]">
              Built to order from honest solid wood.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter collection by category"
            className="flex flex-wrap items-center gap-1 bg-[var(--color-surface)] p-1"
          >
            {CATALOG_CATEGORIES.map((category) => {
              const isActive = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`whitespace-nowrap shrink-0 px-3 py-2 text-xs font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-[var(--color-walnut)] text-white'
                      : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <article key={item.id} className="group flex h-full flex-col">
              <button
                type="button"
                onClick={() => handleCardMediaClick(item)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-surface)] text-left focus-visible:outline-2"
                aria-label={
                  item.isVideo
                    ? `Watch video for ${item.title}`
                    : item.image
                    ? `View larger photo of ${item.title}`
                    : `Request quote for ${item.title}`
                }
              >
                {item.isVideo && item.videoSrc ? (
                  <div className="relative h-full w-full bg-[var(--color-espresso)]">
                    <video
                      src={item.videoSrc}
                      muted
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="inline-flex h-12 w-12 items-center justify-center bg-white/90 text-[var(--color-espresso)] transition-transform duration-200 group-hover:scale-105">
                        <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                      </span>
                    </div>
                    <span className="absolute bottom-3 left-3 text-xs font-medium text-white">
                      Watch CNC carving video
                    </span>
                  </div>
                ) : item.image ? (
                  <img
                    src={item.image}
                    alt={item.imageAlt ?? item.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                      item.imagePosition ?? 'object-center'
                    }`}
                  />
                ) : item.glyph ? (
                  <FurnitureGlyph variant={item.glyph} />
                ) : null}
              </button>

              <div className="mt-4 flex flex-1 flex-col">
                <p className="text-xs text-[var(--color-muted)]">
                  <span>{item.category}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>{item.subtitle}</span>
                </p>

                <h3 className="font-display mt-1.5 text-[22px] font-semibold leading-tight text-[var(--color-ink)]">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                  {item.description}
                </p>

                <p className="mt-3 text-xs text-[var(--color-muted)]">
                  {item.specLine}
                </p>

                <div className="mt-auto pt-5">
                  <div className="flex items-center justify-between gap-4 border-t border-[var(--color-rule)] pt-4">
                  <span className="text-xs font-medium text-[var(--color-ink)]">
                    {item.availability}
                  </span>

                  <a
                    href={buildWhatsAppUrl(item.whatsappPrompt)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-[var(--color-walnut)] transition-colors hover:text-[var(--color-forest)] hover:underline hover:underline-offset-4"
                  >
                    <span>Get Quote</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[var(--color-rule)] pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-[var(--color-muted)]">
            Pricing depends on wood grade, carving detail, and exact dimensions. No fixed catalog markups — direct workshop quotes on WhatsApp or call.
          </p>
          <button
            type="button"
            onClick={() => onOpenQuote('Custom Carpentry Order')}
            className="whitespace-nowrap shrink-0 border border-[var(--color-walnut)] px-5 py-2.5 text-xs font-medium text-[var(--color-walnut)] transition-colors hover:bg-[var(--color-walnut)] hover:text-white"
          >
            Ask for Custom Design
          </button>
        </div>
      </div>
    </section>
  );
}
