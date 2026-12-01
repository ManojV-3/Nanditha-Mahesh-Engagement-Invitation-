import { useState, type ReactNode } from 'react';
import { CalendarDays, CalendarPlus, Clock, MapPin } from 'lucide-react';
import { EVENT } from '../config/event';
import { downloadICS } from '../lib/calendar';
import { FloralDivider, RoseCluster } from './Ornaments';
import Reveal from './Reveal';

function DetailCard({ icon, label, children, delay }: { icon: ReactNode; label: string; children: ReactNode; delay: number }) {
  return (
    <Reveal delay={delay}>
      <div className="card-frame flex items-center gap-5 px-5 py-6 text-left sm:px-8">
        <span className="flex h-14 w-14 flex-none items-center justify-center rounded-full border border-gold bg-burgundy text-champagne shadow-[inset_0_0_0_3px_#740F26,inset_0_0_0_4px_rgba(198,161,91,0.7)]">
          {icon}
        </span>
        <div>
          <p className="eyebrow !text-[0.66rem]">{label}</p>
          <div className="mt-1 font-display text-[1.2rem] leading-snug text-burgundy sm:text-[1.35rem]">{children}</div>
        </div>
      </div>
    </Reveal>
  );
}

export default function EventDetails() {
  const [downloaded, setDownloaded] = useState(false);

  const handleCalendar = () => {
    downloadICS();
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 4000);
  };

  return (
    <section id="details" className="section bg-cream-paper" aria-labelledby="details-title">
      <RoseCluster className="pointer-events-none absolute -left-4 -top-4 w-[28vw] max-w-[160px]" />
      <RoseCluster className="pointer-events-none absolute -right-4 -top-4 w-[28vw] max-w-[160px] -scale-x-100" />

      <div className="section-inner">
        <Reveal className="text-center">
          <p className="eyebrow">Save the date</p>
          <h2 id="details-title" className="heading-script mt-3 text-[clamp(2.6rem,11vw,4.2rem)]">
            {EVENT.title}
          </h2>
          <FloralDivider className="mx-auto mt-3 h-auto w-56" />
        </Reveal>

        <div className="mx-auto mt-10 grid max-w-xl gap-4">
          <DetailCard icon={<CalendarDays className="h-6 w-6" />} label="Date" delay={0.05}>
            {EVENT.dateLabel}
          </DetailCard>
          <DetailCard icon={<Clock className="h-6 w-6" />} label="Time" delay={0.12}>
            {EVENT.timeLabel}
          </DetailCard>
          <DetailCard icon={<MapPin className="h-6 w-6" />} label="Venue" delay={0.19}>
            <span className="font-medium">{EVENT.venue}</span>
            <br />
            <span className="font-body text-[0.95rem] text-wine/80">{EVENT.localityShort}</span>
          </DetailCard>
        </div>

        <Reveal delay={0.2} className="mt-10 flex flex-col items-center gap-4">
          <button type="button" className="btn-primary" onClick={handleCalendar}>
            <CalendarPlus className="h-4 w-4" />
            Add to Calendar
          </button>
          <p className="min-h-[1.25rem] font-body text-sm text-rose" role="status" aria-live="polite">
            {downloaded ? 'Calendar file downloaded — open it to add the event.' : ''}
          </p>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => document.getElementById('location')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <MapPin className="h-4 w-4" />
            View location
          </button>
        </Reveal>
      </div>
    </section>
  );
}
