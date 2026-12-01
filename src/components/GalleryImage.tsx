import { useState } from 'react';
import type { GalleryItem } from '../config/gallery';
import { Heart, Mandala, Rose } from './Ornaments';

const VARIANTS = [
  { bg: 'linear-gradient(160deg,#fbf1de,#f1dfbd)', m: 'left-1/2 top-1/2 w-[120%] -translate-x-1/2 -translate-y-1/2' },
  { bg: 'linear-gradient(200deg,#fff5e8,#f3e2c3)', m: '-right-1/4 -top-1/4 w-[110%]' },
  { bg: 'linear-gradient(120deg,#f8ebd5,#efd9b3)', m: '-left-1/4 -bottom-1/4 w-[110%]' },
  { bg: 'linear-gradient(180deg,#fff0dc,#ecd5ad)', m: 'left-1/2 top-1/2 w-[85%] -translate-x-1/2 -translate-y-1/2' },
  { bg: 'linear-gradient(140deg,#fbf1de,#eed8b0 70%)', m: '-right-1/3 top-1/2 w-[120%] -translate-y-1/2' },
  { bg: 'linear-gradient(220deg,#fff5e8,#f0dcb8)', m: '-left-1/3 top-1/4 w-[110%]' },
];

/** Decorative stand-in shown until a real photograph exists. Clearly artwork, not a portrait. */
export function Placeholder({ index, label }: { index: number; label: string }) {
  const v = VARIANTS[index % VARIANTS.length];
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: v.bg }} role="img" aria-label={`${label} – photograph coming soon`}>
      <Mandala className={`absolute opacity-45 ${v.m}`} />
      <div className="absolute inset-3 border border-gold/40" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center">
        <Rose variant={index % 2 === 0 ? 'red' : 'ivory'} className="h-12 w-12 drop-shadow-sm" />
        <Heart className="h-4 w-4" />
        <span className="eyebrow px-4 !text-[0.55rem] leading-relaxed !tracking-[0.24em] !text-burgundy/70">
          Photograph
          <br />
          coming soon
        </span>
      </div>
    </div>
  );
}

interface Props {
  item: GalleryItem;
  index: number;
  fit?: 'cover' | 'contain';
  eager?: boolean;
  className?: string;
}

/** Lazy-loaded image that degrades to the decorative placeholder when the file is missing. */
export default function GalleryImage({ item, index, fit = 'cover', eager = false, className = '' }: Props) {
  const [failed, setFailed] = useState(false);
  if (failed) return <Placeholder index={index} label={item.caption} />;
  return (
    <img
      src={item.src}
      alt={item.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={`h-full w-full ${fit === 'cover' ? 'object-cover' : 'object-contain'} ${className}`}
      draggable={false}
    />
  );
}
