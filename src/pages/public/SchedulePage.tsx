import { useSite } from '@/context/SiteContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { OrnamentalDivider } from '@/components/cinematic/OrnamentalDivider';

export function SchedulePage() {
  const { schedules, config } = useSite();
  useDocumentMeta({
    title: 'Schedule — The Royal Timeline',
    description: 'Official itinerary, check-in, competition rounds, and valedictory schedule for AVIAN 2K27.',
  });

  return (
    <div className="bg-obsidian py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[960px]">
        <header className="text-center">
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-gold-metallic tracking-[0.01em]">
            The Royal Timeline
          </h1>
          <OrnamentalDivider className="my-5" />
          <p className="text-sm text-ivory-muted">
            {config.event_date
              ? `Confirmed Championship Date: ${new Date(config.event_date).toLocaleDateString('en-IN', { dateStyle: 'full' })}`
              : 'Exact event date and confirmed hall timings will be updated here by administrators.'}
          </p>
        </header>

        <div className="mt-14 relative border-l border-antique-gold/45 ml-4 sm:ml-6 space-y-8 pl-8 sm:pl-10">
          {schedules.map((item, idx) => (
            <div key={item.id} className="relative bg-dark-marble border-engraved p-6">
              <span
                aria-hidden="true"
                className="absolute -left-[41px] sm:-left-[49px] top-6 h-4 w-4 rotate-45 border border-gold bg-crimson"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-heading text-xs tracking-[0.11em] text-gold uppercase">
                  0{idx + 1} · {item.start_time}
                  {item.end_time ? ` — ${item.end_time}` : ''}
                </span>
                <span className="text-xs text-ivory-muted">{item.venue_hall || 'Hall TBA'}</span>
              </div>
              <h2 className="mt-2 font-heading text-xl font-semibold text-champagne">{item.title}</h2>
              <p className="mt-2 text-sm text-ivory-muted leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
