import type { SiteConfig } from '@/types/avian';

/**
 * Paste your official AVIAN 2K27 Google Form registration link below.
 * Every "Register Now" / "Claim Your Throne" button on the site uses this URL.
 */
export const GOOGLE_FORM_REGISTRATION_URL =
  'https://forms.gle/13xC8vRv96nNDjkF8';

/**
 * Printable hard-copy registration form DOCX (served from public/assets/).
 */
export const REGISTRATION_FORM_DOCX_URL =
  '/assets/AVIAN-2K27-Registration-Form.docx';

/**
 * Official Instagram page for live event updates & announcements.
 */
export const LIVE_UPDATES_INSTAGRAM_URL =
  'https://www.instagram.com/avascmbians?knvt=MXh5bzFyYzN2MTVmdg%3D%3D&utm_source=qr';
export const LIVE_UPDATES_HANDLE = '@avascmbians';

export const BRAND_ASSETS = {
  avianCrest: '/assets/avian-crest.webp',
  collegeLogo: '/assets/college-logo.webp',
} as const;

export const OFFICIAL_SOCIALS = {
  instagram: '@avasctnj',
  youtube: '@AVASC Official Tnj',
  twitter: '@avasctnj',
  facebook: '@avasctnj',
  email: 'avian2k27@gmail.com',
} as const;

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  event_name: 'AVIAN 2K27',
  theme: 'National Level Management Meet',
  primary_tagline: 'Master the Game, Not the Noise',
  secondary_tagline: 'Focus, Discipline & Succeed',
  event_date: '2027-02-03T09:00:00+05:30',
  registration_deadline: '2027-02-03T10:00:00+05:30',
  registration_form_url: GOOGLE_FORM_REGISTRATION_URL,
  venue_name: 'Annai Vailankanni Arts and Science College',
  venue_address: 'Bishop Sundaram Campus, Pudukkottai Road, Thanjavur — 613007',
  registration_open: true,
  brochure_url: '/assets/AVIAN-2K27-Rules-and-Regulations-1-6.pdf',
  contact_email: 'avian2k27@gmail.com',
  contact_phone: '7339589681 / 9952855525',
  map_url: 'https://maps.google.com/?q=Annai+Vailankanni+Arts+and+Science+College+Thanjavur+613007',
  prizes_confirmed: true,
  prizes_summary:
    'The Overall Champion College takes home the grand ₹10,000 Cash Prize, alongside prestigious championship trophies, event awards, and official participation certificates. Registration Fee: ₹150/- per participant (Spot Registration accepted with prior phone intimation; registration desk closes at 10:00 AM on February 3, 2027).',
  prizes_list: [
    {
      title: '₹10,000 Cash Prize',
      subtitle: 'Overall Winner (College)',
      detail: 'Awarded exclusively to the Overall Champion College based on cumulative performance across all 9 AVIAN 2K27 events.',
    },
    {
      title: 'Championship Trophies',
      subtitle: 'Overall & Event Honors',
      detail: 'Prestigious trophies and medals awarded to winners and runners-up at the Valedictory Ceremony.',
    },
    {
      title: 'Official Certificates',
      subtitle: 'National Level Recognition',
      detail: 'Every registered and participating delegate receives an official AVIAN 2K27 certificate.',
    },
  ],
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
    id: 'registration',
    title: 'Registration & Timings',
    items: [
      'Name of the participants for the events and the faculty who accompany the students should be registered via QR scanner in the Brochure.',
      'Spot registration will be accepted but the participants have to intimate through phone in advance.',
      'All participants should report to the registration desk before 9.00 A.M. Registration desk will be closed by 10.00 A.M.',
      'Registration fee Rs.150/- per participant.',
    ],
  },
  {
    id: 'eligibility',
    title: 'Eligibility & Participation',
    items: [
      'All UG and PG disciplines are allowed to participate.',
      'Participants should come with college ID or Bona-fide certificate.',
      'A participant can take part in only one event. Dual registration isn’t allowed.',
      'Any changes in the members of the team after registration will not be allowed.',
    ],
  },
  {
    id: 'conduct',
    title: 'Rules, Conduct & Decision',
    items: [
      'Team members are expected to follow the specific and general rules for smooth conduct of events.',
      'If any indiscipline moves & issues by any participant/team belonging to any college will end up with the disqualification of the entire team.',
      'Final decision will be decided by the judges.',
    ],
  },
  {
    id: 'hospitality',
    title: 'Certificates & Hospitality',
    items: [
      'Participation certificate will be provided to every participant.',
      'Refreshment & Lunch will be provided for the participants and the faculties who accompany the students.',
    ],
  },
] as const;
