import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link2, MessageCircle, Share2 } from 'lucide-react';
import { shareInvitation, whatsappShareHref, type ShareOutcome } from '../lib/share';
import CoupleNames, { EnglishNames } from './CoupleNames';
import FloatingParticles from './FloatingParticles';
import { FloralDivider, Mandala, Rose, RoseCluster, SilkCurtain } from './Ornaments';
import Reveal from './Reveal';

const MESSAGES: Record<ShareOutcome, string> = {
  shared: 'Thank you for sharing!',
  copied: 'Link copied — paste it anywhere to share.',
  cancelled: '',
  failed: 'Could not share automatically. Please copy the page address from your browser.',
};

export default function ClosingSection() {
  const [note, setNote] = useState('');

  const onShare = async () => {
    const outcome = await shareInvitation();
    setNote(MESSAGES[outcome]);
    if (outcome !== 'cancelled') window.setTimeout(() => setNote(''), 5000);
  };

  return (
    <section id="closing" className="section bg-cream-paper relative min-h-[92svh] overflow-hidden" aria-labelledby="closing-title">
      <Mandala className="animate-spin-slow absolute left-1/2 top-1/2 w-[130vw] max-w-[820px] -translate-x-1/2 -translate-y-1/2 opacity-[0.14]" />
      <div className="light-rays" />

      <SilkCurtain className="pointer-events-none absolute left-0 top-0 h-full w-[12vw] max-w-[100px]" />
      <SilkCurtain className="pointer-events-none absolute right-0 top-0 h-full w-[12vw] max-w-[100px] -scale-x-100" />
      <RoseCluster className="pointer-events-none absolute -left-2 top-2 w-[32vw] max-w-[180px]" />
      <RoseCluster className="pointer-events-none absolute -right-2 top-2 w-[32vw] max-w-[180px] -scale-x-100" />

      <FloatingParticles density={1.1} />
      <FloatingParticles variant="petals" density={1} />

      <div className="section-inner flex min-h-[72svh] flex-col items-center justify-center px-[5vw] text-center">
        <Reveal delay={0.05}>
          <Rose variant="red" className="mx-auto h-14 w-14 drop-shadow" />
        </Reveal>

        <Reveal delay={0.1}>
          <h2 id="closing-title" className="mt-5 font-kannada text-[clamp(1.45rem,6.2vw,2.5rem)] font-semibold leading-[1.55] text-burgundy">
            ನಿಮ್ಮ ಆಗಮನವೇ ನಮ್ಮ ಸಂಭ್ರಮಕ್ಕೆ ಮೆರುಗು
          </h2>
          <p className="mt-3 font-serif text-[clamp(1.25rem,5vw,1.75rem)] italic text-wine">
            Your presence will make our celebration more special.
          </p>
        </Reveal>

        <Reveal delay={0.2} className="mt-8 flex flex-col items-center">
          <FloralDivider className="h-auto w-60" />
          <EnglishNames shimmer className="mt-3 text-[clamp(2.8rem,14vw,5rem)]" />
          <CoupleNames className="mt-1 text-[clamp(1.4rem,6.6vw,2.3rem)]" />
          <p className="mt-5 font-serif text-xl italic text-wine/85">With love and blessings from our families.</p>
        </Reveal>

        <Reveal delay={0.3} className="mt-10 flex flex-col items-center gap-4">
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <button type="button" className="btn-primary" onClick={onShare}>
              {typeof navigator !== 'undefined' && 'share' in navigator ? <Share2 className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
              Share invitation
            </button>
            <a className="btn-ghost" href={whatsappShareHref()} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
          <p className="min-h-[1.25rem] font-body text-sm text-rose" role="status" aria-live="polite">
            {note}
          </p>
        </Reveal>
      </div>

      {/* floral fade-out: rose garland rising from the bottom, dissolving into cream */}
      <RoseCluster className="pointer-events-none absolute -bottom-3 left-[14vw] z-[3] w-[30vw] max-w-[170px] -scale-y-100" />
      <RoseCluster className="pointer-events-none absolute -bottom-3 right-[14vw] z-[3] w-[30vw] max-w-[170px] -scale-100" />
      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-40 bg-gradient-to-t from-cream via-cream/85 to-transparent"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2 }}
      />
      <p className="absolute inset-x-0 bottom-5 z-[5] text-center font-label text-[0.62rem] uppercase tracking-[0.3em] text-burgundy/70">
        ♥ &nbsp;ನಂದಿತ &amp; ಮಹೇಶ್ &nbsp;·&nbsp; 6 · 12 · 2026&nbsp; ♥
      </p>
    </section>
  );
}
