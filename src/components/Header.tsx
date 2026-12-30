import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/catalog';

interface HeaderProps {
  onOpenQuote: (defaultCategory?: string) => void;
}

const NAV_LINKS = [
  { label: 'Collection', href: '#collection' },
  { label: 'Craftsmanship', href: '#craftsmanship' },
  { label: 'Timber Yard', href: '#yard' },
  { label: 'Visit', href: '#visit' },
];

export default function Header({ onOpenQuote }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-rule)] bg-[var(--color-canvas)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        <a
          href="#top"
          className="font-display whitespace-nowrap shrink-0 text-[22px] font-semibold tracking-tight text-[var(--color-ink)]"
        >
          {BUSINESS_INFO.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-[var(--color-muted)] transition-colors duration-150 hover:text-[var(--color-ink)] hover:underline hover:underline-offset-8"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenQuote()}
            className="hidden whitespace-nowrap shrink-0 bg-[var(--color-walnut)] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[var(--color-walnut-hover)] md:inline-flex"
          >
            Request Quote
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center text-[var(--color-ink)] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[var(--color-rule)] bg-[var(--color-canvas)] px-6 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-2.5 text-sm font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-walnut)]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenQuote();
              }}
              className="mt-3 w-full bg-[var(--color-walnut)] px-4 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-[var(--color-walnut-hover)]"
            >
              Request Quote
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
