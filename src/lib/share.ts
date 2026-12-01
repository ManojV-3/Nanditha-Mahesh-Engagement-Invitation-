import { EVENT } from '../config/event';

export type ShareOutcome = 'shared' | 'copied' | 'cancelled' | 'failed';

export function shareUrl(): string {
  return `${window.location.origin}/`;
}

export function shareText(): string {
  return `You are cordially invited to the engagement ceremony of ${EVENT.brideEn} ❤️ ${EVENT.groomEn} — ${EVENT.dateLabel}, ${EVENT.timeLabel}.`;
}

export function whatsappShareHref(): string {
  return `https://wa.me/?text=${encodeURIComponent(`${shareText()}\n${shareUrl()}`)}`;
}

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to legacy path */
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

/** Web Share API where supported, copy-link fallback otherwise. */
export async function shareInvitation(): Promise<ShareOutcome> {
  const data = {
    title: 'Nanditha ❤️ Mahesh | Engagement Invitation',
    text: shareText(),
    url: shareUrl(),
  };

  if (typeof navigator.share === 'function') {
    try {
      await navigator.share(data);
      return 'shared';
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return 'cancelled';
      /* otherwise fall back to copy */
    }
  }
  return (await copyToClipboard(data.url)) ? 'copied' : 'failed';
}
