import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';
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
  Users,
  Calendar,
  ArrowRight,
  Play,
} from 'lucide-react';
import { BRAND_ASSETS, GENERAL_RULES_SECTIONS } from '@/config/site';
import { useSite } from '@/context/SiteContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { CrimsonEmbers } from '@/components/cinematic/CrimsonEmbers';
import { CornerFiligree, OrnamentalDivider } from '@/components/cinematic/OrnamentalDivider';
import { MagneticWrap } from '@/components/cinematic/MagneticButton';
import { HeroCrestStage } from '@/components/cinematic/HeroCrestStage';
import { EventPosterCard } from '@/components/events/EventPosterCard';

gsap.registerPlugin(ScrollTrigger);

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
  const reduceMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const timelineSpineRef = useRef<HTMLDivElement | null>(null);

  useDocumentMeta({
    title: 'The Crimson Serpent Kingdom — Official Management Meet',
    description:
      'AVIAN 2027 organized by the Department of Management Studies, Annai Vailankanni Arts and Science College, Thanjavur. Born to Lead. Destined to Rule.',
    eventConfig: config,
  });

  // Live countdown ticker (only active when official event_date is configured)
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

  // 3D mouse-responsive parallax & tilt for HeroCrestStage (MotionValues — zero re-renders)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const crestX = useSpring(mouseX, { stiffness: 90, damping: 20 });
  const crestY = useSpring(mouseY, { stiffness: 90, damping: 20 });
  const rotateX = useSpring(tiltX, { stiffness: 85, damping: 22 });
  const rotateY = useSpring(tiltY, { stiffness: 85, damping: 22 });

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx * 20);
    mouseY.set(ny * 14);
    tiltY.set(nx * 10);
    tiltX.set(-ny * 8);
  };

  const handleHeroMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    tiltX.set(0);
    tiltY.set(0);
  };

  // GSAP ScrollTrigger choreographed reveals + staggered posters + scroll-drawn timeline spine
  useEffect(() => {
    if (reduceMotion || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });

      const posterCards = gsap.utils.toArray<HTMLElement>('.poster-card');
      if (posterCards.length > 0) {
        gsap.fromTo(
          posterCards,
          { opacity: 0, y: 36, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.72,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '#battleground',
              start: 'top 76%',
              once: true,
            },
          }
        );
      }

      const treasureCards = gsap.utils.toArray<HTMLElement>('.treasure-card');
      if (treasureCards.length > 0) {
        gsap.fromTo(
          treasureCards,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.14,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.treasures-grid',
              start: 'top 80%',
              once: true,
            },
          }
        );
      }

      if (timelineSpineRef.current) {
        gsap.fromTo(
          timelineSpineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.timeline-container',
              start: 'top 72%',
              end: 'bottom 68%',
              scrub: 0.6,
            },
          }
        );
      }
    }, rootRef);
    return () => ctx.revert();
  }, [reduceMotion, events.length]);

  return (
    <div ref={rootRef} className="bg-obsidian text-ivory">
      {/* ================================================================= */}
      {/* SECTION 01 — THE KINGDOM / HERO                                   */}
      {/* ================================================================= */}
      <section
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
        className="relative min-h-[calc(100dvh-118px)] lg:min-h-[calc(100dvh-150px)] flex items-center justify-center overflow-hidden bg-void px-4 sm:px-6 lg:px-8 py-8 sm:py-14"
      >
        {/* Layered Crimson Smoke & Atmospheric Backlight */}
        <div
          aria-hidden="true"
          className="animate-crimson-drift pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[540px] w-[540px] sm:h-[780px] sm:w-[780px] rounded-full blur-[115px]"
          style={{
            background:
              'radial-gradient(circle, rgba(146,11,11,0.52) 0%, rgba(56,6,6,0.38) 45%, rgba(0,0,0,0) 74%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.11),transparent_55%)]"
        />
        <CrimsonEmbers density={40} />

        {/* Architectural Corner Filigree */}
        <div className="pointer-events-none absolute inset-4 sm:inset-8 border border-antique-gold/20">
          <CornerFiligree />
        </div>

        {/* Replay Intro Trigger (discreet top-right royal badge on sm+) */}
        {!reduceMotion && (
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('avian:replay-intro'))}
            className="hidden sm:inline-flex absolute top-8 right-8 sm:top-11 sm:right-11 z-20 items-center gap-1.5 border border-antique-gold/40 bg-obsidian/80 px-3 py-1.5 font-heading text-[10px] tracking-[0.2em] text-champagne uppercase hover:border-gold hover:text-gold transition-colors cursor-pointer"
          >
            <Play className="h-3 w-3 fill-current" />
            Title Reveal
          </button>
        )}

        {/* Central Crest Stage */}
        <div className="relative z-10 mx-auto max-w-4xl flex flex-col items-center text-center">
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-heading text-[11px] sm:text-xs font-semibold tracking-[0.28em] text-gold uppercase"
          >
            Department of Management Studies
          </motion.p>
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, letterSpacing: '0.75em' }}
            animate={{ opacity: 1, letterSpacing: '0.55em' }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="mt-1.5 font-heading text-[11px] sm:text-xs text-ivory/80 uppercase"
          >
            P R E S E N T S
          </motion.p>

          {/* AAA 3D Baroque Seal & Untouched AVIAN 2027 Crest */}
          <HeroCrestStage
            crestX={crestX}
            crestY={crestY}
            rotateX={rotateX}
            rotateY={rotateY}
          />

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25 }}
            className="font-editorial text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[0.02em] text-gold-shimmer leading-[1.15] pb-1"
          >
            {config.primary_tagline}
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.4 }}
            className="mt-3 max-w-xl text-sm sm:text-base text-ivory-muted leading-relaxed"
          >
            An arena where ambition meets strategy, talent meets opportunity, and leaders rise above the rest.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.55 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
          >
            <MagneticWrap>
              <Link
                to="/register"
                className="animate-gold-sweep inline-flex items-center justify-center gap-2 bg-gold-metallic px-7 py-3.5 font-heading text-xs font-bold tracking-[0.18em] text-obsidian uppercase rounded-xs hover:brightness-110 active:scale-[0.98] transition-all whitespace-nowrap w-full sm:w-auto shadow-[0_0_28px_rgba(212,175,55,0.28)]"
              >
                Claim Your Throne — Register Now
              </Link>
            </MagneticWrap>
            <a
              href="#battleground"
              className="inline-flex items-center justify-center gap-2 border border-antique-gold/65 bg-obsidian/85 px-6 py-3.5 font-heading text-xs font-semibold tracking-[0.18em] text-champagne uppercase rounded-xs hover:border-gold hover:bg-burgundy/40 transition-colors whitespace-nowrap w-full sm:w-auto"
            >
              Explore the Battleground
            </a>
          </motion.div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 02 — THE ROYAL COUNTDOWN                                  */}
      {/* ================================================================= */}
      <section className="reveal-section relative border-y border-antique-gold/30 bg-serpent-scales py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1100px] text-center">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[0.14em] text-champagne uppercase">
            The Royal Countdown
          </h2>
          <OrnamentalDivider className="my-5" />

          {countdown ? (
            <>
              <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
                {[
                  { label: 'Days', value: countdown.days },
                  { label: 'Hours', value: countdown.hours },
                  { label: 'Minutes', value: countdown.minutes },
                  { label: 'Seconds', value: countdown.seconds },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="bg-obsidian border-engraved py-6 px-4 flex flex-col items-center hover:border-gold/65 transition-colors"
                  >
                    <span className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-gold-shimmer tabular-nums">
                      {unit.value}
                    </span>
                    <span className="mt-2 font-heading text-[11px] tracking-[0.26em] text-ivory-muted uppercase">
                      {unit.label}
                    </span>
                  </div>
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
            <div className="mx-auto mt-8 max-w-2xl bg-obsidian/90 border-engraved p-8 sm:p-10 relative overflow-hidden">
              <CornerFiligree />
              <p className="font-display text-2xl sm:text-3xl text-gold-shimmer tracking-[0.14em]">
                COMING SOON
              </p>
              <p className="mt-3 text-sm sm:text-base text-ivory-muted leading-relaxed">
                The official championship date and reporting schedule for <strong className="text-ivory">AVIAN 2027</strong> will be announced by the Department of Management Studies, Annai Vailankanni Arts and Science College, Thanjavur.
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
      <section className="reveal-section py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-obsidian">
        <div className="mx-auto max-w-[1360px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[0.08em] text-champagne leading-tight">
              The Legacy of <span className="text-gold-shimmer">AVIAN</span>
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
                  Department of Management Studies
                </p>
                <p className="text-xs text-ivory-muted">
                  Annai Vailankanni Arts and Science College, Thanjavur
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 relative bg-dark-marble border-engraved p-8 sm:p-10 space-y-6">
            <CornerFiligree />
            <p className="text-base sm:text-lg text-ivory leading-relaxed">
              AVIAN 2027 is the flagship intercollegiate management championship hosted by the Department of Management Studies at Annai Vailankanni Arts and Science College, Thanjavur. Designed as a royal proving ground for emerging business minds, AVIAN brings together ambitious undergraduate and postgraduate contenders from across institutions.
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
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 04 — THE BATTLEGROUND / EVENTS                            */}
      {/* ================================================================= */}
      <section
        id="battleground"
        className="reveal-section py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#050303] border-t border-antique-gold/25"
      >
        <div className="mx-auto max-w-[1360px]">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[0.08em] text-champagne">
              The Battleground
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ivory-muted leading-relaxed">
              Eight distinct arenas of leadership, finance, strategy, marketing, enterprise, and visual mastery. Select your proving ground and claim your throne.
            </p>
            {events.some((e) => e.is_demo) && (
              <p className="mt-3 inline-block border border-antique-gold/40 bg-surface px-3 py-1 text-xs text-champagne">
                Note: Competitions marked <span className="text-gold font-semibold">Demo</span> are editable demonstration placeholders configurable from the Admin Dashboard.
              </p>
            )}
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {events.map((evt) => (
              <EventPosterCard key={evt.id} event={evt} />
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
      <section className="reveal-section relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-serpent-scales border-t border-antique-gold/25 overflow-hidden">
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

          <div className="treasures-grid mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {config.prizes_list.map((prize, idx) => {
              const Icon = idx === 0 ? Trophy : idx === 1 ? Crown : Award;
              return (
                <div
                  key={prize.title}
                  className="treasure-card group relative bg-obsidian/95 border-engraved p-8 text-center flex flex-col items-center transition-all duration-500 hover:border-gold/75 hover:-translate-y-1"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/60 bg-linear-to-b from-burgundy to-obsidian text-gold shadow-[0_0_32px_rgba(212,175,55,0.22)] transition-transform duration-500 group-hover:scale-110">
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
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 06 — THE ROYAL TIMELINE                                   */}
      {/* ================================================================= */}
      <section className="reveal-section py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-obsidian border-t border-antique-gold/25">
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

          <div className="timeline-container relative ml-4 sm:ml-6 space-y-8 pl-8 sm:pl-10">
            {/* Static track + Scroll-drawn gold spine */}
            <div
              aria-hidden="true"
              className="absolute left-0 top-0 bottom-0 w-px bg-antique-gold/25"
            />
            <div
              ref={timelineSpineRef}
              aria-hidden="true"
              className="absolute left-0 top-0 bottom-0 w-[2px] origin-top bg-linear-to-b from-crimson via-gold to-champagne shadow-[0_0_12px_rgba(212,175,55,0.5)]"
            />

            {schedules.map((item, idx) => (
              <div key={item.id} className="relative group">
                <span
                  aria-hidden="true"
                  className="absolute -left-[40px] sm:-left-[48px] top-1.5 flex h-4 w-4 items-center justify-center rotate-45 border border-gold bg-crimson transition-transform duration-300 group-hover:scale-125"
                />
                <div className="bg-dark-marble border-engraved p-5 sm:p-6 transition-colors duration-300 hover:border-gold/65">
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
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 07 — THE ROYAL CODE (RULES & BROCHURE)                    */}
      {/* ================================================================= */}
      <section className="reveal-section py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#050303] border-t border-antique-gold/25">
        <div className="mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-5">
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-[0.08em] text-champagne">
              The Royal Code
            </h2>
            <p className="text-sm text-ivory-muted leading-relaxed">
              Every contender entering AVIAN 2027 abides by institutional discipline, fair play, and verified delegate identity.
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
                <div key={sec.id} className="border border-antique-gold/30 bg-[#0E0808] transition-colors hover:border-gold/55">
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
                      className={`h-4 w-4 text-gold transition-transform duration-300 ${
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
      <section className="reveal-section py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-obsidian border-t border-antique-gold/25">
        <div className="mx-auto max-w-[1360px]">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-[0.1em] text-champagne uppercase">
              The Royal Council
            </h2>
            <OrnamentalDivider className="my-5" />
            <p className="text-sm text-ivory-muted">
              Patrons, Principal, Head of Department, Faculty Advisors, and Student Coordinators steering AVIAN 2027.
            </p>
          </div>

          {coordinators.length > 0 ? (
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {coordinators.map((member) => (
                <div key={member.id} className="bg-dark-marble border-engraved p-6 text-center hover:border-gold/65 transition-colors">
                  {member.photo_url ? (
                    <img
                      src={member.photo_url}
                      alt={member.full_name}
                      className="mx-auto h-24 w-24 rounded-full object-cover border border-gold/50"
                    />
                  ) : (
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-antique-gold/45 bg-surface text-gold">
                      <Users className="h-7 w-7" />
                    </div>
                  )}
                  <p className="mt-4 font-heading text-[10px] tracking-[0.2em] text-gold uppercase">
                    {member.designation}
                  </p>
                  <h3 className="mt-1 font-heading text-lg font-semibold text-champagne">
                    {member.full_name}
                  </h3>
                  {member.department && (
                    <p className="mt-1 text-xs text-ivory-muted">{member.department}</p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="mx-auto mt-10 max-w-2xl bg-dark-marble border-engraved p-8 text-center">
              <p className="font-heading text-sm tracking-[0.18em] text-gold uppercase">
                Organizing Committee Roster
              </p>
              <p className="mt-2 text-sm text-ivory-muted leading-relaxed">
                Official photographs, designations, and coordinator contacts for College Management, Principal, Head of Department, Faculty Coordinators, and Student Coordinators will appear here once published from the Admin Dashboard.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 09 — HALL OF CHAMPIONS                                    */}
      {/* ================================================================= */}
      <section className="reveal-section py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#050303] border-t border-antique-gold/25">
        <div className="mx-auto max-w-[1200px] text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-[0.1em] text-champagne uppercase">
            Hall of Champions
          </h2>
          <OrnamentalDivider className="my-5" />

          {results.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              {results.slice(0, 6).map((res) => (
                <div key={res.id} className="bg-dark-marble border-engraved p-6 hover:border-gold/65 transition-colors">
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
      <section className="reveal-section py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-obsidian border-t border-antique-gold/25">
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
                <div key={faq.id} className="border border-antique-gold/30 bg-[#0E0808] transition-colors hover:border-gold/55">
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
                      className={`h-4 w-4 text-gold shrink-0 transition-transform duration-300 ${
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
      <section className="reveal-section py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#050303] border-t border-antique-gold/25">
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
                Department of Management Studies, Annai Vailankanni Arts and Science College, Thanjavur.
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
      <section className="reveal-section relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-void border-t border-antique-gold/35 overflow-hidden text-center">
        <CrimsonEmbers density={26} />
        <div
          aria-hidden="true"
          className="animate-crimson-drift pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[440px] w-[620px] rounded-full blur-[115px] bg-crimson/45"
        />
        <Crown
          aria-hidden="true"
          className="animate-crown-pulse pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-72 w-72 text-gold/[0.07] stroke-[1]"
        />
        <div className="relative z-10 mx-auto max-w-3xl">
          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-[0.08em] text-gold-shimmer">
            THE THRONE AWAITS.
          </h2>
          <p className="mt-5 font-editorial italic text-xl sm:text-2xl text-ivory">
            The stage is set. The challenge awaits. Are you ready to rise?
          </p>
          <div className="mt-9">
            <MagneticWrap>
              <Link
                to="/register"
                className="animate-gold-sweep inline-flex items-center justify-center bg-gold-metallic px-9 py-4 font-heading text-xs sm:text-sm font-bold tracking-[0.2em] text-obsidian uppercase rounded-xs hover:brightness-110 active:scale-[0.98] transition-all shadow-[0_0_32px_rgba(212,175,55,0.3)]"
              >
                Register for AVIAN 2027
              </Link>
            </MagneticWrap>
          </div>
        </div>
      </section>
    </div>
  );
}
