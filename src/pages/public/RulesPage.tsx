import { Download, ExternalLink } from 'lucide-react';
import { GENERAL_RULES_SECTIONS } from '@/config/site';
import { useSite } from '@/context/SiteContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { OrnamentalDivider } from '@/components/cinematic/OrnamentalDivider';

export function RulesPage() {
  const { config } = useSite();
  useDocumentMeta({
    title: 'Rules & Guidelines — The Royal Code',
    description: 'General participation guidelines, eligibility criteria, conduct standards, and reporting rules for AVIAN 2K27.',
  });

  return (
    <div className="bg-obsidian py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1000px] space-y-10">
        <header className="text-center">
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-gold-metallic tracking-[0.06em]">
            The Royal Code
          </h1>
          <OrnamentalDivider className="my-5" />
          <p className="text-sm sm:text-base text-ivory-muted">
            Mandatory rules and institutional standards governing all AVIAN 2K27 competitions.
          </p>
        </header>

        <div className="space-y-6">
          {GENERAL_RULES_SECTIONS.map((sec, idx) => (
            <section key={sec.id} className="bg-dark-marble border-engraved p-6 sm:p-8">
              <p className="font-heading text-xs tracking-[0.22em] text-gold uppercase">
                Article 0{idx + 1}
              </p>
              <h2 className="mt-1 font-heading text-xl font-semibold text-champagne">{sec.title}</h2>
              <ul className="mt-4 space-y-3 text-sm text-ivory/90">
                {sec.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rotate-45 bg-gold shrink-0" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          {config.brochure_url && (
            <a
              href={config.brochure_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-gold/60 px-6 py-3 font-heading text-xs tracking-[0.18em] text-champagne uppercase hover:bg-gold hover:text-obsidian"
            >
              <Download className="h-4 w-4" /> Download Official Brochure
            </a>
          )}
          <a
            href={config.registration_form_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-gold-metallic px-7 py-3 font-heading text-xs font-bold tracking-[0.18em] text-obsidian uppercase"
          >
            Proceed to Registration
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
