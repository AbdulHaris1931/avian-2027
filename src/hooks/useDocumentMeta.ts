import { useEffect } from 'react';
import type { SiteConfig } from '@/types/avian';

interface DocumentMetaOptions {
  title: string;
  description?: string;
  noIndex?: boolean;
  eventConfig?: SiteConfig | null;
}

export function useDocumentMeta({ title, description, noIndex = false, eventConfig }: DocumentMetaOptions) {
  useEffect(() => {
    document.title = `${title} | AVIAN 2027 — AVASC Thanjavur`;

    if (description) {
      let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'description';
        document.head.appendChild(meta);
      }
      meta.content = description;
    }

    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (noIndex) {
      if (!robots) {
        robots = document.createElement('meta');
        robots.name = 'robots';
        document.head.appendChild(robots);
      }
      robots.content = 'noindex, nofollow';
    } else if (robots) {
      robots.content = 'index, follow';
    }

    // Event Structured Data ONLY when official event date is confirmed
    const existingLd = document.getElementById('avian-event-jsonld');
    if (eventConfig?.event_date) {
      const ldScript = existingLd || document.createElement('script');
      ldScript.id = 'avian-event-jsonld';
      ldScript.setAttribute('type', 'application/ld+json');
      ldScript.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Event',
        name: eventConfig.event_name,
        description: eventConfig.primary_tagline,
        startDate: eventConfig.event_date,
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        eventStatus: 'https://schema.org/EventScheduled',
        location: {
          '@type': 'Place',
          name: eventConfig.venue_name,
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Bishop Sundaram Campus, Pudukkottai Road',
            addressLocality: 'Thanjavur',
            postalCode: '613007',
            addressRegion: 'TN',
            addressCountry: 'IN',
          },
        },
        organizer: {
          '@type': 'EducationalOrganization',
          name: 'Annai Vailankanni Arts and Science College, Thanjavur',
        },
      });
      if (!existingLd) document.head.appendChild(ldScript);
    } else if (existingLd) {
      existingLd.remove();
    }
  }, [title, description, noIndex, eventConfig]);
}
