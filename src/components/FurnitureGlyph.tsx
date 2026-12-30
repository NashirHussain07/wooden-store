import type { GlyphVariant } from '../data/catalog';

interface FurnitureGlyphProps {
  variant: GlyphVariant;
}

export default function FurnitureGlyph({ variant }: FurnitureGlyphProps) {
  const stroke = '#3e2a1f';
  const subtle = '#a89f93';

  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#f3f0ea] px-6 py-8">
      {variant === 'chair' && (
        <svg
          viewBox="0 0 180 160"
          className="h-36 w-40"
          fill="none"
          aria-hidden="true"
        >
          <path d="M56 26H124" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M58 26L54 96" stroke={stroke} strokeWidth="2.2" />
          <path d="M122 26L126 96" stroke={stroke} strokeWidth="2.2" />
          <path d="M74 26V86" stroke={subtle} strokeWidth="1.4" />
          <path d="M90 26V86" stroke={subtle} strokeWidth="1.4" />
          <path d="M106 26V86" stroke={subtle} strokeWidth="1.4" />
          <path d="M48 64H132" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          <path d="M48 64V94" stroke={stroke} strokeWidth="1.8" />
          <path d="M132 64V94" stroke={stroke} strokeWidth="1.8" />
          <rect x="44" y="88" width="92" height="10" rx="1.5" stroke={stroke} strokeWidth="2.2" fill="#e8e2d7" />
          <path d="M52 98L48 138" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M128 98L132 138" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M68 98L66 128" stroke={subtle} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M112 98L114 128" stroke={subtle} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M51 120H129" stroke={subtle} strokeWidth="1.4" />
          <line x1="28" y1="142" x2="152" y2="142" stroke={subtle} strokeWidth="0.9" strokeDasharray="3 4" />
        </svg>
      )}

      {variant === 'table' && (
        <svg
          viewBox="0 0 180 160"
          className="h-36 w-40"
          fill="none"
          aria-hidden="true"
        >
          <path d="M22 62L46 48H134L158 62H22Z" fill="#e8e2d7" stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="22" y="62" width="136" height="9" fill="#dfd7c9" stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M36 71V126" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <path d="M144 71V126" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <path d="M56 71V108" stroke={subtle} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M124 71V108" stroke={subtle} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M36 82H144" stroke={subtle} strokeWidth="1.5" />
          <path d="M36 112H144" stroke={subtle} strokeWidth="1.5" />
          <line x1="18" y1="134" x2="162" y2="134" stroke={subtle} strokeWidth="0.9" strokeDasharray="3 4" />
        </svg>
      )}

      {variant === 'cot' && (
        <svg
          viewBox="0 0 180 160"
          className="h-36 w-40"
          fill="none"
          aria-hidden="true"
        >
          <rect x="28" y="42" width="124" height="46" stroke={stroke} strokeWidth="2.2" fill="#e8e2d7" />
          <rect x="38" y="51" width="48" height="28" stroke={subtle} strokeWidth="1.4" />
          <rect x="94" y="51" width="48" height="28" stroke={subtle} strokeWidth="1.4" />
          <rect x="20" y="88" width="140" height="20" stroke={stroke} strokeWidth="2.2" fill="#dfd7c9" />
          <path d="M24 108V128" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" />
          <path d="M156 108V128" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" />
          <path d="M20 98H160" stroke={subtle} strokeWidth="1.2" />
          <line x1="14" y1="134" x2="166" y2="134" stroke={subtle} strokeWidth="0.9" strokeDasharray="3 4" />
        </svg>
      )}

      {variant === 'frame' && (
        <svg
          viewBox="0 0 180 160"
          className="h-36 w-40"
          fill="none"
          aria-hidden="true"
        >
          <rect x="44" y="20" width="92" height="120" stroke={stroke} strokeWidth="3.2" />
          <rect x="54" y="30" width="72" height="110" stroke={stroke} strokeWidth="1.8" fill="#e8e2d7" />
          <rect x="64" y="42" width="52" height="36" stroke={subtle} strokeWidth="1.4" />
          <rect x="64" y="88" width="52" height="42" stroke={subtle} strokeWidth="1.4" />
          <path d="M40 20H140" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="116" cy="86" r="2.6" fill={stroke} />
          <line x1="28" y1="140" x2="152" y2="140" stroke={subtle} strokeWidth="0.9" strokeDasharray="3 4" />
        </svg>
      )}

      <span className="mt-3 text-[11px] font-medium tracking-wide text-[var(--color-muted)]">
        Custom specification · Photos on WhatsApp
      </span>
    </div>
  );
}
