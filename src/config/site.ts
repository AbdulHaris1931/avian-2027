import type { SiteConfig } from '@/types/avian';

export const BRAND_ASSETS = {
  avianCrest: '/assets/avian-crest.png',
  collegeLogo: '/assets/college-logo.png',
} as const;

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  event_name: 'AVIAN 2027',
  theme: 'The Crimson Serpent Kingdom',
  primary_tagline: 'Born to Lead. Destined to Rule.',
  secondary_tagline: 'Strategize. Compete. Conquer.',
  event_date: null, // Intentionally null until confirmed in Admin Settings
  registration_deadline: null,
  venue_name: 'Annai Vailankanni Arts and Science College',
  venue_address: 'Bishop Sundaram Campus, Pudukkottai Road, Thanjavur — 613007',
  registration_open: true,
  payment_mode: 'free',
  max_events_per_participant: 3,
  brochure_url: null,
  intro_video_url: null,
  contact_email: null,
  contact_phone: null,
  map_url: 'https://maps.google.com/?q=Annai+Vailankanni+Arts+and+Science+College+Thanjavur+613007',
  prizes_confirmed: false,
  prizes_summary:
    'Official championship trophies, overall rolling shield, merit honors, and verified certificates will be published here once confirmed by the organizing committee.',
  prizes_list: [
    {
      title: 'The Crimson Sovereign Shield',
      subtitle: 'Overall Championship Trophy',
      detail: 'Awarded to the institution demonstrating supreme strategic dominance across all arenas.',
    },
    {
      title: 'Crown of Distinction',
      subtitle: 'Competition Winners & Runners-Up',
      detail: 'Engraved ceremonial trophies and official merit honors for top performers in every event.',
    },
    {
      title: 'Royal Seal of Participation',
      subtitle: 'Verified Digital & Printed Certificates',
      detail: 'Every checked-in competitor receives a uniquely coded, verifiable AVIAN 2027 certificate.',
    },
  ],
  upi_id: null,
  bank_details: null,
};

export const PUBLIC_NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Events', to: '/events' },
  { label: 'Schedule', to: '/schedule' },
  { label: 'Rules', to: '/rules' },
  { label: 'Contact', to: '/contact' },
] as const;

export const GENERAL_RULES_SECTIONS = [
  {
    id: 'eligibility',
    title: 'Eligibility & Institutional Verification',
    items: [
      'Open to bonafide undergraduate and postgraduate students from recognized colleges and universities.',
      'Every participant must present a valid physical College ID Card at the check-in desk.',
      'Cross-college teams are not permitted unless explicitly authorized in a competition rulebook.',
    ],
  },
  {
    id: 'registration',
    title: 'Registration & Digital Event Pass',
    items: [
      'All participants must register online through the official AVIAN 2027 platform prior to the deadline.',
      'Each confirmed registration generates a unique Registration ID (e.g., AV27-000001) and a QR-verified Digital Event Pass.',
      'Participants may enroll in multiple competitions provided there are no schedule slot overlaps.',
    ],
  },
  {
    id: 'conduct',
    title: 'Code of Conduct & Dress Code',
    items: [
      'Formal business attire is strongly encouraged across management events and mandatory for The Crown and Talent Titan.',
      'Plagiarism, unfair means, or disruptive behavior will result in immediate disqualification.',
      'The verdict of the judging panel and organizing committee is final and binding across all rounds.',
    ],
  },
  {
    id: 'reporting',
    title: 'Reporting, Attendance & Certificates',
    items: [
      'Delegates must complete QR check-in at least 30 minutes before the inaugural ceremony.',
      'Digital and physical certificates are issued only to verified, checked-in participants.',
      'Organizers reserve the right to revise schedules or round formats in the interest of fair competition.',
    ],
  },
] as const;
