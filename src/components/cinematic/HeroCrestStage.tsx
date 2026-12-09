import { motion, useReducedMotion, type MotionValue } from 'motion/react';
import { BRAND_ASSETS } from '@/config/site';

interface HeroCrestStageProps {
  crestX: MotionValue<number>;
  crestY: MotionValue<number>;
  rotateX: MotionValue<number>;
  rotateY: MotionValue<number>;
}

/**
 * AAA Cinematic Centerpiece framing the untouched AVIAN 2027 Crimson Serpent & Golden Crown Crest.
 * Features counter-rotating baroque gold seal rings, volumetric crimson-gold halo,
 * subtle crown apex glow, and mouse-responsive 3D perspective tilt.
 */
export function HeroCrestStage({ crestX, crestY, rotateX, rotateY }: HeroCrestStageProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className="relative my-5 sm:my-7 flex items-center justify-center"
      style={{ perspective: 1100 }}
    >
      {/* Volumetric Crimson Inner Core */}
      <div
        aria-hidden="true"
        className="animate-crown-pulse pointer-events-none absolute h-64 w-64 sm:h-88 sm:w-88 rounded-full blur-[64px]"
        style={{
          background:
            'radial-gradient(circle, rgba(197,26,24,0.52) 0%, rgba(146,11,11,0.34) 48%, rgba(8,5,5,0) 74%)',
        }}
      />

      {/* Golden Crown Top Halo */}
      <div
        aria-hidden="true"
        className="animate-crown-pulse pointer-events-none absolute -top-6 h-32 w-48 rounded-full blur-[50px]"
        style={{
          background:
            'radial-gradient(circle, rgba(245,220,155,0.38) 0%, rgba(212,175,55,0.16) 50%, transparent 75%)',
        }}
      />

      {/* Outer Counter-Rotating Baroque Seal Ring (Gold Engraved Astrolabe) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 420"
        className="animate-royal-spin pointer-events-none absolute h-[290px] w-[290px] sm:h-[385px] sm:w-[385px] lg:h-[430px] lg:w-[430px] opacity-60"
      >
        <defs>
          <linearGradient id="avianGoldRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5DC9B" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#A67C32" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.8" />
          </linearGradient>
        </defs>
        <circle
          cx="210"
          cy="210"
          r="202"
          fill="none"
          stroke="url(#avianGoldRing)"
          strokeWidth="0.9"
          strokeDasharray="6 8"
        />
        <circle
          cx="210"
          cy="210"
          r="190"
          fill="none"
          stroke="#A67C32"
          strokeOpacity="0.32"
          strokeWidth="0.7"
        />
        {/* Cardinal Diamond Notches */}
        <polygon points="210,3 215,10 210,17 205,10" fill="#D4AF37" fillOpacity="0.9" />
        <polygon points="210,403 215,410 210,417 205,410" fill="#D4AF37" fillOpacity="0.9" />
        <polygon points="3,210 10,215 17,210 10,205" fill="#920B0B" stroke="#D4AF37" strokeWidth="0.8" />
        <polygon points="403,210 410,215 417,210 410,205" fill="#920B0B" stroke="#D4AF37" strokeWidth="0.8" />
      </svg>

      {/* Inner Counter-Rotating Crimson-Gold Serpent Arc Ring */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 360"
        className="animate-royal-spin-reverse pointer-events-none absolute h-[250px] w-[250px] sm:h-[330px] sm:w-[330px] lg:h-[372px] lg:w-[372px] opacity-55"
      >
        <circle
          cx="180"
          cy="180"
          r="170"
          fill="none"
          stroke="#920B0B"
          strokeOpacity="0.55"
          strokeWidth="1.2"
          strokeDasharray="48 18 10 18"
        />
        <circle
          cx="180"
          cy="180"
          r="160"
          fill="none"
          stroke="#D4AF37"
          strokeOpacity="0.28"
          strokeWidth="0.6"
        />
      </svg>

      {/* Interactive 3D Parallax Crest Container */}
      <motion.div
        style={
          reduceMotion
            ? undefined
            : {
                x: crestX,
                y: crestY,
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        initial={reduceMotion ? false : { opacity: 0, scale: 0.9, filter: 'brightness(0.5)' }}
        animate={{ opacity: 1, scale: 1, filter: 'brightness(1)' }}
        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 animate-crest-breathe"
      >
        <img
          src={BRAND_ASSETS.avianCrest}
          alt="AVIAN 2027 — Official Crimson Serpent and Golden Crown Crest"
          className="relative h-56 w-56 sm:h-72 sm:w-72 md:h-80 md:w-80 lg:h-[348px] lg:w-[348px] object-contain drop-shadow-[0_22px_50px_rgba(0,0,0,0.95)] select-none"
        />
      </motion.div>
    </div>
  );
}
