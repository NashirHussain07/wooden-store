import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/catalog';

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-rule)] bg-[var(--color-canvas)] py-12">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div>
            <p className="font-display text-2xl font-semibold text-[var(--color-ink)]">
              {BUSINESS_INFO.name}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[var(--color-muted)]">
              {BUSINESS_INFO.addressFull}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 text-xs font-medium text-[var(--color-muted)]">
            <a href="#collection" className="hover:text-[var(--color-ink)]">
              Collection
            </a>
            <a href="#craftsmanship" className="hover:text-[var(--color-ink)]">
              Craftsmanship
            </a>
            <a href="#yard" className="hover:text-[var(--color-ink)]">
              Timber Yard
            </a>
            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--color-ink)]"
            >
              Google Maps
            </a>
            <a
              href={buildWhatsAppUrl('Hello Mannar Timbers & Furniture, I would like to make an inquiry.')}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--color-ink)]"
            >
              WhatsApp
            </a>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="tabular-nums hover:text-[var(--color-ink)]"
            >
              {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-[var(--color-rule)] pt-6 text-xs text-[var(--color-muted)]">
          © {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
