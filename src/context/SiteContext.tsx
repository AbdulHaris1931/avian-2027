import React, { createContext, useContext } from 'react';
import { DEFAULT_SITE_CONFIG } from '@/config/site';
import {
  DEMO_COORDINATORS,
  DEMO_EVENTS,
  DEMO_FAQS,
  DEMO_RESULTS,
  DEMO_SCHEDULES,
} from '@/config/demoData';
import type {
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
}

const staticValue: SiteContextValue = {
  config: DEFAULT_SITE_CONFIG,
  events: DEMO_EVENTS.filter((e) => !e.is_archived),
  schedules: DEMO_SCHEDULES,
  coordinators: DEMO_COORDINATORS.filter((c) => c.is_active),
  results: DEMO_RESULTS.filter((r) => r.is_published),
  faqs: DEMO_FAQS.filter((f) => f.is_published),
};

const SiteContext = createContext<SiteContextValue>(staticValue);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  return <SiteContext.Provider value={staticValue}>{children}</SiteContext.Provider>;
}

export function useSite(): SiteContextValue {
  return useContext(SiteContext);
}
