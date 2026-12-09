import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShieldCheck, ShieldX, CheckCircle2, Building2 } from 'lucide-react';
import { BRAND_ASSETS } from '@/config/site';
import { avianService } from '@/services/avianService';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import type { PassVerificationResponse } from '@/types/avian';

export function VerifyPassPage() {
  const { token } = useParams<{ token: string }>();
  const [result, setResult] = useState<PassVerificationResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useDocumentMeta({
    title: 'Digital Pass Verification',
    noIndex: true,
  });

  useEffect(() => {
    if (!token) {
      setResult({ valid: false, message: 'No verification token provided.' });
      setLoading(false);
      return;
    }
    avianService
      .verifyPass(token, false)
      .then(setResult)
      .catch(() => setResult({ valid: false, message: 'Unable to verify pass right now.' }))
      .finally(() => setLoading(false));
  }, [token]);

  return (
    <div className="bg-obsidian py-16 sm:py-24 px-4">
      <div className="mx-auto max-w-lg bg-dark-marble border-engraved-strong p-8 text-center space-y-6">
        <img
          src={BRAND_ASSETS.avianCrest}
          alt="AVIAN 2027 Crest"
          className="mx-auto h-20 w-20 object-contain"
        />
        <h1 className="font-heading text-xl font-bold tracking-[0.14em] text-champagne uppercase">
          AVIAN 2027 Pass Verification
        </h1>

        {loading ? (
          <p className="text-sm text-ivory-muted animate-pulse">Verifying cryptographic pass token…</p>
        ) : result?.valid ? (
          <div className="space-y-5 text-left">
            <div className="flex items-center justify-center gap-2 border border-gold/60 bg-gold/10 py-3 px-4 text-gold">
              <ShieldCheck className="h-5 w-5" />
              <span className="font-heading text-xs font-bold tracking-[0.16em] uppercase">
                Verified Authentic Pass
              </span>
            </div>

            <div className="space-y-3 text-sm font-ui border-t border-antique-gold/25 pt-4">
              <div className="flex justify-between">
                <span className="text-ivory-muted">Registration ID</span>
                <strong className="text-gold font-heading">{result.registration_code}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-ivory-muted">Delegate</span>
                <strong className="text-ivory">{result.participant_name}</strong>
              </div>
              <div className="flex items-start justify-between gap-4">
                <span className="text-ivory-muted inline-flex items-center gap-1">
                  <Building2 className="h-3.5 w-3.5" /> Institution
                </span>
                <span className="text-ivory text-right">{result.college_name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ivory-muted">Status</span>
                <span className="uppercase font-semibold text-champagne">
                  {result.status?.replace('_', ' ')}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-ivory-muted">Attendance Check-In</span>
                <span className="inline-flex items-center gap-1 text-gold">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {result.checked_in ? 'Checked In' : 'Not Yet Checked In'}
                </span>
              </div>
            </div>

            {result.events && result.events.length > 0 && (
              <div className="border-t border-antique-gold/25 pt-4">
                <p className="text-xs text-ivory-muted uppercase tracking-wider mb-2">
                  Registered Competitions
                </p>
                <div className="flex flex-wrap gap-2">
                  {result.events.map((e) => (
                    <span
                      key={e.title}
                      className="border border-antique-gold/40 bg-obsidian px-2.5 py-1 text-xs text-champagne"
                    >
                      {e.title}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-2 border border-ruby bg-burgundy/70 py-3 px-4 text-champagne">
              <ShieldX className="h-5 w-5 text-ruby" />
              <span className="font-heading text-xs font-bold tracking-[0.16em] uppercase">
                Invalid or Unrecognized Pass
              </span>
            </div>
            <p className="text-sm text-ivory-muted">{result?.message}</p>
          </div>
        )}

        <div className="pt-4 border-t border-antique-gold/20">
          <Link to="/" className="text-xs font-heading tracking-[0.18em] text-gold uppercase hover:underline">
            Return to AVIAN 2027
          </Link>
        </div>
      </div>
    </div>
  );
}
