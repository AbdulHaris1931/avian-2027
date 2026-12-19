import { useMemo, useState } from 'react';
import { useSite } from '@/context/SiteContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { EventPosterCard } from '@/components/events/EventPosterCard';
import { OrnamentalDivider } from '@/components/cinematic/OrnamentalDivider';
import { Reveal } from '@/components/ui/Reveal';

export function EventsPage() {
  const { events } = useSite();
  const [filterType, setFilterType] = useState<'all' | 'individual' | 'team'>('all');
  const [query, setQuery] = useState('');

  useDocumentMeta({
    title: 'Competitions — The Battleground',
    description:
      'Explore all 9 official AVIAN 2K27 competitions: MINDX (Best Manager), BIZIQ (Business Quiz), ELITE (Corporate Walk), GESTO (Mime), ADVA (Ad-Zap), BIDEX (IPL Auction), SPARK (Talentia), CREOVA (Reels Making), and VENTIQ (Business Plan).',
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((evt) => {
      if (filterType !== 'all' && evt.participation_type !== filterType) return false;
      if (!q) return true;
      return (
        evt.title.toLowerCase().includes(q) ||
        evt.subtitle.toLowerCase().includes(q) ||
        evt.category.toLowerCase().includes(q)
      );
    });
  }, [events, filterType, query]);

  return (
    <div className="bg-obsidian py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1360px]">
        <header className="text-center max-w-2xl mx-auto">
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-gold-metallic tracking-[0.01em]">
            The Battleground
          </h1>
          <OrnamentalDivider className="my-5" />
          <p className="text-sm sm:text-base text-ivory-muted">
            Choose your competition arena. Review round structures, eligibility, and team requirements before registering.
          </p>
        </header>

        {/* Filter Bar */}
        <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-y border-antique-gold/25 py-4">
          <div className="flex flex-wrap items-center gap-2">
            {(['all', 'individual', 'team'] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setFilterType(type)}
                className={`min-h-[42px] px-4 py-2 font-heading text-xs tracking-[0.09em] uppercase border transition-colors cursor-pointer ${
                  filterType === type
                    ? 'border-gold bg-gold text-obsidian font-bold'
                    : 'border-antique-gold/40 bg-surface text-ivory hover:border-gold'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="w-full sm:w-72">
            <label htmlFor="event-search" className="sr-only">
              Search competitions
            </label>
            <input
              id="event-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search competition or category…"
              className="w-full border border-antique-gold/40 bg-surface px-3.5 py-2.5 min-h-[42px] text-base sm:text-sm font-ui text-ivory placeholder:text-ivory-muted/60 focus:border-gold focus:outline-none"
            />
          </div>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((evt, idx) => (
              <Reveal key={evt.id} delay={(idx % 3) * 75} className="h-full">
                <EventPosterCard event={evt} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-12 border border-antique-gold/30 bg-surface p-10 text-center text-sm text-ivory-muted">
            No competitions match your filter.
          </div>
        )}
      </div>
    </div>
  );
}
