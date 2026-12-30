import { type FormEvent, useEffect, useState } from 'react';
import { MessageCircle, Phone, X } from 'lucide-react';
import {
  BUSINESS_INFO,
  QUOTE_CATEGORIES,
  buildWhatsAppUrl,
} from '../data/catalog';

interface QuoteDrawerProps {
  isOpen: boolean;
  defaultCategory: string;
  onClose: () => void;
}

export default function QuoteDrawer({
  isOpen,
  defaultCategory,
  onClose,
}: QuoteDrawerProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState(defaultCategory || QUOTE_CATEGORIES[0]);
  const [sizeNote, setSizeNote] = useState('');
  const [readyUrl, setReadyUrl] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      const matched = QUOTE_CATEGORIES.find((item) =>
        item.toLowerCase().includes((defaultCategory || '').toLowerCase().split(' ')[0] || '___')
      );
      setCategory(matched ?? QUOTE_CATEGORIES[0]);
      setReadyUrl(null);
    }
  }, [isOpen, defaultCategory]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const lines = [
      'Hello Mannar Timbers & Furniture,',
      `I would like a quote for: ${category}`,
    ];
    if (name.trim()) lines.push(`Name: ${name.trim()}`);
    if (sizeNote.trim()) lines.push(`Size / Quantity: ${sizeNote.trim()}`);
    setReadyUrl(buildWhatsAppUrl(lines.join('\n')));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Request a quote"
    >
      <div
        className="flex h-full w-full max-w-md flex-col justify-between overflow-y-auto bg-[var(--color-canvas)] p-6 shadow-2xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div>
          <div className="flex items-start justify-between gap-4 border-b border-[var(--color-rule)] pb-5">
            <div>
              <p className="text-xs font-medium tracking-wide text-[var(--color-muted)]">
                Direct Workshop Inquiry
              </p>
              <h2 className="font-display mt-1 text-3xl font-semibold text-[var(--color-ink)]">
                Request a Quote
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quote panel"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center text-[var(--color-ink)] hover:bg-[var(--color-surface)]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted)]">
            Every door, pillar, log cut, and wooden chair is priced to your exact wood choice and size.
          </p>

          {readyUrl ? (
            <div className="mt-6 border border-[var(--color-rule)] bg-[var(--color-surface)] p-5">
              <p className="text-sm font-semibold text-[var(--color-ink)]">
                Your quote message is ready
              </p>
              <p className="mt-1.5 text-sm text-[var(--color-muted)]">
                Open WhatsApp to send this inquiry straight to {BUSINESS_INFO.phoneDisplay}.
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                <a
                  href={readyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[var(--color-forest)] px-5 py-3 text-sm font-medium text-white hover:opacity-90"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Open WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setReadyUrl(null)}
                  className="min-h-[42px] w-full border border-[var(--color-rule)] bg-white px-4 py-2 text-xs font-medium text-[var(--color-ink)]"
                >
                  Edit Details
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="drawer-category"
                  className="block text-xs font-medium text-[var(--color-ink)]"
                >
                  Category
                </label>
                <select
                  id="drawer-category"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="mt-1.5 w-full border border-[var(--color-rule)] bg-white px-3.5 py-2.5 text-sm text-[var(--color-ink)] focus:border-[var(--color-walnut)] focus:outline-none"
                >
                  {QUOTE_CATEGORIES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="drawer-name"
                  className="block text-xs font-medium text-[var(--color-ink)]"
                >
                  Your Name (optional)
                </label>
                <input
                  id="drawer-name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Enter your name"
                  className="mt-1.5 w-full border border-[var(--color-rule)] bg-white px-3.5 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[#9c958c] focus:border-[var(--color-walnut)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="drawer-size"
                  className="block text-xs font-medium text-[var(--color-ink)]"
                >
                  Size, Quantity or Wood Preference
                </label>
                <textarea
                  id="drawer-size"
                  rows={3}
                  value={sizeNote}
                  onChange={(event) => setSizeNote(event.target.value)}
                  placeholder="e.g., 4 solid wood chairs, or 7 ft carved main door"
                  className="mt-1.5 w-full resize-none border border-[var(--color-rule)] bg-white px-3.5 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[#9c958c] focus:border-[var(--color-walnut)] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[var(--color-walnut)] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--color-walnut-hover)]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Continue to WhatsApp</span>
              </button>
            </form>
          )}
        </div>

        <div className="mt-8 border-t border-[var(--color-rule)] pt-5">
          <p className="text-xs text-[var(--color-muted)]">Prefer to speak directly?</p>
          <a
            href={BUSINESS_INFO.phoneHref}
            className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-ink)] tabular-nums hover:text-[var(--color-walnut)]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
