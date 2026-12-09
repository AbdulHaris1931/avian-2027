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
            The Department of Management Studies, Annai Vailankanni Arts and Science College, Thanjavur collects only the minimum participant data required to administer <strong className="text-ivory">AVIAN 2027</strong> registrations, issue Digital Event Passes, verify attendance, and generate official certificates.
          </p>
          <p>
            Participant records (email addresses, mobile numbers, payment proofs) are strictly protected by Row Level Security and are never publicly listed or sold to third parties. Public QR pass verification displays only authenticity status, Registration ID, participant name, institution, and registered events.
          </p>
          <p>
            Participants may request corrections or data removal after the conclusion of AVIAN 2027 by contacting the organizing committee.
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
            By registering for AVIAN 2027, participants confirm that all personal and institutional information submitted is accurate and agree to abide by the official Royal Code and competition rules.
          </p>
          <p>
            Manual payment submissions remain in <em>Pending Verification</em> until confirmed by authorized faculty coordinators. Online payments are confirmed solely upon verified payment gateway confirmation.
          </p>
          <p>
            The organizing committee reserves the right to verify College ID cards at check-in and to disqualify entries violating eligibility or academic integrity standards.
          </p>
        </div>
      </div>
    </div>
  );
}
