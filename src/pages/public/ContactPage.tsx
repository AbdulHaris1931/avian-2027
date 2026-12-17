import { MapPin, ExternalLink, Mail, Phone } from 'lucide-react';
import { OFFICIAL_SOCIALS } from '@/config/site';
import { useSite } from '@/context/SiteContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { OrnamentalDivider } from '@/components/cinematic/OrnamentalDivider';

export function ContactPage() {
  const { config, coordinators } = useSite();
  useDocumentMeta({
    title: 'Venue & Contact',
    description: 'Venue location and official organizing committee contact information for AVIAN 2K27 at Annai Vailankanni Arts and Science College, Thanjavur.',
  });

  return (
    <div className="bg-obsidian py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1100px] space-y-12">
        <header className="text-center">
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-gold-metallic tracking-[0.06em]">
            Venue & Contact
          </h1>
          <OrnamentalDivider className="my-5" />
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section className="bg-dark-marble border-engraved p-8 space-y-5">
            <h2 className="font-heading text-xl text-champagne tracking-[0.08em] uppercase">
              Official Campus Address
            </h2>
            <div className="flex items-start gap-3 text-sm text-ivory">
              <MapPin className="h-5 w-5 text-gold shrink-0 mt-0.5" />
              <address className="not-italic leading-relaxed">
                <strong className="block text-champagne">
                  Annai Vailankanni Arts and Science College
                </strong>
                Bishop Sundaram Campus
                <br />
                Pudukkottai Road
                <br />
                Thanjavur — 613007
                <br />
                Tamil Nadu, India
              </address>
            </div>
            <a
              href={config.map_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-gold/60 px-5 py-2.5 font-heading text-xs tracking-[0.16em] text-champagne uppercase hover:bg-gold hover:text-obsidian transition-colors"
            >
              View on Google Maps <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </section>

          <section className="bg-dark-marble border-engraved p-8 space-y-5">
            <h2 className="font-heading text-xl text-champagne tracking-[0.08em] uppercase">
              Department Helpdesk
            </h2>
            <p className="text-sm text-ivory-muted">
              PG Department of Business Administration, Annai Vailankanni Arts and Science College.
            </p>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 text-ivory">
                <Mail className="h-4 w-4 text-gold" />
                <a href={`mailto:${OFFICIAL_SOCIALS.email}`} className="hover:text-gold">
                  {OFFICIAL_SOCIALS.email}
                </a>
              </div>
              <div className="flex items-center gap-3 text-ivory">
                <Phone className="h-4 w-4 text-gold" />
                <span>{config.contact_phone}</span>
              </div>
            </div>
            <div className="pt-3 border-t border-antique-gold/20 text-xs text-ivory-muted space-y-1">
              <p>Instagram / X / Facebook: <strong className="text-champagne">{OFFICIAL_SOCIALS.instagram}</strong></p>
              <p>YouTube: <strong className="text-champagne">{OFFICIAL_SOCIALS.youtube}</strong></p>
            </div>
            {coordinators.length > 0 && (
              <div className="pt-4 border-t border-antique-gold/25 space-y-2">
                <p className="font-heading text-xs tracking-[0.16em] text-gold uppercase">
                  Co-ordinators
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {coordinators.map((c) => (
                    <p key={c.id} className="text-xs text-ivory">
                      <span className="text-champagne font-medium">{c.full_name}</span>
                      {c.phone ? (
                        <>
                          {' · '}
                          <a href={`tel:${c.phone}`} className="text-gold hover:underline">
                            {c.phone}
                          </a>
                        </>
                      ) : (
                        <span className="text-ivory-muted"> ({c.designation})</span>
                      )}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
