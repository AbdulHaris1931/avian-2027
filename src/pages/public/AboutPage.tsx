import { ExternalLink } from 'lucide-react';
import { BRAND_ASSETS } from '@/config/site';
import { useSite } from '@/context/SiteContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { OrnamentalDivider } from '@/components/cinematic/OrnamentalDivider';

export function AboutPage() {
  const { config } = useSite();
  useDocumentMeta({
    title: 'About AVIAN 2K27 — The Legacy',
    description:
      'Learn about AVIAN 2K27, the National Level Management Meet organized by the PG Department of Business Administration, Annai Vailankanni Arts and Science College, Thanjavur.',
  });

  return (
    <div className="bg-obsidian py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1100px] space-y-14">
        <header className="text-center space-y-4">
          <img
            src={BRAND_ASSETS.avianCrest}
            alt="AVIAN 2K27 Official Crest"
            className="mx-auto h-36 w-36 object-contain"
          />
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-gold-metallic tracking-[0.01em]">
            The Legacy of AVIAN 2K27
          </h1>
          <p className="font-editorial italic text-xl sm:text-2xl text-ivory">
            {config.primary_tagline}
          </p>
          <OrnamentalDivider className="pt-2" />
        </header>

        <section className="bg-dark-marble border-engraved p-8 sm:p-12 space-y-6 text-ivory leading-relaxed">
          <p className="text-base sm:text-lg">
            <strong>AVIAN 2K27</strong> is the flagship National Level Management Meet hosted by the{' '}
            <strong className="text-champagne">PG Department of Business Administration</strong>, Annai Vailankanni Arts and Science College, Thanjavur on <strong>Wednesday, February 3, 2027</strong>.
          </p>
          <p className="text-sm sm:text-base text-ivory-muted">
            Conceived around the emblem of <em>The Crimson Serpent Kingdom</em>, AVIAN represents sharp strategic foresight, executive composure, ethical ambition, and decisive leadership. Rather than testing rote theory, every arena challenges undergraduate and postgraduate students to navigate real corporate dilemmas, financial volatility, brand positioning, people leadership, and entrepreneurial defense.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-antique-gold/25">
            {[
              { title: 'Vision', text: 'To cultivate principled, fearless business leaders equipped for modern enterprise.' },
              { title: 'Mission', text: 'To provide a high-caliber intercollegiate arena where strategy, teamwork, and innovation are rigorously tested.' },
              { title: 'Institution', text: 'Annai Vailankanni Arts and Science College, Bishop Sundaram Campus, Pudukkottai Road, Thanjavur — 613007.' },
            ].map((item) => (
              <div key={item.title} className="bg-obsidian border border-antique-gold/25 p-5">
                <h2 className="font-heading text-xs font-bold tracking-[0.11em] text-gold uppercase">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm text-ivory-muted leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="text-center">
          <a
            href={config.registration_form_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-gold-metallic px-8 py-3.5 font-heading text-xs font-bold tracking-[0.05em] text-obsidian uppercase rounded-xs hover:brightness-110 transition-all"
          >
            Claim Your Throne — Register Now
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
