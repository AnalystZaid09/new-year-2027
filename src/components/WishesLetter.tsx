import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { SURPRISE_CONFIG } from '../config/surpriseConfig';

interface WishesLetterProps {
  onNext: () => void;
}

export function WishesLetter({ onNext }: WishesLetterProps) {
  return (
    <section
      id="wishes"
      className="relative flex min-h-[100dvh] w-full flex-col justify-center px-5 py-24 sm:px-8"
    >
      <div className="mx-auto w-full max-w-2xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-champagne-200/85">
            {SURPRISE_CONFIG.wishes.eyebrow}
          </p>
          <h2 className="font-display text-3xl font-semibold leading-tight text-lavender-100 sm:text-4xl md:text-5xl">
            {SURPRISE_CONFIG.wishes.heading}
          </h2>
        </motion.div>

        {/* Handwritten digital letter card */}
        <motion.div
          initial={{ opacity: 0, y: 28, rotate: -0.6 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          {/* Top-left & top-right scrapbook washi tape */}
          <div
            aria-hidden="true"
            className="washi-tape absolute -top-3 left-6 z-20 h-6 w-24 -rotate-6 rounded-sm sm:left-10 sm:w-28"
          />
          <div
            aria-hidden="true"
            className="washi-tape absolute -top-3 right-6 z-20 h-6 w-20 rotate-6 rounded-sm sm:right-10 sm:w-24"
          />

          <article className="paper-letter relative overflow-hidden rounded-[2rem] px-6 py-9 text-[#341c4e] sm:px-11 sm:py-12">
            {/* Subtle decorative margin line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-6 top-0 hidden w-px bg-[#f472b6]/20 sm:block"
            />

            {/* Salutation */}
            <p className="font-handwriting text-3xl font-semibold text-[#5b2a82] sm:pl-4 sm:text-[2.1rem]">
              {SURPRISE_CONFIG.wishes.salutation}
            </p>

            {/* Exact wish & dua paragraphs */}
            <div className="mt-6 space-y-4 text-[15px] leading-[1.85] text-[#3d2359] sm:pl-4 sm:text-base sm:leading-[1.95]">
              {SURPRISE_CONFIG.wishes.paragraphs.map((paragraph, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: Math.min(idx * 0.05, 0.35) }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Closing & wax seal row */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#d8b4fe]/45 pt-6 sm:pl-4">
              <p className="font-handwriting text-3xl font-bold text-[#7c3591] sm:text-4xl">
                {SURPRISE_CONFIG.wishes.closing}
              </p>
              <div
                aria-hidden="true"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[#fde68a]/80 bg-gradient-to-br from-[#fbcfe8] via-[#d8b4fe] to-[#fde68a] text-lg shadow-md"
              >
                🤍
              </div>
            </div>

            {/* Personal BPT / Dr. Feenu PT postscript */}
            <p className="mt-5 rounded-2xl border border-[#e9d5ff] bg-[#f8f1ff]/80 px-4 py-3 font-handwriting text-xl leading-snug text-[#5e2f82] sm:ml-4 sm:text-[1.35rem]">
              {SURPRISE_CONFIG.wishes.postscript}
            </p>
          </article>
        </motion.div>

        {/* Playful post-letter hope */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-10 text-center"
        >
          <p className="mx-auto max-w-xl rounded-2xl border border-white/15 bg-midnight-900/55 px-5 py-4 text-sm leading-relaxed text-lavender-100/90 backdrop-blur-md sm:text-base">
            {SURPRISE_CONFIG.wishes.afterNote}
          </p>

          <div className="mt-9 flex justify-center">
            <button
              type="button"
              onClick={onNext}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-sm font-medium text-lavender-100 transition hover:border-blush-300/40 hover:bg-white/10 active:scale-95"
            >
              <span>One special date</span>
              <ArrowDown className="h-4 w-4 text-blush-300" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
