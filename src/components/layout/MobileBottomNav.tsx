import { NavLink } from 'react-router-dom';
import { Home, Swords, Crown, CalendarClock, QrCode } from 'lucide-react';

const MOBILE_TABS = [
  { to: '/', label: 'Home', icon: Home, end: true, primary: false },
  { to: '/events', label: 'Events', icon: Swords, end: false, primary: false },
  { to: '/register', label: 'Register', icon: Crown, end: false, primary: true },
  { to: '/schedule', label: 'Schedule', icon: CalendarClock, end: false, primary: false },
  { to: '/participant/login', label: 'Pass', icon: QrCode, end: false, primary: false },
] as const;

/**
 * Native App-Style Fixed Bottom Navigation Bar for Mobile (< lg).
 * Keeps Register, Events, Schedule, and Pass Portal permanently thumb-reachable.
 */
export function MobileBottomNav() {
  return (
    <nav
      aria-label="Mobile App Navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-antique-gold/40 bg-obsidian/96 backdrop-blur-lg pb-[env(safe-area-inset-bottom)] shadow-[0_-12px_32px_rgba(0,0,0,0.85)] no-print"
    >
      <div className="grid grid-cols-5 h-16 max-w-lg mx-auto px-1">
        {MOBILE_TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                tab.primary
                  ? `flex flex-col items-center justify-center gap-0.5 transition-transform active:scale-95 ${
                      isActive ? 'text-champagne' : 'text-obsidian'
                    }`
                  : `flex flex-col items-center justify-center gap-1 text-[10px] font-ui font-medium transition-colors active:scale-95 ${
                      isActive ? 'text-gold' : 'text-ivory-muted hover:text-champagne'
                    }`
              }
            >
              {({ isActive }) =>
                tab.primary ? (
                  <span
                    className={`flex flex-col items-center justify-center -mt-3 h-13 w-14 rounded-md border shadow-[0_6px_20px_rgba(212,175,55,0.35)] ${
                      isActive
                        ? 'border-champagne bg-crimson text-champagne'
                        : 'border-champagne/70 bg-gold-metallic text-obsidian'
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5 stroke-[2.2]" />
                    <span className="font-heading text-[9px] font-bold tracking-[0.08em] uppercase mt-0.5">
                      {tab.label}
                    </span>
                  </span>
                ) : (
                  <>
                    <Icon
                      className={`h-4.5 w-4.5 ${isActive ? 'text-gold stroke-[2.2]' : 'stroke-[1.7]'}`}
                    />
                    <span>{tab.label}</span>
                  </>
                )
              }
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
