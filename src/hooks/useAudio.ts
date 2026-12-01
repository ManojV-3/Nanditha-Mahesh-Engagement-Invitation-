import { useCallback, useEffect, useRef, useState } from 'react';
import { MUSIC } from '../config/event';
import { loadYouTubeApi, YT_STATE, type YTPlayer } from '../lib/youtube';

const STORE_KEY = 'invite-audio-prefs';
const LOAD_TIMEOUT_MS = 15000;

interface Prefs {
  volume: number;
  muted: boolean;
}

function loadPrefs(): Prefs {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const p = JSON.parse(raw) as Partial<Prefs>;
      return {
        volume: typeof p.volume === 'number' ? Math.min(1, Math.max(0, p.volume)) : 0.6,
        muted: Boolean(p.muted),
      };
    }
  } catch {
    /* storage blocked – use defaults */
  }
  return { volume: 0.6, muted: false };
}

function savePrefs(p: Prefs) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(p));
  } catch {
    /* ignore */
  }
}

/** Plain-language messages for YouTube's error codes. */
const YT_ERROR_MESSAGES: Record<number, string> = {
  2: 'The music link is not valid.',
  5: 'This browser could not play the YouTube video.',
  100: 'This music video was removed or made private.',
  101: 'The owner of this music video has not allowed it to play on other websites.',
  150: 'The owner of this music video has not allowed it to play on other websites.',
};
const YT_GENERIC_ERROR = 'The music could not be played.';

export interface AudioApi {
  isPlaying: boolean;
  muted: boolean;
  volume: number;
  /** Set when YouTube cannot play the song; the player offers a local file instead. */
  youtubeError: string | null;
  /** true when a guest-chosen local audio file is the active source. */
  localActive: boolean;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  toggleMute: () => void;
  setVolume: (v: number) => void;
  loadLocalFile: (file: File) => void;
}

/**
 * Persistent background music, played through the official YouTube IFrame Player API.
 * Lives at App level, so the player is created once and keeps playing while guests
 * scroll through sections. Never autoplays: play() is called from the "Tap to open
 * invitation" gesture, and browsers only allow sound after a gesture.
 */
export function useAudio(): AudioApi {
  const initial = useRef<Prefs>(loadPrefs());
  const [isPlaying, setIsPlaying] = useState(false);
  const [muted, setMuted] = useState(initial.current.muted);
  const [volume, setVolumeState] = useState(initial.current.volume);
  const [youtubeError, setYoutubeError] = useState<string | null>(null);
  const [localActive, setLocalActive] = useState(false);

  const playerRef = useRef<YTPlayer | null>(null);
  const playerReadyRef = useRef(false);
  const wantPlayRef = useRef(false);
  const localRef = useRef<HTMLAudioElement | null>(null);
  const localUrlRef = useRef<string | null>(null);
  const localActiveRef = useRef(false);
  const mutedRef = useRef(muted);
  const volumeRef = useRef(volume);
  mutedRef.current = muted;
  volumeRef.current = volume;

  /** Push the current mute/volume settings to whichever source is active. */
  const applyLevel = useCallback(() => {
    const level = mutedRef.current ? 0 : volumeRef.current;
    const p = playerRef.current;
    if (p && playerReadyRef.current) {
      p.setVolume(Math.round(level * 100));
      if (mutedRef.current) p.mute();
      else p.unMute();
    }
    if (localRef.current) localRef.current.volume = level;
  }, []);

  // Create the YouTube player once. Cleanup makes this safe under React StrictMode.
  useEffect(() => {
    let cancelled = false;
    const host = document.createElement('div');
    host.setAttribute('aria-hidden', 'true');
    Object.assign(host.style, {
      position: 'fixed',
      left: '0',
      bottom: '0',
      width: '200px',
      height: '113px',
      opacity: '0',
      pointerEvents: 'none',
      zIndex: '-1',
    });
    document.body.appendChild(host);
    const mount = document.createElement('div');
    host.appendChild(mount);

    const fail = (message: string) => {
      if (!cancelled) setYoutubeError(message);
    };

    const timeout = window.setTimeout(() => {
      if (!playerReadyRef.current) {
        fail('The music is taking too long to load. Check your connection, or choose a local audio file.');
      }
    }, LOAD_TIMEOUT_MS);

    loadYouTubeApi()
      .then((YT) => {
        if (cancelled) return;
        playerRef.current = new YT.Player(mount, {
          width: 200,
          height: 113,
          videoId: MUSIC.youtubeId,
          playerVars: {
            playsinline: 1, // play inline on iPhone instead of full screen
            controls: 0,
            rel: 0,
            modestbranding: 1,
            loop: 1,
            playlist: MUSIC.youtubeId, // required for loop to work
            origin: window.location.origin,
          },
          events: {
            onReady: () => {
              if (cancelled) return;
              clearTimeout(timeout);
              playerReadyRef.current = true;
              setYoutubeError(null);
              applyLevel();
              if (wantPlayRef.current && !localActiveRef.current) {
                wantPlayRef.current = false;
                playerRef.current?.playVideo();
              }
            },
            onStateChange: (e) => {
              if (cancelled) return;
              if (e.data === YT_STATE.PLAYING) setIsPlaying(true);
              else if (e.data === YT_STATE.PAUSED) setIsPlaying(false);
              else if (e.data === YT_STATE.ENDED) playerRef.current?.playVideo(); // keep looping
            },
            onError: (e) => {
              clearTimeout(timeout);
              setIsPlaying(false);
              fail(YT_ERROR_MESSAGES[e.data] ?? YT_GENERIC_ERROR);
            },
          },
        });
      })
      .catch(() => {
        clearTimeout(timeout);
        fail('The music player could not be loaded. Check your connection, or choose a local audio file.');
      });

    return () => {
      cancelled = true;
      clearTimeout(timeout);
      playerRef.current?.destroy();
      playerRef.current = null;
      playerReadyRef.current = false;
      wantPlayRef.current = false;
      host.remove();
    };
  }, [applyLevel]);

  // Release the object URL of a local file on unmount.
  useEffect(() => {
    return () => {
      localRef.current?.pause();
      if (localUrlRef.current) URL.revokeObjectURL(localUrlRef.current);
    };
  }, []);

  const play = useCallback(() => {
    if (localActiveRef.current && localRef.current) {
      applyLevel();
      localRef.current.play().then(
        () => setIsPlaying(true),
        () => setYoutubeError('Your browser blocked playback. Tap play again.'),
      );
      return;
    }
    const p = playerRef.current;
    if (p && playerReadyRef.current) {
      applyLevel();
      p.playVideo(); // called synchronously inside the user's tap
      return;
    }
    // Player still loading: start as soon as it is ready (if it is not in error).
    wantPlayRef.current = true;
  }, [applyLevel]);

  const pause = useCallback(() => {
    localRef.current?.pause();
    if (playerReadyRef.current) playerRef.current?.pauseVideo();
    wantPlayRef.current = false;
    setIsPlaying(false);
  }, []);

  const toggle = useCallback(() => {
    if (isPlaying) pause();
    else play();
  }, [isPlaying, pause, play]);

  const toggleMute = useCallback(() => {
    setMuted((m) => {
      const next = !m;
      mutedRef.current = next;
      applyLevel();
      savePrefs({ volume: volumeRef.current, muted: next });
      return next;
    });
  }, [applyLevel]);

  const setVolume = useCallback(
    (v: number) => {
      const clamped = Math.min(1, Math.max(0, v));
      volumeRef.current = clamped;
      setVolumeState(clamped);
      if (clamped > 0 && mutedRef.current) {
        mutedRef.current = false;
        setMuted(false);
      }
      applyLevel();
      savePrefs({ volume: clamped, muted: mutedRef.current });
    },
    [applyLevel],
  );

  const loadLocalFile = useCallback(
    (file: File) => {
      if (localUrlRef.current) URL.revokeObjectURL(localUrlRef.current);
      const url = URL.createObjectURL(file);
      localUrlRef.current = url;

      const el = localRef.current ?? new Audio();
      localRef.current = el;
      el.src = url;
      el.loop = true;
      el.preload = 'auto';
      el.onplay = () => setIsPlaying(true);
      el.onpause = () => setIsPlaying(false);
      el.onerror = () => {
        setYoutubeError('That file could not be played. Try an MP3 or M4A file.');
        localActiveRef.current = false;
        setLocalActive(false);
      };

      // Stop YouTube so only one source plays.
      if (playerReadyRef.current) playerRef.current?.pauseVideo();
      wantPlayRef.current = false;
      localActiveRef.current = true;
      setLocalActive(true);
      setYoutubeError(null);
      setIsPlaying(false);
      applyLevel();
    },
    [applyLevel],
  );

  return {
    isPlaying,
    muted,
    volume,
    youtubeError,
    localActive,
    play,
    pause,
    toggle,
    toggleMute,
    setVolume,
    loadLocalFile,
  };
}
