import { ArrowRight } from 'lucide-react';
import { MEDIA, PROCESS_STEPS } from '../data/catalog';

interface CraftsmanshipBandProps {
  onOpenQuote: (defaultCategory?: string) => void;
}

export default function CraftsmanshipBand({ onOpenQuote }: CraftsmanshipBandProps) {
  return (
    <section
      id="craftsmanship"
      className="bg-[var(--color-espresso)] py-16 text-[#f5f2ed] lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <figure>
              <div className="overflow-hidden bg-black">
                <video
                  src={MEDIA.cncPillarVideo}
                  controls
                  playsInline
                  preload="metadata"
                  className="mx-auto max-h-[540px] w-full object-cover"
                  aria-label="Rotary CNC wood carving machine shaping a decorative wooden pillar"
                />
              </div>
              <figcaption className="mt-3 text-xs tracking-wide text-[#b5ada3]">
                Rotary CNC carving · Solid wooden architectural pillar
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-wide text-[#c4baae]">
              From Raw Log to Finished Joinery
            </p>

            <h2 className="font-display font-balance mt-3 text-[clamp(2.1rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[0.005em] text-[#faf8f4]">
              Traditional carving discipline meets rotary CNC precision.
            </h2>

            <p className="mt-5 max-w-xl text-[15px] leading-[1.7] text-[#cfc8be]">
              Every pillar, entrance door, and chair leaves our Aruppukkottai yard
              seasoned, straight, and proportioned to fit your space. By sourcing whole
              logs directly, we control grain quality before a single cut is made.
            </p>

            <div className="mt-10 divide-y divide-[var(--color-espresso-rule)] border-y border-[var(--color-espresso-rule)]">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.index}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-4"
                >
                  <div className="font-display text-xl font-semibold text-[#c7a77a] tabular-nums sm:col-span-2">
                    {step.index}
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-2xl font-semibold tracking-[0.005em] text-[#faf8f4]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#bfb7ac]">
                      {step.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onOpenQuote('Rotary Carved Pillars')}
                className="inline-flex min-h-[44px] items-center gap-2.5 bg-[#f5f2ed] px-6 py-3 text-sm font-medium text-[var(--color-espresso)] transition-colors duration-150 hover:bg-[#e5dfd6]"
              >
                <span>Discuss Pillar or Door Sizes</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
