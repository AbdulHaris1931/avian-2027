import { NavLink } from 'react-router-dom';
import { Home, Swords, Crown, CalendarClock, MapPin } from 'lucide-react';
import { useSite } from '@/context/SiteContext';

/**
 * Native App-Style Fixed Bottom Navigation Bar for Mobile (< lg).
 * Keeps Home, Events, Register (Google Form), Schedule, and Contact thumb-reachable.
 */
export function MobileBottomNav() {
  const { config } = useSite();

  return (
    <nav
      aria-label="Mobile App Navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-antique-gold/40 bg-obsidian/96 backdrop-blur-lg pb-[env(safe-area-inset-bottom)] shadow-[0_-12px_32px_rgba(0,0,0,0.85)] no-print"
    >
      <div className="grid grid-cols-5 h-16 max-w-lg mx-auto px-1">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-1 text-[10px] font-ui font-medium transition-colors active:scale-95 ${
              isActive ? 'text-gold' : 'text-ivory-muted hover:text-champagne'
            }`
          }
        >
          <Home className="h-4.5 w-4.5 stroke-[1.8]" />
          <span>Home</span>
        </NavLink>

        <NavLink
          to="/events"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-1 text-[10px] font-ui font-medium transition-colors active:scale-95 ${
              isActive ? 'text-gold' : 'text-ivory-muted hover:text-champagne'
            }`
          }
        >
          <Swords className="h-4.5 w-4.5 stroke-[1.8]" />
          <span>Events</span>
        </NavLink>

        {/* Center Highlighted Google Form Register Action */}
        <a
          href={config.registration_form_url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 transition-transform active:scale-95 text-obsidian"
        >
          <span className="flex flex-col items-center justify-center -mt-3 h-13 w-14 rounded-md border border-champagne/70 bg-gold-metallic text-obsidian shadow-[0_6px_20px_rgba(212,175,55,0.35)]">
            <Crown className="h-4.5 w-4.5 stroke-[2.2]" />
            <span className="font-heading text-[9px] font-bold tracking-[0.08em] uppercase mt-0.5">
              Register
            </span>
          </span>
        </a>

        <NavLink
          to="/schedule"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-1 text-[10px] font-ui font-medium transition-colors active:scale-95 ${
              isActive ? 'text-gold' : 'text-ivory-muted hover:text-champagne'
            }`
          }
        >
          <CalendarClock className="h-4.5 w-4.5 stroke-[1.8]" />
          <span>Schedule</span>
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-1 text-[10px] font-ui font-medium transition-colors active:scale-95 ${
              isActive ? 'text-gold' : 'text-ivory-muted hover:text-champagne'
            }`
          }
        >
          <MapPin className="h-4.5 w-4.5 stroke-[1.8]" />
          <span>Venue</span>
        </NavLink>
      </div>
    </nav>
  );
}
