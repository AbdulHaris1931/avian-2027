import { memo } from 'react';
import { Link } from 'react-router-dom';
import {
  Crown,
  Shield,
  Flame,
  Compass,
  Scale,
  Coins,
  Sparkles,
  Aperture,
  Users,
  User,
  ArrowUpRight,
} from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import type { CompetitionEvent } from '@/types/avian';

const MOTIF_ICONS = {
  crown: Crown,
  shield: Shield,
  flame: Flame,
  compass: Compass,
  scale: Scale,
  coins: Coins,
  sparkles: Sparkles,
  aperture: Aperture,
} as const;

interface EventPosterCardProps {
  event: CompetitionEvent;
}

export const EventPosterCard = memo(function EventPosterCard({ event }: EventPosterCardProps) {
  const { config } = useSite();
  const Icon = MOTIF_ICONS[event.accent_motif] || Crown;
  const spotsLeft = Math.max(0, event.max_capacity - event.registered_count);
  const isFull = spotsLeft === 0;
  const isClosed = !event.registration_open || isFull;

  const teamLabel =
    event.team_limit_label ||
    (event.participation_type === 'individual'
      ? 'Individual'
      : event.min_team_size === event.max_team_size
      ? `Team of ${event.min_team_size}`
      : `Team (${event.min_team_size}–${event.max_team_size})`);

  return (
    <article className="event-poster-card group relative flex h-full flex-col justify-between bg-dark-marble border-engraved rounded-xs overflow-hidden hover:border-gold/80">
      {/* Top Crimson-Gold Poster Header */}
      <div className="relative px-6 pt-6 pb-5 border-b border-antique-gold/25 bg-linear-to-b from-burgundy/55 via-surface/80 to-transparent">
        <div className="flex items-start justify-between gap-3">
          <span className="font-display text-2xl font-bold text-gold/75 leading-none">
            {event.roman_index}
          </span>
          <div className="flex items-center gap-2">
            {event.is_demo && (
              <span className="border border-antique-gold/40 bg-obsidian/80 px-2 py-0.5 text-[10px] font-ui uppercase tracking-wider text-ivory-muted">
                Demo
              </span>
            )}
            <span
              className={`px-2.5 py-0.5 text-[10px] font-heading uppercase tracking-[0.09em] border ${
                isClosed
                  ? 'border-ruby/60 bg-burgundy/80 text-champagne'
                  : 'border-gold/50 bg-obsidian/85 text-gold'
              }`}
            >
              {isFull ? 'Full' : event.registration_open ? 'Open' : 'Closed'}
            </span>
          </div>
        </div>

        {/* Artwork or Engraved Emblem Stage */}
        <div className="mt-4 mb-4">
          {event.artwork_url ? (
            <div className="relative aspect-video w-full overflow-hidden border border-antique-gold/40 bg-obsidian">
              <img
                src={event.artwork_url}
                alt={`${event.title} — ${event.subtitle}`}
                width={800}
                height={450}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                loading="lazy"
                decoding="async"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-obsidian/70 via-transparent to-transparent"
              />
            </div>
          ) : (
            <div className="relative flex h-28 w-full items-center justify-center border border-antique-gold/25 bg-obsidian/75 overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-65"
                style={{
                  background:
                    'radial-gradient(circle at 50% 50%, rgba(146,11,11,0.38) 0%, rgba(8,5,5,0) 70%)',
                }}
              />
              <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-gold/45 bg-surface/90 text-gold">
                <Icon className="h-6 w-6 stroke-[1.5]" />
              </div>
            </div>
          )}
        </div>

        <p className="font-heading text-[11px] tracking-[0.12em] text-gold uppercase">
          {event.category}
        </p>
        <h3 className="mt-1.5 font-heading text-2xl font-bold tracking-[0.04em] text-champagne group-hover:text-gold transition-colors">
          {event.title}
        </h3>
        <p className="font-editorial italic text-lg text-ivory/85">{event.subtitle}</p>
      </div>

      {/* Body & Meta */}
      <div className="flex flex-1 flex-col justify-between p-6 space-y-5">
        <p className="text-sm text-ivory-muted leading-relaxed">{event.short_description}</p>

        <div className="grid grid-cols-2 gap-3 border-t border-b border-antique-gold/20 py-3.5 text-xs">
          <div className="flex items-center gap-2 text-ivory">
            {event.participation_type === 'individual' ? (
              <User className="h-3.5 w-3.5 text-gold shrink-0" />
            ) : (
              <Users className="h-3.5 w-3.5 text-gold shrink-0" />
            )}
            <span>{teamLabel}</span>
          </div>
          <div className="text-right text-ivory-muted">
            {event.fee_inr > 0 ? `₹${event.fee_inr}` : 'Free Entry'}
          </div>
          <div className="col-span-2 flex items-center justify-between gap-2 text-[11px] text-ivory-muted">
            <span>
              Eligibility: <span className="text-ivory">{event.eligibility}</span>
            </span>
            {event.duration && (
              <span className="text-gold/90 font-medium text-right">{event.duration}</span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 pt-1">
          <Link
            to={`/events/${event.slug}`}
            className="flex-1 inline-flex items-center justify-center gap-1.5 border border-antique-gold/55 bg-obsidian px-3 py-2.5 font-heading text-[11px] font-semibold tracking-[0.09em] text-champagne uppercase hover:border-gold hover:bg-surface-elevated transition-colors whitespace-nowrap"
          >
            View Details
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          {!isClosed ? (
            <a
              href={config.registration_form_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center bg-gold-metallic px-3 py-2.5 font-heading text-[11px] font-bold tracking-[0.09em] text-obsidian uppercase hover:brightness-110 transition-all whitespace-nowrap"
            >
              Register
            </a>
          ) : (
            <span className="flex-1 inline-flex items-center justify-center border border-crimson/50 bg-surface-elevated px-3 py-2.5 font-heading text-[11px] tracking-[0.09em] text-ivory-muted uppercase cursor-not-allowed">
              Closed
            </span>
          )}
        </div>
      </div>
    </article>
  );
});
