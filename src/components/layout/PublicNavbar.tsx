import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ExternalLink } from 'lucide-react';
import { BRAND_ASSETS, PUBLIC_NAV_LINKS } from '@/config/site';
import { useSite } from '@/context/SiteContext';

export function PublicNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { config } = useSite();

  return (
    <header className="sticky top-0 z-40 w-full bg-obsidian/95 backdrop-blur-md border-b border-antique-gold/35 no-print">
      <div className="mx-auto flex h-14 lg:h-[68px] max-w-[1360px] items-center justify-between px-3 sm:px-6 lg:px-8 gap-3">
        {/* Brand Identity */}
        <Link to="/" className="flex items-center gap-2.5 sm:gap-3 shrink-0 group">
          <img
            src={BRAND_ASSETS.avianCrest}
            alt="AVIAN 2K27"
            className="h-9 w-9 lg:h-10 lg:w-10 object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col leading-none">
            <span className="font-heading text-sm sm:text-base font-bold tracking-[0.05em] text-champagne">
              AVIAN 2K27
            </span>
            <span className="font-body text-[9px] sm:text-[10px] tracking-[0.11em] text-ivory-muted uppercase mt-0.5">
              Management Meet
            </span>
          </div>
        </Link>

        {/* Desktop Single-Line Navigation */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
          {PUBLIC_NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `whitespace-nowrap font-heading text-xs tracking-[0.05em] uppercase transition-colors ${
                  isActive ? 'text-gold' : 'text-ivory/85 hover:text-champagne'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Google Form Register CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          <a
            href={config.registration_form_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 whitespace-nowrap bg-gold-metallic px-5 py-2.5 font-heading text-xs font-bold tracking-[0.09em] text-obsidian uppercase rounded-xs hover:brightness-110 active:scale-[0.98] transition-all"
          >
            Register Now
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile Persistent CTA + Hamburger */}
        <div className="flex lg:hidden items-center gap-2.5">
          <a
            href={config.registration_form_url}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap bg-gold-metallic px-3.5 py-2 font-heading text-[11px] font-bold tracking-[0.03em] text-obsidian uppercase rounded-xs"
          >
            Register
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-antique-gold/40 text-champagne rounded-xs cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          className="lg:hidden border-t border-antique-gold/30 bg-obsidian px-4 py-5 space-y-2 max-h-[calc(100dvh-3.5rem)] overflow-y-auto overscroll-contain pb-[calc(5.5rem+env(safe-area-inset-bottom))]"
          aria-label="Mobile Navigation"
        >
          {PUBLIC_NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-3 min-h-[44px] font-heading text-xs tracking-[0.11em] uppercase border-l-2 transition-colors ${
                  isActive
                    ? 'border-gold bg-surface-elevated text-gold'
                    : 'border-transparent text-ivory hover:bg-surface'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="pt-3 mt-3 border-t border-antique-gold/20">
            <Link
              to="/results"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 text-xs font-heading tracking-[0.09em] uppercase text-ivory-muted hover:text-champagne"
            >
              Hall of Champions
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
