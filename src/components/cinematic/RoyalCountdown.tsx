import { useEffect, useState } from 'react';
import { Calendar, Clock } from 'lucide-react';
import { CornerFiligree } from '@/components/cinematic/OrnamentalDivider';
import { Reveal } from '@/components/ui/Reveal';

interface CountdownParts {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  expired: boolean;
}

function computeCountdown(targetIso: string | null): CountdownParts | null {
  if (!targetIso) return null;
  const diff = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(diff)) return null;
  if (diff <= 0) return { days: '00', hours: '00', minutes: '00', seconds: '00', expired: true };
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
    expired: false,
  };
}

interface RoyalCountdownProps {
  eventDate: string | null;
  registrationDeadline: string | null;
  secondaryTagline: string;
}

/**
 * Isolated 1-second countdown widget so ticking seconds never re-render HomePage.
 * Pauses ticking while the tab is hidden to save mobile CPU & battery.
 */
export function RoyalCountdown({
  eventDate,
  registrationDeadline,
  secondaryTagline,
}: RoyalCountdownProps) {
  const [countdown, setCountdown] = useState<CountdownParts | null>(() =>
    computeCountdown(eventDate)
  );

  useEffect(() => {
    setCountdown(computeCountdown(eventDate));
    if (!eventDate) return;

    const tick = () => {
      if (document.visibilityState === 'visible') {
        setCountdown(computeCountdown(eventDate));
      }
    };

    const id = window.setInterval(tick, 1000);
    document.addEventListener('visibilitychange', tick);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [eventDate]);

  if (!countdown) {
    return (
      <div className="mx-auto mt-8 max-w-2xl bg-obsidian/90 border-engraved p-8 sm:p-10 relative">
        <CornerFiligree />
        <p className="font-display text-2xl sm:text-3xl text-gold-metallic tracking-[0.14em]">
          COMING SOON
        </p>
        <p className="mt-3 text-sm sm:text-base text-ivory-muted leading-relaxed">
          The official championship date and reporting schedule for{' '}
          <strong className="text-ivory">AVIAN 2K27</strong> will be announced by the PG Department
          of Business Administration, Annai Vailankanni Arts and Science College, Thanjavur.
        </p>
        <p className="mt-4 font-heading text-xs tracking-[0.22em] text-gold uppercase">
          {secondaryTagline}
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
        {[
          { label: 'Days', value: countdown.days },
          { label: 'Hours', value: countdown.hours },
          { label: 'Minutes', value: countdown.minutes },
          { label: 'Seconds', value: countdown.seconds },
        ].map((unit, idx) => (
          <Reveal key={unit.label} delay={idx * 70}>
            <div className="bg-obsidian border-engraved py-6 px-4 flex flex-col items-center">
              <span className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-gold-metallic tabular-nums">
                {unit.value}
              </span>
              <span className="mt-2 font-heading text-[11px] tracking-[0.26em] text-ivory-muted uppercase">
                {unit.label}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-ivory-muted">
        <span className="inline-flex items-center gap-2">
          <Calendar className="h-4 w-4 text-gold" />
          Event Date:{' '}
          <strong className="text-ivory">
            {new Date(eventDate!).toLocaleDateString('en-IN', { dateStyle: 'long' })}
          </strong>
        </span>
        {registrationDeadline && (
          <span className="inline-flex items-center gap-2">
            <Clock className="h-4 w-4 text-gold" />
            Desk Closes:{' '}
            <strong className="text-ivory">
              {new Date(registrationDeadline).toLocaleDateString('en-IN', { dateStyle: 'long' })} · 10:00 AM
            </strong>
          </span>
        )}
      </div>
    </>
  );
}
