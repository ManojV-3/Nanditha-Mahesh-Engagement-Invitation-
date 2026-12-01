/**
 * Minimal loader for the official YouTube IFrame Player API
 * (https://developers.google.com/youtube/iframe_api_reference).
 * The script is injected once; every caller shares the same promise.
 */

export interface YTPlayer {
  playVideo(): void;
  pauseVideo(): void;
  mute(): void;
  unMute(): void;
  setVolume(volume: number): void;
  destroy(): void;
}

export interface YTPlayerEvent {
  data: number;
}

export interface YTPlayerOptions {
  width?: number | string;
  height?: number | string;
  videoId: string;
  playerVars?: Record<string, string | number>;
  events?: {
    onReady?: () => void;
    onStateChange?: (e: YTPlayerEvent) => void;
    onError?: (e: YTPlayerEvent) => void;
  };
}

interface YTGlobal {
  Player: new (el: HTMLElement, options: YTPlayerOptions) => YTPlayer;
  PlayerState: { ENDED: number; PLAYING: number; PAUSED: number; BUFFERING: number };
}

const API_URL = 'https://www.youtube.com/iframe_api';
let apiPromise: Promise<YTGlobal> | null = null;

function getYT(): YTGlobal | undefined {
  return (window as unknown as { YT?: YTGlobal }).YT;
}

export function loadYouTubeApi(): Promise<YTGlobal> {
  const ready = getYT();
  if (ready?.Player) return Promise.resolve(ready);
  if (apiPromise) return apiPromise;

  apiPromise = new Promise<YTGlobal>((resolve, reject) => {
    const w = window as unknown as { onYouTubeIframeAPIReady?: () => void };
    const previous = w.onYouTubeIframeAPIReady;
    w.onYouTubeIframeAPIReady = () => {
      previous?.();
      const yt = getYT();
      if (yt?.Player) resolve(yt);
      else reject(new Error('YouTube API unavailable'));
    };
    const script = document.createElement('script');
    script.src = API_URL;
    script.async = true;
    script.onerror = () => {
      script.remove();
      apiPromise = null; // allow a retry later
      reject(new Error('Could not load the YouTube player script'));
    };
    document.head.appendChild(script);
  });
  return apiPromise;
}

export const YT_STATE = { ENDED: 0, PLAYING: 1, PAUSED: 2, BUFFERING: 3 } as const;
