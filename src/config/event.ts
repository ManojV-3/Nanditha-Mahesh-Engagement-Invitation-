/**
 * Single source of truth for all event details.
 * Edit here and every section (hero, countdown, calendar, map, share) updates.
 */
export const EVENT = {
  brideEn: 'Nanditha',
  brideKn: 'ನಂದಿತ',
  groomEn: 'Mahesh',
  groomKn: 'ಮಹೇಶ್',

  title: 'Engagement Ceremony',
  dateLabel: 'Sunday, 6 December 2026',
  timeLabel: '11:00 AM onwards',

  venue: 'Nagalamba Shantharaj Kalyana Mantapa',
  locality: 'Varakodu, Mysuru, Karnataka, India',
  localityShort: 'Varakodu, Mysuru, Karnataka',

  /** Event start as an absolute instant. +05:30 = IST, so it is correct in any viewer timezone. */
  startISO: '2026-12-06T11:00:00+05:30',
  /** Wall-clock values used for the .ics file (floating inside TZID=Asia/Kolkata). */
  icsStartLocal: '20261206T110000',
  icsDurationHours: 3,
  timezone: 'Asia/Kolkata',

  taglineMain: 'ಕನಸಿನ ಪಯಣ – Where every moment becomes a memory!',
  taglineKn: 'ಕನಸಿನ ಪಯಣ',
  taglineMainEn: 'Where every moment becomes a memory!',
  taglineSecondary: 'Two hearts, one beautiful journey!',

  inviteShort:
    "With immense joy and happiness, we invite you to celebrate the beautiful beginning of Nanditha and Mahesh's journey together. Your presence and blessings will make this occasion even more special.",
} as const;

/**
 * Google Maps search text. Intentionally NOT a hard-coded coordinate: we do not
 * invent a pin. See README → "Verifying the map pin" to swap in the exact listing.
 */
export const MAPS_QUERY: string =
  (import.meta.env.VITE_MAPS_QUERY as string | undefined)?.trim() ||
  `${EVENT.venue}, ${EVENT.locality}`;

export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(MAPS_QUERY)}&output=embed&hl=en`;
export const MAPS_OPEN_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAPS_QUERY)}`;
export const MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MAPS_QUERY)}`;

/**
 * Background music: a YouTube video played through the official IFrame Player API.
 * Audio is never downloaded or extracted; the video is streamed by YouTube's own player.
 * Playback starts only after a guest taps "Tap to open invitation".
 */
export const MUSIC = {
  youtubeId: 'IiEQIwYRY6I',
  title: 'Background music',
};
