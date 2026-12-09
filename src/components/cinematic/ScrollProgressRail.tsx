import { motion, useScroll, useSpring, useReducedMotion } from 'motion/react';

export function ScrollProgressRail() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  if (reduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-linear-to-r from-crimson via-gold to-champagne shadow-[0_0_10px_rgba(212,175,55,0.65)] pointer-events-none no-print"
    />
  );
}
