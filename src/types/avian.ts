export type AppRole =
  | 'super_admin'
  | 'faculty_coordinator'
  | 'student_coordinator'
  | 'volunteer'
  | 'participant';

export type ParticipationType = 'individual' | 'team';

export type RegistrationStatus =
  | 'pending'
  | 'pending_verification'
  | 'confirmed'
  | 'rejected'
  | 'cancelled';

export type PaymentMode = 'free' | 'online_razorpay' | 'manual_verification';

export type PaymentStatus =
  | 'not_required'
  | 'pending'
  | 'pending_verification'
  | 'paid'
  | 'failed'
  | 'refunded'
  | 'rejected';

export interface SiteConfig {
  event_name: string;
  theme: string;
  primary_tagline: string;
  secondary_tagline: string;
  event_date: string | null; // ISO date string when confirmed; null => Coming Soon
  registration_deadline: string | null;
  venue_name: string;
  venue_address: string;
  registration_open: boolean;
  payment_mode: PaymentMode;
  max_events_per_participant: number;
  brochure_url: string | null;
  intro_video_url: string | null;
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
  upi_id?: string | null;
  bank_details?: string | null;
}

export interface CompetitionEvent {
  id: string;
  slug: string;
  roman_index: string;
  title: string;
  subtitle: string;
  category: string;
  short_description: string;
  full_description: string;
  artwork_url: string | null;
  accent_motif: 'crown' | 'shield' | 'flame' | 'compass' | 'scale' | 'coins' | 'sparkles' | 'aperture';
  participation_type: ParticipationType;
  min_team_size: number;
  max_team_size: number;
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
  registration_id?: string | null;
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

export interface AnnouncementItem {
  id: string;
  title: string;
  body: string;
  audience: 'all' | 'participants' | 'staff';
  priority: 'normal' | 'important' | 'urgent';
  is_published: boolean;
  created_at: string;
}

export interface TeamMemberInput {
  member_name: string;
  member_email?: string;
  member_phone: string;
  college_name?: string;
  department?: string;
  is_leader?: boolean;
}

export interface TeamSubmission {
  event_id: string;
  event_title?: string;
  team_name: string;
  leader_name: string;
  leader_email: string;
  leader_phone: string;
  college_name: string;
  members: TeamMemberInput[];
}

export interface RegistrationRecord {
  id: string;
  registration_code: string;
  verification_token: string;
  participant_name: string;
  email: string;
  phone: string;
  college_name: string;
  department: string;
  degree: string;
  year_of_study: string;
  event_ids: string[];
  event_titles: string[];
  teams: TeamSubmission[];
  status: RegistrationStatus;
  payment_mode: PaymentMode;
  payment_status: PaymentStatus;
  total_fee_inr: number;
  transaction_reference?: string | null;
  proof_file_name?: string | null;
  checked_in: boolean;
  checked_in_at?: string | null;
  correction_request?: string | null;
  is_demo: boolean;
  created_at: string;
}

export interface CertificateRecord {
  id: string;
  certificate_code: string;
  registration_id: string;
  registration_code: string;
  recipient_name: string;
  college_name: string;
  event_title: string;
  certificate_type: 'participation' | 'winner' | 'runner_up' | 'merit';
  issued_at: string;
  is_revoked: boolean;
}

export interface AuditLogEntry {
  id: string;
  actor_role: string;
  action: string;
  entity_type: string;
  entity_id: string;
  details: string;
  created_at: string;
}

export interface PassVerificationResponse {
  valid: boolean;
  registration_code?: string;
  participant_name?: string;
  college_name?: string;
  status?: RegistrationStatus;
  payment_status?: PaymentStatus;
  checked_in?: boolean;
  already_checked_in?: boolean;
  events?: Array<{ title: string; category: string }>;
  message?: string;
}

export interface DashboardStats {
  total_participants: number;
  total_registrations: number;
  confirmed_registrations: number;
  pending_registrations: number;
  participating_colleges: number;
  individual_participants: number;
  registered_teams: number;
  total_payments_inr: number;
  checked_in_participants: number;
  event_wise: Array<{ name: string; count: number; capacity: number }>;
  college_wise: Array<{ name: string; count: number }>;
  daily_trend: Array<{ date: string; registrations: number }>;
}

export interface RegistrationPayload {
  full_name: string;
  email: string;
  phone: string;
  college_name: string;
  department: string;
  degree: string;
  year_of_study: string;
  event_ids: string[];
  teams: TeamSubmission[];
  payment_mode: PaymentMode;
  transaction_reference?: string;
  proof_file_name?: string;
  consent_accepted: boolean;
  website?: string; // honeypot
}
