import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { OrnamentalDivider } from '@/components/cinematic/OrnamentalDivider';

export function PrivacyPage() {
  useDocumentMeta({ title: 'Privacy Policy' });
  return (
    <div className="bg-obsidian py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-6">
        <h1 className="font-display text-3xl sm:text-4xl text-gold-metallic text-center">
          Privacy Policy
        </h1>
        <OrnamentalDivider />
        <div className="bg-dark-marble border-engraved p-8 space-y-4 text-sm text-ivory-muted leading-relaxed">
          <p>
            The PG Department of Business Administration, Annai Vailankanni Arts and Science College, Thanjavur collects only the minimum participant and accompanying faculty data required to administer <strong className="text-ivory">AVIAN 2K27</strong> registrations, verify attendance, and issue official participation certificates.
          </p>
          <p>
            Participant records (email addresses, mobile numbers, payment proofs) are strictly protected by Row Level Security and are never publicly listed or sold to third parties. Public QR pass verification displays only authenticity status, Registration ID, participant name, institution, and registered events.
          </p>
          <p>
            Participants may request corrections or data removal after the conclusion of AVIAN 2K27 by contacting the organizing committee.
          </p>
        </div>
      </div>
    </div>
  );
}

export function TermsPage() {
  useDocumentMeta({ title: 'Terms & Conditions' });
  return (
    <div className="bg-obsidian py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-6">
        <h1 className="font-display text-3xl sm:text-4xl text-gold-metallic text-center">
          Terms & Conditions
        </h1>
        <OrnamentalDivider />
        <div className="bg-dark-marble border-engraved p-8 space-y-4 text-sm text-ivory-muted leading-relaxed">
          <p>
            By registering for AVIAN 2K27, participants confirm that all personal and institutional information submitted is accurate and agree to abide by the official General Instructions and Event-Wise Rules &amp; Regulations.
          </p>
          <p>
            A participant may take part in only one event (dual registration is strictly prohibited), and no changes in team members will be permitted after registration. Registration fee is ₹150/- per participant; spot registration is accepted only with prior phone intimation before the registration desk closes at 10:00 A.M.
          </p>
          <p>
            The organizing committee reserves the right to verify College ID cards or Bonafide certificates at check-in. Any indiscipline by a participant or team will result in disqualification of the entire team, and the judges&rsquo; decision will be final and binding.
          </p>
        </div>
      </div>
    </div>
  );
}
