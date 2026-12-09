import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { avianService } from '@/services/avianService';
import { DEFAULT_SITE_CONFIG } from '@/config/site';
import { DEMO_EVENTS, DEMO_FAQS, DEMO_SCHEDULES } from '@/config/demoData';
import type {
  AnnouncementItem,
  CompetitionEvent,
  CoordinatorMember,
  EventResult,
  FaqItem,
  ScheduleItem,
  SiteConfig,
} from '@/types/avian';

interface SiteContextValue {
  config: SiteConfig;
  events: CompetitionEvent[];
  schedules: ScheduleItem[];
  coordinators: CoordinatorMember[];
  results: EventResult[];
  faqs: FaqItem[];
  announcements: AnnouncementItem[];
  loading: boolean;
  isLiveBackend: boolean;
  refresh: () => Promise<void>;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [events, setEvents] = useState<CompetitionEvent[]>(DEMO_EVENTS);
  const [schedules, setSchedules] = useState<ScheduleItem[]>(DEMO_SCHEDULES);
  const [coordinators, setCoordinators] = useState<CoordinatorMember[]>([]);
  const [results, setResults] = useState<EventResult[]>([]);
  const [faqs, setFaqs] = useState<FaqItem[]>(DEMO_FAQS);
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const [cfg, evts, sch, coords, res, faqList, anns] = await Promise.allSettled([
        avianService.getSiteConfig(),
        avianService.getEvents(false),
        avianService.getSchedules(),
        avianService.getCoordinators(),
        avianService.getResults(true),
        avianService.getFaqs(),
        avianService.getAnnouncements(true),
      ]);
      if (cfg.status === 'fulfilled') setConfig(cfg.value);
      if (evts.status === 'fulfilled' && evts.value.length > 0) setEvents(evts.value);
      if (sch.status === 'fulfilled' && sch.value.length > 0) setSchedules(sch.value);
      if (coords.status === 'fulfilled') setCoordinators(coords.value);
      if (res.status === 'fulfilled') setResults(res.value);
      if (faqList.status === 'fulfilled' && faqList.value.length > 0) setFaqs(faqList.value);
      if (anns.status === 'fulfilled') setAnnouncements(anns.value);
    } catch {
      // Retain safe defaults if mobile network is temporarily offline
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return (
    <SiteContext.Provider
      value={{
        config,
        events,
        schedules,
        coordinators,
        results,
        faqs,
        announcements,
        loading,
        isLiveBackend: avianService.isLiveBackend(),
        refresh,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used within SiteProvider');
  return ctx;
}
