import { EVENT, MAPS_QUERY } from '../config/event';

/** Escape text per RFC 5545 §3.3.11. */
function esc(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

/** Fold lines longer than 75 octets (RFC 5545 §3.1). Works on UTF-8 bytes. */
function fold(line: string): string {
  const enc = new TextEncoder();
  if (enc.encode(line).length <= 75) return line;
  const out: string[] = [];
  let current = '';
  let bytes = 0;
  for (const ch of line) {
    const b = enc.encode(ch).length;
    const limit = out.length === 0 ? 75 : 74; // continuation lines start with a space
    if (bytes + b > limit) {
      out.push(current);
      current = '';
      bytes = 0;
    }
    current += ch;
    bytes += b;
  }
  out.push(current);
  return out.join('\r\n ');
}

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

function utcStamp(d: Date): string {
  return (
    `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}` +
    `T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`
  );
}

/** Add whole hours to a local "YYYYMMDDTHHMMSS" string (no DST in IST, so plain arithmetic is exact). */
function addHoursLocal(local: string, hours: number): string {
  const y = Number(local.slice(0, 4));
  const mo = Number(local.slice(4, 6));
  const d = Number(local.slice(6, 8));
  const h = Number(local.slice(9, 11));
  const mi = Number(local.slice(11, 13));
  const s = Number(local.slice(13, 15));
  const dt = new Date(Date.UTC(y, mo - 1, d, h + hours, mi, s));
  return (
    `${dt.getUTCFullYear()}${pad(dt.getUTCMonth() + 1)}${pad(dt.getUTCDate())}` +
    `T${pad(dt.getUTCHours())}${pad(dt.getUTCMinutes())}${pad(dt.getUTCSeconds())}`
  );
}

export function buildICS(): string {
  const start = EVENT.icsStartLocal;
  const end = addHoursLocal(start, EVENT.icsDurationHours);
  const summary = `Engagement Ceremony – ${EVENT.brideEn} & ${EVENT.groomEn}`;
  const description =
    `${EVENT.inviteShort}\n\nTime: ${EVENT.timeLabel} (IST)\nVenue: ${EVENT.venue}, ${EVENT.locality}`;
  const location = `${EVENT.venue}, ${EVENT.locality}`;

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Nanditha Mahesh Engagement//Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VTIMEZONE',
    `TZID:${EVENT.timezone}`,
    'BEGIN:STANDARD',
    'DTSTART:19700101T000000',
    'TZOFFSETFROM:+0530',
    'TZOFFSETTO:+0530',
    'TZNAME:IST',
    'END:STANDARD',
    'END:VTIMEZONE',
    'BEGIN:VEVENT',
    `UID:engagement-${start}@nanditha-mahesh.invitation`,
    `DTSTAMP:${utcStamp(new Date())}`,
    `DTSTART;TZID=${EVENT.timezone}:${start}`,
    `DTEND;TZID=${EVENT.timezone}:${end}`,
    `SUMMARY:${esc(summary)}`,
    `DESCRIPTION:${esc(description)}`,
    `LOCATION:${esc(location)}`,
    `URL:${typeof window !== 'undefined' ? window.location.origin + '/' : ''}`,
    `X-GOOGLE-MAPS-QUERY:${esc(MAPS_QUERY)}`,
    'STATUS:CONFIRMED',
    'TRANSP:OPAQUE',
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    'DESCRIPTION:Engagement Ceremony tomorrow',
    'TRIGGER:-P1D',
    'END:VALARM',
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    'DESCRIPTION:Engagement Ceremony starts in 2 hours',
    'TRIGGER:-PT2H',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return lines.map(fold).join('\r\n') + '\r\n';
}

export function downloadICS(): void {
  const blob = new Blob([buildICS()], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Nanditha-Mahesh-Engagement.ics';
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}
