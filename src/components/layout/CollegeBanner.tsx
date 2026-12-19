import { useState } from 'react';
import { Award, ChevronDown, MapPin } from 'lucide-react';
import { BRAND_ASSETS } from '@/config/site';

/**
 * Responsive Official Institutional Masthead for
 * Annai Vailankanni Arts and Science College, Thanjavur.
 * - Mobile (< md): Compact app-style header bar with tap-to-expand institutional details
 *   so the hero & registration remain immediately above the fold on 360px–390px phones.
 * - Tablet & Desktop (md+): Full expanded royal institutional masthead.
 */
export function CollegeBanner() {
  const [expandedMobile, setExpandedMobile] = useState(false);

  return (
    <div className="relative w-full bg-linear-to-b from-void via-obsidian to-surface border-b border-antique-gold/40 overflow-hidden pt-[env(safe-area-inset-top)] no-print">
      {/* Subtle Crimson Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-full opacity-55"
        style={{
          background:
            'radial-gradient(ellipse 65% 100% at 50% 0%, rgba(146, 11, 11, 0.28) 0%, rgba(8, 5, 5, 0) 75%)',
        }}
      />

      {/* Top Hairline Gold Accent */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-linear-to-r from-transparent via-gold/75 to-transparent"
      />

      {/* MOBILE COMPACT APP MASTHEAD (< md) */}
      <div className="relative md:hidden px-3 py-2">
        <div className="flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-obsidian/90 p-0.5">
              <img
                src={BRAND_ASSETS.collegeLogo}
                alt="AVASC Official Seal"
                className="h-full w-full object-contain select-none"
                loading="eager"
              />
            </div>
            <div className="min-w-0">
              <h2 className="font-heading text-[12px] font-bold tracking-[0.06em] text-gold-metallic uppercase leading-tight truncate">
                Annai Vailankanni Arts &amp; Science College
              </h2>
              <div className="mt-0.5 flex items-center gap-1.5 text-[10px] text-ivory-muted">
                <span className="inline-flex items-center gap-1 text-champagne font-semibold">
                  <Award className="h-3 w-3 text-gold shrink-0" />
                  NAAC A+
                </span>
                <span aria-hidden="true" className="text-gold/50">
                  ·
                </span>
                <span className="truncate">Thanjavur — 613007</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setExpandedMobile((v) => !v)}
            aria-expanded={expandedMobile}
            aria-label="Toggle institutional details"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-antique-gold/40 bg-obsidian/80 text-champagne active:scale-95 transition-transform cursor-pointer"
          >
            <ChevronDown
              className={`h-4 w-4 text-gold transition-transform duration-200 ${
                expandedMobile ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>

        {/* Expandable Full Institutional Details on Mobile */}
        {expandedMobile && (
          <div className="mt-2.5 pt-2.5 border-t border-antique-gold/25 space-y-1 text-[11px] text-ivory-muted leading-snug">
            <p className="text-ivory/95 font-medium">
              Owned and Managed by &ldquo;The Diocese of Tanjore Society&rdquo; (Regd. No. S.8 of 1958)
            </p>
            <p>Affiliated to Bharathidasan University, Tiruchirappalli - 24</p>
            <p className="text-champagne font-medium">
              Accredited with A+ Grade by NAAC — 1st Cycle
            </p>
            <p className="inline-flex items-start gap-1 text-ivory-muted">
              <MapPin className="h-3.5 w-3.5 text-gold shrink-0 mt-0.5" />
              <span>Bishop Sundaram Campus, Pudukkottai Road, Thanjavur — 613007</span>
            </p>
          </div>
        )}
      </div>

      {/* TABLET & DESKTOP FULL MASTHEAD (md+) */}
      <div className="relative hidden md:block mx-auto max-w-[1360px] px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between gap-6">
          {/* Left: Official College Seal */}
          <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-obsidian/90 p-1 shadow-[0_0_24px_rgba(212,175,55,0.16)]">
            <img
              src={BRAND_ASSETS.collegeLogo}
              alt="Annai Vailankanni Arts and Science College Official Seal"
              className="h-full w-full object-contain select-none"
              loading="eager"
            />
          </div>

          {/* Center: Full Official Institutional Typography */}
          <div className="flex-1 text-center space-y-1">
            <h2 className="font-heading text-xl lg:text-2xl font-bold tracking-[0.05em] text-gold-metallic uppercase leading-tight">
              Annai Vailankanni Arts and Science College
            </h2>
            <p className="text-xs text-ivory/90 font-medium tracking-wide">
              Owned and Managed by &ldquo;The Diocese of Tanjore Society&rdquo; (Regd. No. S.8 of 1958)
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 text-xs text-ivory-muted">
              <span>Affiliated to Bharathidasan University, Tiruchirappalli - 24</span>
              <span aria-hidden="true" className="text-gold/60">
                •
              </span>
              <span className="text-champagne/90">
                Bishop Sundaram Campus, Pudukkottai Road, Thanjavur — 613007
              </span>
            </div>
          </div>

          {/* Right: Engraved NAAC A+ Accreditation Emblem */}
          <div className="flex shrink-0 flex-col items-center justify-center border border-gold/50 bg-linear-to-b from-burgundy/75 to-obsidian px-4 py-2 rounded-xs shadow-[inset_0_1px_0_rgba(245,220,155,0.2)]">
            <div className="flex items-center gap-1.5 text-gold">
              <Award className="h-4 w-4 stroke-[1.75]" />
              <span className="font-heading text-xs font-bold tracking-[0.05em] text-champagne uppercase">
                NAAC A+ Grade
              </span>
            </div>
            <span className="mt-0.5 text-[10px] tracking-[0.09em] text-ivory-muted uppercase">
              Accredited · 1st Cycle
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
