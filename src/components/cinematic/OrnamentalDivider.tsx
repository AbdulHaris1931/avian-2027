import { motion, useReducedMotion } from 'motion/react';

export function OrnamentalDivider({ className = '' }: { className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <motion.span
        initial={reduceMotion ? false : { scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="h-px flex-1 max-w-[150px] origin-right bg-linear-to-r from-transparent via-antique-gold/65 to-gold"
      />
      <motion.span
        initial={reduceMotion ? false : { scale: 0, rotate: 0 }}
        whileInView={{ scale: 1, rotate: 45 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="h-2.5 w-2.5 rotate-45 border border-gold bg-crimson shadow-[0_0_12px_rgba(212,175,55,0.55)]"
      />
      <motion.span
        initial={reduceMotion ? false : { scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="h-px flex-1 max-w-[150px] origin-left bg-linear-to-l from-transparent via-antique-gold/65 to-gold"
      />
    </div>
  );
}

export function CornerFiligree() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 left-3 h-6 w-6 border-t border-l border-gold/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-3 h-6 w-6 border-t border-r border-gold/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-3 h-6 w-6 border-b border-l border-gold/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 right-3 h-6 w-6 border-b border-r border-gold/60"
      />
    </>
  );
}
