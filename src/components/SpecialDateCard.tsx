import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowDown, CalendarHeart } from 'lucide-react';
import { SURPRISE_CONFIG } from '../config/surpriseConfig';
import { fireCelebrationConfetti } from '../utils/confetti';

interface SpecialDateCardProps {
  manifested: boolean;
  onManifest: () => void;
  onNext: () => void;
}

export function SpecialDateCard({
  manifested,
  onManifest,
  onNext,
}: SpecialDateCardProps) {
  const handleMakeItHappen = () => {
    fireCelebrationConfetti();
    onManifest();
  };

  return (
    <section
      id="special-date"
      className="relative flex min-h-[100dvh] w-full flex-col justify-center px-5 py-24 sm:px-8"
    >
      <div className="mx-auto w-full max-w-xl text-center">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-10"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-blush-200/85">
            {SURPRISE_CONFIG.specialDate.eyebrow}
          </p>
          <h2 className="font-display text-3xl font-semibold text-lavender-100 sm:text-4xl md:text-5xl">
            {SURPRISE_CONFIG.specialDate.heading}
          </h2>
        </motion.div>

        {/* Keepsake Memory Ticket Card */}
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, type: 'spring', stiffness: 105 }}
          className="glass-card relative overflow-hidden rounded-[2rem] border border-champagne-200/30 p-7 shadow-glow sm:p-10"
        >
          {/* Ambient golden rim shimmer */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-48 w-80 -translate-x-1/2 rounded-full bg-gradient-to-r from-blush-400/20 via-champagne-300/25 to-lavender-400/20 blur-3xl"
          />

          {/* Top pill */}
          <div className="relative z-10 mb-6 inline-flex items-center gap-1.5 rounded-full border border-champagne-200/30 bg-champagne-300/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne-100">
            <CalendarHeart className="h-3.5 w-3.5 text-champagne-200" />
            <span>{SURPRISE_CONFIG.specialDate.tag}</span>
          </div>

          {/* Big stacked Date Display */}
          <div className="relative z-10 my-2 flex flex-col items-center">
            <span className="font-display text-7xl font-bold leading-none text-gradient-magic sm:text-8xl">
              {SURPRISE_CONFIG.specialDate.day}
            </span>
            <span className="mt-2 text-lg font-bold tracking-[0.34em] text-blush-200 sm:text-xl">
              {SURPRISE_CONFIG.specialDate.month}
            </span>
            <span className="mt-1 font-display text-2xl font-medium tracking-[0.2em] text-champagne-200/90 sm:text-3xl">
              {SURPRISE_CONFIG.specialDate.year}
            </span>
          </div>

          {/* Ticket perforation divider */}
          <div aria-hidden="true" className="relative my-7 flex items-center">
            <span className="h-px flex-1 border-t border-dashed border-lavender-200/30" />
            <span className="mx-3 text-xs text-champagne-200/75">✦</span>
            <span className="h-px flex-1 border-t border-dashed border-lavender-200/30" />
          </div>

          {/* Exact message */}
          <div className="relative z-10 space-y-3.5 text-sm leading-relaxed text-lavender-100/90 sm:text-base">
            {SURPRISE_CONFIG.specialDate.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>

          {/* Action button */}
          <div className="relative z-10 mt-8 flex flex-col items-center gap-4">
            <button
              type="button"
              onClick={handleMakeItHappen}
              className="btn-magic inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-bold tracking-wide sm:text-base"
            >
              <Sparkles className="h-4 w-4" />
              <span>{SURPRISE_CONFIG.specialDate.buttonLabel}</span>
            </button>

            <AnimatePresence>
              {manifested && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, type: 'spring', stiffness: 140 }}
                  className="rounded-2xl border border-champagne-200/35 bg-champagne-200/15 px-5 py-3 text-sm font-medium text-champagne-100 shadow-glow-gold sm:text-base"
                >
                  {SURPRISE_CONFIG.specialDate.manifestedText}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Scroll to finale */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          className="mt-10 flex justify-center"
        >
          <button
            type="button"
            onClick={onNext}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-sm font-medium text-lavender-100 transition hover:border-champagne-200/40 hover:bg-white/10 active:scale-95"
          >
            <span>One last surprise</span>
            <ArrowDown className="h-4 w-4 text-champagne-200" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
