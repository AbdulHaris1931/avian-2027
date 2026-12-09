export function OrnamentalDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 max-w-[140px] bg-linear-to-r from-transparent via-antique-gold/60 to-gold" />
      <span className="h-2 w-2 rotate-45 border border-gold bg-crimson" />
      <span className="h-px flex-1 max-w-[140px] bg-linear-to-l from-transparent via-antique-gold/60 to-gold" />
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
