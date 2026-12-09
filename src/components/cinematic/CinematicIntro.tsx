import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Volume2, VolumeX, FastForward } from 'lucide-react';
import { BRAND_ASSETS } from '@/config/site';

const INTRO_SESSION_KEY = 'avian27_intro_seen_v1';

interface CinematicIntroProps {
  videoUrl?: string | null;
  replayKey?: number;
}

export function CinematicIntro({ videoUrl, replayKey = 0 }: CinematicIntroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
    return !window.sessionStorage.getItem(INTRO_SESSION_KEY);
  });
  const [phase, setPhase] = useState<number>(0);
  const [muted, setMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Allow user to manually replay the 8s title reveal
  useEffect(() => {
    if (replayKey > 0 && !prefersReducedMotion) {
      setPhase(0);
      setVisible(true);
    }
  }, [replayKey, prefersReducedMotion]);

  const dismiss = () => {
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    }
    setVisible(false);
  };

  useEffect(() => {
    if (!visible || prefersReducedMotion) return;
    if (videoUrl) return;

    // 8-second choreographed title reveal:
    // 0–1s: Pure void + crimson core ignition
    // 1–4s: Twin engraved serpent-gold arcs draw around the crest + crest emerges
    // 4–6s: Volumetric golden crown spotlight & staggered title reveal
    // 6–8s: Smooth cinematic zoom-out & dissolve into homepage
    const t1 = window.setTimeout(() => setPhase(1), 850);
    const t2 = window.setTimeout(() => setPhase(2), 3800);
    const t3 = window.setTimeout(() => setPhase(3), 5950);
    const t4 = window.setTimeout(() => dismiss(), 7900);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [visible, prefersReducedMotion, videoUrl, replayKey]);

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-void overflow-hidden select-none"
          role="dialog"
          aria-label="AVIAN 2027 Cinematic Introduction"
        >
          {videoUrl ? (
            <video
              ref={videoRef}
              src={videoUrl}
              autoPlay
              playsInline
              muted={muted}
              onEnded={dismiss}
              onError={dismiss}
              className="h-full w-full object-contain"
            />
          ) : (
            <div className="relative flex h-full w-full flex-col items-center justify-center px-6">
              {/* Stage 0–1s: Crimson illumination from pure darkness */}
              <motion.div
                initial={{ opacity: 0, scale: 0.55 }}
                animate={{
                  opacity: phase >= 1 ? 0.82 : 0.42,
                  scale: phase >= 3 ? 1.4 : 1,
                }}
                transition={{ duration: 2.2, ease: 'easeOut' }}
                className="pointer-events-none absolute h-[440px] w-[440px] sm:h-[620px] sm:w-[620px] rounded-full blur-[100px]"
                style={{
                  background:
                    'radial-gradient(circle, rgba(197,26,24,0.5) 0%, rgba(146,11,11,0.3) 42%, rgba(0,0,0,0) 74%)',
                }}
              />

              {/* Stage 2: Volumetric Golden Crown Beam */}
              <motion.div
                initial={{ opacity: 0, scaleY: 0.4 }}
                animate={{
                  opacity: phase >= 2 ? 0.58 : 0,
                  scaleY: phase >= 2 ? 1 : 0.4,
                }}
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute top-0 h-[55%] w-[300px] sm:w-[440px] origin-top blur-[75px]"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(245,220,155,0.45) 0%, rgba(212,175,55,0.18) 55%, transparent 100%)',
                }}
              />

              {/* SVG Gold Filigree Crest Frame Drawing */}
              <svg
                aria-hidden="true"
                viewBox="0 0 400 400"
                className="pointer-events-none absolute h-[290px] w-[290px] sm:h-[380px] sm:w-[380px]"
              >
                <motion.circle
                  cx="200"
                  cy="200"
                  r="186"
                  fill="none"
                  stroke="#D4AF37"
                  strokeWidth="1.2"
                  strokeOpacity="0.65"
                  initial={{ pathLength: 0, rotate: -90 }}
                  animate={{ pathLength: phase >= 1 ? 1 : 0 }}
                  transition={{ duration: 2.6, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: '200px 200px' }}
                />
                <motion.circle
                  cx="200"
                  cy="200"
                  r="172"
                  fill="none"
                  stroke="#920B0B"
                  strokeWidth="1.5"
                  strokeOpacity="0.8"
                  initial={{ pathLength: 0, rotate: 90 }}
                  animate={{ pathLength: phase >= 1 ? 1 : 0 }}
                  transition={{ duration: 2.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: '200px 200px' }}
                />
              </svg>

              {/* Official Untouched AVIAN 2027 Crest */}
              <motion.div
                initial={{ opacity: 0, scale: 1.2, filter: 'brightness(0.2) contrast(1.15)' }}
                animate={{
                  opacity: phase >= 1 ? 1 : 0,
                  scale: phase >= 3 ? 0.92 : phase >= 2 ? 1.03 : 1.08,
                  filter: phase >= 2 ? 'brightness(1.06) contrast(1.04)' : 'brightness(0.85)',
                }}
                transition={{ duration: 2.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 flex flex-col items-center"
              >
                <img
                  src={BRAND_ASSETS.avianCrest}
                  alt="AVIAN 2027 Official Crimson Serpent and Golden Crown Crest"
                  className="h-56 w-56 sm:h-72 sm:w-72 md:h-80 md:w-80 object-contain drop-shadow-[0_0_55px_rgba(146,11,11,0.65)]"
                />

                <motion.p
                  initial={{ opacity: 0, letterSpacing: '0.55em', y: 12 }}
                  animate={{
                    opacity: phase >= 2 ? 1 : 0,
                    letterSpacing: phase >= 2 ? '0.32em' : '0.55em',
                    y: phase >= 2 ? 0 : 12,
                  }}
                  transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-5 font-heading text-xs sm:text-sm text-gold uppercase text-center"
                >
                  The Crimson Serpent Kingdom
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: phase >= 2 ? 0.9 : 0, y: phase >= 2 ? 0 : 10 }}
                  transition={{ duration: 1.1, delay: 0.35 }}
                  className="mt-1.5 font-editorial italic text-lg sm:text-xl text-champagne text-center"
                >
                  Born to Lead. Destined to Rule.
                </motion.p>
              </motion.div>

              {/* Progress hairline */}
              <div className="absolute bottom-14 left-1/2 -translate-x-1/2 w-52 h-px bg-burgundy overflow-hidden">
                <motion.div
                  key={replayKey}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 7.8, ease: 'linear' }}
                  className="h-full origin-left bg-linear-to-r from-crimson via-gold to-champagne"
                />
              </div>
            </div>
          )}

          {/* Controls: Mute (if video) + Always-visible Skip Intro */}
          <div className="fixed bottom-6 right-6 z-20 flex items-center gap-3">
            {videoUrl && (
              <button
                type="button"
                onClick={() => {
                  setMuted((m) => !m);
                  if (videoRef.current) videoRef.current.muted = !muted;
                }}
                className="inline-flex items-center gap-2 border border-antique-gold/50 bg-obsidian/85 px-3.5 py-2 text-xs font-heading tracking-[0.18em] text-champagne uppercase hover:border-gold transition-colors cursor-pointer"
                aria-label={muted ? 'Unmute intro audio' : 'Mute intro audio'}
              >
                {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                {muted ? 'Muted' : 'Sound On'}
              </button>
            )}
            <button
              type="button"
              onClick={dismiss}
              className="inline-flex items-center gap-2 border border-gold/70 bg-obsidian/90 px-4 py-2 text-xs font-heading tracking-[0.2em] text-champagne uppercase hover:bg-gold hover:text-obsidian transition-colors cursor-pointer"
            >
              Skip Intro
              <FastForward className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
