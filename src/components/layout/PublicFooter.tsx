import { Link } from 'react-router-dom';
import { MapPin, ExternalLink } from 'lucide-react';
import { BRAND_ASSETS, OFFICIAL_SOCIALS } from '@/config/site';
import { useSite } from '@/context/SiteContext';

export function PublicFooter() {
  const { config, events } = useSite();

  return (
    <footer className="border-t border-antique-gold/35 bg-void text-ivory no-print">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={BRAND_ASSETS.avianCrest}
                alt="AVIAN 2K27 Crest"
                className="h-14 w-14 object-contain"
              />
              <div>
                <p className="font-heading text-lg font-bold tracking-[0.05em] text-champagne">
                  AVIAN 2K27
                </p>
                <p className="font-editorial italic text-sm text-gold">
                  Master the Game, Not the Noise
                </p>
              </div>
            </div>
            <p className="text-sm text-ivory-muted leading-relaxed">
              National Level Management Meet organized by the PG Department of Business Administration, Annai Vailankanni Arts and Science College, Thanjavur.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <img
                src={BRAND_ASSETS.collegeLogo}
                alt="AVASC Logo"
                className="h-9 w-9 object-contain"
              />
              <span className="text-xs text-ivory-muted leading-snug">
                Annai Vailankanni Arts and Science College
                <br />
                Thanjavur — 613007
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-xs font-semibold tracking-[0.12em] text-gold uppercase mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-ivory-muted">
              <li><Link to="/" className="hover:text-champagne transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-champagne transition-colors">The Legacy / About</Link></li>
              <li><Link to="/events" className="hover:text-champagne transition-colors">Competitions</Link></li>
              <li><Link to="/schedule" className="hover:text-champagne transition-colors">Royal Timeline</Link></li>
              <li><Link to="/rules" className="hover:text-champagne transition-colors">The Royal Code</Link></li>
              <li><Link to="/results" className="hover:text-champagne transition-colors">Hall of Champions</Link></li>
              <li>
                <a
                  href={config.registration_form_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold hover:text-champagne transition-colors inline-flex items-center gap-1"
                >
                  Register Now <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Competitions */}
          <div>
            <h3 className="font-heading text-xs font-semibold tracking-[0.12em] text-gold uppercase mb-4">
              Arenas
            </h3>
            <ul className="space-y-2.5 text-sm text-ivory-muted">
              {events.map((evt) => (
                <li key={evt.id}>
                  <Link to={`/events/${evt.slug}`} className="hover:text-champagne transition-colors">
                    {evt.title} — {evt.subtitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Venue */}
          <div className="space-y-4">
            <h3 className="font-heading text-xs font-semibold tracking-[0.12em] text-gold uppercase">
              Campus &amp; Venue
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-ivory-muted">
              <MapPin className="h-4 w-4 text-gold shrink-0 mt-1" />
              <p className="leading-relaxed">
                {config.venue_name}
                <br />
                {config.venue_address}
              </p>
            </div>
            <a
              href={config.map_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-heading tracking-[0.09em] uppercase text-gold hover:text-champagne"
            >
              Open Verified Map <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <div className="pt-3 border-t border-antique-gold/20 space-y-1 text-xs text-ivory-muted">
              <p>Email: <a href={`mailto:${OFFICIAL_SOCIALS.email}`} className="text-gold hover:underline">{OFFICIAL_SOCIALS.email}</a></p>
              <p>Follow Us: <span className="text-champagne">{OFFICIAL_SOCIALS.instagram}</span> · <span className="text-champagne">{OFFICIAL_SOCIALS.youtube}</span></p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-antique-gold/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory-muted">
          <p>
            © 2027 AVIAN 2K27 — PG Department of Business Administration, Annai Vailankanni Arts and Science College, Thanjavur.
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-champagne">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-champagne">Terms &amp; Conditions</Link>
            <Link to="/contact" className="hover:text-champagne">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
