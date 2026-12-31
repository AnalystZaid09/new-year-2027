import { motion } from 'framer-motion';
import { CalendarHeart, ArrowDown } from 'lucide-react';
import { SURPRISE_CONFIG } from '../config/surpriseConfig';

interface StoryTimelineProps {
  onNext: () => void;
}

const ACCENT_STYLES = {
  lavender: {
    dot: 'bg-lavender-300 shadow-[0_0_16px_rgba(216,180,254,0.85)]',
    badge: 'bg-lavender-400/15 text-lavender-200 border-lavender-300/25',
  },
  blush: {
    dot: 'bg-blush-300 shadow-[0_0_16px_rgba(249,168,212,0.85)]',
    badge: 'bg-blush-400/15 text-blush-100 border-blush-300/25',
  },
  champagne: {
    dot: 'bg-champagne-200 shadow-[0_0_16px_rgba(253,230,138,0.85)]',
    badge: 'bg-champagne-300/15 text-champagne-100 border-champagne-200/30',
  },
} as const;

export function StoryTimeline({ onNext }: StoryTimelineProps) {
  return (
    <section
      id="story"
      className="relative flex min-h-[100dvh] w-full flex-col justify-center px-5 py-24 sm:px-8"
    >
      <div className="mx-auto w-full max-w-2xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-blush-200/85">
            {SURPRISE_CONFIG.story.eyebrow}
          </p>
          <h2 className="font-display text-3xl font-semibold leading-tight text-lavender-100 sm:text-4xl md:text-5xl">
            {SURPRISE_CONFIG.story.heading}
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative ml-3 sm:ml-6">
          {/* Glowing vertical dashed thread */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-[9px] top-4 w-[2px] rounded-full bg-gradient-to-b from-champagne-200/60 via-blush-300/50 to-lavender-400/60"
          />

          <div className="space-y-7 sm:space-y-9">
            {SURPRISE_CONFIG.story.timeline.map((item, idx) => {
              const style = ACCENT_STYLES[item.accent];
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -16, y: 12 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  className="relative pl-10 sm:pl-12"
                >
                  {/* Node dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-[3px] top-5 h-3.5 w-3.5 rounded-full ring-4 ring-midnight-950 ${style.dot}`}
                  />

                  <div
                    className={`glass-card rounded-2xl p-5 transition duration-300 hover:-translate-y-0.5 hover:border-white/25 sm:p-6 ${
                      item.isFuturePlan
                        ? 'border-champagne-200/35 shadow-glow-gold'
                        : ''
                    }`}
                  >
                    <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide ${style.badge}`}
                      >
                        <span aria-hidden="true">{item.emoji}</span>
                        {item.dateLabel}
                      </span>
                      {item.isFuturePlan && (
                        <span className="text-[11px] font-medium text-champagne-200/90">
                          Hopefully soon ✨
                        </span>
                      )}
                    </div>
                    <p className="text-sm leading-relaxed text-lavender-100/90 sm:text-base">
                      {item.text}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Animated Scrapbook Calendar Card */}
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, type: 'spring', stiffness: 110 }}
          className="relative mx-auto mt-14 max-w-sm"
        >
          {/* Washi tape top accent */}
          <div
            aria-hidden="true"
            className="washi-tape absolute -top-3.5 left-1/2 z-20 h-6 w-28 -translate-x-1/2 -rotate-2 rounded-sm"
          />

          <div className="paper-letter relative overflow-hidden rounded-3xl p-6 text-center text-[#2c1744] sm:p-7">
            {/* Subtle binder rings */}
            <div aria-hidden="true" className="mb-4 flex justify-center gap-6">
              {[0, 1, 2].map((ring) => (
                <span
                  key={ring}
                  className="h-3 w-3 rounded-full border-2 border-[#a77cc7] bg-[#1a1033]/15"
                />
              ))}
            </div>

            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#d6b2e8] bg-[#f8ecff] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#7a45a1]">
              <CalendarHeart className="h-3.5 w-3.5" />
              {SURPRISE_CONFIG.story.calendarCard.stamp}
            </div>

            <div className="my-2 font-display text-6xl font-bold leading-none text-[#3d1c61] sm:text-7xl">
              {SURPRISE_CONFIG.story.calendarCard.day}
            </div>
            <div className="text-sm font-bold tracking-[0.26em] text-[#b4538d]">
              {SURPRISE_CONFIG.story.calendarCard.monthYear}
            </div>

            <div className="mx-auto my-4 h-px w-20 bg-gradient-to-r from-transparent via-[#c084fc]/50 to-transparent" />

            <p className="text-sm font-medium leading-relaxed text-[#4b2d69]">
              {SURPRISE_CONFIG.story.calendarCard.line}
            </p>
          </div>

          <p className="mt-5 text-center font-handwriting text-xl text-champagne-100/95 sm:text-2xl">
            {SURPRISE_CONFIG.story.calendarCard.caption}
          </p>
        </motion.div>

        {/* Smooth continuation */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          className="mt-12 flex justify-center"
        >
          <button
            type="button"
            onClick={onNext}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-sm font-medium text-lavender-100 transition hover:border-blush-300/40 hover:bg-white/10 active:scale-95"
          >
            <span>The little things</span>
            <ArrowDown className="h-4 w-4 text-blush-300" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
