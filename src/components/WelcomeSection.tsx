import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ChevronDown } from 'lucide-react';
import { SURPRISE_CONFIG } from '../config/surpriseConfig';
import { fireMiniSparkle } from '../utils/confetti';

interface WelcomeSectionProps {
  hasOpened: boolean;
  hasSavedProgress: boolean;
  onOpen: () => void;
  onResume: () => void;
}

export function WelcomeSection({
  hasOpened,
  hasSavedProgress,
  onOpen,
  onResume,
}: WelcomeSectionProps) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenClick = () => {
    if (isOpening) return;
    setIsOpening(true);
    fireMiniSparkle();

    window.setTimeout(() => {
      onOpen();
      setIsOpening(false);
    }, 1050);
  };

  const envelopeOpen = isOpening || hasOpened;

  return (
    <section
      id="welcome"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center px-5 py-16 text-center sm:px-8"
    >
      <div className="mx-auto flex w-full max-w-xl flex-col items-center">
        {/* Personalized pill badge */}
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-champagne-200/25 bg-midnight-900/55 px-4 py-1.5 text-xs font-medium tracking-wide text-champagne-100/95 backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-champagne-300" />
          <span>{SURPRISE_CONFIG.welcome.badge}</span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12 }}
          className="font-display text-5xl font-semibold tracking-tight text-gradient-magic sm:text-6xl md:text-7xl"
        >
          {SURPRISE_CONFIG.welcome.heading}
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.24 }}
          className="mt-5 max-w-md text-base leading-relaxed text-lavender-100/85 sm:text-lg"
        >
          {SURPRISE_CONFIG.welcome.subheading}
        </motion.p>

        {/* Animated Interactive Envelope */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.36, type: 'spring', stiffness: 120 }}
          className="relative my-10 flex w-full justify-center perspective-1000"
        >
          {/* Ambient glow behind envelope */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-1/2 mx-auto h-40 w-64 -translate-y-1/2 rounded-full bg-gradient-to-r from-blush-400/25 via-lavender-400/30 to-champagne-300/20 blur-3xl sm:w-80"
          />

          <motion.button
            type="button"
            onClick={handleOpenClick}
            animate={
              envelopeOpen
                ? { y: 6, scale: 1.02 }
                : { y: [0, -7, 0] }
            }
            transition={
              envelopeOpen
                ? { duration: 0.4 }
                : { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
            }
            aria-label="Open your New Year surprise envelope"
            className="group relative h-44 w-72 cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-200 sm:h-48 sm:w-80"
          >
            {/* Envelope Back */}
            <div className="absolute inset-0 rounded-2xl border border-blush-200/30 bg-gradient-to-br from-[#3c235d] via-[#2d1a48] to-[#231438] shadow-glow" />

            {/* Inner peeking letter card */}
            <motion.div
              initial={false}
              animate={
                envelopeOpen
                  ? { y: -62, scale: 1.02, rotate: -1.5 }
                  : { y: -6, scale: 0.96, rotate: 0 }
              }
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="paper-letter absolute inset-x-4 bottom-4 top-5 z-10 flex flex-col items-center justify-center rounded-xl px-4 text-center"
            >
              <span className="font-handwriting text-2xl font-semibold text-[#5b2d7a] sm:text-[1.7rem]">
                For {SURPRISE_CONFIG.herName} 🤍
              </span>
              <span className="mt-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#8f60a8]">
                A little 2027 note
              </span>
            </motion.div>

            {/* Left & Right Envelope Side Flaps */}
            <div
              aria-hidden="true"
              className="absolute inset-0 z-20 rounded-2xl"
              style={{
                background:
                  'linear-gradient(135deg, rgba(249, 168, 212, 0.22) 0%, rgba(192, 132, 252, 0.12) 100%)',
                clipPath: 'polygon(0 0, 50% 54%, 0 100%)',
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 z-20 rounded-2xl"
              style={{
                background:
                  'linear-gradient(225deg, rgba(233, 213, 255, 0.22) 0%, rgba(244, 114, 182, 0.12) 100%)',
                clipPath: 'polygon(100% 0, 50% 54%, 100% 100%)',
              }}
            />

            {/* Bottom Pocket Flap */}
            <div
              aria-hidden="true"
              className="absolute inset-0 z-20 rounded-b-2xl border-b border-blush-200/35"
              style={{
                background:
                  'linear-gradient(180deg, #4b2b72 0%, #371e58 100%)',
                clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)',
              }}
            />

            {/* Top Flap (flips open!) */}
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{
                rotateX: envelopeOpen ? -170 : 0,
              }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              style={{
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
                zIndex: envelopeOpen ? 5 : 30,
              }}
              className="absolute inset-x-0 top-0 h-[58%] rounded-t-2xl"
            >
              <div
                className="h-full w-full rounded-t-2xl border-t border-white/25"
                style={{
                  background:
                    'linear-gradient(180deg, #633b91 0%, #48276e 100%)',
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  filter: 'drop-shadow(0 6px 12px rgba(8, 3, 20, 0.45))',
                }}
              />
            </motion.div>

            {/* Golden Wax Seal */}
            <motion.div
              initial={false}
              animate={
                envelopeOpen
                  ? { scale: 0, opacity: 0, y: -20 }
                  : { scale: 1, opacity: 1, y: 0 }
              }
              transition={{ duration: 0.35 }}
              className="absolute left-1/2 top-[48%] z-40 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-champagne-100/70 bg-gradient-to-br from-champagne-200 via-blush-300 to-lavender-400 text-lg shadow-glow-gold transition-transform duration-300 group-hover:scale-110"
            >
              <span aria-hidden="true">💌</span>
            </motion.div>
          </motion.button>
        </motion.div>

        {/* Primary CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.5 }}
          className="flex flex-col items-center gap-3"
        >
          <button
            type="button"
            onClick={handleOpenClick}
            className="btn-magic inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-bold tracking-wide sm:text-base"
          >
            {isOpening ? 'Opening your surprise... ✨' : SURPRISE_CONFIG.welcome.buttonLabel}
          </button>

          {hasSavedProgress && !isOpening && (
            <button
              type="button"
              onClick={onResume}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-lavender-200/85 transition hover:border-blush-300/35 hover:text-champagne-100"
            >
              <span>{SURPRISE_CONFIG.welcome.resumeLabel}</span>
            </button>
          )}
        </motion.div>

        {/* Playful warning note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="mt-7 max-w-sm rounded-2xl border border-white/10 bg-midnight-900/45 px-4 py-3 text-xs leading-relaxed text-lavender-200/75 backdrop-blur-sm sm:text-[13px]"
        >
          {SURPRISE_CONFIG.welcome.warning}
        </motion.p>

        {/* Subtle scroll nudge once opened */}
        {hasOpened && (
          <motion.button
            type="button"
            onClick={onResume}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: [0, 6, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            aria-label="Scroll to next section"
            className="mt-8 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-lavender-200/80 hover:text-champagne-100"
          >
            <ChevronDown className="h-5 w-5" />
          </motion.button>
        )}
      </div>
    </section>
  );
}
