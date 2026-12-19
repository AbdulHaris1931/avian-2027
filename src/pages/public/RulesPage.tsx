import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Clock, Download, ExternalLink, ShieldAlert, Users } from 'lucide-react';
import { GENERAL_RULES_SECTIONS, REGISTRATION_FORM_DOCX_URL } from '@/config/site';
import { useSite } from '@/context/SiteContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { OrnamentalDivider } from '@/components/cinematic/OrnamentalDivider';

export function RulesPage() {
  const { config, events } = useSite();
  const [openEventId, setOpenEventId] = useState<string | null>(events[0]?.id ?? null);

  useDocumentMeta({
    title: 'Rules & Regulations — The Royal Code',
    description:
      'Official General Instructions and Event-Wise Rules & Regulations for all 9 AVIAN 2K27 competitions at Annai Vailankanni Arts and Science College, Thanjavur.',
  });

  return (
    <div className="bg-obsidian py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1040px] space-y-12">
        <header className="text-center">
          <p className="font-heading text-xs tracking-[0.13em] text-gold uppercase">
            PG Department of Business Administration
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-gold-metallic tracking-[0.01em]">
            The Royal Code
          </h1>
          <OrnamentalDivider className="my-5" />
          <p className="text-sm sm:text-base text-ivory-muted max-w-2xl mx-auto">
            Official general instructions and event-wise rules &amp; regulations governing all AVIAN 2K27 competitions.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {config.brochure_url && (
              <a
                href={config.brochure_url}
                download="AVIAN-2K27-Rules-and-Regulations.pdf"
                className="inline-flex items-center gap-2 border border-gold/65 bg-surface px-6 py-3 font-heading text-xs font-semibold tracking-[0.05em] text-champagne uppercase hover:bg-gold hover:text-obsidian transition-colors"
              >
                <Download className="h-4 w-4" />
                Download Official Rules PDF
              </a>
            )}
            <a
              href={REGISTRATION_FORM_DOCX_URL}
              download="AVIAN-2K27-Registration-Form.docx"
              className="inline-flex items-center gap-2 border border-antique-gold/60 bg-obsidian px-6 py-3 font-heading text-xs font-semibold tracking-[0.05em] text-ivory uppercase hover:border-gold hover:text-champagne transition-colors"
            >
              <Download className="h-4 w-4 text-gold" />
              Hard-Copy Registration Form
            </a>
          </div>
        </header>

        {/* General Instructions */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-antique-gold/30 pb-3">
            <h2 className="font-heading text-lg sm:text-xl font-semibold tracking-[0.12em] text-champagne uppercase">
              General Instructions
            </h2>
            <span className="font-heading text-[11px] tracking-[0.05em] text-gold uppercase">
              Mandatory for All Colleges
            </span>
          </div>

          {GENERAL_RULES_SECTIONS.map((sec, idx) => (
            <section key={sec.id} className="bg-dark-marble border-engraved p-6 sm:p-8">
              <p className="font-heading text-xs tracking-[0.12em] text-gold uppercase">
                Article 0{idx + 1}
              </p>
              <h3 className="mt-1 font-heading text-xl font-semibold text-champagne">{sec.title}</h3>
              <ul className="mt-4 space-y-3 text-sm text-ivory/90">
                {sec.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rotate-45 bg-gold shrink-0" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <OrnamentalDivider className="my-2" />

        {/* Event-Wise Rules & Regulations */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-antique-gold/30 pb-3">
            <h2 className="font-heading text-lg sm:text-xl font-semibold tracking-[0.12em] text-champagne uppercase">
              Events — Rules &amp; Regulations
            </h2>
            <span className="font-heading text-[11px] tracking-[0.05em] text-gold uppercase">
              All {events.length} Official Arenas
            </span>
          </div>

          <div className="space-y-3">
            {events.map((evt) => {
              const isOpen = openEventId === evt.id;
              return (
                <article
                  key={evt.id}
                  className="bg-dark-marble border border-antique-gold/35 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenEventId(isOpen ? null : evt.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left cursor-pointer hover:bg-surface-elevated/60 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="font-display text-sm font-bold text-gold">
                          {evt.roman_index}
                        </span>
                        <h3 className="font-heading text-base sm:text-lg font-bold text-champagne tracking-[0.04em]">
                          {evt.title} — {evt.subtitle}
                        </h3>
                      </div>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ivory-muted">
                        {evt.tagline && (
                          <span className="font-editorial italic text-sm text-gold/90">
                            &ldquo;{evt.tagline}&rdquo;
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1">
                          <Users className="h-3.5 w-3.5 text-gold" />
                          {evt.team_limit_label || `${evt.min_team_size}–${evt.max_team_size}`}
                        </span>
                        {evt.duration && (
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5 text-gold" />
                            {evt.duration}
                          </span>
                        )}
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 text-gold shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-antique-gold/25 px-5 sm:px-6 py-5 space-y-5 bg-obsidian/55">
                      {evt.sub_events && evt.sub_events.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                          {evt.sub_events.map((sub) => (
                            <div
                              key={sub.title}
                              className="border border-antique-gold/30 bg-surface p-3 space-y-0.5"
                            >
                              <p className="font-heading text-[10px] tracking-[0.09em] text-gold uppercase">
                                {sub.category}
                              </p>
                              <p className="font-heading text-sm font-semibold text-champagne">
                                {sub.title}
                              </p>
                              <p className="text-[11px] text-ivory-muted">{sub.limit}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      <ul className="space-y-2.5 text-sm text-ivory/90">
                        {evt.rules.map((rule) => (
                          <li key={rule} className="flex items-start gap-2.5">
                            <ShieldAlert className="h-4 w-4 text-ruby shrink-0 mt-0.5" />
                            <span className="leading-relaxed">{rule}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-antique-gold/20">
                        <span className="text-xs text-ivory-muted">
                          Eligibility: <strong className="text-ivory">{evt.eligibility}</strong> · Fee:{' '}
                          <strong className="text-gold">₹{evt.fee_inr}/-</strong>
                        </span>
                        <Link
                          to={`/events/${evt.slug}`}
                          className="inline-flex items-center gap-1.5 font-heading text-xs tracking-[0.09em] text-gold uppercase hover:text-champagne transition-colors"
                        >
                          Open Full Arena Page <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          {config.brochure_url && (
            <a
              href={config.brochure_url}
              download="AVIAN-2K27-Rules-and-Regulations.pdf"
              className="inline-flex items-center justify-center gap-2 border border-gold/65 bg-surface px-6 py-3.5 font-heading text-xs font-semibold tracking-[0.05em] text-champagne uppercase hover:bg-gold hover:text-obsidian transition-colors"
            >
              <Download className="h-4 w-4" />
              Download Official Rules PDF
            </a>
          )}
          <a
            href={REGISTRATION_FORM_DOCX_URL}
            download="AVIAN-2K27-Registration-Form.docx"
            className="inline-flex items-center justify-center gap-2 border border-antique-gold/60 bg-obsidian px-6 py-3.5 font-heading text-xs font-semibold tracking-[0.05em] text-ivory uppercase hover:border-gold hover:text-champagne transition-colors"
          >
            <Download className="h-4 w-4 text-gold" />
            Hard-Copy Registration Form
          </a>
          <a
            href={config.registration_form_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-gold-metallic px-7 py-3.5 font-heading text-xs font-bold tracking-[0.05em] text-obsidian uppercase hover:brightness-110 transition-all"
          >
            Proceed to Registration
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
