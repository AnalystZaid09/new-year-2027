import { motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { SURPRISE_CONFIG } from '../config/surpriseConfig';
import { FireworksCanvas } from './FireworksCanvas';

interface FinalSectionProps {
  onReplay: () => void;
}

export function FinalSection({ onReplay }: FinalSectionProps) {
  return (
    <section
      id="finale"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-5 py-24 text-center sm:px-8"
    >
      {/* Smooth canvas fireworks */}
      <FireworksCanvas />

      {/* Soft radial vignette behind text for effortless readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(19,10,38,0.48)_0%,rgba(11,6,23,0.12)_65%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, type: 'spring', stiffness: 100 }}
          className="glass-card rounded-[2rem] border border-white/15 px-6 py-10 sm:px-10 sm:py-12"
        >
          <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-champagne-200/30 bg-champagne-200/10 px-4 py-1.5 text-xs font-medium tracking-wide text-champagne-100">
            <Sparkles className="h-3.5 w-3.5 text-champagne-200" />
            <span>Cheers to {SURPRISE_CONFIG.year}</span>
          </div>

          <h2 className="font-display text-4xl font-bold leading-tight sm:text-5xl md:text-[3.4rem]">
            <span className="text-gradient-magic">
              {SURPRISE_CONFIG.finale.heading.replace(/\s*🎆\s*$/, '')}
            </span>{' '}
            <span className="inline-block align-middle text-[0.88em]">🎆</span>
          </h2>

          <p className="mt-4 text-base font-medium leading-relaxed text-blush-100/95 sm:text-lg">
            {SURPRISE_CONFIG.finale.subheading}
          </p>

          <div
            aria-hidden="true"
            className="mx-auto my-7 h-px w-24 bg-gradient-to-r from-transparent via-champagne-200/55 to-transparent"
          />

          <div className="space-y-3.5 text-sm leading-relaxed text-lavender-100/90 sm:text-base">
            {SURPRISE_CONFIG.finale.paragraphs.map((line, idx) => (
              <p key={idx}>{line}</p>
            ))}
          </div>

          {/* Signature */}
          <div className="mt-9">
            <p className="text-sm text-lavender-200/80">
              {SURPRISE_CONFIG.finale.signatureLead}
            </p>
            <p className="mt-1 font-handwriting text-3xl font-bold text-champagne-100 sm:text-4xl">
              {SURPRISE_CONFIG.finale.signatureName}
            </p>
            <p className="mt-1 text-xs tracking-wider text-lavender-200/55">
              {SURPRISE_CONFIG.finale.signatureSub}
            </p>
          </div>

          {/* Replay button */}
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={onReplay}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-blush-200/35 bg-white/10 px-7 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:border-champagne-200/60 hover:bg-white/15 active:scale-95"
            >
              <RotateCcw className="h-4 w-4 text-champagne-200" />
              <span>{SURPRISE_CONFIG.finale.replayLabel}</span>
            </button>
          </div>
        </motion.div>

        <p className="mt-8 text-[11px] tracking-wide text-lavender-200/45">
          Made with smiles & good duas for {SURPRISE_CONFIG.herName} ({SURPRISE_CONFIG.herNickname}) ✨
        </p>
      </div>
    </section>
  );
}
