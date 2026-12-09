import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { avianService } from '@/services/avianService';
import { DEFAULT_SITE_CONFIG } from '@/config/site';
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
  const [events, setEvents] = useState<CompetitionEvent[]>([]);
  const [schedules, setSchedules] = useState<ScheduleItem[]>([]);
  const [coordinators, setCoordinators] = useState<CoordinatorMember[]>([]);
  const [results, setResults] = useState<EventResult[]>([]);
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const [cfg, evts, sch, coords, res, faqList, anns] = await Promise.all([
        avianService.getSiteConfig(),
        avianService.getEvents(false),
        avianService.getSchedules(),
        avianService.getCoordinators(),
        avianService.getResults(true),
        avianService.getFaqs(),
        avianService.getAnnouncements(true),
      ]);
      setConfig(cfg);
      setEvents(evts);
      setSchedules(sch);
      setCoordinators(coords);
      setResults(res);
      setFaqs(faqList);
      setAnnouncements(anns);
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
