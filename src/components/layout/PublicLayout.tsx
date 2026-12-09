import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { CollegeBanner } from '@/components/layout/CollegeBanner';
import { PublicNavbar } from '@/components/layout/PublicNavbar';
import { PublicFooter } from '@/components/layout/PublicFooter';
import { MobileBottomNav } from '@/components/layout/MobileBottomNav';
import { CinematicIntro } from '@/components/cinematic/CinematicIntro';
import { ScrollProgressRail } from '@/components/cinematic/ScrollProgressRail';
import { useSite } from '@/context/SiteContext';

export function PublicLayout() {
  const { pathname } = useLocation();
  const { config } = useSite();
  const showIntro = pathname === '/';
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    const onReplay = () => setReplayKey((k) => k + 1);
    window.addEventListener('avian:replay-intro', onReplay);
    return () => window.removeEventListener('avian:replay-intro', onReplay);
  }, []);

  return (
    <div className="min-h-dvh flex flex-col bg-obsidian text-ivory pb-16 lg:pb-0">
      <ScrollProgressRail />
      {showIntro && <CinematicIntro videoUrl={config.intro_video_url} replayKey={replayKey} />}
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
