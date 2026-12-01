import { EVENT } from '../config/event';
import { Heart } from './Ornaments';

/** "Nanditha & Mahesh" in calligraphic script, burgundy ink with a gold ampersand. */
export function EnglishNames({ className = '', shimmer = false }: { className?: string; shimmer?: boolean }) {
  return (
    <span
      className={`inline-flex flex-wrap items-baseline justify-center gap-x-[0.22em] font-script leading-[1.15] ${className}`}
      role="text"
      aria-label={`${EVENT.brideEn} and ${EVENT.groomEn}`}
    >
      <span className={`pr-[0.1em] ${shimmer ? 'name-shimmer' : 'text-burgundy'}`}>{EVENT.brideEn}</span>
      <span className="gold-text px-[0.08em]">&amp;</span>
      <span className={`pr-[0.1em] ${shimmer ? 'name-shimmer' : 'text-burgundy'}`}>{EVENT.groomEn}</span>
    </span>
  );
}

/**
 * ನಂದಿತ ❤️ ಮಹೇಶ್ — the heart is a rose-red SVG so it looks identical on every phone
 * (emoji glyphs differ between Android / iOS). Screen readers get the full text.
 */
export default function CoupleNames({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex flex-wrap items-center justify-center gap-x-[0.3em] font-kannada font-semibold leading-[1.3] text-burgundy ${className}`}
      role="text"
      aria-label={`${EVENT.brideKn} ❤️ ${EVENT.groomKn}`}
    >
      <span>{EVENT.brideKn}</span>
      <Heart className="inline-block h-[0.6em] w-[0.6em] translate-y-[0.06em] animate-float" />
      <span>{EVENT.groomKn}</span>
    </span>
  );
}
