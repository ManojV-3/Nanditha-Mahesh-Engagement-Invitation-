import { motion } from 'framer-motion';
import { EVENT } from '../config/event';
import { FloralDivider, Lotus, Mandala, RoseCluster } from './Ornaments';
import Reveal from './Reveal';

export default function InvitationMessage() {
  return (
    <section id="invitation" className="section bg-parchment-paper" aria-labelledby="invite-title">
      <motion.div
        className="pointer-events-none absolute -left-40 top-12 w-[26rem] opacity-[0.2]"
        initial={{ rotate: -40, scale: 0.7, opacity: 0 }}
        whileInView={{ rotate: 0, scale: 1, opacity: 0.2 }}
        viewport={{ once: true }}
        transition={{ duration: 2.4, ease: 'easeOut' }}
      >
        <Mandala className="h-auto w-full" />
      </motion.div>
      <motion.div
        className="pointer-events-none absolute -right-44 bottom-6 w-[30rem] opacity-[0.16]"
        initial={{ rotate: 40, scale: 0.7, opacity: 0 }}
        whileInView={{ rotate: 0, scale: 1, opacity: 0.16 }}
        viewport={{ once: true }}
        transition={{ duration: 2.6, ease: 'easeOut' }}
      >
        <Mandala className="h-auto w-full" />
      </motion.div>

      <RoseCluster className="pointer-events-none absolute -bottom-4 -left-4 w-[30vw] max-w-[170px] -scale-y-100" />
      <RoseCluster className="pointer-events-none absolute -right-4 -top-4 w-[30vw] max-w-[170px] -scale-x-100" />

      <div className="section-inner text-center">
        <Reveal>
          <Lotus className="mx-auto h-12 w-16" />
          <h2 id="invite-title" className="heading-script mt-3 text-[clamp(2.6rem,11vw,4.2rem)]">
            Together with our families
          </h2>
          <FloralDivider className="mx-auto mt-3 h-auto w-60" />
        </Reveal>

        <Reveal delay={0.12} className="mt-9 space-y-6 font-body text-[clamp(1.05rem,4.1vw,1.28rem)] leading-[1.85] text-wine">
          <p>
            With the blessings of our families, we joyfully invite you to join us as{' '}
            <span className="font-serif text-[1.25em] font-semibold italic text-burgundy">{EVENT.brideEn}</span> and{' '}
            <span className="font-serif text-[1.25em] font-semibold italic text-burgundy">{EVENT.groomEn}</span> begin a beautiful new
            chapter together.
          </p>
          <p>Your presence, love, and blessings will make this celebration truly memorable.</p>
        </Reveal>

        <Reveal delay={0.2} className="mt-12">
          <p className="mx-auto max-w-md font-kannada text-[clamp(1.1rem,4.4vw,1.4rem)] font-medium leading-relaxed text-rose">
            {EVENT.taglineKn} <span className="text-gold">–</span>
          </p>
          <p className="mx-auto mt-1 max-w-md font-serif text-[1.25rem] italic text-wine">{EVENT.taglineMainEn}</p>
        </Reveal>
      </div>
    </section>
  );
}
