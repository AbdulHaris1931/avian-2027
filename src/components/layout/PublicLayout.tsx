import { Outlet } from 'react-router-dom';
import { CollegeBanner } from '@/components/layout/CollegeBanner';
import { PublicNavbar } from '@/components/layout/PublicNavbar';
import { PublicFooter } from '@/components/layout/PublicFooter';
import { MobileBottomNav } from '@/components/layout/MobileBottomNav';

export function PublicLayout() {
  return (
    <div className="min-h-dvh flex flex-col bg-obsidian text-ivory pb-16 lg:pb-0">
      <CollegeBanner />
      <PublicNavbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <PublicFooter />
      <MobileBottomNav />
    </div>
  );
}
