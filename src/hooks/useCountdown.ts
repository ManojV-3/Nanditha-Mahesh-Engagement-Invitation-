import { useEffect, useMemo, useState } from 'react';

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  /** true once the target instant has passed */
  started: boolean;
}

function compute(target: number): CountdownState {
  const diff = Math.max(0, target - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    started: diff === 0,
  };
}

/**
 * Counts down to an absolute instant (ISO string WITH offset, e.g. +05:30),
 * so the result is correct for guests in any timezone. Nothing is hard-coded:
 * every tick recomputes from Date.now(), which also self-corrects after the
 * tab was in the background.
 */
export function useCountdown(targetISO: string): CountdownState {
  const target = useMemo(() => new Date(targetISO).getTime(), [targetISO]);
  const [state, setState] = useState<CountdownState>(() => compute(target));

  useEffect(() => {
    let timeout: number | undefined;

    const tick = () => {
      const next = compute(target);
      setState(next);
      if (next.started) return; // stop ticking once the event has begun
      timeout = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 8);
    };
    tick();

    const onVisible = () => {
      if (document.visibilityState === 'visible') {
        window.clearTimeout(timeout);
        tick();
      }
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.clearTimeout(timeout);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [target]);

  return state;
}
