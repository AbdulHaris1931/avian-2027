import { useEffect, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { avianService } from '@/services/avianService';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { DigitalEventPass } from '@/components/pass/DigitalEventPass';
import type { RegistrationRecord } from '@/types/avian';

export function RegistrationSuccessPage() {
  const { config } = useSite();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [registration, setRegistration] = useState<RegistrationRecord | null>(
    (location.state as { registration?: RegistrationRecord } | null)?.registration ?? null
  );

  useDocumentMeta({
    title: 'Registration Confirmed — Digital Event Pass',
    noIndex: true,
  });

  useEffect(() => {
    if (registration) return;
    const code = searchParams.get('code');
    if (code) {
      avianService.getRegistrationByCodeOrEmail(code).then((found) => {
        if (found) setRegistration(found);
      });
      return;
    }
    try {
      const saved = window.sessionStorage.getItem('avian27_last_registration');
      if (saved) setRegistration(JSON.parse(saved) as RegistrationRecord);
    } catch {
      // ignore
    }
  }, [registration, searchParams]);

  if (!registration) {
    return (
      <div className="bg-obsidian py-24 px-4 text-center space-y-4">
        <h1 className="font-heading text-2xl text-champagne">Pass Not Found</h1>
        <p className="text-sm text-ivory-muted">
          Log in to the Participant Portal using your registered email or Registration ID to retrieve your Digital Event Pass.
        </p>
        <Link
          to="/participant/login"
          className="inline-flex items-center gap-2 bg-gold-metallic px-6 py-3 font-heading text-xs font-bold tracking-[0.18em] text-obsidian uppercase"
        >
          Open Participant Portal
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-obsidian py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-8">
        <div className="text-center space-y-3 no-print">
          <CheckCircle2 className="mx-auto h-12 w-12 text-gold" />
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-gold-metallic">
            Registration Recorded
          </h1>
          <p className="text-sm text-ivory-muted">
            Welcome to AVIAN 2027, <strong className="text-ivory">{registration.participant_name}</strong>. Your official Registration ID is{' '}
            <strong className="text-gold">{registration.registration_code}</strong>.
          </p>
        </div>

        <DigitalEventPass registration={registration} config={config} />

        <div className="text-center pt-4 no-print">
          <Link
            to="/participant/login"
            className="inline-flex items-center gap-2 text-xs font-heading tracking-[0.18em] text-gold uppercase hover:text-champagne"
          >
            Access Participant Portal for Schedules & Certificates <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
