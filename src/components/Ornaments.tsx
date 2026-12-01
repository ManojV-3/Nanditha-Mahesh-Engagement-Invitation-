import type { CSSProperties } from 'react';

interface P {
  className?: string;
  style?: CSSProperties;
}

/** Shared gradients. Render once at the app root; every ornament references them by id. */
export function GoldDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E9D49C" />
          <stop offset="0.45" stopColor="#C6A15B" />
          <stop offset="1" stopColor="#8E6F2F" />
        </linearGradient>
        <linearGradient id="goldFade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#C6A15B" stopOpacity="0" />
          <stop offset="0.5" stopColor="#C6A15B" stopOpacity="1" />
          <stop offset="1" stopColor="#C6A15B" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="sealGrad" cx="0.35" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#F1DFA8" />
          <stop offset="0.5" stopColor="#C6A15B" />
          <stop offset="1" stopColor="#85652A" />
        </radialGradient>
        {/* rose petals: dark at the base, lighter toward the tip */}
        <radialGradient id="roseRed" cx="0.5" cy="1" r="1.05">
          <stop offset="0" stopColor="#5C0A1D" />
          <stop offset="0.45" stopColor="#8E1730" />
          <stop offset="0.8" stopColor="#A52A35" />
          <stop offset="1" stopColor="#CC4752" />
        </radialGradient>
        <radialGradient id="roseIvory" cx="0.5" cy="1" r="1.05">
          <stop offset="0" stopColor="#CDA66F" />
          <stop offset="0.45" stopColor="#EBD3A8" />
          <stop offset="0.8" stopColor="#F8EBD5" />
          <stop offset="1" stopColor="#FFFAF0" />
        </radialGradient>
        <linearGradient id="heartGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#CC4752" />
          <stop offset="0.6" stopColor="#A52A35" />
          <stop offset="1" stopColor="#740F26" />
        </linearGradient>
        {/* silk: alternating folds */}
        <linearGradient id="silkGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4A0B1A" />
          <stop offset="0.12" stopColor="#8E1730" />
          <stop offset="0.24" stopColor="#5C0A1D" />
          <stop offset="0.38" stopColor="#9C1E3A" />
          <stop offset="0.52" stopColor="#6A0D23" />
          <stop offset="0.66" stopColor="#8E1730" />
          <stop offset="0.8" stopColor="#560A1C" />
          <stop offset="0.92" stopColor="#7E1229" />
          <stop offset="1" stopColor="#4A0B1A" />
        </linearGradient>
        <linearGradient id="silkGradH" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5C0A1D" />
          <stop offset="0.5" stopColor="#8E1730" />
          <stop offset="1" stopColor="#6A0D23" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const HEART_PATH =
  'M12 21.5C4 15 2 10.5 2 7.6C2 4.9 4.1 3 6.6 3C8.9 3 10.9 4.3 12 6.2C13.1 4.3 15.1 3 17.4 3C19.9 3 22 4.9 22 7.6C22 10.5 20 15 12 21.5Z';

/** Rose-red heart used between the names. */
export function Heart({ className = '', style }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true" focusable="false">
      <path d={HEART_PATH} fill="url(#heartGrad)" />
    </svg>
  );
}

const PETAL = 'M0 2C-21 -4 -28 -28 0 -43C28 -28 21 -4 0 2Z';

function Ring({ count, offset, scale, fill }: { count: number; offset: number; scale: number; fill: string }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => {
        const a = offset + (360 / count) * i;
        return (
          <g key={i} transform={`rotate(${a}) scale(${scale})`}>
            <path d={PETAL} fill={fill} stroke="rgba(70,0,18,0.35)" strokeWidth="0.7" />
            <path d="M-13 -30Q0 -39 13 -30" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.1" strokeLinecap="round" />
          </g>
        );
      })}
    </>
  );
}

/** A layered rose, drawn from overlapping petal rings. */
export function Rose({
  variant = 'red',
  className = '',
  style,
  x,
  y,
  size,
}: P & { variant?: 'red' | 'ivory'; x?: number; y?: number; size?: number }) {
  const fill = variant === 'red' ? 'url(#roseRed)' : 'url(#roseIvory)';
  const swirl = variant === 'red' ? 'rgba(255,200,205,0.35)' : 'rgba(120,70,20,0.35)';
  return (
    <svg
      viewBox="-48 -48 96 96"
      className={className}
      style={style}
      x={x}
      y={y}
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
    >
      <ellipse cx="0" cy="3" rx="40" ry="38" fill="rgba(60,0,15,0.18)" />
      <Ring count={7} offset={0} scale={1} fill={fill} />
      <Ring count={6} offset={26} scale={0.78} fill={fill} />
      <Ring count={5} offset={12} scale={0.56} fill={fill} />
      <Ring count={4} offset={40} scale={0.36} fill={fill} />
      <circle r="5" fill={fill} stroke="rgba(70,0,18,0.4)" strokeWidth="0.6" />
      <path d="M0 -4C5 -4 6 2 1 3C-3 4 -4 -1 0 -1" fill="none" stroke={swirl} strokeWidth="0.9" strokeLinecap="round" />
    </svg>
  );
}

function Leaf({ x, y, rot, s = 1 }: { x: number; y: number; rot: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M0 0C-11 -9 -11 -28 0 -44C11 -28 11 -9 0 0Z" fill="url(#goldGrad)" stroke="#8E6F2F" strokeWidth="0.6" />
      <path d="M0 -2V-38" stroke="rgba(84,32,42,0.55)" strokeWidth="0.9" />
      <path d="M0 -14L-5 -20M0 -14L5 -20M0 -24L-4 -29M0 -24L4 -29" stroke="rgba(84,32,42,0.4)" strokeWidth="0.6" fill="none" />
    </g>
  );
}

/**
 * Rose bouquet with gold leaves and tendrils, designed to sit in a top-left corner.
 * Flip with CSS (-scale-x-100, -scale-y-100, -scale-100) for the other corners.
 */
export function RoseCluster({ className = '', style }: P) {
  return (
    <svg viewBox="0 0 220 220" className={className} style={style} aria-hidden="true" focusable="false" overflow="visible">
      {/* gold flourishes */}
      <g fill="none" stroke="url(#goldGrad)" strokeWidth="1.3" strokeLinecap="round">
        <path d="M4 150C20 120 14 90 40 64C66 38 100 44 150 8" />
        <path d="M10 200C30 168 50 160 76 146C108 128 124 96 170 80" strokeOpacity="0.85" />
        <path d="M150 8C158 20 172 20 176 10" />
        <path d="M60 52C48 40 36 44 34 54" />
        <path d="M24 130C12 122 6 130 10 142" />
      </g>
      <g fill="url(#goldGrad)">
        <circle cx="176" cy="10" r="2.6" />
        <circle cx="34" cy="54" r="2.2" />
        <circle cx="10" cy="142" r="2.2" />
        <circle cx="170" cy="80" r="2.4" />
        <circle cx="196" cy="42" r="1.8" />
        <circle cx="46" cy="190" r="1.8" />
      </g>
      {/* leaves */}
      <Leaf x={92} y={96} rot={118} s={1.05} />
      <Leaf x={92} y={96} rot={62} s={1.1} />
      <Leaf x={100} y={70} rot={20} s={0.95} />
      <Leaf x={70} y={110} rot={168} s={0.95} />
      <Leaf x={120} y={60} rot={46} s={0.8} />
      <Leaf x={60} y={130} rot={146} s={0.8} />
      {/* roses – back to front */}
      <Rose variant="ivory" x={96} y={2} size={62} />
      <Rose variant="red" x={2} y={82} size={58} />
      <Rose variant="ivory" x={46} y={104} size={46} />
      <Rose variant="red" x={20} y={8} size={96} />
      <Rose variant="red" x={88} y={62} size={64} />
      <Rose variant="ivory" x={4} y={26} size={30} />
    </svg>
  );
}

/**
 * Burgundy silk drape. Hangs from the top-left corner; mirror with -scale-x-100 for the right side.
 * Stretches vertically to fit its container.
 */
export function SilkCurtain({ className = '', style }: P) {
  return (
    <svg
      viewBox="0 0 120 600"
      preserveAspectRatio="none"
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M0 0H120C118 70 96 130 80 210C66 280 62 360 70 450C74 510 66 560 56 600H0Z"
        fill="url(#silkGrad)"
      />
      {/* fold highlights / shadows */}
      <g fill="none" strokeLinecap="round">
        <path d="M14 0C16 140 20 360 10 600" stroke="rgba(30,0,10,0.35)" strokeWidth="7" />
        <path d="M34 0C38 140 44 340 30 600" stroke="rgba(255,170,185,0.16)" strokeWidth="4" />
        <path d="M54 0C58 120 62 330 50 600" stroke="rgba(30,0,10,0.3)" strokeWidth="8" />
        <path d="M76 0C80 110 78 320 64 590" stroke="rgba(255,170,185,0.14)" strokeWidth="3" />
        <path d="M96 0C94 90 82 190 72 280" stroke="rgba(30,0,10,0.28)" strokeWidth="6" />
        <path d="M0 200C30 190 60 220 90 190" stroke="rgba(30,0,10,0.12)" strokeWidth="14" />
      </g>
      {/* gold edge trim */}
      <path
        d="M120 0C118 70 96 130 80 210C66 280 62 360 70 450C74 510 66 560 56 600"
        fill="none"
        stroke="url(#goldGrad)"
        strokeWidth="2.2"
      />
      {/* tie-back cord */}
      <path d="M60 300C70 306 84 306 92 298" fill="none" stroke="url(#goldGrad)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** Gathered silk valance across the top edge. */
export function SilkSwag({ className = '', style }: P) {
  return (
    <svg viewBox="0 0 400 64" preserveAspectRatio="none" className={className} style={style} aria-hidden="true" focusable="false">
      <path
        d="M0 0H400V24C380 56 340 60 320 30C300 62 260 62 240 30C220 62 180 62 160 30C140 62 100 62 80 30C60 60 20 56 0 24Z"
        fill="url(#silkGradH)"
      />
      <path
        d="M0 24C20 56 60 60 80 30C100 62 140 62 160 30C180 62 220 62 240 30C260 62 300 62 320 30C340 60 380 56 400 24"
        fill="none"
        stroke="url(#goldGrad)"
        strokeWidth="2"
      />
      <path d="M0 6H400" stroke="rgba(255,170,185,0.2)" strokeWidth="2" />
    </svg>
  );
}

/** Gold rule with a small lotus-and-diamond centre ornament. */
export function FloralDivider({ className = '' }: { className?: string }) {
  const petals = [-64, -32, 0, 32, 64];
  return (
    <svg viewBox="0 0 320 40" className={className} fill="none" aria-hidden="true" focusable="false">
      <path d="M4 20H128" stroke="url(#goldFade)" strokeWidth="1.2" />
      <path d="M192 20H316" stroke="url(#goldFade)" strokeWidth="1.2" />
      <g transform="translate(160 28)">
        {petals.map((a) => (
          <path
            key={a}
            transform={`rotate(${a})`}
            d="M0 0C-7 -6 -7 -15 0 -22C7 -15 7 -6 0 0Z"
            stroke="url(#goldGrad)"
            strokeWidth="1.1"
            fill={a === 0 ? '#A52A35' : 'none'}
            fillOpacity={a === 0 ? 0.85 : 0}
          />
        ))}
        <circle cy="2" r="1.8" fill="url(#goldGrad)" />
      </g>
      <path d="M136 20L141 15L146 20L141 25Z" fill="url(#goldGrad)" />
      <path d="M174 20L179 15L184 20L179 25Z" fill="url(#goldGrad)" />
    </svg>
  );
}

/** Slim gold ornamental separator with a centred diamond (used between countdown units). */
export function DiamondSep({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 40" className={className} aria-hidden="true" focusable="false">
      <path d="M6 4V14M6 26V36" stroke="url(#goldGrad)" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M6 15L9 20L6 25L3 20Z" fill="url(#goldGrad)" />
    </svg>
  );
}

/** Ornamental gold corner bracket (top-left). Flip with CSS for the other corners. */
export function CornerFlourish({ className = '', style }: P) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      style={style}
      fill="none"
      stroke="url(#goldGrad)"
      strokeWidth="1.2"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M2 98V32C2 15 15 2 32 2H98" />
      <path d="M9 98V36C9 21 21 9 36 9H98" strokeOpacity="0.55" />
      <path d="M16 16C34 16 44 28 36 40C30 48 19 44 22 35" />
      <path d="M16 16C16 34 28 44 40 36C48 30 44 19 35 22" />
      <circle cx="16" cy="16" r="2.6" fill="url(#goldGrad)" stroke="none" />
      <path d="M50 2C52 9 56 12 62 13C56 14 52 18 50 25C48 18 44 14 38 13C44 12 48 9 50 2Z" strokeOpacity="0.9" />
      <path d="M2 50C9 52 12 56 13 62C14 56 18 52 25 50C18 48 14 44 13 38C12 44 9 48 2 50Z" strokeOpacity="0.9" />
    </svg>
  );
}

export function Mandala({ className = '', style }: P) {
  const outer = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const dots = Array.from({ length: 32 }, (_, i) => i * 11.25);
  return (
    <svg
      viewBox="-100 -100 200 200"
      className={className}
      style={style}
      fill="none"
      stroke="url(#goldGrad)"
      strokeWidth="0.6"
      aria-hidden="true"
      focusable="false"
    >
      <circle r="97" />
      <circle r="93" strokeOpacity="0.6" />
      {outer.map((a) => (
        <path key={`o${a}`} transform={`rotate(${a})`} d="M0 -92C11 -78 11 -64 0 -48C-11 -64 -11 -78 0 -92Z" />
      ))}
      {outer.map((a) => (
        <path key={`i${a}`} transform={`rotate(${a + 11.25})`} d="M0 -60C7 -51 7 -42 0 -33C-7 -42 -7 -51 0 -60Z" strokeOpacity="0.85" />
      ))}
      <circle r="62" strokeOpacity="0.5" />
      <circle r="31" />
      {dots.map((a) => (
        <circle key={`d${a}`} transform={`rotate(${a}) translate(0 -77)`} r="1.1" fill="url(#goldGrad)" stroke="none" />
      ))}
      {outer.map((a) => (
        <path key={`c${a}`} transform={`rotate(${a})`} d="M0 -30C5 -24 5 -18 0 -12C-5 -18 -5 -24 0 -30Z" strokeOpacity="0.9" />
      ))}
      <circle r="7" />
      <circle r="2.5" fill="url(#goldGrad)" stroke="none" />
    </svg>
  );
}

export function Lotus({ className = '', style }: P) {
  const petals = [-72, -48, -24, 0, 24, 48, 72];
  return (
    <svg viewBox="-40 -48 80 56" className={className} style={style} fill="none" aria-hidden="true" focusable="false">
      {petals.map((a) => (
        <path
          key={a}
          transform={`rotate(${a})`}
          d="M0 0C-9 -9 -9 -28 0 -42C9 -28 9 -9 0 0Z"
          stroke="url(#goldGrad)"
          strokeWidth="1"
          fill={a === 0 ? '#A52A35' : 'url(#goldGrad)'}
          fillOpacity={a === 0 ? 0.8 : 0.12}
        />
      ))}
      <path d="M-14 4H14" stroke="url(#goldGrad)" strokeWidth="1" />
    </svg>
  );
}
