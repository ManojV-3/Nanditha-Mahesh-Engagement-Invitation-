import { AnimatePresence, motion } from 'framer-motion';
import { EVENT } from '../config/event';
import { useCountdown } from '../hooks/useCountdown';
import FloatingParticles from './FloatingParticles';
import { DiamondSep, FloralDivider, RoseCluster } from './Ornaments';
import Reveal from './Reveal';

function Unit({ value, label }: { value: number; label: string }) {
  const text = String(value).padStart(2, '0');
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="card-frame flex h-[4.7rem] w-[3.9rem] items-center justify-center overflow-hidden sm:h-28 sm:w-24">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={text}
            className="font-display text-[1.9rem] font-medium tabular-nums text-burgundy sm:text-5xl"
            initial={{ y: -16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 16, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            {text}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="eyebrow !text-[0.58rem] !tracking-[0.22em] sm:!text-[0.7rem]">{label}</span>
    </div>
  );
}

export default function CountdownTimer() {
  const { days, hours, minutes, seconds, started } = useCountdown(EVENT.startISO);

  return (
    <section id="countdown" className="section bg-champagne-paper" aria-labelledby="countdown-title">
      <FloatingParticles density={0.5} />
      <RoseCluster className="pointer-events-none absolute -left-4 -top-4 w-[30vw] max-w-[170px] opacity-95" />
      <RoseCluster className="pointer-events-none absolute -right-4 -top-4 w-[30vw] max-w-[170px] -scale-x-100 opacity-95" />

      <div className="section-inner text-center">
        <Reveal>
          <p className="eyebrow">{started ? 'Today' : 'Counting the moments'}</p>
          <h2
            id="countdown-title"
            className="heading-script mt-3 text-[clamp(2.4rem,10vw,3.8rem)]"
          >
            {started ? 'The celebration has begun' : 'Until we celebrate together'}
          </h2>
          <FloralDivider className="mx-auto mt-3 h-auto w-56" />
        </Reveal>

        <Reveal delay={0.15} className="mt-10">
          {started ? (
            <div className="card-frame mx-auto max-w-md px-6 py-10">
              <p className="font-serif text-2xl italic text-wine">
                Our engagement ceremony has started — thank you for being a part of it.
              </p>
              <p className="mt-3 font-kannada text-rose">{EVENT.taglineKn}</p>
            </div>
          ) : (
            <>
              <div
                className="flex items-start justify-center gap-1 sm:gap-3"
                role="timer"
                aria-live="off"
                aria-label={`${days} days, ${hours} hours, ${minutes} minutes and ${seconds} seconds remaining`}
              >
                <Unit value={days} label="Days" />
                <DiamondSep className="mt-[1.35rem] h-8 w-2.5 flex-none sm:mt-9 sm:h-10 sm:w-3" />
                <Unit value={hours} label="Hours" />
                <DiamondSep className="mt-[1.35rem] h-8 w-2.5 flex-none sm:mt-9 sm:h-10 sm:w-3" />
                <Unit value={minutes} label="Minutes" />
                <DiamondSep className="mt-[1.35rem] h-8 w-2.5 flex-none sm:mt-9 sm:h-10 sm:w-3" />
                <Unit value={seconds} label="Seconds" />
              </div>
              <p className="mt-9 font-serif text-xl italic text-wine/85">
                {EVENT.dateLabel} · {EVENT.timeLabel} <span className="not-italic">(IST)</span>
              </p>
            </>
          )}
        </Reveal>
      </div>
    </section>
  );
}
