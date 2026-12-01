import { ExternalLink, Navigation } from 'lucide-react';
import { EVENT, MAPS_DIRECTIONS_URL, MAPS_EMBED_URL, MAPS_OPEN_URL } from '../config/event';
import { FloralDivider, Rose } from './Ornaments';
import Reveal from './Reveal';

export default function LocationMap() {
  return (
    <section id="location" className="section bg-parchment-paper" aria-labelledby="location-title">
      <div className="mx-auto max-w-4xl">
        <Reveal className="text-center">
          <p className="eyebrow">Find us</p>
          <h2 id="location-title" className="heading-script mt-3 text-[clamp(2.6rem,11vw,4.2rem)]">
            The Venue
          </h2>
          <FloralDivider className="mx-auto mt-3 h-auto w-56" />
          <p className="mt-6 font-display text-[1.3rem] text-burgundy">{EVENT.venue}</p>
          <p className="mt-1 font-serif text-xl italic text-wine/80">{EVENT.locality}</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <div className="relative bg-burgundy p-2.5 shadow-[0_24px_40px_-24px_rgba(84,32,42,0.7)]">
            <span className="pointer-events-none absolute inset-[5px] z-10 border border-gold" />
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream sm:aspect-[16/9]">
              <iframe
                title={`Map showing ${EVENT.venue}, ${EVENT.locality}`}
                src={MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
                style={{ filter: 'sepia(0.18) saturate(0.9)' }}
              />
            </div>
            <Rose variant="red" className="pointer-events-none absolute -left-5 -top-5 z-20 h-14 w-14 drop-shadow" />
            <Rose variant="ivory" className="pointer-events-none absolute -bottom-5 -right-5 z-20 h-14 w-14 drop-shadow" />
          </div>
          <p className="mt-5 text-center font-body text-xs text-wine/60">
            Map shows the Google Maps search result for the venue name and address.
          </p>
        </Reveal>

        <Reveal delay={0.2} className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a className="btn-primary w-full sm:w-auto" href={MAPS_DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">
            <Navigation className="h-4 w-4" />
            Get Directions
          </a>
          <a className="btn-ghost w-full sm:w-auto" href={MAPS_OPEN_URL} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="h-4 w-4" />
            Open in Google Maps
          </a>
        </Reveal>
      </div>
    </section>
  );
}
