import { Instagram, Trophy } from 'lucide-react';
import { LIVE_UPDATES_HANDLE, LIVE_UPDATES_INSTAGRAM_URL } from '@/config/site';
import { useSite } from '@/context/SiteContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { OrnamentalDivider } from '@/components/cinematic/OrnamentalDivider';

export function ResultsPage() {
  const { results } = useSite();
  useDocumentMeta({
    title: 'Hall of Champions — Official Results',
    description: 'Official published winners and runners-up for AVIAN 2K27 competitions.',
  });

  return (
    <div className="bg-obsidian py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1100px]">
        <header className="text-center">
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-gold-metallic tracking-[0.01em]">
            Hall of Champions
          </h1>
          <OrnamentalDivider className="my-5" />
          <p className="text-sm text-ivory-muted">
            Verified competition winners and runners-up published by the AVIAN 2K27 Jury & Organizing Committee.
          </p>
        </header>

        {results.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((r) => (
              <article key={r.id} className="bg-dark-marble border-engraved p-6 space-y-2">
                <p className="font-heading text-[11px] tracking-[0.11em] text-gold uppercase">
                  {r.event_title} · {r.position.replace(/_/g, ' ')}
                </p>
                <h2 className="font-heading text-xl font-bold text-champagne">
                  {r.team_name || r.winner_name}
                </h2>
                <p className="text-sm text-ivory">{r.winner_name}</p>
                <p className="text-xs text-ivory-muted">{r.college_name}</p>
              </article>
            ))}
          </div>
        ) : (
          <div className="mx-auto mt-14 max-w-xl bg-dark-marble border-engraved p-10 text-center">
            <Trophy className="mx-auto h-12 w-12 text-gold stroke-[1.3]" />
            <h2 className="mt-4 font-heading text-xl text-champagne uppercase tracking-[0.03em]">
              Coming Soon
            </h2>
            <p className="mt-2 text-sm text-ivory-muted leading-relaxed">
              No competition results have been published yet. Follow live event updates on Instagram or return here after each event concludes to view official winners.
            </p>
            <a
              href={LIVE_UPDATES_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-2 border border-ruby/70 bg-burgundy/55 px-5 py-2.5 font-heading text-xs font-semibold tracking-[0.06em] text-champagne uppercase rounded-xs hover:border-gold hover:bg-burgundy/80 transition-colors"
            >
              <span className="h-2 w-2 rounded-full bg-ruby animate-pulse shrink-0" aria-hidden="true" />
              <Instagram className="h-3.5 w-3.5 text-gold shrink-0" />
              Live Updates · {LIVE_UPDATES_HANDLE}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
