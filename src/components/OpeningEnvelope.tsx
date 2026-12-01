import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { EVENT } from '../config/event';
import FloatingParticles from './FloatingParticles';
import CoupleNames, { EnglishNames } from './CoupleNames';
import { Heart, Rose, RoseCluster, SilkCurtain } from './Ornaments';
import '../styles/envelope.css';

interface Props {
  /** Called synchronously inside the tap handler – start audio here (browsers require a gesture). */
  onBegin: () => void;
  /** Called when the intro is finished or skipped – mount the main site. */
  onFinish: () => void;
}

function WaxSeal() {
  const pts = 30;
  let d = '';
  for (let i = 0; i < pts; i++) {
    const a = (i / pts) * Math.PI * 2;
    const r = 44 + 2.6 * Math.sin(i * 2.3) + 1.8 * Math.cos(i * 5.1);
    d += `${i === 0 ? 'M' : 'L'}${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)} `;
  }
  d += 'Z';
  const heart =
    'M12 21.5C4 15 2 10.5 2 7.6C2 4.9 4.1 3 6.6 3C8.9 3 10.9 4.3 12 6.2C13.1 4.3 15.1 3 17.4 3C19.9 3 22 4.9 22 7.6C22 10.5 20 15 12 21.5Z';
  return (
    <svg viewBox="-50 -50 100 100" className="h-full w-full" aria-hidden="true" focusable="false">
      <path d={d} fill="url(#sealGrad)" />
      <circle r="35" fill="none" stroke="rgba(90,60,15,0.45)" strokeWidth="1.4" />
      <circle r="37.5" fill="none" stroke="rgba(255,244,210,0.55)" strokeWidth="0.8" />
      <g transform="translate(-15 -15) scale(1.25)">
        <path d={heart} fill="rgba(255,244,210,0.6)" transform="translate(0.45 0.5)" />
        <path d={heart} fill="#7A5A22" />
      </g>
    </svg>
  );
}

function EnvelopeFront() {
  return (
    <svg viewBox="0 0 300 200" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="envL" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F8EBD5" />
          <stop offset="1" stopColor="#EAD3AB" />
        </linearGradient>
        <linearGradient id="envR" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F8EBD5" />
          <stop offset="1" stopColor="#EAD3AB" />
        </linearGradient>
        <linearGradient id="envB" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#F3E1BF" />
          <stop offset="1" stopColor="#FBF1DE" />
        </linearGradient>
      </defs>
      <g stroke="#C6A15B" strokeWidth="1" strokeLinejoin="round">
        <polygon points="0,0 150,112 0,200" fill="url(#envL)" vectorEffect="non-scaling-stroke" />
        <polygon points="300,0 150,112 300,200" fill="url(#envR)" vectorEffect="non-scaling-stroke" />
        <polygon points="0,200 150,104 300,200" fill="url(#envB)" vectorEffect="non-scaling-stroke" />
      </g>
      {/* burgundy silk ribbon, lower half (the upper half rides on the flap) */}
      <polygon points="137,103 163,103 163,200 137,200" fill="url(#silkGrad)" />
      <path d="M137 103V200M163 103V200" stroke="#C6A15B" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
      <path d="M144 106V200M156 106V200" stroke="rgba(255,170,185,0.2)" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function EnvelopeFlap() {
  return (
    <svg viewBox="0 0 300 112" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="flapGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FBF1DE" />
          <stop offset="1" stopColor="#E9D2A8" />
        </linearGradient>
      </defs>
      <polygon
        points="0,0 300,0 150,112"
        fill="url(#flapGrad)"
        stroke="#C6A15B"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
      />
      <polygon points="16,4 284,4 150,102" fill="none" stroke="rgba(198,161,91,0.5)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      <polygon points="137,0 163,0 163,103 150,112 137,103" fill="url(#silkGrad)" />
      <path d="M137 0V103L150 112L163 103V0" fill="none" stroke="#C6A15B" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function burst(root: HTMLElement, x: number, y: number, count: number, spread: number) {
  for (let i = 0; i < count; i++) {
    const s = document.createElement('span');
    s.className = 'spark';
    root.appendChild(s);
    const ang = Math.random() * Math.PI * 2;
    const dist = spread * (0.3 + Math.random() * 0.7);
    gsap.fromTo(
      s,
      { x, y, scale: gsap.utils.random(0.6, 1.5), opacity: 1 },
      {
        x: x + Math.cos(ang) * dist,
        y: y + Math.sin(ang) * dist + gsap.utils.random(10, 60),
        scale: 0,
        opacity: 0,
        duration: gsap.utils.random(0.9, 1.7),
        ease: 'power2.out',
        onComplete: () => s.remove(),
      },
    );
  }
}

/** Rose petals tumbling down the full height of the screen. */
function petalFall(root: HTMLElement, count: number) {
  const { width, height } = root.getBoundingClientRect();
  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.className = `petal${Math.random() < 0.22 ? ' ivory' : ''}`;
    const size = gsap.utils.random(0.8, 1.7);
    root.appendChild(p);
    const startX = gsap.utils.random(0, width);
    gsap.set(p, { x: startX, y: -30, scale: size, rotation: gsap.utils.random(0, 360), opacity: 0 });
    const dur = gsap.utils.random(2.4, 4.2);
    gsap.to(p, { opacity: 1, duration: 0.3, delay: gsap.utils.random(0, 0.9) });
    gsap.to(p, {
      y: height + 40,
      duration: dur,
      delay: gsap.utils.random(0, 0.9),
      ease: 'sine.in',
      onComplete: () => p.remove(),
    });
    gsap.to(p, {
      x: startX + gsap.utils.random(-90, 90),
      rotation: `+=${gsap.utils.random(180, 540)}`,
      rotationX: gsap.utils.random(60, 220),
      duration: dur,
      ease: 'sine.inOut',
    });
  }
}

function Scene({ onBegin, onFinish }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const lowerRef = useRef<HTMLDivElement>(null);
  const envWrapRef = useRef<HTMLDivElement>(null);
  const flapRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const nameLRef = useRef<HTMLSpanElement>(null);
  const nameRRef = useRef<HTMLSpanElement>(null);
  const ampRef = useRef<HTMLSpanElement>(null);
  const cardExtraRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const doneRef = useRef(false);
  const [opening, setOpening] = useState(false);

  // lock page scroll while the intro is visible
  useEffect(() => {
    document.documentElement.classList.add('intro-lock');
    return () => document.documentElement.classList.remove('intro-lock');
  }, []);

  // hide the card's names until the reveal moment
  useLayoutEffect(() => {
    gsap.set([nameLRef.current, nameRRef.current, ampRef.current, cardExtraRef.current], { opacity: 0 });
  }, []);

  useEffect(
    () => () => {
      tlRef.current?.kill();
    },
    [],
  );

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    tlRef.current?.kill();
    onFinish();
  };

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    onBegin(); // user gesture → start music right now

    const root = rootRef.current;
    const card = cardRef.current;
    const envWrap = envWrapRef.current;
    const seal = sealRef.current;
    const flap = flapRef.current;
    if (!root || !card || !envWrap || !seal || !flap) {
      finish();
      return;
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      tlRef.current = gsap.timeline({ onComplete: finish }).to(root, { opacity: 0, duration: 0.5 });
      return;
    }

    const rootRect = root.getBoundingClientRect();
    const center = (el: HTMLElement) => {
      const r = el.getBoundingClientRect();
      return { x: r.left + r.width / 2 - rootRect.left, y: r.top + r.height / 2 - rootRect.top };
    };

    const tl = gsap.timeline({ onComplete: finish });
    tlRef.current = tl;

    tl.to(lowerRef.current, { opacity: 0, y: 14, duration: 0.35, ease: 'power1.in' }, 0)
      .to(labelRef.current, { opacity: 0, duration: 0.45 }, 0)
      // 1 · seal cracks, flap opens
      .to(seal, { scale: 1.2, duration: 0.16, ease: 'power2.out' }, 0)
      .add(() => {
        const c = center(seal);
        burst(root, c.x, c.y, 26, 120);
      }, 0.16)
      .to(seal, { scale: 0, rotate: 30, opacity: 0, duration: 0.32, ease: 'back.in(2)' }, 0.16)
      .to(flap, { rotateX: -180, transformPerspective: 900, duration: 0.85, ease: 'power2.inOut' }, 0.3)
      .set(flap, { zIndex: 1 }, 0.62)
      // 2 · card slides out, rises above the envelope
      .to(card, { y: () => -envWrap.offsetHeight * 0.66, duration: 0.8, ease: 'power3.out' }, 0.85)
      .set(card, { zIndex: 6 }, 1.2)
      // 3 · card glides to centre stage, envelope recedes
      .to(
        card,
        {
          y: () => {
            const r = card.getBoundingClientRect();
            const targetY = rootRect.top + rootRect.height * 0.47;
            return Number(gsap.getProperty(card, 'y')) + (targetY - (r.top + r.height / 2));
          },
          scale: 1.14,
          duration: 0.7,
          ease: 'power2.inOut',
        },
        1.55,
      )
      // fade only the envelope parts – the card is a child of envWrap and must stay crisp
      .to(envWrap.querySelectorAll('.env-back, .env-front, .env-flap'), { opacity: 0.15, duration: 0.7 }, 1.55)
      // 4 · rose petals fall, names animate in, golden burst
      .add(() => petalFall(root, 34), 1.7)
      .fromTo(nameLRef.current, { x: -30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, 1.95)
      .fromTo(nameRRef.current, { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, 1.95)
      .fromTo(ampRef.current, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.55, ease: 'back.out(3)' }, 2.1)
      .fromTo(cardExtraRef.current, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 2.3)
      .add(() => {
        const c = center(card);
        burst(root, c.x, c.y, 50, Math.min(rootRect.width, 520) * 0.55);
      }, 2.0)
      // 5 · dissolve into the website (petals keep falling into the next scene's fade)
      .to(root, { opacity: 0, scale: 1.04, duration: 0.8, ease: 'power2.inOut' }, 3.5);
  };

  const handleSkip = () => {
    tlRef.current?.kill();
    finish();
  };

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] h-[100svh] overflow-hidden bg-cream-paper"
      role="dialog"
      aria-modal="true"
      aria-label="Engagement invitation"
    >
      {/* warm light */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 62% 42% at 50% 40%, rgba(255,250,238,0.95), transparent 72%), radial-gradient(ellipse 100% 60% at 50% 112%, rgba(198,161,91,0.3), transparent 66%)',
        }}
      />
      <div className="light-rays" />
      <FloatingParticles density={0.9} />

      {/* silk curtains */}
      <SilkCurtain className="pointer-events-none absolute left-0 top-0 h-full w-[11vw] max-w-[100px]" />
      <SilkCurtain className="pointer-events-none absolute right-0 top-0 h-full w-[11vw] max-w-[100px] -scale-x-100" />

      {/* gold frame */}
      <div className="pointer-events-none absolute inset-y-3 inset-x-[11vw] border border-gold/60 sm:inset-y-5 sm:inset-x-[min(11vw,110px)]" />
      <div className="pointer-events-none absolute inset-y-[18px] inset-x-[calc(11vw+6px)] border border-gold/25 sm:inset-y-[26px] sm:inset-x-[calc(min(11vw,110px)+8px)]" />

      {/* rose corners */}
      <RoseCluster className="pointer-events-none absolute -left-2 -top-2 w-[34vw] max-w-[190px]" />
      <RoseCluster className="pointer-events-none absolute -right-2 -top-2 w-[34vw] max-w-[190px] -scale-x-100" />
      <RoseCluster className="pointer-events-none absolute -bottom-2 -left-2 w-[28vw] max-w-[150px] -scale-y-100" />
      <RoseCluster className="pointer-events-none absolute -bottom-2 -right-2 w-[28vw] max-w-[150px] -scale-100" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center gap-[clamp(0.9rem,3svh,2rem)] px-6 text-center">
        <p ref={labelRef} className="eyebrow whitespace-nowrap !tracking-[0.24em] text-[clamp(0.56rem,2.5vw,0.8rem)]">
          You are cordially invited
        </p>

        {/* envelope */}
        <div ref={envWrapRef} className="env-wrap" onClick={handleOpen} aria-hidden="true">
          <div className="env">
            <div className="env-back" />

            <div ref={cardRef} className="env-card">
              <Rose variant="red" className="h-7 w-7" />
              <p className="font-serif text-[clamp(0.5rem,2.3vw,0.7rem)] font-semibold uppercase tracking-[0.3em] text-rose">
                Engagement Ceremony
              </p>
              <div className="mt-[0.1em] flex flex-wrap items-baseline justify-center gap-x-[0.2em] font-script text-[clamp(1.7rem,8.4vw,2.7rem)] leading-[1.1]">
                <span ref={nameLRef} className="text-burgundy">
                  {EVENT.brideEn}
                </span>
                <span ref={ampRef} className="gold-text inline-block">
                  &amp;
                </span>
                <span ref={nameRRef} className="text-burgundy">
                  {EVENT.groomEn}
                </span>
              </div>
              <div ref={cardExtraRef} className="flex flex-col items-center gap-0.5">
                <p className="flex items-center gap-1.5 font-kannada text-[clamp(0.72rem,3.2vw,1rem)] font-medium text-burgundy">
                  {EVENT.brideKn} <Heart className="h-[0.7em] w-[0.7em]" /> {EVENT.groomKn}
                </p>
                <p className="font-serif text-[clamp(0.66rem,2.9vw,0.9rem)] italic text-wine/80">
                  6 · 12 · 2026 &nbsp;|&nbsp; Mysuru
                </p>
              </div>
            </div>

            <div className="env-front">
              <EnvelopeFront />
              <RoseCluster className="absolute -bottom-[16%] -left-[7%] w-[40%] -scale-y-100" />
              <RoseCluster className="absolute -bottom-[16%] -right-[7%] w-[40%] -scale-100" />
            </div>

            <div ref={flapRef} className="env-flap">
              <EnvelopeFlap />
            </div>

            <div ref={sealRef} className="env-seal">
              <WaxSeal />
            </div>
          </div>
        </div>

        <div ref={lowerRef} className="flex flex-col items-center gap-[clamp(0.4rem,1.6svh,0.9rem)]">
          <EnglishNames shimmer className="text-[clamp(2.5rem,12.5vw,4.4rem)]" />
          <CoupleNames className="text-[clamp(1.2rem,5.6vw,1.9rem)]" />
          <p className="font-serif text-[clamp(0.66rem,2.8vw,0.85rem)] font-semibold uppercase tracking-[0.34em] text-wine/85">
            Engagement Ceremony
          </p>
          <button type="button" onClick={handleOpen} disabled={opening} className="btn-primary pulse-ring mt-1 !px-6">
            Tap to open invitation
          </button>
          <button
            type="button"
            onClick={handleSkip}
            className="min-h-[44px] px-3 font-label text-[0.66rem] uppercase tracking-[0.26em] text-burgundy/80 underline decoration-gold decoration-1 underline-offset-[6px] transition-colors hover:text-burgundy"
          >
            Skip intro →
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Full-screen opening experience. Waits briefly for web fonts (max 1.6 s) so the
 * Kannada and calligraphy names never flash in a fallback font, then mounts the animated scene.
 */
export default function OpeningEnvelope(props: Props) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    Promise.race([fontsReady, new Promise((r) => window.setTimeout(r, 1600))]).then(() => {
      if (alive) setReady(true);
    });
    return () => {
      alive = false;
    };
  }, []);

  if (!ready) {
    return (
      <div className="bg-cream-paper fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4" role="status" aria-live="polite">
        <Heart className="h-9 w-9 animate-pulse" />
        <span className="sr-only">Loading invitation…</span>
      </div>
    );
  }
  return <Scene {...props} />;
}
