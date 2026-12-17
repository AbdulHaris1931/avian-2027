import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  Trophy,
  Award,
  ScrollText,
  MapPin,
  ExternalLink,
  Crown,
  Download,
  Clock,
  Phone,
  Calendar,
  ArrowRight,
  IndianRupee,
} from 'lucide-react';
import { BRAND_ASSETS, GENERAL_RULES_SECTIONS } from '@/config/site';
import { useSite } from '@/context/SiteContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { CornerFiligree, OrnamentalDivider } from '@/components/cinematic/OrnamentalDivider';
import { EventPosterCard } from '@/components/events/EventPosterCard';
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

export function HomePage() {
  const { config, events, schedules, coordinators, results, faqs } = useSite();

  useDocumentMeta({
    title: 'The Crimson Serpent Kingdom — Official Management Meet',
    description:
      'AVIAN 2K27 organized by the Department of Management Studies, Annai Vailankanni Arts and Science College, Thanjavur. Born to Lead. Destined to Rule.',
    eventConfig: config,
  });

  const [countdown, setCountdown] = useState<CountdownParts | null>(() =>
    computeCountdown(config.event_date)
  );
  useEffect(() => {
    setCountdown(computeCountdown(config.event_date));
    if (!config.event_date) return;
    const id = window.setInterval(() => setCountdown(computeCountdown(config.event_date)), 1000);
    return () => window.clearInterval(id);
  }, [config.event_date]);

  const [openRule, setOpenRule] = useState<string>(GENERAL_RULES_SECTIONS[0].id);
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  return (
    <div className="bg-obsidian text-ivory">
      {/* ================================================================= */}
      {/* SECTION 01 — THE KINGDOM / HERO                                   */}
      {/* ================================================================= */}
      <section className="relative min-h-[calc(100dvh-118px)] lg:min-h-[calc(100dvh-150px)] flex items-center justify-center overflow-hidden bg-void px-4 sm:px-6 lg:px-8 py-8 sm:py-14">
        {/* Breathing Crimson Atmospheric Backlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[480px] w-[480px] sm:h-[680px] sm:w-[680px] rounded-full blur-[105px] animate-crimson-aura"
          style={{
            background:
              'radial-gradient(circle, rgba(146,11,11,0.44) 0%, rgba(56,6,6,0.3) 46%, rgba(0,0,0,0) 74%)',
          }}
        />

        {/* Architectural Corner Filigree */}
        <div className="pointer-events-none absolute inset-4 sm:inset-8 border border-antique-gold/20">
          <CornerFiligree />
        </div>

        {/* Central Crest Stage */}
        <div className="relative z-10 mx-auto max-w-4xl flex flex-col items-center text-center">
          <p className="font-heading text-[11px] sm:text-xs font-semibold tracking-[0.26em] text-gold uppercase">
            National Level Management Meet · Department of Business Administration
          </p>
          <p className="mt-1.5 font-heading text-[11px] sm:text-xs tracking-[0.55em] text-ivory/80 uppercase">
            P R E S E N T S
          </p>

          {/* Official Untouched AVIAN 2K27 Crest */}
          <div className="relative my-5 sm:my-7">
            <img
              src={BRAND_ASSETS.avianCrest}
              alt="AVIAN 2K27 — Official Crest"
              width={340}
              height={340}
              fetchPriority="high"
              decoding="async"
              className="relative h-56 w-56 sm:h-72 sm:w-72 md:h-80 md:w-80 lg:h-[340px] lg:w-[340px] object-contain drop-shadow-[0_18px_45px_rgba(0,0,0,0.92)] select-none"
            />
          </div>

          <h1 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[0.02em] text-champagne leading-[1.15]">
            &ldquo;{config.primary_tagline}&rdquo;
          </h1>

          <p className="mt-2 font-heading text-xs sm:text-sm tracking-[0.22em] text-gold uppercase">
            {config.secondary_tagline}
          </p>

          {/* Confirmed Official Event Highlights */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 text-xs">
            <span className="inline-flex items-center gap-1.5 border border-gold/45 bg-obsidian/90 px-3 py-1.5 text-champagne">
              <Calendar className="h-3.5 w-3.5 text-gold" />
              Feb 03, 2027 (Wed) · 09:00 AM
            </span>
            <span className="btn-gold-shimmer inline-flex items-center gap-1.5 border border-gold/45 bg-burgundy/60 px-3 py-1.5 text-champagne font-semibold">
              <Trophy className="h-3.5 w-3.5 text-gold" />
              Overall Winner (College): ₹10,000 Cash Prize
            </span>
            <span className="inline-flex items-center gap-1.5 border border-antique-gold/45 bg-obsidian/90 px-3 py-1.5 text-ivory">
              <IndianRupee className="h-3.5 w-3.5 text-gold" />
              Fee: ₹150 / Student · Spot Reg Available
            </span>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <a
              href={config.registration_form_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-shimmer inline-flex items-center justify-center gap-2 bg-gold-metallic px-7 py-3.5 font-heading text-xs font-bold tracking-[0.18em] text-obsidian uppercase rounded-xs hover:brightness-110 active:scale-[0.98] transition-all whitespace-nowrap w-full sm:w-auto"
            >
              Claim Your Throne — Register Now
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href="#battleground"
              className="inline-flex items-center justify-center gap-2 border border-antique-gold/65 bg-obsidian/85 px-6 py-3.5 font-heading text-xs font-semibold tracking-[0.18em] text-champagne uppercase rounded-xs hover:border-gold hover:bg-burgundy/40 transition-colors whitespace-nowrap w-full sm:w-auto"
            >
              Explore the Battleground
            </a>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 02 — THE ROYAL COUNTDOWN                                  */}
      {/* ================================================================= */}
      <section className="relative border-y border-antique-gold/30 bg-serpent-scales py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1100px] text-center">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[0.14em] text-champagne uppercase">
            The Royal Countdown
          </h2>
          <OrnamentalDivider className="my-5" />

          {countdown ? (
            <>
              <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
                {[
                  { label: 'Days', value: countdown.days, tick: false },
                  { label: 'Hours', value: countdown.hours, tick: false },
                  { label: 'Minutes', value: countdown.minutes, tick: false },
                  { label: 'Seconds', value: countdown.seconds, tick: true },
                ].map((unit, idx) => (
                  <Reveal key={unit.label} delay={idx * 70}>
                    <div className="bg-obsidian border-engraved py-6 px-4 flex flex-col items-center">
                      <span
                        key={unit.tick ? unit.value : unit.label}
                        className={`font-display text-4xl sm:text-5xl md:text-6xl font-bold text-gold-metallic tabular-nums ${
                          unit.tick ? 'animate-countdown-tick' : ''
                        }`}
                      >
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
                    {new Date(config.event_date!).toLocaleDateString('en-IN', { dateStyle: 'long' })}
                  </strong>
                </span>
                {config.registration_deadline && (
                  <span className="inline-flex items-center gap-2">
                    <Clock className="h-4 w-4 text-gold" />
                    Deadline:{' '}
                    <strong className="text-ivory">
                      {new Date(config.registration_deadline).toLocaleDateString('en-IN', { dateStyle: 'long' })}
                    </strong>
                  </span>
                )}
              </div>
            </>
          ) : (
            <div className="mx-auto mt-8 max-w-2xl bg-obsidian/90 border-engraved p-8 sm:p-10 relative">
              <CornerFiligree />
              <p className="font-display text-2xl sm:text-3xl text-gold-metallic tracking-[0.14em]">
                COMING SOON
              </p>
              <p className="mt-3 text-sm sm:text-base text-ivory-muted leading-relaxed">
                The official championship date and reporting schedule for <strong className="text-ivory">AVIAN 2K27</strong> will be announced by the Department of Management Studies, Annai Vailankanni Arts and Science College, Thanjavur.
              </p>
              <p className="mt-4 font-heading text-xs tracking-[0.22em] text-gold uppercase">
                {config.secondary_tagline}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 03 — THE LEGACY / ABOUT                                   */}
      {/* ================================================================= */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-obsidian">
        <div className="mx-auto max-w-[1360px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal className="lg:col-span-5 space-y-6">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[0.08em] text-champagne leading-tight">
              The Legacy of <span className="text-gold-metallic">AVIAN</span>
            </h2>
            <p className="font-editorial italic text-2xl text-gold leading-snug pb-1">
              “Power is earned through strategy, composure, and decisive leadership.”
            </p>
            <div className="h-px w-28 bg-linear-to-r from-gold to-transparent" />
            <div className="flex items-center gap-3 pt-2">
              <img
                src={BRAND_ASSETS.collegeLogo}
                alt="Annai Vailankanni Arts and Science College Logo"
                className="h-12 w-12 object-contain"
              />
              <div>
                <p className="font-heading text-xs font-semibold tracking-[0.16em] text-ivory uppercase">
                  Department of Business Administration
                </p>
                <p className="text-xs text-ivory-muted">
                  Annai Vailankanni Arts and Science College, Thanjavur
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-7 relative bg-dark-marble border-engraved p-8 sm:p-10 space-y-6">
            <CornerFiligree />
            <p className="text-base sm:text-lg text-ivory leading-relaxed">
              AVIAN 2K27 is the flagship National Level Management Meet hosted by the Department of Business Administration at Annai Vailankanni Arts and Science College, Thanjavur on Wednesday, February 3, 2027. Designed to challenge emerging business leaders across institutions, AVIAN brings together strategy, leadership, creativity, and stage presence.
            </p>
            <p className="text-sm sm:text-base text-ivory-muted leading-relaxed">
              Every arena is forged to test real-world executive rigor — from crisis boardrooms and capital-market valuation to brand warfare, venture architecture, and people leadership. Here, theoretical knowledge is tempered into decisive action.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-antique-gold/25">
              {[
                { title: 'Strategic Acumen', desc: 'Case-driven executive rounds modeled on modern corporate decisions.' },
                { title: 'Leadership Under Fire', desc: 'High-pressure simulations that reward composure, clarity, and ethics.' },
                { title: 'Competitive Excellence', desc: 'Intercollegiate rivalry judged on merit, originality, and precision.' },
              ].map((pillar) => (
                <div key={pillar.title} className="space-y-1.5">
                  <h3 className="font-heading text-xs font-bold tracking-[0.16em] text-gold uppercase">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-ivory-muted leading-relaxed">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 04 — THE BATTLEGROUND / EVENTS                            */}
      {/* ================================================================= */}
      <section
        id="battleground"
        className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#050303] border-t border-antique-gold/25"
      >
        <div className="mx-auto max-w-[1360px]">
          <Reveal className="max-w-2xl">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[0.08em] text-champagne">
              The Battleground
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ivory-muted leading-relaxed">
              Nine official National Level Management Meet competitions — from Best Manager and Business Quiz to IPL Auction, Corporate Walk, Ad Zap, Mime, Dance, Reels, and Business Plan.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((evt, idx) => (
              <Reveal key={evt.id} delay={(idx % 3) * 80} className="h-full">
                <EventPosterCard event={evt} />
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/events"
              className="inline-flex items-center gap-2 font-heading text-xs font-semibold tracking-[0.2em] text-gold uppercase hover:text-champagne transition-colors"
            >
              Inspect Full Competition Directory <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 05 — THE ROYAL TREASURES                                  */}
      {/* ================================================================= */}
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-serpent-scales border-t border-antique-gold/25">
        <div className="mx-auto max-w-[1360px]">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-[0.1em] text-champagne uppercase">
              The Royal Treasures
            </h2>
            <OrnamentalDivider className="my-5" />
            <p className="text-sm sm:text-base text-ivory-muted leading-relaxed">
              {config.prizes_summary}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {config.prizes_list.map((prize, idx) => {
              const Icon = idx === 0 ? Trophy : idx === 1 ? Crown : Award;
              return (
                <Reveal key={prize.title} delay={idx * 90} className="h-full">
                  <div className="h-full bg-obsidian/95 border-engraved p-8 text-center flex flex-col items-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/60 bg-linear-to-b from-burgundy to-obsidian text-gold">
                      <Icon className="h-7 w-7 stroke-[1.5]" />
                    </div>
                    <p className="mt-5 font-heading text-[11px] tracking-[0.22em] text-gold uppercase">
                      {prize.subtitle}
                    </p>
                    <h3 className="mt-2 font-heading text-xl font-bold text-champagne">
                      {prize.title}
                    </h3>
                    <p className="mt-3 text-sm text-ivory-muted leading-relaxed">{prize.detail}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 06 — THE ROYAL TIMELINE                                   */}
      {/* ================================================================= */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-obsidian border-t border-antique-gold/25">
        <div className="mx-auto max-w-[1000px]">
          <div className="text-center mb-14">
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-[0.1em] text-champagne uppercase">
              The Royal Timeline
            </h2>
            <OrnamentalDivider className="my-5" />
            <p className="text-sm text-ivory-muted">
              Official halls and exact timings are published as soon as confirmed by the organizing committee.
            </p>
          </div>

          <div className="relative border-l border-antique-gold/45 ml-4 sm:ml-6 space-y-8 pl-8 sm:pl-10">
            {schedules.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 65}>
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[41px] sm:-left-[49px] top-1.5 flex h-4 w-4 items-center justify-center rotate-45 border border-gold bg-crimson"
                  />
                  <div className="bg-dark-marble border-engraved p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-heading text-xs tracking-[0.2em] text-gold uppercase">
                        Phase 0{idx + 1} · {item.start_time}
                        {item.end_time ? ` — ${item.end_time}` : ''}
                      </span>
                      <span className="text-xs text-ivory-muted">
                        {item.venue_hall || 'Venue TBA'}
                      </span>
                    </div>
                    <h3 className="mt-2 font-heading text-lg font-semibold text-champagne">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-ivory-muted leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 07 — THE ROYAL CODE (RULES & BROCHURE)                    */}
      {/* ================================================================= */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#050303] border-t border-antique-gold/25">
        <div className="mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-5">
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-[0.08em] text-champagne">
              The Royal Code
            </h2>
            <p className="text-sm text-ivory-muted leading-relaxed">
              Every contender entering AVIAN 2K27 abides by institutional discipline, fair play, and verified delegate identity.
            </p>
            {config.brochure_url ? (
              <a
                href={config.brochure_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-gold/65 bg-surface px-5 py-3 font-heading text-xs tracking-[0.16em] text-champagne uppercase hover:bg-gold hover:text-obsidian transition-colors"
              >
                <Download className="h-4 w-4" />
                Download Official Brochure
              </a>
            ) : (
              <div className="border border-antique-gold/30 bg-surface p-4 text-xs text-ivory-muted flex items-start gap-2.5">
                <ScrollText className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                <span>The official downloadable PDF brochure will be linked here once uploaded by administrators.</span>
              </div>
            )}
          </div>

          <div className="lg:col-span-8 space-y-3">
            {GENERAL_RULES_SECTIONS.map((sec) => {
              const isOpen = openRule === sec.id;
              return (
                <div key={sec.id} className="border border-antique-gold/30 bg-[#0E0808]">
                  <button
                    type="button"
                    onClick={() => setOpenRule(isOpen ? '' : sec.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between px-6 py-4 text-left cursor-pointer"
                  >
                    <span className="font-heading text-sm sm:text-base font-semibold tracking-[0.06em] text-champagne">
                      {sec.title}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-gold transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <ul className="border-t border-antique-gold/20 px-6 py-5 space-y-2.5 text-sm text-ivory-muted">
                      {sec.items.map((line) => (
                        <li key={line} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 rotate-45 bg-gold shrink-0" />
                          <span className="leading-relaxed">{line}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 08 — THE ROYAL COUNCIL (ORGANIZING COMMITTEE)             */}
      {/* ================================================================= */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-obsidian border-t border-antique-gold/25">
        <div className="mx-auto max-w-[1360px]">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-[0.1em] text-champagne uppercase">
              The Royal Council
            </h2>
            <OrnamentalDivider className="my-5" />
            <p className="text-sm text-ivory-muted">
              Patrons, Principal, Head of Department, Faculty Advisors, and Student Coordinators steering AVIAN 2K27.
            </p>
          </div>

          {coordinators.length > 0 && (
            <div className="mt-12 space-y-10">
              {/* Program Convener */}
              <div className="mx-auto max-w-md">
                <p className="text-center font-heading text-xs tracking-[0.24em] text-gold uppercase mb-3">
                  Program Convener
                </p>
                {coordinators
                  .filter((c) => c.group_type === 'hod')
                  .map((member) => (
                    <div
                      key={member.id}
                      className="bg-dark-marble border-engraved-strong p-6 text-center"
                    >
                      <h3 className="font-heading text-xl sm:text-2xl font-bold text-champagne tracking-[0.06em]">
                        {member.full_name}
                      </h3>
                      <p className="mt-1 text-xs text-gold uppercase tracking-[0.16em]">
                        {member.designation}
                      </p>
                      {member.department && (
                        <p className="mt-1 text-xs text-ivory-muted">{member.department}</p>
                      )}
                    </div>
                  ))}
              </div>

              {/* Staff Co-ordinators */}
              <div>
                <p className="text-center font-heading text-xs tracking-[0.24em] text-gold uppercase mb-4">
                  Staff Co-ordinators
                </p>
                <div className="mx-auto max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {coordinators
                    .filter((c) => c.group_type === 'faculty')
                    .map((member) => (
                      <div key={member.id} className="bg-dark-marble border-engraved p-5 text-center">
                        <h3 className="font-heading text-base font-bold text-champagne">
                          {member.full_name}
                        </h3>
                        <p className="mt-1 text-xs text-ivory-muted">{member.designation}</p>
                        {member.phone && (
                          <a
                            href={`tel:${member.phone}`}
                            className="mt-3 inline-flex items-center gap-1.5 border border-gold/45 bg-obsidian px-3.5 py-1.5 text-xs font-medium text-gold hover:bg-gold hover:text-obsidian transition-colors"
                          >
                            <Phone className="h-3.5 w-3.5" /> {member.phone}
                          </a>
                        )}
                      </div>
                    ))}
                </div>
              </div>

              {/* Student Co-ordinators */}
              <div>
                <p className="text-center font-heading text-xs tracking-[0.24em] text-gold uppercase mb-4">
                  Student Co-ordinators
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
                  {coordinators
                    .filter((c) => c.group_type === 'student')
                    .map((member) => (
                      <div key={member.id} className="bg-dark-marble border-engraved p-4 text-center">
                        <h3 className="font-heading text-xs sm:text-sm font-semibold text-champagne leading-snug">
                          {member.full_name}
                        </h3>
                        {member.phone && (
                          <a
                            href={`tel:${member.phone}`}
                            className="mt-2.5 inline-flex items-center justify-center gap-1 text-[11px] sm:text-xs text-gold hover:text-champagne transition-colors"
                          >
                            <Phone className="h-3 w-3 shrink-0" />
                            <span>{member.phone}</span>
                          </a>
                        )}
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 09 — HALL OF CHAMPIONS                                    */}
      {/* ================================================================= */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#050303] border-t border-antique-gold/25">
        <div className="mx-auto max-w-[1200px] text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-[0.1em] text-champagne uppercase">
            Hall of Champions
          </h2>
          <OrnamentalDivider className="my-5" />

          {results.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              {results.slice(0, 6).map((res) => (
                <div key={res.id} className="bg-dark-marble border-engraved p-6">
                  <p className="font-heading text-[10px] tracking-[0.2em] text-gold uppercase">
                    {res.event_title} · {res.position.replace(/_/g, ' ')}
                  </p>
                  <h3 className="mt-2 font-heading text-xl font-bold text-champagne">
                    {res.team_name || res.winner_name}
                  </h3>
                  <p className="mt-1 text-sm text-ivory">{res.winner_name}</p>
                  <p className="mt-1 text-xs text-ivory-muted">{res.college_name}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="mx-auto mt-8 max-w-2xl bg-obsidian border-engraved p-8 sm:p-10">
              <Trophy className="mx-auto h-10 w-10 text-gold/80 stroke-[1.4]" />
              <p className="mt-4 font-heading text-lg tracking-[0.16em] text-champagne uppercase">
                Results Coming Soon
              </p>
              <p className="mt-2 text-sm text-ivory-muted leading-relaxed">
                Competition winners and runners-up will be immortalized here as soon as administrators publish verified event results.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 10 — FREQUENTLY ASKED QUESTIONS                           */}
      {/* ================================================================= */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-obsidian border-t border-antique-gold/25">
        <div className="mx-auto max-w-[960px]">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-[0.1em] text-champagne uppercase">
              Frequently Asked Questions
            </h2>
            <OrnamentalDivider className="my-5" />
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div key={faq.id} className="border border-antique-gold/30 bg-[#0E0808]">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left cursor-pointer"
                  >
                    <span className="font-body text-sm sm:text-base font-medium text-ivory">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-gold shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-antique-gold/20 px-6 py-4 text-sm text-ivory-muted leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 11 — VENUE AND CONTACT                                    */}
      {/* ================================================================= */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#050303] border-t border-antique-gold/25">
        <div className="mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <div className="bg-dark-marble border-engraved p-8 sm:p-10 flex flex-col justify-between space-y-6">
            <div>
              <h2 className="font-heading text-2xl sm:text-3xl font-semibold tracking-[0.08em] text-champagne">
                Venue & Campus
              </h2>
              <div className="mt-6 flex items-start gap-3 text-ivory">
                <MapPin className="h-5 w-5 text-gold shrink-0 mt-1" />
                <address className="not-italic text-sm sm:text-base leading-relaxed">
                  <strong className="block text-champagne">
                    Annai Vailankanni Arts and Science College
                  </strong>
                  Bishop Sundaram Campus
                  <br />
                  Pudukkottai Road
                  <br />
                  Thanjavur — 613007
                </address>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4 border-t border-antique-gold/25">
              <a
                href={config.map_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-gold/60 bg-obsidian px-5 py-2.5 font-heading text-xs tracking-[0.16em] text-champagne uppercase hover:bg-gold hover:text-obsidian transition-colors"
              >
                Open Verified Map <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 border border-antique-gold/40 px-5 py-2.5 font-heading text-xs tracking-[0.16em] text-ivory-muted uppercase hover:text-champagne"
              >
                Contact Desk
              </Link>
            </div>
          </div>

          <div className="bg-obsidian border-engraved p-8 sm:p-10 flex flex-col justify-between space-y-5">
            <div>
              <h3 className="font-heading text-xl font-semibold tracking-[0.08em] text-champagne">
                Official Organizing Desk
              </h3>
              <p className="mt-2 text-sm text-ivory-muted leading-relaxed">
                Department of Business Administration, Annai Vailankanni Arts and Science College, Thanjavur.
              </p>
              <div className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between border-b border-antique-gold/20 pb-2.5">
                  <span className="text-ivory-muted">Official Email</span>
                  <span className="text-ivory">
                    {config.contact_email || 'To Be Published by Admin'}
                  </span>
                </div>
                <div className="flex justify-between border-b border-antique-gold/20 pb-2.5">
                  <span className="text-ivory-muted">Helpline</span>
                  <span className="text-ivory">
                    {config.contact_phone || 'To Be Published by Admin'}
                  </span>
                </div>
              </div>
            </div>
            <p className="text-xs text-ivory-muted">
              Official faculty & student coordinator contact numbers are displayed here once configured by the committee.
            </p>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 12 — FINAL CALL TO ACTION                                 */}
      {/* ================================================================= */}
      <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-void border-t border-antique-gold/35 overflow-hidden text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[580px] rounded-full blur-[110px] bg-crimson/40 animate-crimson-aura"
        />
        <Crown
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 text-gold/[0.06] stroke-[1]"
        />
        <Reveal className="relative z-10 mx-auto max-w-3xl">
          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-[0.08em] text-gold-metallic">
            THE THRONE AWAITS.
          </h2>
          <p className="mt-5 font-editorial italic text-xl sm:text-2xl text-ivory">
            The stage is set. The challenge awaits. Are you ready to rise?
          </p>
          <div className="mt-9">
            <a
              href={config.registration_form_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-shimmer inline-flex items-center justify-center gap-2 bg-gold-metallic px-9 py-4 font-heading text-xs sm:text-sm font-bold tracking-[0.2em] text-obsidian uppercase rounded-xs hover:brightness-110 active:scale-[0.98] transition-all"
            >
              Register for AVIAN 2K27
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
