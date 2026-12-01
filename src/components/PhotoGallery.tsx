import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { GALLERY, type GalleryItem } from '../config/gallery';
import GalleryImage from './GalleryImage';
import GalleryLightbox from './GalleryLightbox';
import { FloralDivider, Rose } from './Ornaments';
import Reveal from './Reveal';

/**
 * Grid placement for a tile. Tiles with their own photo proportions are centred so the
 * remaining cards sit neatly with no empty columns (landscape: full width, portrait: centred column).
 */
function tileSpan(item: GalleryItem): string {
  if (item.aspect) {
    return item.wide
      ? 'col-span-2 md:col-span-4 w-full md:w-[min(100%,44rem)] justify-self-center'
      : 'col-span-2 md:col-span-4 w-[min(100%,22rem)] justify-self-center';
  }
  return item.wide ? 'col-span-2' : '';
}

export default function PhotoGallery() {
  const [open, setOpen] = useState<number | null>(null);
  const trigger = useRef<HTMLElement | null>(null);

  const openAt = (i: number) => {
    trigger.current = document.activeElement as HTMLElement | null;
    setOpen(i);
  };

  const close = useCallback(() => {
    setOpen(null);
    window.setTimeout(() => trigger.current?.focus(), 0);
  }, []);

  return (
    <section id="gallery" className="section bg-champagne-paper" aria-labelledby="gallery-title">
      <div className="mx-auto max-w-5xl">
        <Reveal className="text-center">
          <p className="eyebrow">Moments</p>
          <h2 id="gallery-title" className="heading-script mt-3 text-[clamp(2.6rem,11vw,4.2rem)]">
            Our Journey
          </h2>
          <FloralDivider className="mx-auto mt-3 h-auto w-56" />
        </Reveal>

        <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          {GALLERY.map((item, i) => (
            <motion.li
              key={item.id}
              className={`relative ${tileSpan(item)}`}
              initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0 }}
              whileInView={{ clipPath: 'inset(-12px -12px -12px -12px)', opacity: 1 }}
              viewport={{ once: true, margin: '-8% 0px' }}
              transition={{ duration: 1, delay: (i % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                type="button"
                onClick={() => openAt(i)}
                aria-label={`Open photograph ${i + 1}: ${item.caption}`}
                style={item.aspect ? { aspectRatio: item.aspect } : undefined}
                className={`group relative block w-full bg-burgundy p-[7px] shadow-[0_18px_28px_-18px_rgba(84,32,42,0.7)] transition-transform duration-500 active:scale-[0.985] ${
                  item.aspect ? '' : item.wide ? 'aspect-[16/10] md:aspect-auto md:h-full md:min-h-[18rem]' : 'aspect-[4/5]'
                }`}
              >
                {/* inner antique-gold keyline */}
                <span className="pointer-events-none absolute inset-[3px] z-10 border border-gold" />
                <span className="relative block h-full w-full overflow-hidden bg-parchment">
                  <span className="absolute inset-0 transition-transform duration-[900ms] ease-out group-hover:scale-[1.06] group-active:scale-[1.06]">
                    <GalleryImage item={item} index={i} fit={item.fit ?? 'cover'} />
                  </span>
                  <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(84,32,42,0.72),transparent_34%)]" />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-3 pb-2.5 text-left">
                    <span className="font-serif text-[1.1rem] italic text-champagne">{item.caption}</span>
                    <Expand className="h-4 w-4 text-gold opacity-80 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  </span>
                </span>
              </button>
              {/* rose corners */}
              <Rose variant="red" className="pointer-events-none absolute -left-4 -top-4 z-20 h-11 w-11 drop-shadow" />
              <Rose variant="ivory" className="pointer-events-none absolute -bottom-4 -right-4 z-20 h-11 w-11 drop-shadow" />
            </motion.li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {open !== null && <GalleryLightbox items={GALLERY} index={open} onChange={setOpen} onClose={close} />}
      </AnimatePresence>
    </section>
  );
}
