import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronUp, FolderOpen, Music2, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import type { AudioApi } from '../hooks/useAudio';

const SHELL =
  'border border-gold bg-burgundy text-champagne shadow-[inset_0_0_0_3px_#740F26,inset_0_0_0_4px_rgba(198,161,91,0.6),0_14px_26px_-12px_rgba(84,32,42,0.8)]';

/**
 * Persistent floating player. State lives in useAudio() at App level, so music keeps
 * playing (and the controls keep their state) while guests scroll through sections.
 */
export default function MusicPlayer({ audio }: { audio: AudioApi }) {
  const [expanded, setExpanded] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const { isPlaying, muted, volume, youtubeError, localActive, toggle, toggleMute, setVolume, loadLocalFile } = audio;
  const showError = Boolean(youtubeError) && !localActive;

  return (
    <div
      className="fixed right-3 z-[80] flex flex-col items-end gap-2"
      style={{ bottom: 'calc(0.9rem + var(--safe-bottom))' }}
      role="region"
      aria-label="Background music"
    >
      <AnimatePresence>
        {showError && (
          <motion.div
            role="alert"
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className={`flex w-[15.5rem] flex-col gap-2 px-3 py-3 text-left ${SHELL}`}
          >
            <p className="font-serif text-sm leading-snug text-champagne">{youtubeError}</p>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="flex min-h-11 items-center justify-center gap-2 border border-gold px-3 text-sm text-gold transition-colors hover:bg-gold/25"
            >
              <FolderOpen className="h-4 w-4" aria-hidden="true" />
              Choose a local audio file
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="audio/*"
              className="hidden"
              aria-label="Choose a local audio file for the background music"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) loadLocalFile(file);
                e.target.value = '';
              }}
            />
          </motion.div>
        )}
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className={`flex w-[15.5rem] items-center gap-3 px-3 py-2 ${SHELL}`}
          >
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? 'Unmute music' : 'Mute music'}
              aria-pressed={muted}
              className="flex h-11 w-11 flex-none items-center justify-center text-gold"
            >
              {muted || volume === 0 ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
            </button>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={Math.round((muted ? 0 : volume) * 100)}
              onChange={(e) => setVolume(Number(e.target.value) / 100)}
              aria-label="Music volume"
              className="h-11 w-full cursor-pointer accent-[#C6A15B]"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className={`flex items-center ${SHELL}`}>
        <button
          type="button"
          onClick={toggle}
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
          className="relative flex h-12 min-w-12 items-center justify-center gap-2 pl-3 pr-3 text-champagne"
        >
          {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
          {isPlaying ? (
            <span className="flex h-4 items-end gap-[3px]" aria-hidden="true">
              <span className="eq-bar" />
              <span className="eq-bar" />
              <span className="eq-bar" />
            </span>
          ) : (
            <Music2 className="h-4 w-4 text-gold" aria-hidden="true" />
          )}
        </button>
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-label={expanded ? 'Close volume controls' : 'Open volume controls'}
          aria-expanded={expanded}
          className="flex h-12 w-10 items-center justify-center border-l border-gold/50 text-gold"
        >
          {expanded ? <X className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
}
