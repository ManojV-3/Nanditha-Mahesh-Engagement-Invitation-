import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { EVENT } from '../config/event';
import CoupleNames, { EnglishNames } from './CoupleNames';
import FloatingParticles from './FloatingParticles';
import { FloralDivider, Mandala, RoseCluster, SilkCurtain, SilkSwag } from './Ornaments';

const ease = [0.22, 1, 0.36, 1] as const;

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 pb-24 pt-28 text-center"
      aria-label="Invitation"
    >
      <div className="hero-bg absolute inset-0" />
      <Mandala className="animate-spin-slow absolute left-1/2 top-1/2 w-[150vw] max-w-[980px] -translate-x-1/2 -translate-y-1/2 opacity-[0.16]" />
      <div className="light-rays" />
      <FloatingParticles variant="dust" density={1} />

      {/* silk drapes */}
      <SilkCurtain className="pointer-events-none absolute left-0 top-0 h-full w-[15vw] max-w-[130px]" />
      <SilkCurtain className="pointer-events-none absolute right-0 top-0 h-full w-[15vw] max-w-[130px] -scale-x-100" />
      <SilkSwag className="pointer-events-none absolute inset-x-0 top-0 h-12 w-full sm:h-16" />

      <div className="pointer-events-none absolute inset-y-16 inset-x-[16vw] border border-gold/50 sm:inset-y-20 sm:inset-x-[min(16vw,150px)]" />

      <RoseCluster className="pointer-events-none absolute -left-2 top-8 w-[34vw] max-w-[200px]" />
      <RoseCluster className="pointer-events-none absolute -right-2 top-8 w-[34vw] max-w-[200px] -scale-x-100" />
      <RoseCluster className="pointer-events-none absolute -bottom-3 -left-2 w-[30vw] max-w-[170px] -scale-y-100" />
      <RoseCluster className="pointer-events-none absolute -bottom-3 -right-2 w-[30vw] max-w-[170px] -scale-100" />

      <FloatingParticles variant="petals" density={1} />

      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center px-[6vw]">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, letterSpacing: '0.7em' }}
          animate={{ opacity: 1, letterSpacing: '0.36em' }}
          transition={{ duration: 1.6, ease }}
        >
          Engagement Ceremony
        </motion.p>

        <motion.div
          className="mt-3 px-2"
          initial={{ opacity: 0, y: 26, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.5, delay: 0.25, ease }}
        >
          <EnglishNames shimmer className="text-[clamp(3rem,15vw,5.6rem)]" />
        </motion.div>

        <motion.div
          className="mt-2"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.7, ease }}
        >
          <CoupleNames className="text-[clamp(1.6rem,7.6vw,3rem)]" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.3 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1.4, delay: 0.9, ease }}
          className="mt-5 w-56 sm:w-72"
        >
          <FloralDivider className="h-auto w-full" />
        </motion.div>

        <motion.p
          className="mt-4 font-kannada text-[clamp(1.4rem,6.2vw,2.3rem)] font-medium text-rose"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 1.2, ease }}
        >
          {EVENT.taglineKn}
        </motion.p>

        <motion.p
          className="mt-2 font-serif text-[clamp(1.2rem,4.8vw,1.65rem)] italic text-wine"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 1.4, ease }}
        >
          “{EVENT.taglineSecondary}”
        </motion.p>

        <motion.p
          className="mt-6 font-label text-[0.72rem] tracking-[0.3em] text-burgundy/80"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.7 }}
        >
          06 · 12 · 2026 &nbsp;—&nbsp; MYSURU
        </motion.p>

        <motion.div
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.9, ease }}
        >
          <button type="button" className="btn-primary" onClick={() => scrollToId('details')}>
            Event details
          </button>
          <button type="button" className="btn-ghost" onClick={() => scrollToId('location')}>
            View location
          </button>
        </motion.div>
      </div>

      <button
        type="button"
        aria-label="Scroll to next section"
        onClick={() => scrollToId('countdown')}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 p-3 text-burgundy/80"
      >
        <ChevronDown className="animate-bob h-6 w-6" />
      </button>
    </section>
  );
}
