import { type FormEvent, useState } from 'react';
import { Check, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  QUOTE_CATEGORIES,
  buildWhatsAppUrl,
} from '../data/catalog';

export default function VisitQuoteSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState(QUOTE_CATEGORIES[0]);
  const [details, setDetails] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName || !trimmedPhone) {
      setErrorMsg('Please enter your name and phone number so we can reply.');
      return;
    }

    setErrorMsg('');
    const lines = [
      'Hello Mannar Timbers & Furniture,',
      `Name: ${trimmedName}`,
      `Phone: ${trimmedPhone}`,
      `Item: ${category}`,
    ];
    if (details.trim()) {
      lines.push(`Details / Size: ${details.trim()}`);
    }

    const url = buildWhatsAppUrl(lines.join('\n'));
    setSubmittedUrl(url);
  };

  const resetForm = () => {
    setSubmittedUrl(null);
    setName('');
    setPhone('');
    setDetails('');
    setErrorMsg('');
  };

  return (
    <section id="visit" className="bg-[var(--color-surface)]/65 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-wide text-[var(--color-muted)]">
              Visit Our Yard &amp; Workshop
            </p>
            <h2 className="font-display font-balance mt-2 text-[clamp(2rem,3.4vw,2.75rem)] font-semibold leading-[1.1] text-[var(--color-ink)]">
              Inspect the timber in person or send your size list.
            </h2>

            <div className="mt-8 space-y-5 border-t border-[var(--color-rule)] pt-7 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-walnut)]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-[var(--color-ink)]">
                    {BUSINESS_INFO.name}
                  </p>
                  <p className="mt-1 text-[var(--color-muted)]">
                    {BUSINESS_INFO.addressLines[0]}
                    <br />
                    {BUSINESS_INFO.addressLines[1]}
                  </p>
                  <a
                    href={BUSINESS_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-xs font-semibold text-[var(--color-walnut)] underline underline-offset-4 hover:text-[var(--color-ink)]"
                  >
                    Open directions in Google Maps
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-walnut)]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-[var(--color-ink)]">
                    Call &amp; WhatsApp
                  </p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="mt-1 inline-block text-[var(--color-muted)] tabular-nums hover:text-[var(--color-ink)]"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 overflow-hidden border border-[var(--color-rule)] bg-white">
              <iframe
                title="Mannar Timbers & Furniture location map"
                src={BUSINESS_INFO.mapsEmbedUrl}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="border border-[var(--color-rule)] bg-[var(--color-canvas)] p-6 sm:p-8">
              <h3 className="font-display text-2xl font-semibold text-[var(--color-ink)]">
                Send a Quote Request
              </h3>
              <p className="mt-1.5 text-sm text-[var(--color-muted)]">
                Share what you need and we will prepare a WhatsApp message directly for{' '}
                <span className="tabular-nums text-[var(--color-ink)]">
                  {BUSINESS_INFO.phoneDisplay}
                </span>
                .
              </p>

              {submittedUrl ? (
                <div className="mt-6 border border-[var(--color-rule)] bg-[var(--color-surface)] p-6">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[var(--color-forest)]">
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Inquiry ready for WhatsApp</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                    Tap below to send your request for <strong className="text-[var(--color-ink)]">{category}</strong> directly to Mannar Timbers &amp; Furniture.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 bg-[var(--color-forest)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:opacity-90"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="min-h-[44px] border border-[var(--color-rule)] bg-white px-4 py-2.5 text-sm font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-walnut)]"
                    >
                      New Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-xs font-medium text-[var(--color-ink)]"
                    >
                      Your Name
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      required
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="e.g., Ramesh Kumar"
                      className="mt-1.5 w-full border border-[var(--color-rule)] bg-white px-3.5 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[#9c958c] focus:border-[var(--color-walnut)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-xs font-medium text-[var(--color-ink)]"
                    >
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="mt-1.5 w-full border border-[var(--color-rule)] bg-white px-3.5 py-2.5 text-sm text-[var(--color-ink)] tabular-nums placeholder:text-[#9c958c] focus:border-[var(--color-walnut)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-category"
                      className="block text-xs font-medium text-[var(--color-ink)]"
                    >
                      What do you need?
                    </label>
                    <select
                      id="quote-category"
                      value={category}
                      onChange={(event) => setCategory(event.target.value)}
                      className="mt-1.5 w-full border border-[var(--color-rule)] bg-white px-3.5 py-2.5 text-sm text-[var(--color-ink)] focus:border-[var(--color-walnut)] focus:outline-none"
                    >
                      {QUOTE_CATEGORIES.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-details"
                      className="block text-xs font-medium text-[var(--color-ink)]"
                    >
                      Dimensions, Quantity &amp; Notes (optional)
                    </label>
                    <textarea
                      id="quote-details"
                      rows={4}
                      value={details}
                      onChange={(event) => setDetails(event.target.value)}
                      placeholder="Example: 1 carved main door (7 x 3.5 ft) or 6 dining chairs in solid wood."
                      className="mt-1.5 w-full resize-y border border-[var(--color-rule)] bg-white px-3.5 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[#9c958c] focus:border-[var(--color-walnut)] focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-xs font-medium text-[#8b2c24]">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 bg-[var(--color-walnut)] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[var(--color-walnut-hover)] sm:flex-none"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Prepare WhatsApp Quote</span>
                    </button>

                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="inline-flex min-h-[44px] items-center justify-center border border-[var(--color-rule)] bg-white px-5 py-3 text-sm font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-walnut)]"
                    >
                      Call Directly
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
