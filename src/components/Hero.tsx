import { ArrowRight, Phone } from 'lucide-react';
import { BUSINESS_INFO, MEDIA } from '../data/catalog';

interface HeroProps {
  onOpenQuote: (defaultCategory?: string) => void;
}

const CAPABILITIES = [
  {
    title: 'Seasoned Timber',
    note: 'Direct round logs & custom cut sizes',
  },
  {
    title: 'Carved Main Doors',
    note: 'Hand-sculpted entrance & temple doors',
  },
  {
    title: 'CNC Wood Pillars',
    note: 'Rotary turned columns for porticoes',
  },
  {
    title: 'Solid Wood Furniture',
    note: 'Custom chairs, dining tables & cots',
  },
];

export default function Hero({ onOpenQuote }: HeroProps) {
  return (
    <section id="top" className="border-b border-[var(--color-rule)] bg-[var(--color-canvas)]">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-medium tracking-wide text-[var(--color-muted)]">
              Pandalkudi Road · Vellai Kottai · Aruppukkottai
            </p>

            <h1 className="font-display font-balance mt-5 text-[clamp(2.5rem,4.6vw,4rem)] font-semibold leading-[1.06] tracking-[-0.015em] text-[var(--color-ink)]">
              Timeless timber, carved to last generations.
            </h1>

            <p className="mt-6 max-w-xl text-[15px] leading-[1.7] text-[var(--color-muted)] lg:text-base">
              We supply seasoned hardwood logs, custom-milled door frames, rotary carved
              pillars, hand-sculpted main doors, and solid wood chairs built to your
              exact dimensions in Aruppukkottai.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenQuote()}
                className="inline-flex min-h-[44px] items-center gap-2.5 bg-[var(--color-walnut)] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[var(--color-walnut-hover)]"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[var(--color-rule)] bg-white px-5 py-3 text-sm font-medium text-[var(--color-ink)] tabular-nums transition-colors duration-150 hover:border-[var(--color-walnut)]"
              >
                <Phone className="h-4 w-4 text-[var(--color-walnut)]" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="flex h-full flex-col">
              <div className="relative flex-1 overflow-hidden bg-[var(--color-surface)]">
                <img
                  src={MEDIA.ganeshaDoor}
                  alt="Hand-carved wooden Ganesha main door crafted at Mannar Timbers & Furniture"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/5] w-full object-cover object-center lg:h-full lg:aspect-auto"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-xs text-[var(--color-muted)]">
                <span>Workshop piece · Hand-carved Ganesha main door</span>
                <span className="whitespace-nowrap shrink-0">Made to order</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--color-rule)] bg-[var(--color-surface)]/55">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-[var(--color-rule)] px-6 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:px-8">
          {CAPABILITIES.map((item) => (
            <div
              key={item.title}
              className="py-5 sm:pr-6 lg:px-6 lg:first:pl-0 lg:last:pr-0"
            >
              <h2 className="font-display text-lg font-semibold text-[var(--color-ink)]">
                {item.title}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[var(--color-muted)]">
                {item.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
