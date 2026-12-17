import { useEffect, useRef, useState } from 'react';

export function OrnamentalDivider({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setDrawn(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setDrawn(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span
        className={`h-px flex-1 max-w-[140px] origin-right bg-linear-to-r from-transparent via-antique-gold/60 to-gold transition-transform duration-700 ease-out ${
          drawn ? 'scale-x-100' : 'scale-x-0'
        }`}
      />
      <span
        className={`h-2 w-2 rotate-45 border border-gold bg-crimson transition-all duration-500 ${
          drawn ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
        }`}
      />
      <span
        className={`h-px flex-1 max-w-[140px] origin-left bg-linear-to-l from-transparent via-antique-gold/60 to-gold transition-transform duration-700 ease-out ${
          drawn ? 'scale-x-100' : 'scale-x-0'
        }`}
      />
    </div>
  );
}

export function CornerFiligree() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 left-3 h-5 w-5 border-t border-l border-gold/50"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-3 h-5 w-5 border-t border-r border-gold/50"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b border-l border-gold/50"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 border-b border-r border-gold/50"
      />
    </>
  );
}
