import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  CalendarRange,
  UsersRound,
  CreditCard,
  ClipboardCheck,
  ScanLine,
  Trophy,
  Award,
  Megaphone,
  Settings,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { BRAND_ASSETS } from '@/config/site';
import { useAuth } from '@/context/AuthContext';
import { avianService } from '@/services/avianService';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import type { AppRole } from '@/types/avian';

const NAV_ITEMS: Array<{
  to: string;
  label: string;
  icon: typeof LayoutDashboard;
  roles: AppRole[];
}> = [
  { to: '/admin/dashboard', label: 'Analytics', icon: LayoutDashboard, roles: ['super_admin', 'faculty_coordinator', 'student_coordinator'] },
  { to: '/admin/participants', label: 'Participants', icon: Users, roles: ['super_admin', 'faculty_coordinator', 'student_coordinator'] },
  { to: '/admin/events', label: 'Events', icon: CalendarRange, roles: ['super_admin', 'faculty_coordinator', 'student_coordinator'] },
  { to: '/admin/teams', label: 'Teams', icon: UsersRound, roles: ['super_admin', 'faculty_coordinator', 'student_coordinator'] },
  { to: '/admin/payments', label: 'Payments', icon: CreditCard, roles: ['super_admin', 'faculty_coordinator'] },
  { to: '/admin/attendance', label: 'Attendance', icon: ClipboardCheck, roles: ['super_admin', 'faculty_coordinator', 'student_coordinator', 'volunteer'] },
  { to: '/admin/scanner', label: 'QR Scanner', icon: ScanLine, roles: ['super_admin', 'faculty_coordinator', 'student_coordinator', 'volunteer'] },
  { to: '/admin/results', label: 'Results', icon: Trophy, roles: ['super_admin', 'faculty_coordinator', 'student_coordinator'] },
  { to: '/admin/certificates', label: 'Certificates', icon: Award, roles: ['super_admin', 'faculty_coordinator'] },
  { to: '/admin/announcements', label: 'Announcements', icon: Megaphone, roles: ['super_admin', 'faculty_coordinator'] },
  { to: '/admin/settings', label: 'Site Settings', icon: Settings, roles: ['super_admin', 'faculty_coordinator'] },
];

export function AdminLayout() {
  const { session, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useDocumentMeta({ title: 'Admin Console', noIndex: true });

  const visibleItems = NAV_ITEMS.filter((item) => session && item.roles.includes(session.role));

  return (
    <div className="min-h-dvh bg-obsidian text-ivory font-ui flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-antique-gold/25 bg-[#0D0707]">
        <div className="flex items-center gap-3 border-b border-antique-gold/25 px-5 py-4">
          <img src={BRAND_ASSETS.avianCrest} alt="AVIAN 2027" className="h-9 w-9 object-contain" />
          <div>
            <p className="font-heading text-xs font-bold tracking-[0.16em] text-champagne">AVIAN 2027</p>
            <p className="text-[11px] text-gold capitalize">
              {session?.role.replace(/_/g, ' ')}
            </p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {visibleItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 rounded-md px-3 py-2 text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-gold text-obsidian font-semibold'
                      : 'text-ivory-muted hover:bg-surface-elevated hover:text-champagne'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-antique-gold/20 p-4 space-y-2.5">
          <div className="text-[11px] text-ivory-muted">
            Mode:{' '}
            <span className="text-gold font-medium">
              {avianService.isLiveBackend() ? 'Live Supabase' : 'Isolated Demo Store'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="flex-1 text-center rounded-md border border-antique-gold/35 py-1.5 text-xs text-ivory-muted hover:text-champagne"
            >
              Public Site
            </Link>
            <button
              type="button"
              onClick={async () => {
                await logout();
                navigate('/admin/login');
              }}
              className="inline-flex items-center justify-center gap-1 rounded-md border border-crimson/60 px-3 py-1.5 text-xs text-champagne hover:bg-crimson/40 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Top Bar */}
        <header className="lg:hidden flex items-center justify-between border-b border-antique-gold/25 bg-[#0D0707] px-4 py-3">
          <div className="flex items-center gap-2.5">
            <img src={BRAND_ASSETS.avianCrest} alt="AVIAN 2027" className="h-8 w-8 object-contain" />
            <span className="font-heading text-xs font-bold text-champagne">AVIAN ADMIN</span>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen((o) => !o)}
            className="p-2 border border-antique-gold/40 rounded-md text-champagne"
            aria-label="Toggle admin menu"
          >
            {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </header>

        {sidebarOpen && (
          <nav className="lg:hidden border-b border-antique-gold/25 bg-[#0D0707] p-3 grid grid-cols-2 gap-1.5">
            {visibleItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-xs ${
                    isActive ? 'bg-gold text-obsidian font-semibold' : 'text-ivory bg-surface'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
