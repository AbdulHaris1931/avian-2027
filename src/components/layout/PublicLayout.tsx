import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { CollegeBanner } from '@/components/layout/CollegeBanner';
import { PublicNavbar } from '@/components/layout/PublicNavbar';
import { PublicFooter } from '@/components/layout/PublicFooter';
import { MobileBottomNav } from '@/components/layout/MobileBottomNav';

export function PublicLayout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  return (
    <div className="min-h-dvh flex flex-col bg-obsidian text-ivory pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
      <CollegeBanner />
      <PublicNavbar />
      <main key={pathname} className="flex-1 animate-page-enter">
        <Outlet />
      </main>
      <PublicFooter />
      <MobileBottomNav />
    </div>
  );
}
