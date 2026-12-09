import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, UserCheck } from 'lucide-react';
import { BRAND_ASSETS, PUBLIC_NAV_LINKS } from '@/config/site';

export function PublicNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-obsidian/95 backdrop-blur-md border-b border-antique-gold/35 no-print">
      <div className="mx-auto flex h-14 lg:h-[68px] max-w-[1360px] items-center justify-between px-3 sm:px-6 lg:px-8 gap-3">
        {/* Brand Identity */}
        <Link to="/" className="flex items-center gap-2.5 sm:gap-3 shrink-0 group">
          <img
            src={BRAND_ASSETS.avianCrest}
            alt="AVIAN 2027"
            className="h-9 w-9 lg:h-10 lg:w-10 object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col leading-none">
            <span className="font-heading text-sm sm:text-base font-bold tracking-[0.18em] text-champagne">
              AVIAN 2027
            </span>
            <span className="font-body text-[9px] sm:text-[10px] tracking-[0.2em] text-ivory-muted uppercase mt-0.5">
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
                `whitespace-nowrap font-heading text-xs tracking-[0.18em] uppercase transition-colors ${
                  isActive
                    ? 'text-gold'
                    : 'text-ivory/85 hover:text-champagne'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Link
            to="/participant/login"
            className="inline-flex items-center gap-1.5 whitespace-nowrap px-3 py-2 text-xs font-ui font-medium text-ivory-muted hover:text-champagne transition-colors"
          >
            <UserCheck className="h-3.5 w-3.5 text-gold" />
            Portal
          </Link>
          <Link
            to="/register"
            className="animate-gold-sweep whitespace-nowrap bg-gold-metallic px-5 py-2.5 font-heading text-xs font-bold tracking-[0.16em] text-obsidian uppercase rounded-xs hover:brightness-110 active:scale-[0.98] transition-all"
          >
            Register Now
          </Link>
        </div>

        {/* Mobile Persistent CTA + Hamburger */}
        <div className="flex lg:hidden items-center gap-2.5">
          <Link
            to="/register"
            className="whitespace-nowrap bg-gold-metallic px-3.5 py-2 font-heading text-[11px] font-bold tracking-[0.14em] text-obsidian uppercase rounded-xs"
          >
            Register
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-antique-gold/40 text-champagne rounded-xs"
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
          className="lg:hidden border-t border-antique-gold/30 bg-obsidian px-4 py-5 space-y-2"
          aria-label="Mobile Navigation"
        >
          {PUBLIC_NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2.5 font-heading text-xs tracking-[0.2em] uppercase border-l-2 transition-colors ${
                  isActive
                    ? 'border-gold bg-surface-elevated text-gold'
                    : 'border-transparent text-ivory hover:bg-surface'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="pt-3 mt-3 border-t border-antique-gold/20 flex flex-col gap-2">
            <Link
              to="/results"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 text-xs font-heading tracking-[0.16em] uppercase text-ivory-muted hover:text-champagne"
            >
              Hall of Champions
            </Link>
            <Link
              to="/participant/login"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 text-xs font-heading tracking-[0.16em] uppercase text-gold"
            >
              Participant Portal
            </Link>
            <Link
              to="/admin/login"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 text-xs font-ui text-ivory-muted/75"
            >
              Admin & Staff Login
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
