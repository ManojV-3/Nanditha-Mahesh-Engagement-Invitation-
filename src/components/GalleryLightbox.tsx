import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../config/gallery';
import GalleryImage from './GalleryImage';

interface Props {
  items: GalleryItem[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}

const slide = {
  enter: (d: number) => ({ x: d * 70, opacity: 0, scale: 0.97 }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: (d: number) => ({ x: d * -70, opacity: 0, scale: 0.97 }),
};

export default function GalleryLightbox({ items, index, onChange, onClose }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [dir, setDir] = useState(0);
  const item = items[index];

  const go = useCallback(
    (d: number) => {
      setDir(d);
      onChange((index + d + items.length) % items.length);
    },
    [index, items.length, onChange],
  );

  useEffect(() => {
    document.documentElement.classList.add('lightbox-lock');
    closeRef.current?.focus();
    return () => document.documentElement.classList.remove('lightbox-lock');
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'Tab' && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>('button');
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, onClose]);

  return (
    <motion.div
      ref={dialogRef}
      className="fixed inset-0 z-[95] flex flex-col items-center justify-center bg-wine/[0.97] bg-[radial-gradient(ellipse_at_50%_30%,rgba(165,42,53,0.35),transparent_70%)]"
      role="dialog"
      aria-modal="true"
      aria-label="Photo gallery"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
    >
      <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 py-4" onClick={(e) => e.stopPropagation()}>
        <span className="eyebrow tabular-nums !text-gold" aria-live="polite">
          {index + 1} / {items.length}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="flex h-11 w-11 items-center justify-center border border-gold text-champagne transition-colors hover:bg-gold/25"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex w-full flex-1 items-center justify-center overflow-hidden px-3 pb-24 pt-20" onClick={(e) => e.stopPropagation()}>
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.figure
            key={item.id}
            custom={dir}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.3}
            onDragEnd={(_, info) => {
              if (info.offset.x < -70) go(1);
              else if (info.offset.x > 70) go(-1);
            }}
            className="m-0 flex flex-col items-center"
          >
            <div className="relative h-[64svh] w-[min(92vw,620px)] overflow-hidden border border-gold bg-cream p-2 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
              <span className="pointer-events-none absolute inset-[3px] z-10 border border-gold/70" />
              <div className="h-full w-full overflow-hidden bg-parchment">
              <GalleryImage item={item} index={index} fit="contain" eager />
              </div>
            </div>
            <figcaption className="mt-4 font-serif text-xl italic text-champagne">{item.caption}</figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      <div className="absolute inset-x-0 bottom-6 flex items-center justify-center gap-6" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous photograph"
          className="flex h-12 w-12 items-center justify-center border border-gold text-champagne transition-colors hover:bg-gold/25"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next photograph"
          className="flex h-12 w-12 items-center justify-center border border-gold text-champagne transition-colors hover:bg-gold/25"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
    </motion.div>
  );
}
