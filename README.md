# ನಂದಿತ ❤️ ಮಹೇಶ್ — Engagement Invitation Website

A traditional Indian engagement invitation for **Nanditha & Mahesh**
(Sunday, 6 December 2026, 11:00 AM onwards — Nagalamba Shantharaj Kalyana Mantapa, Varakodu, Mysuru):
cream parchment, burgundy silk, red and ivory roses, antique-gold ornaments.

**Stack:** React 18 · Vite · TypeScript · Tailwind CSS · GSAP · Framer Motion · Lucide · Vercel
There is no backend and no database — the site is fully static and needs no environment variables.

---

## 1. Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-checks, then builds to dist/
npm run preview    # serves dist/ at http://localhost:4173
```

> The opening animation plays once per browser tab (remembered in `sessionStorage`). Open a new tab to replay it.

---

## 2. Design system

| Token | Hex | Used for |
|---|---|---|
| Ivory cream | `#F8EBD5` | page background |
| Warm parchment | `#F5E8D4` | alternate sections |
| Soft champagne | `#FFF5E8` | cards, highlights |
| Burgundy | `#740F26` | headings, buttons, silk, frames |
| Rose red | `#A52A35` | eyebrows, roses, accents |
| Wine maroon | `#54202A` | body text, lightbox |
| Antique gold | `#C6A15B` | borders, separators, ornaments |

Fonts (Google Fonts, `display=swap`): **Great Vibes** (calligraphic names/headings), **Cormorant Garamond**, **Playfair Display**, **Lora** (body), **Libre Baskerville** (buttons/labels), **Noto Serif Kannada**.
Colours are defined in `tailwind.config.js` and `src/styles/globals.css`.

All decorative artwork (roses, silk drapes, gold corners, mandala, lotus, wax seal, paper grain) is drawn in SVG/CSS inside `src/components/Ornaments.tsx` — no image files to load.

---

## 3. What to personalise

| What | Where |
|---|---|
| Names, date, time, venue, taglines, calendar length | `src/config/event.ts` |
| Gallery captions / number of photos | `src/config/gallery.ts` |
| Background music (YouTube video ID) | `src/config/event.ts` → `MUSIC.youtubeId` |
| WhatsApp preview image | `public/og-image.png` (1200×630) |

### Replacing the gallery photos
Until real photos exist, ornamental placeholders (rose + mandala, labelled *“Photograph coming soon”*) are shown. They are artwork only — never presented as pictures of the couple.

1. Export photos as JPG/WebP, ideally ≤ 1600 px and ≲ 300 KB each.
2. Save as `public/images/gallery/photo-1.jpg` … `photo-7.jpg` (or edit `src` in `src/config/gallery.ts`).
3. Redeploy. Each tile switches to the photo automatically; missing files keep their placeholder.

### Music
- The background song is a YouTube video, played with the official YouTube IFrame Player API. Audio is streamed by YouTube's player; it is never downloaded or extracted.
- Change the song by editing `MUSIC.youtubeId` in `src/config/event.ts`. Use a video you have permission to play on your site.
- Music starts only after a guest taps *Tap to open invitation* (browser rule) and has play/pause, mute and volume controls; preferences persist.
- If YouTube cannot play the video (removed, private, or embedding disabled by its owner), the player explains why and offers *Choose a local audio file*, which plays a file from the guest's own device.
- On iPhone, volume is controlled by the device's hardware buttons, so the in-page volume slider has no effect there. Mute and play/pause work everywhere.

### WhatsApp / social preview
The build injects absolute image URLs from `VITE_SITE_URL` → Vercel production URL → Vercel deployment URL. Set `VITE_SITE_URL=https://your-domain` in Vercel if you use a custom domain. WhatsApp caches previews — if you change the image, share a fresh link (e.g. add `?v=2`).

---

## 4. Google Maps
The map is a Google Maps **search** for *“Nagalamba Shantharaj Kalyana Mantapa, Varakodu, Mysuru, Karnataka, India”*. No coordinates are invented, and the page says it is a search result.

**Verify the pin before sharing widely:** open *Open in Google Maps* on the live site. If a different place appears, copy the exact listing name from Google Maps into `VITE_MAPS_QUERY` (or `MAPS_QUERY` in `src/config/event.ts`). For a pin-exact embed use *Share → Embed a map* on the verified listing and paste its `src` into `MAPS_EMBED_URL`.

## 5. Calendar (.ics)
*Add to Calendar* downloads a valid iCalendar file (`TZID=Asia/Kolkata`, bundled `VTIMEZONE`) starting **11:00 IST on 6 Dec 2026**, with reminders 1 day and 2 hours before. Because the invitation says “onwards”, the end time is an assumed **3 hours** — change `icsDurationHours` in `src/config/event.ts`.

## 6. Countdown
Counts down to the absolute instant `2026-12-06T11:00:00+05:30`, recomputed from the clock every second, so it is right in any timezone. At zero it shows *“The celebration has begun”*.

---

## 7. Deploy to Vercel
Push to GitHub → *Add New → Project* → import (framework **Vite** is auto-detected; `vercel.json` sets build/output) → **Deploy**. Or with the CLI: `npm i -g vercel && vercel --prod`.
Optional environment variables: `VITE_SITE_URL`, `VITE_MAPS_QUERY` (see `.env.example`).

### Post-deploy checklist
- [ ] Android + iPhone: envelope opens, petals fall, music starts, no sideways scrolling
- [ ] *Add to Calendar* opens in the phone calendar at 11:00 AM IST
- [ ] *Get Directions* opens the correct venue
- [ ] Paste the link into WhatsApp and check the preview
- [ ] Add real photographs and music

---

## 8. Structure
```
src/
  components/  OpeningEnvelope, HeroSection, CountdownTimer, InvitationMessage, EventDetails,
               PhotoGallery, GalleryLightbox, GalleryImage, MusicPlayer, LocationMap,
               ClosingSection, FloatingParticles, CoupleNames, Ornaments, Reveal
  hooks/       useCountdown.ts, useAudio.ts
  lib/         calendar.ts, share.ts, youtube.ts
  config/      event.ts, gallery.ts
  styles/      globals.css, envelope.css
public/        favicon.svg, og-image.png, apple-touch-icon.png, audio/, images/gallery/
```

## 9. Accessibility & performance
- Honours `prefers-reduced-motion` (intro becomes a short fade, particles static, CSS animations off).
- Gallery images lazy-load in fixed-ratio frames (no layout shift) and fall back to placeholders if missing.
- Lightbox: ←/→/Esc, swipe, focus trap and focus restore.
- The heart between the names is an SVG (identical on every phone); screen readers still read “ನಂದಿತ ❤️ ಮಹೇಶ್”.
- *Skip intro* is always available, so event details are never held back.
