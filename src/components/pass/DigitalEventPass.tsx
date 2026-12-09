import { useEffect, useState } from 'react';
import { Download, Printer, ShieldCheck, Calendar, Building2 } from 'lucide-react';
import { BRAND_ASSETS } from '@/config/site';
import { generatePassQrDataUrl } from '@/lib/qr';
import { downloadDigitalPassPdf } from '@/lib/pdfGenerator';
import type { RegistrationRecord, SiteConfig } from '@/types/avian';

interface DigitalEventPassProps {
  registration: RegistrationRecord;
  config: SiteConfig;
}

export function DigitalEventPass({ registration, config }: DigitalEventPassProps) {
  const [qrUrl, setQrUrl] = useState<string>('');
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    let mounted = true;
    generatePassQrDataUrl(registration.verification_token)
      .then((url) => {
        if (mounted) setQrUrl(url);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, [registration.verification_token]);

  const handleDownloadPdf = async () => {
    setDownloading(true);
    try {
      await downloadDigitalPassPdf(registration, config);
    } finally {
      setDownloading(false);
    }
  };

  const statusTone =
    registration.status === 'confirmed'
      ? 'border-gold text-gold bg-gold/10'
      : registration.status === 'rejected' || registration.status === 'cancelled'
      ? 'border-ruby text-champagne bg-crimson/35'
      : 'border-antique-gold text-champagne bg-burgundy/50';

  return (
    <div className="space-y-6">
      <div className="relative mx-auto max-w-2xl bg-obsidian border-engraved-strong p-6 sm:p-8 overflow-hidden">
        {/* Top Crimson Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-56 w-96 rounded-full blur-[70px] bg-crimson/35"
        />

        {/* Pass Header */}
        <div className="relative flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-antique-gold/35">
          <div className="flex items-center gap-4">
            <img
              src={BRAND_ASSETS.avianCrest}
              alt="AVIAN 2027 Official Crest"
              className="h-16 w-16 object-contain shrink-0"
            />
            <div>
              <p className="font-heading text-[10px] tracking-[0.24em] text-gold uppercase">
                Royal Delegate Pass
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-champagne mt-0.5">
                AVIAN 2027
              </h2>
              <p className="text-xs text-ivory-muted">
                Annai Vailankanni Arts and Science College, Thanjavur
              </p>
            </div>
          </div>

          <div className="text-center sm:text-right">
            <p className="text-[10px] font-ui uppercase tracking-widest text-ivory-muted">
              Registration ID
            </p>
            <p className="font-heading text-xl font-bold tracking-[0.14em] text-gold mt-0.5">
              {registration.registration_code}
            </p>
            <span
              className={`mt-1.5 inline-block border px-2.5 py-0.5 text-[10px] font-heading uppercase tracking-[0.18em] ${statusTone}`}
            >
              {registration.status.replace('_', ' ')}
            </span>
          </div>
        </div>

        {/* Pass Body + QR */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 items-center">
          <div className="md:col-span-2 space-y-4 font-ui">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-ivory-muted">Participant Name</p>
              <p className="text-lg font-semibold text-ivory mt-0.5">
                {registration.participant_name}
              </p>
            </div>

            <div className="flex items-start gap-2.5">
              <Building2 className="h-4 w-4 text-gold shrink-0 mt-0.5" />
              <div>
                <p className="text-[11px] uppercase tracking-wider text-ivory-muted">Institution</p>
                <p className="text-sm text-ivory">{registration.college_name}</p>
                <p className="text-xs text-ivory-muted">
                  {registration.degree} · {registration.department} ({registration.year_of_study})
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Calendar className="h-4 w-4 text-gold shrink-0 mt-0.5" />
              <div>
                <p className="text-[11px] uppercase tracking-wider text-ivory-muted">Event Date</p>
                <p className="text-sm text-ivory">
                  {config.event_date
                    ? new Date(config.event_date).toLocaleDateString('en-IN', { dateStyle: 'full' })
                    : 'Official Date To Be Announced'}
                </p>
              </div>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-wider text-ivory-muted mb-1.5">
                Registered Competitions
              </p>
              <div className="flex flex-wrap gap-2">
                {registration.event_titles.map((title) => (
                  <span
                    key={title}
                    className="border border-antique-gold/40 bg-surface px-2.5 py-1 text-xs text-champagne"
                  >
                    {title}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Secure QR Verification Block */}
          <div className="flex flex-col items-center justify-center border border-antique-gold/30 bg-surface p-4">
            {qrUrl ? (
              <img
                src={qrUrl}
                alt={`Verification QR Code for ${registration.registration_code}`}
                className="h-40 w-40 object-contain bg-ivory p-1.5"
              />
            ) : (
              <div className="h-40 w-40 bg-surface-elevated animate-pulse" />
            )}
            <div className="mt-3 flex items-center gap-1.5 text-[11px] text-gold">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Token-Verified QR Pass</span>
            </div>
            <p className="mt-1 text-[10px] text-ivory-muted text-center">
              Contains secure verification token only. Present with College ID.
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3 no-print">
        <button
          type="button"
          onClick={handleDownloadPdf}
          disabled={downloading}
          className="inline-flex items-center gap-2 bg-gold-metallic px-6 py-3 font-heading text-xs font-bold tracking-[0.18em] text-obsidian uppercase hover:brightness-110 transition-all cursor-pointer disabled:opacity-60"
        >
          <Download className="h-4 w-4" />
          {downloading ? 'Generating PDF…' : 'Download PDF Pass'}
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 border border-antique-gold/60 bg-surface px-5 py-3 font-heading text-xs font-semibold tracking-[0.18em] text-champagne uppercase hover:border-gold transition-colors cursor-pointer"
        >
          <Printer className="h-4 w-4" />
          Print Pass
        </button>
      </div>
    </div>
  );
}
