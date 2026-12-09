import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import { DEFAULT_SITE_CONFIG } from '@/config/site';
import {
  DEMO_ANNOUNCEMENTS,
  DEMO_AUDIT_LOGS,
  DEMO_CERTIFICATES,
  DEMO_COORDINATORS,
  DEMO_EVENTS,
  DEMO_FAQS,
  DEMO_REGISTRATIONS,
  DEMO_RESULTS,
  DEMO_SCHEDULES,
} from '@/config/demoData';
import type {
  AnnouncementItem,
  AuditLogEntry,
  CertificateRecord,
  CompetitionEvent,
  CoordinatorMember,
  DashboardStats,
  EventResult,
  FaqItem,
  PassVerificationResponse,
  PaymentStatus,
  RegistrationPayload,
  RegistrationRecord,
  RegistrationStatus,
  ScheduleItem,
  SiteConfig,
} from '@/types/avian';

const STORAGE_KEY = 'avian27_demo_store_v1';

interface DemoStore {
  config: SiteConfig;
  events: CompetitionEvent[];
  schedules: ScheduleItem[];
  coordinators: CoordinatorMember[];
  results: EventResult[];
  faqs: FaqItem[];
  announcements: AnnouncementItem[];
  registrations: RegistrationRecord[];
  certificates: CertificateRecord[];
  auditLogs: AuditLogEntry[];
  nextSeq: number;
}

function getInitialStore(): DemoStore {
  return {
    config: DEFAULT_SITE_CONFIG,
    events: DEMO_EVENTS,
    schedules: DEMO_SCHEDULES,
    coordinators: DEMO_COORDINATORS,
    results: DEMO_RESULTS,
    faqs: DEMO_FAQS,
    announcements: DEMO_ANNOUNCEMENTS,
    registrations: DEMO_REGISTRATIONS,
    certificates: DEMO_CERTIFICATES,
    auditLogs: DEMO_AUDIT_LOGS,
    nextSeq: 2,
  };
}

function readStore(): DemoStore {
  if (typeof window === 'undefined') return getInitialStore();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = getInitialStore();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    return { ...getInitialStore(), ...JSON.parse(raw) };
  } catch {
    return getInitialStore();
  }
}

function writeStore(store: DemoStore): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

function appendAudit(store: DemoStore, actor_role: string, action: string, entity_type: string, entity_id: string, details: string) {
  store.auditLogs.unshift({
    id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    actor_role,
    action,
    entity_type,
    entity_id,
    details,
    created_at: new Date().toISOString(),
  });
}

function generateSecureToken(): string {
  const arr = new Uint8Array(18);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(arr);
  } else {
    for (let i = 0; i < arr.length; i++) arr[i] = Math.floor(Math.random() * 256);
  }
  return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
}

export const avianService = {
  isLiveBackend(): boolean {
    return isSupabaseConfigured && supabase !== null;
  },

  // ---------------- SITE CONFIG ----------------
  async getSiteConfig(): Promise<SiteConfig> {
    if (supabase) {
      const { data, error } = await supabase
        .from('site_settings')
        .select('value')
        .eq('key', 'event_config')
        .maybeSingle();
      if (!error && data?.value) {
        return { ...DEFAULT_SITE_CONFIG, ...(data.value as Partial<SiteConfig>) };
      }
    }
    return readStore().config;
  },

  async updateSiteConfig(patch: Partial<SiteConfig>, actorRole = 'super_admin'): Promise<SiteConfig> {
    const current = await this.getSiteConfig();
    const updated: SiteConfig = { ...current, ...patch };
    if (supabase) {
      const { error } = await supabase
        .from('site_settings')
        .upsert({ key: 'event_config', value: updated, updated_at: new Date().toISOString() });
      if (error) throw new Error(error.message);
      return updated;
    }
    const store = readStore();
    store.config = updated;
    appendAudit(store, actorRole, 'update_site_config', 'site_settings', 'event_config', 'Updated global event configuration.');
    writeStore(store);
    return updated;
  },

  // ---------------- EVENTS ----------------
  async getEvents(includeArchived = false): Promise<CompetitionEvent[]> {
    if (supabase) {
      let query = supabase.from('events').select('*').order('sort_order', { ascending: true });
      if (!includeArchived) query = query.eq('is_archived', false);
      const { data, error } = await query;
      if (!error && data) return data as CompetitionEvent[];
    }
    const events = readStore().events;
    return includeArchived ? events : events.filter((e) => !e.is_archived);
  },

  async getEventBySlug(slug: string): Promise<CompetitionEvent | null> {
    const events = await this.getEvents(true);
    return events.find((e) => e.slug === slug) ?? null;
  },

  async saveEvent(event: Partial<CompetitionEvent> & { title: string; subtitle: string; category: string }): Promise<CompetitionEvent> {
    if (supabase) {
      const { data, error } = await supabase.from('events').upsert(event).select().single();
      if (error) throw new Error(error.message);
      return data as CompetitionEvent;
    }
    const store = readStore();
    if (event.id) {
      const idx = store.events.findIndex((e) => e.id === event.id);
      if (idx >= 0) {
        store.events[idx] = { ...store.events[idx], ...event, is_demo: false };
        appendAudit(store, 'super_admin', 'event_updated', 'event', event.id, `Updated event ${event.title}`);
        writeStore(store);
        return store.events[idx];
      }
    }
    const slug =
      event.slug ||
      `${event.title}-${event.subtitle}`
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    const created: CompetitionEvent = {
      id: `evt-${Date.now()}`,
      slug,
      roman_index: event.roman_index || String(store.events.length + 1),
      title: event.title,
      subtitle: event.subtitle,
      category: event.category,
      short_description: event.short_description || '',
      full_description: event.full_description || event.short_description || '',
      artwork_url: event.artwork_url ?? null,
      accent_motif: event.accent_motif || 'crown',
      participation_type: event.participation_type || 'individual',
      min_team_size: event.min_team_size ?? 1,
      max_team_size: event.max_team_size ?? 1,
      eligibility: event.eligibility || 'UG & PG Students',
      fee_inr: event.fee_inr ?? 0,
      max_capacity: event.max_capacity ?? 50,
      registered_count: event.registered_count ?? 0,
      schedule_slot: event.schedule_slot ?? null,
      venue_hall: event.venue_hall ?? 'To Be Announced',
      rules: event.rules ?? [],
      rounds: event.rounds ?? [],
      judging_criteria: event.judging_criteria ?? [],
      requirements: event.requirements ?? [],
      registration_open: event.registration_open ?? true,
      is_archived: event.is_archived ?? false,
      is_demo: false,
      sort_order: event.sort_order ?? store.events.length + 1,
    };
    store.events.push(created);
    appendAudit(store, 'super_admin', 'event_created', 'event', created.id, `Created event ${created.title}`);
    writeStore(store);
    return created;
  },

  // ---------------- SCHEDULES, COORDINATORS, FAQS, RESULTS, ANNOUNCEMENTS ----------------
  async getSchedules(): Promise<ScheduleItem[]> {
    if (supabase) {
      const { data, error } = await supabase.from('schedules').select('*').order('sort_order', { ascending: true });
      if (!error && data) return data as ScheduleItem[];
    }
    return readStore().schedules;
  },

  async saveSchedule(item: Partial<ScheduleItem> & { title: string }): Promise<ScheduleItem> {
    if (supabase) {
      const { data, error } = await supabase.from('schedules').upsert(item).select().single();
      if (error) throw new Error(error.message);
      return data as ScheduleItem;
    }
    const store = readStore();
    if (item.id) {
      const idx = store.schedules.findIndex((s) => s.id === item.id);
      if (idx >= 0) {
        store.schedules[idx] = { ...store.schedules[idx], ...item };
        writeStore(store);
        return store.schedules[idx];
      }
    }
    const created: ScheduleItem = {
      id: `sch-${Date.now()}`,
      title: item.title,
      description: item.description || '',
      start_time: item.start_time || 'TBA',
      end_time: item.end_time ?? null,
      venue_hall: item.venue_hall ?? 'To Be Announced',
      phase: item.phase || 'general',
      is_confirmed: item.is_confirmed ?? false,
      sort_order: item.sort_order ?? store.schedules.length + 1,
    };
    store.schedules.push(created);
    writeStore(store);
    return created;
  },

  async getCoordinators(): Promise<CoordinatorMember[]> {
    if (supabase) {
      const { data, error } = await supabase.from('coordinators').select('*').eq('is_active', true).order('sort_order');
      if (!error && data) return data as CoordinatorMember[];
    }
    return readStore().coordinators.filter((c) => c.is_active);
  },

  async saveCoordinator(member: Partial<CoordinatorMember> & { full_name: string; designation: string; group_type: CoordinatorMember['group_type'] }): Promise<CoordinatorMember> {
    if (supabase) {
      const { data, error } = await supabase.from('coordinators').upsert(member).select().single();
      if (error) throw new Error(error.message);
      return data as CoordinatorMember;
    }
    const store = readStore();
    const created: CoordinatorMember = {
      id: member.id || `coord-${Date.now()}`,
      group_type: member.group_type,
      full_name: member.full_name,
      designation: member.designation,
      department: member.department,
      event_id: member.event_id ?? null,
      phone: member.phone ?? null,
      email: member.email ?? null,
      photo_url: member.photo_url ?? null,
      sort_order: member.sort_order ?? store.coordinators.length + 1,
      is_active: member.is_active ?? true,
    };
    const idx = store.coordinators.findIndex((c) => c.id === created.id);
    if (idx >= 0) store.coordinators[idx] = created;
    else store.coordinators.push(created);
    writeStore(store);
    return created;
  },

  async getFaqs(): Promise<FaqItem[]> {
    if (supabase) {
      const { data, error } = await supabase.from('faqs').select('*').eq('is_published', true).order('sort_order');
      if (!error && data) return data as FaqItem[];
    }
    return readStore().faqs.filter((f) => f.is_published);
  },

  async saveFaq(faq: Partial<FaqItem> & { question: string; answer: string }): Promise<FaqItem> {
    if (supabase) {
      const { data, error } = await supabase.from('faqs').upsert(faq).select().single();
      if (error) throw new Error(error.message);
      return data as FaqItem;
    }
    const store = readStore();
    const created: FaqItem = {
      id: faq.id || `faq-${Date.now()}`,
      category: faq.category || 'General',
      question: faq.question,
      answer: faq.answer,
      sort_order: faq.sort_order ?? store.faqs.length + 1,
      is_published: faq.is_published ?? true,
    };
    const idx = store.faqs.findIndex((f) => f.id === created.id);
    if (idx >= 0) store.faqs[idx] = created;
    else store.faqs.push(created);
    writeStore(store);
    return created;
  },

  async getResults(publishedOnly = true): Promise<EventResult[]> {
    if (supabase) {
      let q = supabase.from('results').select('*, events(title)').order('position_rank');
      if (publishedOnly) q = q.eq('is_published', true);
      const { data, error } = await q;
      if (!error && data) {
        return data.map((row: Record<string, unknown>) => ({
          ...(row as unknown as EventResult),
          event_title: (row.events as { title?: string } | null)?.title,
        }));
      }
    }
    const store = readStore();
    const list = publishedOnly ? store.results.filter((r) => r.is_published) : store.results;
    return list.map((r) => ({
      ...r,
      event_title: r.event_title || store.events.find((e) => e.id === r.event_id)?.title,
    }));
  },

  async publishResult(entry: Omit<EventResult, 'id'>): Promise<EventResult> {
    if (supabase) {
      const { data, error } = await supabase.from('results').upsert(entry).select().single();
      if (error) throw new Error(error.message);
      return data as EventResult;
    }
    const store = readStore();
    const eventTitle = store.events.find((e) => e.id === entry.event_id)?.title || 'Competition';
    const created: EventResult = {
      ...entry,
      id: `res-${Date.now()}`,
      event_title: eventTitle,
      published_at: entry.is_published ? new Date().toISOString() : null,
    };
    const idx = store.results.findIndex((r) => r.event_id === entry.event_id && r.position === entry.position);
    if (idx >= 0) store.results[idx] = created;
    else store.results.push(created);
    appendAudit(store, 'super_admin', 'result_saved', 'result', created.id, `${eventTitle} — ${entry.position}: ${entry.winner_name}`);
    writeStore(store);
    return created;
  },

  async getAnnouncements(publishedOnly = true): Promise<AnnouncementItem[]> {
    if (supabase) {
      let q = supabase.from('announcements').select('*').order('created_at', { ascending: false });
      if (publishedOnly) q = q.eq('is_published', true);
      const { data, error } = await q;
      if (!error && data) return data as AnnouncementItem[];
    }
    const list = readStore().announcements;
    return publishedOnly ? list.filter((a) => a.is_published) : list;
  },

  async createAnnouncement(item: Pick<AnnouncementItem, 'title' | 'body' | 'audience' | 'priority'>): Promise<AnnouncementItem> {
    if (supabase) {
      const { data, error } = await supabase.from('announcements').insert(item).select().single();
      if (error) throw new Error(error.message);
      return data as AnnouncementItem;
    }
    const store = readStore();
    const created: AnnouncementItem = {
      id: `ann-${Date.now()}`,
      ...item,
      is_published: true,
      created_at: new Date().toISOString(),
    };
    store.announcements.unshift(created);
    appendAudit(store, 'super_admin', 'announcement_published', 'announcement', created.id, item.title);
    writeStore(store);
    return created;
  },

  // ---------------- REGISTRATION (ATOMIC FLOW) ----------------
  async registerParticipant(payload: RegistrationPayload): Promise<RegistrationRecord> {
    if (payload.website && payload.website.trim().length > 0) {
      throw new Error('Submission blocked by spam protection.');
    }

    if (supabase) {
      const { data, error } = await supabase.functions.invoke('register-participant', { body: payload });
      if (error) throw new Error(error.message || 'Registration failed on server.');
      if (data?.error) throw new Error(data.error);
      const reg = data.data;
      const events = await this.getEvents();
      const selectedTitles = events
        .filter((e) => payload.event_ids.includes(e.id))
        .map((e) => `${e.title} — ${e.subtitle}`);
      return {
        id: reg.registration_id,
        registration_code: reg.registration_code,
        verification_token: reg.verification_token,
        participant_name: payload.full_name,
        email: payload.email,
        phone: payload.phone,
        college_name: payload.college_name,
        department: payload.department,
        degree: payload.degree,
        year_of_study: payload.year_of_study,
        event_ids: payload.event_ids,
        event_titles: selectedTitles,
        teams: payload.teams,
        status: reg.status,
        payment_mode: payload.payment_mode,
        payment_status: reg.payment_status,
        total_fee_inr: reg.total_fee_inr,
        transaction_reference: payload.transaction_reference ?? null,
        proof_file_name: payload.proof_file_name ?? null,
        checked_in: false,
        is_demo: false,
        created_at: new Date().toISOString(),
      };
    }

    // Isolated Demo Preview Store with full validation parity
    const store = readStore();
    if (!store.config.registration_open) {
      throw new Error('Registration is currently closed by the organizers.');
    }
    if (store.config.registration_deadline && new Date() > new Date(store.config.registration_deadline)) {
      throw new Error('The registration deadline has passed.');
    }
    if (payload.event_ids.length === 0) {
      throw new Error('Select at least one competition.');
    }
    if (payload.event_ids.length > store.config.max_events_per_participant) {
      throw new Error(`You can register for at most ${store.config.max_events_per_participant} competitions.`);
    }

    const normalizedEmail = payload.email.trim().toLowerCase();
    const existingForEmail = store.registrations.filter(
      (r) => r.email.toLowerCase() === normalizedEmail && r.status !== 'cancelled' && r.status !== 'rejected'
    );
    const alreadyRegisteredEventIds = new Set(existingForEmail.flatMap((r) => r.event_ids));

    const selectedEvents: CompetitionEvent[] = [];
    const usedSlots = new Set<string>();
    let totalFee = 0;

    for (const eid of payload.event_ids) {
      const evt = store.events.find((e) => e.id === eid && !e.is_archived);
      if (!evt) throw new Error('One of the selected competitions is unavailable.');
      if (!evt.registration_open) throw new Error(`Registration is closed for ${evt.title}.`);
      if (evt.registered_count >= evt.max_capacity) throw new Error(`${evt.title} has reached full capacity.`);
      if (alreadyRegisteredEventIds.has(eid)) {
        throw new Error(`This email is already registered for ${evt.title}. Duplicate registration prevented.`);
      }
      if (evt.schedule_slot && usedSlots.has(evt.schedule_slot)) {
        throw new Error(`Schedule conflict detected: ${evt.title} overlaps with another selected competition (${evt.schedule_slot}).`);
      }
      if (evt.schedule_slot) usedSlots.add(evt.schedule_slot);
      selectedEvents.push(evt);
      totalFee += evt.fee_inr;
    }

    // Enforce team sizes for team events
    for (const evt of selectedEvents) {
      if (evt.participation_type === 'team') {
        const team = payload.teams.find((t) => t.event_id === evt.id);
        if (!team || !team.team_name.trim()) {
          throw new Error(`Team name and details are required for ${evt.title}.`);
        }
        if (team.members.length < evt.min_team_size || team.members.length > evt.max_team_size) {
          throw new Error(`${evt.title} requires between ${evt.min_team_size} and ${evt.max_team_size} team members.`);
        }
      }
    }

    // Status determination: never auto-confirm unpaid or manual-proof registrations
    let status: RegistrationStatus = 'confirmed';
    let paymentStatus: PaymentStatus = 'not_required';
    if (totalFee > 0 && payload.payment_mode === 'manual_verification') {
      if (!payload.transaction_reference?.trim()) {
        throw new Error('Transaction reference / UTR number is required for manual verification.');
      }
      status = 'pending_verification';
      paymentStatus = 'pending_verification';
    } else if (totalFee > 0 && payload.payment_mode === 'online_razorpay') {
      status = 'pending';
      paymentStatus = 'pending';
    }

    const regCode = `AV27-${String(store.nextSeq).padStart(6, '0')}`;
    store.nextSeq += 1;

    const record: RegistrationRecord = {
      id: `reg-${Date.now()}`,
      registration_code: regCode,
      verification_token: generateSecureToken(),
      participant_name: payload.full_name.trim(),
      email: payload.email.trim(),
      phone: payload.phone.trim(),
      college_name: payload.college_name.trim(),
      department: payload.department.trim(),
      degree: payload.degree.trim(),
      year_of_study: payload.year_of_study.trim(),
      event_ids: selectedEvents.map((e) => e.id),
      event_titles: selectedEvents.map((e) => `${e.title} — ${e.subtitle}`),
      teams: payload.teams,
      status,
      payment_mode: payload.payment_mode,
      payment_status: paymentStatus,
      total_fee_inr: totalFee,
      transaction_reference: payload.transaction_reference?.trim() || null,
      proof_file_name: payload.proof_file_name || null,
      checked_in: false,
      is_demo: true,
      created_at: new Date().toISOString(),
    };

    // Increment counters
    for (const evt of selectedEvents) {
      evt.registered_count += 1;
    }
    store.registrations.unshift(record);
    appendAudit(store, 'participant', 'registration_created', 'registration', record.id, `${regCode} registered for ${selectedEvents.length} event(s).`);
    writeStore(store);
    return record;
  },

  // ---------------- REGISTRATIONS QUERY & MANAGEMENT ----------------
  async getRegistrations(): Promise<RegistrationRecord[]> {
    if (supabase) {
      const { data, error } = await supabase
        .from('registrations')
        .select(
          `
          id, registration_code, verification_token, status, payment_mode, payment_status,
          total_fee_inr, correction_request, is_demo, created_at,
          participants (full_name, email, phone, college_name, department, degree, year_of_study),
          event_registrations (event_id, events (title, subtitle)),
          teams (event_id, team_name, leader_name, leader_email, leader_phone, college_name, events (title, subtitle), team_members (member_name, member_email, member_phone, college_name, department, is_leader)),
          payments (transaction_reference, proof_storage_path),
          attendance (checked_in_at)
        `
        )
        .order('created_at', { ascending: false });

      if (error) throw new Error(error.message);
      return (data ?? []).map((row: Record<string, unknown>) => {
        const p = (row.participants as Record<string, string> | null) ?? {};
        const ers = (row.event_registrations as Array<{ event_id: string; events?: { title?: string; subtitle?: string } | null }> | null) ?? [];
        const teamsRaw = (row.teams as Array<Record<string, unknown>> | null) ?? [];
        const paymentsRaw = (row.payments as Array<{ transaction_reference?: string; proof_storage_path?: string }> | null) ?? [];
        const attRaw = (row.attendance as Array<{ checked_in_at?: string }> | null) ?? [];
        return {
          id: String(row.id),
          registration_code: String(row.registration_code),
          verification_token: String(row.verification_token),
          participant_name: p.full_name || '',
          email: p.email || '',
          phone: p.phone || '',
          college_name: p.college_name || '',
          department: p.department || '',
          degree: p.degree || '',
          year_of_study: p.year_of_study || '',
          event_ids: ers.map((er) => er.event_id),
          event_titles: ers.map((er) => (er.events ? `${er.events.title} — ${er.events.subtitle}` : er.event_id)),
          teams: teamsRaw.map((t) => ({
            event_id: String(t.event_id),
            event_title: (t.events as { title?: string; subtitle?: string } | null)
              ? `${(t.events as { title?: string }).title} — ${(t.events as { subtitle?: string }).subtitle}`
              : undefined,
            team_name: String(t.team_name || ''),
            leader_name: String(t.leader_name || ''),
            leader_email: String(t.leader_email || ''),
            leader_phone: String(t.leader_phone || ''),
            college_name: String(t.college_name || ''),
            members: ((t.team_members as Array<Record<string, unknown>> | null) ?? []).map((m) => ({
              member_name: String(m.member_name || ''),
              member_email: m.member_email ? String(m.member_email) : undefined,
              member_phone: String(m.member_phone || ''),
              college_name: m.college_name ? String(m.college_name) : undefined,
              department: m.department ? String(m.department) : undefined,
              is_leader: Boolean(m.is_leader),
            })),
          })),
          status: row.status as RegistrationStatus,
          payment_mode: row.payment_mode as RegistrationRecord['payment_mode'],
          payment_status: row.payment_status as PaymentStatus,
          total_fee_inr: Number(row.total_fee_inr ?? 0),
          transaction_reference: paymentsRaw[0]?.transaction_reference ?? null,
          proof_file_name: paymentsRaw[0]?.proof_storage_path ?? null,
          checked_in: attRaw.length > 0,
          checked_in_at: attRaw[0]?.checked_in_at ?? null,
          correction_request: row.correction_request ? String(row.correction_request) : null,
          is_demo: Boolean(row.is_demo),
          created_at: String(row.created_at),
        };
      });
    }
    return readStore().registrations;
  },

  async getRegistrationByCodeOrEmail(query: string): Promise<RegistrationRecord | null> {
    const q = query.trim().toLowerCase();
    const list = await this.getRegistrations();
    return (
      list.find(
        (r) =>
          r.registration_code.toLowerCase() === q ||
          r.email.toLowerCase() === q ||
          r.verification_token.toLowerCase() === q
      ) ?? null
    );
  },

  async updateRegistrationStatus(
    id: string,
    status: RegistrationStatus,
    paymentStatus?: PaymentStatus,
    actorRole = 'faculty_coordinator'
  ): Promise<RegistrationRecord> {
    if (supabase) {
      const updatePatch: Record<string, unknown> = { status };
      if (paymentStatus) updatePatch.payment_status = paymentStatus;
      const { error } = await supabase.from('registrations').update(updatePatch).eq('id', id);
      if (error) throw new Error(error.message);
      await supabase.from('event_registrations').update({ status }).eq('registration_id', id);
      if (paymentStatus) {
        await supabase.from('payments').update({ status: paymentStatus }).eq('registration_id', id);
      }
      const list = await this.getRegistrations();
      const found = list.find((r) => r.id === id);
      if (!found) throw new Error('Registration updated, but could not be reloaded.');
      return found;
    }
    const store = readStore();
    const reg = store.registrations.find((r) => r.id === id);
    if (!reg) throw new Error('Registration not found.');
    reg.status = status;
    if (paymentStatus) reg.payment_status = paymentStatus;
    appendAudit(store, actorRole, 'registration_status_updated', 'registration', id, `${reg.registration_code} -> ${status}`);
    writeStore(store);
    return reg;
  },

  async requestCorrection(id: string, note: string): Promise<RegistrationRecord> {
    if (supabase) {
      const { error } = await supabase
        .from('registrations')
        .update({ correction_request: note })
        .eq('id', id);
      if (error) throw new Error(error.message);
      const list = await this.getRegistrations();
      const found = list.find((r) => r.id === id);
      if (!found) throw new Error('Correction submitted.');
      return found;
    }
    const store = readStore();
    const reg = store.registrations.find((r) => r.id === id);
    if (!reg) throw new Error('Registration not found.');
    reg.correction_request = note;
    appendAudit(store, 'participant', 'correction_requested', 'registration', id, note);
    writeStore(store);
    return reg;
  },

  // ---------------- VERIFICATION & ATTENDANCE ----------------
  async verifyPass(tokenOrCode: string, markCheckIn = false, method: 'qr_scan' | 'manual_id' = 'qr_scan'): Promise<PassVerificationResponse> {
    const cleaned = tokenOrCode.trim();
    // Extract token if full URL was scanned
    const token = cleaned.includes('/verify/') ? cleaned.split('/verify/').pop()!.split(/[?#]/)[0] : cleaned;

    if (supabase) {
      const { data, error } = await supabase.functions.invoke('verify-pass', {
        body: { token, mark_checkin: markCheckIn, method },
      });
      if (!error && data) return data as PassVerificationResponse;
    }

    const store = readStore();
    const reg = store.registrations.find(
      (r) => r.verification_token === token || r.registration_code.toUpperCase() === token.toUpperCase()
    );
    if (!reg) {
      return { valid: false, message: 'Invalid pass — no matching AVIAN 2027 registration found.' };
    }

    const eventDetails = reg.event_ids
      .map((eid) => store.events.find((e) => e.id === eid))
      .filter((e): e is CompetitionEvent => Boolean(e))
      .map((e) => ({ title: e.title, category: e.category }));

    if (markCheckIn) {
      if (reg.status !== 'confirmed') {
        return {
          valid: false,
          registration_code: reg.registration_code,
          participant_name: reg.participant_name,
          college_name: reg.college_name,
          status: reg.status,
          payment_status: reg.payment_status,
          checked_in: reg.checked_in,
          events: eventDetails,
          message: `Cannot check in: registration status is "${reg.status.replace('_', ' ')}".`,
        };
      }
      if (reg.checked_in) {
        return {
          valid: true,
          already_checked_in: true,
          registration_code: reg.registration_code,
          participant_name: reg.participant_name,
          college_name: reg.college_name,
          status: reg.status,
          payment_status: reg.payment_status,
          checked_in: true,
          events: eventDetails,
          message: `Duplicate check-in prevented — already checked in at ${reg.checked_in_at ? new Date(reg.checked_in_at).toLocaleTimeString('en-IN') : 'earlier'}.`,
        };
      }
      reg.checked_in = true;
      reg.checked_in_at = new Date().toISOString();
      appendAudit(store, 'volunteer', 'attendance_checked_in', 'registration', reg.id, `${reg.registration_code} checked in via ${method}`);
      writeStore(store);
      return {
        valid: true,
        registration_code: reg.registration_code,
        participant_name: reg.participant_name,
        college_name: reg.college_name,
        status: reg.status,
        payment_status: reg.payment_status,
        checked_in: true,
        events: eventDetails,
        message: 'Pass verified and check-in recorded successfully.',
      };
    }

    return {
      valid: true,
      registration_code: reg.registration_code,
      participant_name: reg.participant_name,
      college_name: reg.college_name,
      status: reg.status,
      payment_status: reg.payment_status,
      checked_in: reg.checked_in,
      events: eventDetails,
      message: reg.status === 'confirmed' ? 'Authentic AVIAN 2027 Digital Event Pass.' : `Pass recorded — current status: ${reg.status.replace('_', ' ')}.`,
    };
  },

  // ---------------- CERTIFICATES ----------------
  async getCertificates(registrationCode?: string): Promise<CertificateRecord[]> {
    if (supabase) {
      const { data, error } = await supabase
        .from('certificates')
        .select('id, certificate_code, registration_id, recipient_name, college_name, event_title, certificate_type, issued_at, is_revoked, registrations(registration_code)')
        .order('issued_at', { ascending: false });
      if (error) throw new Error(error.message);
      const mapped: CertificateRecord[] = (data ?? []).map((row: Record<string, unknown>) => ({
        id: String(row.id),
        certificate_code: String(row.certificate_code),
        registration_id: String(row.registration_id),
        registration_code: (row.registrations as { registration_code?: string } | null)?.registration_code || '',
        recipient_name: String(row.recipient_name),
        college_name: String(row.college_name),
        event_title: String(row.event_title || 'AVIAN 2027'),
        certificate_type: row.certificate_type as CertificateRecord['certificate_type'],
        issued_at: String(row.issued_at),
        is_revoked: Boolean(row.is_revoked),
      }));
      if (!registrationCode) return mapped;
      return mapped.filter((c) => c.registration_code.toLowerCase() === registrationCode.toLowerCase());
    }
    const certs = readStore().certificates;
    if (!registrationCode) return certs;
    return certs.filter((c) => c.registration_code.toLowerCase() === registrationCode.toLowerCase());
  },

  async issueCertificate(input: {
    registration_id: string;
    registration_code: string;
    recipient_name: string;
    college_name: string;
    event_title: string;
    certificate_type: CertificateRecord['certificate_type'];
  }): Promise<CertificateRecord> {
    if (supabase) {
      const { data: regRow, error: regErr } = await supabase
        .from('registrations')
        .select('participant_id')
        .eq('id', input.registration_id)
        .single();
      if (regErr || !regRow) throw new Error('Registration not found for certificate issuance.');

      const certificate_code = `AV27-CERT-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
      const { data, error } = await supabase
        .from('certificates')
        .insert({
          certificate_code,
          registration_id: input.registration_id,
          participant_id: regRow.participant_id,
          recipient_name: input.recipient_name,
          college_name: input.college_name,
          event_title: input.event_title,
          certificate_type: input.certificate_type,
        })
        .select()
        .single();
      if (error || !data) throw new Error(error?.message || 'Certificate issuance failed.');
      return {
        id: data.id,
        certificate_code: data.certificate_code,
        registration_id: data.registration_id,
        registration_code: input.registration_code,
        recipient_name: data.recipient_name,
        college_name: data.college_name,
        event_title: data.event_title || input.event_title,
        certificate_type: data.certificate_type,
        issued_at: data.issued_at,
        is_revoked: data.is_revoked,
      };
    }
    const store = readStore();
    const cert: CertificateRecord = {
      id: `cert-${Date.now()}`,
      certificate_code: `AV27-CERT-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
      ...input,
      issued_at: new Date().toISOString(),
      is_revoked: false,
    };
    store.certificates.unshift(cert);
    appendAudit(store, 'faculty_coordinator', 'certificate_issued', 'certificate', cert.id, `${cert.certificate_code} -> ${cert.recipient_name}`);
    writeStore(store);
    return cert;
  },

  // ---------------- ANALYTICS & AUDIT LOGS ----------------
  async getDashboardStats(): Promise<DashboardStats> {
    const [regs, events] = await Promise.all([this.getRegistrations(), this.getEvents(false)]);
    const colleges = new Map<string, number>();
    const daily = new Map<string, number>();

    let confirmed = 0;
    let pending = 0;
    let checkedIn = 0;
    let totalPayments = 0;
    let teamsCount = 0;

    for (const r of regs) {
      if (r.status === 'confirmed') confirmed++;
      if (r.status === 'pending' || r.status === 'pending_verification') pending++;
      if (r.checked_in) checkedIn++;
      if (r.payment_status === 'paid') totalPayments += r.total_fee_inr;
      teamsCount += r.teams.length;

      const cName = r.college_name.trim();
      colleges.set(cName, (colleges.get(cName) ?? 0) + 1);

      const dKey = r.created_at.slice(0, 10);
      daily.set(dKey, (daily.get(dKey) ?? 0) + 1);
    }

    return {
      total_participants: regs.length,
      total_registrations: regs.length,
      confirmed_registrations: confirmed,
      pending_registrations: pending,
      participating_colleges: colleges.size,
      individual_participants: regs.filter((r) => r.teams.length === 0).length,
      registered_teams: teamsCount,
      total_payments_inr: totalPayments,
      checked_in_participants: checkedIn,
      event_wise: events.map((e) => ({ name: e.title, count: e.registered_count, capacity: e.max_capacity })),
      college_wise: Array.from(colleges.entries())
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 8),
      daily_trend: Array.from(daily.entries())
        .map(([date, registrations]) => ({ date, registrations }))
        .sort((a, b) => a.date.localeCompare(b.date)),
    };
  },

  async getAuditLogs(): Promise<AuditLogEntry[]> {
    if (supabase) {
      const { data, error } = await supabase
        .from('audit_logs')
        .select('id, actor_role, action, entity_type, entity_id, details, created_at')
        .order('created_at', { ascending: false })
        .limit(50);
      if (error) throw new Error(error.message);
      return (data ?? []).map((row: Record<string, unknown>) => ({
        id: String(row.id),
        actor_role: String(row.actor_role || 'system'),
        action: String(row.action),
        entity_type: String(row.entity_type),
        entity_id: String(row.entity_id || ''),
        details: typeof row.details === 'string' ? row.details : JSON.stringify(row.details ?? {}),
        created_at: String(row.created_at),
      }));
    }
    return readStore().auditLogs;
  },
};
