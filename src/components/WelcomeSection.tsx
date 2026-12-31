import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ChevronDown, Heart } from 'lucide-react';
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
    }, 1150);
  };

  const envelopeOpen = isOpening || hasOpened;

  // Split trailing emoji from heading so gradient text-clip doesn't turn 👀 into white blobs
  const headingMatch = SURPRISE_CONFIG.welcome.heading.match(/^(.*?)(\s*\p{Extended_Pictographic}+)$/u);
  const headingText = headingMatch ? headingMatch[1] : SURPRISE_CONFIG.welcome.heading;
  const headingEmoji = headingMatch ? headingMatch[2].trim() : '';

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

        {/* Main heading — emoji kept outside background-clip:text so it renders in full color */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12 }}
          className="font-display text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl"
        >
          <span className="text-gradient-magic">{headingText}</span>
          {headingEmoji && (
            <span className="ml-2.5 inline-block align-middle text-[0.88em]">
              {headingEmoji}
            </span>
          )}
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
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.36, type: 'spring', stiffness: 120 }}
          className={`relative flex w-full justify-center perspective-1000 transition-all duration-700 ${
            envelopeOpen ? 'mb-10 mt-20 sm:mt-24' : 'mb-11 mt-16'
          }`}
        >
          {/* Ambient glow behind envelope */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-1/2 mx-auto h-44 w-72 -translate-y-1/2 rounded-full bg-gradient-to-r from-blush-400/25 via-lavender-400/30 to-champagne-300/20 blur-3xl sm:w-96"
          />

          {/* Subtle "Tap to open" cue when envelope is closed (static wrapper keeps horizontal centering exact) */}
          {!envelopeOpen && (
            <div className="pointer-events-none absolute -top-11 left-1/2 z-40 -translate-x-1/2">
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: [0, -4, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="whitespace-nowrap rounded-full border border-champagne-200/35 bg-midnight-900/75 px-3.5 py-1 text-[11px] font-semibold tracking-wide text-champagne-100 shadow-glow backdrop-blur-md"
              >
                Tap envelope to open 👇
              </motion.div>
            </div>
          )}

          <motion.button
            type="button"
            onClick={handleOpenClick}
            animate={
              envelopeOpen
                ? { y: 4, scale: 1.02 }
                : { y: [0, -6, 0] }
            }
            transition={
              envelopeOpen
                ? { duration: 0.4 }
                : { duration: 4.4, repeat: Infinity, ease: 'easeInOut' }
            }
            aria-label="Open your New Year surprise envelope"
            className="group relative h-44 w-[18.5rem] cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-200 sm:h-48 sm:w-[21.5rem]"
          >
            {/* Envelope Back Shadow Box */}
            <div
              aria-hidden="true"
              className="absolute inset-0 z-0 rounded-2xl border border-blush-200/30 bg-gradient-to-b from-[#2a1746] via-[#341d56] to-[#261440] shadow-glow"
            />

            {/* Top Flap (flips open behind the rising letter!) */}
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{
                rotateX: envelopeOpen ? -175 : 0,
              }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              style={{
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
                zIndex: envelopeOpen ? 5 : 30,
              }}
              className="absolute inset-x-0 top-0 h-[56%] rounded-t-2xl"
            >
              {/* Soft outer flap highlight */}
              <div
                className="h-full w-full rounded-t-2xl"
                style={{
                  background:
                    'linear-gradient(180deg, #7444a8 0%, #562f82 78%, #47256d 100%)',
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  filter: 'drop-shadow(0 8px 14px rgba(10, 4, 24, 0.5))',
                }}
              />
            </motion.div>

            {/* Inner Cream Letter Card (tucked cleanly inside until opened!) */}
            <motion.div
              initial={false}
              animate={
                envelopeOpen
                  ? { y: -74, opacity: 1, scale: 1, rotate: -1.5 }
                  : { y: 4, opacity: 0, scale: 0.94, rotate: 0 }
              }
              transition={{
                duration: 0.72,
                delay: envelopeOpen ? 0.18 : 0,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="paper-letter absolute inset-x-5 bottom-5 top-4 z-10 flex flex-col items-center justify-center rounded-xl border border-blush-200/70 px-4 text-center"
            >
              <span className="font-handwriting text-2xl font-bold text-[#522473] sm:text-[1.75rem]">
                For {SURPRISE_CONFIG.herName} 🤍
              </span>
              <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9b5ea8]">
                A little 2027 note
              </span>
            </motion.div>

            {/* SOLID Left & Right Flaps — completely hide the white card when closed */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-2xl"
            >
              {/* Left flap */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(135deg, #4f2c78 0%, #3d2160 65%, #311a4e 100%)',
                  clipPath: 'polygon(0 0, 52% 52%, 0 100%)',
                }}
              />
              {/* Right flap */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(225deg, #54307f 0%, #402364 65%, #321b50 100%)',
                  clipPath: 'polygon(100% 0, 48% 52%, 100% 100%)',
                }}
              />
              {/* Bottom pocket flap */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, #5e368c 0%, #47266d 55%, #381d57 100%)',
                  clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)',
                }}
              />

              {/* Delicate gold-tinted crease lines */}
              <svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 340 192"
                preserveAspectRatio="none"
                fill="none"
              >
                <path
                  d="M0 192L170 92L340 192"
                  stroke="rgba(253, 230, 138, 0.28)"
                  strokeWidth="1.2"
                />
                {!envelopeOpen && (
                  <path
                    d="M0 0L170 107L340 0"
                    stroke="rgba(251, 207, 232, 0.32)"
                    strokeWidth="1.3"
                  />
                )}
              </svg>

              {/* Outer satin border frame */}
              <div className="absolute inset-0 rounded-2xl border border-blush-200/30" />
            </div>

            {/* Wax Seal Wrapper (translation kept on static parent so Framer Motion never shifts it!) */}
            <div className="pointer-events-none absolute left-1/2 top-[54%] z-40 -translate-x-1/2 -translate-y-1/2">
              {!envelopeOpen && (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border-2 border-champagne-200/70 animate-ping"
                />
              )}
              <motion.div
                initial={false}
                animate={
                  envelopeOpen
                    ? { scale: 0, opacity: 0, y: -14 }
                    : { scale: 1, opacity: 1, y: 0 }
                }
                transition={{ duration: 0.32, ease: 'easeOut' }}
                className="relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-champagne-100/80 bg-gradient-to-br from-champagne-200 via-blush-300 to-lavender-400 shadow-glow-gold transition-transform duration-300 group-hover:scale-110"
              >
                <Heart className="h-5 w-5 fill-[#4b1f62] text-[#4b1f62]" />
              </motion.div>
            </div>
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
