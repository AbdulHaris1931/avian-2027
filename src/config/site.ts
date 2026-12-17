import type { SiteConfig } from '@/types/avian';

/**
 * Paste your official AVIAN 2K27 Google Form registration link below.
 * Every "Register Now" / "Claim Your Throne" button on the site uses this URL.
 */
export const GOOGLE_FORM_REGISTRATION_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLScz1OZ6c8iUvtMU_z2R2m1OYX817dVBCkQLKHYRxbpgclHrKg/viewform?usp=preview';

export const BRAND_ASSETS = {
  avianCrest: '/assets/avian-crest.png',
  collegeLogo: '/assets/college-logo.png',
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
  registration_deadline: '2027-02-03T09:00:00+05:30',
  registration_form_url: GOOGLE_FORM_REGISTRATION_URL,
  venue_name: 'Annai Vailankanni Arts and Science College',
  venue_address: 'Bishop Sundaram Campus, Pudukkottai Road, Thanjavur — 613007',
  registration_open: true,
  brochure_url: null,
  contact_email: 'avian2k27@gmail.com',
  contact_phone: '7339589681 / 9952855525',
  map_url: 'https://maps.google.com/?q=Annai+Vailankanni+Arts+and+Science+College+Thanjavur+613007',
  prizes_confirmed: true,
  prizes_summary:
    'The Overall Champion College takes home the grand ₹10,000 Cash Prize, alongside prestigious championship trophies, event awards, and official certificates. Registration Fee: ₹150 per student (Spot Registration available on February 3, 2027).',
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
    id: 'eligibility',
    title: 'Eligibility & Institutional Verification',
    items: [
      'Open to bonafide undergraduate and postgraduate students from recognized colleges and universities.',
      'Every participant must present a valid physical College ID Card at the registration desk.',
      'Cross-college teams are not permitted unless explicitly authorized in a competition rulebook.',
    ],
  },
  {
    id: 'registration',
    title: 'Registration Fee & Spot Registration',
    items: [
      'Registration Fee is ₹150 per student.',
      'Participants can register online through the official AVIAN 2K27 Google Form or via Spot Registration on February 3, 2027 at 09:00 AM.',
      'Ensure participant names, college details, and event selections are entered accurately for certificates.',
    ],
  },
  {
    id: 'conduct',
    title: 'Code of Conduct & Dress Code',
    items: [
      'Formal business attire is strongly encouraged across management events and mandatory for MINDX and ELITE.',
      'Plagiarism, unfair means, or disruptive behavior will result in immediate disqualification.',
      'The verdict of the judging panel and organizing committee is final and binding across all rounds.',
    ],
  },
  {
    id: 'reporting',
    title: 'Reporting, Attendance & Certificates',
    items: [
      'Delegates must report at the campus reception desk by 09:00 AM on Wednesday, February 3, 2027.',
      'Certificates are issued to verified participants who attend and compete in their registered events.',
      'Organizers reserve the right to revise schedules or round formats in the interest of fair competition.',
    ],
  },
] as const;
