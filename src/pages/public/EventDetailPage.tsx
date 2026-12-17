import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Users, User, MapPin, Clock, CheckCircle2, ShieldAlert, ExternalLink, Download } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { OrnamentalDivider } from '@/components/cinematic/OrnamentalDivider';

export function EventDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { config, events, coordinators } = useSite();
  const event = events.find((e) => e.slug === slug);

  useDocumentMeta({
    title: event ? `${event.title} — ${event.subtitle}` : 'Competition Not Found',
    description: event?.short_description,
  });

  if (!event) {
    return (
      <div className="bg-obsidian py-24 px-4 text-center space-y-4">
        <h1 className="font-heading text-2xl text-champagne">Competition Not Found</h1>
        <Link to="/events" className="text-sm text-gold underline">
          Return to The Battleground
        </Link>
      </div>
    );
  }

  const eventCoords = coordinators.filter((c) => c.event_id === event.id);
  const spotsLeft = Math.max(0, event.max_capacity - event.registered_count);

  return (
    <div className="bg-obsidian py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1120px]">
        <Link
          to="/events"
          className="inline-flex items-center gap-2 text-xs font-heading tracking-[0.18em] text-ivory-muted uppercase hover:text-gold"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Events
        </Link>

        {/* Hero Banner */}
        <div className="mt-6 bg-dark-marble border-engraved-strong p-8 sm:p-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-heading text-xs tracking-[0.24em] text-gold uppercase">
              Arena {event.roman_index} · {event.category}
            </span>
            <span className="border border-gold/50 bg-obsidian px-3 py-1 font-heading text-[11px] tracking-[0.18em] text-champagne uppercase">
              {event.registration_open && spotsLeft > 0 ? 'Registration Open' : 'Registration Closed'}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl sm:text-5xl font-bold text-champagne">
            {event.title}
          </h1>
          <p className="mt-1 font-editorial italic text-2xl text-gold">{event.subtitle}</p>
          {event.tagline && (
            <p className="mt-2 font-editorial italic text-base sm:text-lg text-champagne/90">
              &ldquo;{event.tagline}&rdquo;
            </p>
          )}

          {event.artwork_url && (
            <div className="mt-6 overflow-hidden border border-antique-gold/45 bg-obsidian aspect-video max-h-[380px] w-full">
              <img
                src={event.artwork_url}
                alt={`${event.title} — ${event.subtitle}`}
                className="h-full w-full object-cover"
              />
            </div>
          )}

          <p className="mt-5 max-w-3xl text-base text-ivory/90 leading-relaxed">
            {event.full_description}
          </p>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-antique-gold/25 pt-6 text-sm">
            <div>
              <p className="text-xs text-ivory-muted flex items-center gap-1.5">
                {event.participation_type === 'individual' ? (
                  <User className="h-3.5 w-3.5 text-gold" />
                ) : (
                  <Users className="h-3.5 w-3.5 text-gold" />
                )}
                Format
              </p>
              <p className="mt-1 font-medium text-ivory">
                {event.team_limit_label ||
                  (event.participation_type === 'individual'
                    ? 'Individual'
                    : `Team (${event.min_team_size}–${event.max_team_size})`)}
              </p>
            </div>
            <div>
              <p className="text-xs text-ivory-muted flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-gold" />
                Duration &amp; Rounds
              </p>
              <p className="mt-1 font-medium text-ivory">
                {event.duration || event.schedule_slot || 'TBA'}
              </p>
            </div>
            <div>
              <p className="text-xs text-ivory-muted flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-gold" />
                Venue Hall
              </p>
              <p className="mt-1 font-medium text-ivory">{event.venue_hall || 'To Be Announced'}</p>
            </div>
            <div>
              <p className="text-xs text-ivory-muted">Entry Fee</p>
              <p className="mt-1 font-medium text-gold">
                {event.fee_inr > 0 ? `₹${event.fee_inr}` : 'Free Entry'}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={config.registration_form_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-gold-metallic px-7 py-3.5 font-heading text-xs font-bold tracking-[0.18em] text-obsidian uppercase hover:brightness-110 transition-all"
            >
              Register for {event.title}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <Link
              to="/rules"
              className="inline-flex items-center justify-center border border-antique-gold/60 px-6 py-3.5 font-heading text-xs tracking-[0.18em] text-champagne uppercase hover:border-gold"
            >
              General Rules
            </Link>
            {config.brochure_url && (
              <a
                href={config.brochure_url}
                download="AVIAN-2K27-Rules-and-Regulations.pdf"
                className="inline-flex items-center justify-center gap-2 border border-gold/60 bg-obsidian px-6 py-3.5 font-heading text-xs tracking-[0.18em] text-champagne uppercase hover:bg-gold hover:text-obsidian transition-colors"
              >
                <Download className="h-3.5 w-3.5" />
                Download Rules PDF
              </a>
            )}
          </div>
        </div>

        <OrnamentalDivider className="my-10" />

        {/* Sub-Events Showcase (e.g. SPARK — Talentia) */}
        {event.sub_events && event.sub_events.length > 0 && (
          <section className="mb-6 bg-dark-marble border-engraved p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-heading text-[11px] tracking-[0.22em] text-gold uppercase">
                  Included Categories
                </p>
                <h2 className="mt-1 font-heading text-lg sm:text-xl font-semibold text-champagne tracking-[0.06em] uppercase">
                  {event.title} — {event.subtitle} Sub-Events
                </h2>
              </div>
              <span className="border border-gold/45 bg-obsidian px-3 py-1 text-[11px] font-heading tracking-[0.14em] text-champagne uppercase">
                All 4 within 5 Mins · Max 1 Opt-Out
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {event.sub_events.map((sub, idx) => (
                <div
                  key={sub.title}
                  className="bg-obsidian border border-antique-gold/35 p-4 space-y-1.5"
                >
                  <p className="font-heading text-[10px] tracking-[0.2em] text-gold uppercase">
                    0{idx + 1} · {sub.category}
                  </p>
                  <h3 className="font-heading text-base font-bold text-champagne">{sub.title}</h3>
                  <p className="text-xs text-ivory-muted">{sub.limit}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Structured Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="bg-surface border-engraved p-6 sm:p-8 space-y-4">
            <h2 className="font-heading text-lg font-semibold text-champagne tracking-[0.08em] uppercase">
              Competition Rounds
            </h2>
            <ul className="space-y-3 text-sm text-ivory">
              {event.rounds.map((r) => (
                <li key={r} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-surface border-engraved p-6 sm:p-8 space-y-4">
            <h2 className="font-heading text-lg font-semibold text-champagne tracking-[0.08em] uppercase">
              Judging Criteria
            </h2>
            <ul className="space-y-3 text-sm text-ivory">
              {event.judging_criteria.map((c) => (
                <li key={c} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rotate-45 bg-gold shrink-0" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-surface border-engraved p-6 sm:p-8 space-y-4">
            <h2 className="font-heading text-lg font-semibold text-champagne tracking-[0.08em] uppercase">
              Rules & Conduct
            </h2>
            <ul className="space-y-3 text-sm text-ivory-muted">
              {event.rules.map((rule) => (
                <li key={rule} className="flex items-start gap-2.5">
                  <ShieldAlert className="h-4 w-4 text-ruby shrink-0 mt-0.5" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-surface border-engraved p-6 sm:p-8 space-y-4">
            <h2 className="font-heading text-lg font-semibold text-champagne tracking-[0.08em] uppercase">
              Requirements & Coordinators
            </h2>
            <ul className="space-y-2 text-sm text-ivory">
              {event.requirements.map((req) => (
                <li key={req} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rotate-45 bg-gold shrink-0" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-antique-gold/25">
              <p className="text-xs font-heading tracking-[0.18em] text-gold uppercase">
                Assigned Coordinators
              </p>
              {eventCoords.length > 0 ? (
                <div className="mt-2 space-y-2 text-sm">
                  {eventCoords.map((c) => (
                    <div key={c.id} className="text-ivory">
                      {c.full_name} — <span className="text-ivory-muted">{c.designation}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-2 text-xs text-ivory-muted leading-relaxed">
                  For event queries, contact Staff Co-ordinators Mrs. S. Rosy Felciya (
                  <a href="tel:7339589681" className="text-gold hover:underline">
                    7339589681
                  </a>
                  ) or Mrs. J. Keerthana (
                  <a href="tel:9952855525" className="text-gold hover:underline">
                    9952855525
                  </a>
                  ).
                </p>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
