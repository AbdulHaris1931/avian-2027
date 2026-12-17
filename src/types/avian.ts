export type ParticipationType = 'individual' | 'team';

export interface SiteConfig {
  event_name: string;
  theme: string;
  primary_tagline: string;
  secondary_tagline: string;
  event_date: string | null; // ISO date string when confirmed; null => Coming Soon
  registration_deadline: string | null;
  registration_form_url: string; // Official Google Form URL
  venue_name: string;
  venue_address: string;
  registration_open: boolean;
  brochure_url: string | null;
  contact_email: string | null;
  contact_phone: string | null;
  map_url: string;
  prizes_confirmed: boolean;
  prizes_summary: string;
  prizes_list: Array<{
    title: string;
    subtitle: string;
    detail: string;
  }>;
}

export interface CompetitionEvent {
  id: string;
  slug: string;
  roman_index: string;
  title: string;
  subtitle: string;
  tagline?: string;
  category: string;
  short_description: string;
  full_description: string;
  artwork_url: string | null;
  accent_motif: 'crown' | 'shield' | 'flame' | 'compass' | 'scale' | 'coins' | 'sparkles' | 'aperture';
  participation_type: ParticipationType;
  min_team_size: number;
  max_team_size: number;
  team_limit_label?: string;
  duration?: string;
  sub_events?: Array<{
    title: string;
    category: string;
    limit: string;
  }>;
  eligibility: string;
  fee_inr: number;
  max_capacity: number;
  registered_count: number;
  schedule_slot: string | null;
  venue_hall: string | null;
  rules: string[];
  rounds: string[];
  judging_criteria: string[];
  requirements: string[];
  registration_open: boolean;
  is_archived: boolean;
  is_demo: boolean;
  sort_order: number;
}

export interface ScheduleItem {
  id: string;
  title: string;
  description: string;
  start_time: string;
  end_time: string | null;
  venue_hall: string | null;
  phase: 'check_in' | 'ceremony' | 'prelims' | 'break' | 'finals' | 'valedictory' | 'general';
  is_confirmed: boolean;
  sort_order: number;
}

export interface CoordinatorMember {
  id: string;
  group_type: 'management' | 'principal' | 'hod' | 'faculty' | 'student' | 'event';
  full_name: string;
  designation: string;
  department?: string;
  event_id?: string | null;
  phone?: string | null;
  email?: string | null;
  photo_url?: string | null;
  sort_order: number;
  is_active: boolean;
}

export interface EventResult {
  id: string;
  event_id: string;
  event_title?: string;
  position: 'winner' | 'first_runner_up' | 'second_runner_up' | 'special_mention';
  position_rank: number;
  winner_name: string;
  team_name?: string | null;
  college_name: string;
  is_published: boolean;
  published_at?: string | null;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
  sort_order: number;
  is_published: boolean;
}
