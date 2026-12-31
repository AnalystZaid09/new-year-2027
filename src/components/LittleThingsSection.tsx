import { motion } from 'framer-motion';
import { MessageCircleHeart, Sparkles, Smile, HeartHandshake, ArrowDown } from 'lucide-react';
import { SURPRISE_CONFIG, type LittleThingItem } from '../config/surpriseConfig';

interface LittleThingsSectionProps {
  onNext: () => void;
}

const ICONS: Record<LittleThingItem['icon'], typeof Sparkles> = {
  messages: MessageCircleHeart,
  sparkles: Sparkles,
  smile: Smile,
  heart: HeartHandshake,
};

const ICON_BADGES: Record<LittleThingItem['accent'], string> = {
  lavender: 'from-lavender-300/30 to-lavender-400/10 text-lavender-200 border-lavender-300/30',
  blush: 'from-blush-300/30 to-blush-400/10 text-blush-200 border-blush-300/30',
  champagne: 'from-champagne-200/30 to-champagne-300/10 text-champagne-200 border-champagne-200/30',
  mixed: 'from-blush-300/25 via-lavender-300/25 to-champagne-200/20 text-champagne-100 border-blush-200/30',
};

export function LittleThingsSection({ onNext }: LittleThingsSectionProps) {
  return (
    <section
      id="little-things"
      className="relative flex min-h-[100dvh] w-full flex-col justify-center px-5 py-24 sm:px-8"
    >
      <div className="mx-auto w-full max-w-3xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center sm:mb-14"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-champagne-200/85">
            {SURPRISE_CONFIG.littleThings.eyebrow}
          </p>
          <h2 className="font-display text-3xl font-semibold leading-tight text-lavender-100 sm:text-4xl md:text-5xl">
            {SURPRISE_CONFIG.littleThings.heading}
          </h2>
        </motion.div>

        {/* 4 animated scrapbook cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
          {SURPRISE_CONFIG.littleThings.cards.map((card, index) => {
            const Icon = ICONS[card.icon];
            const badgeStyle = ICON_BADGES[card.accent];
            return (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -6, rotate: 0 }}
                className={`glass-card group relative rounded-3xl p-6 transition-shadow duration-300 hover:shadow-glow sm:p-7 ${card.tilt}`}
              >
                {/* Tiny corner sparkle */}
                <span
                  aria-hidden="true"
                  className="absolute right-5 top-5 text-xs text-champagne-200/50 transition group-hover:text-champagne-200"
                >
                  ✦
                </span>

                <div
                  className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border bg-gradient-to-br ${badgeStyle}`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="font-display text-xl font-semibold text-lavender-100 sm:text-[1.35rem]">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-lavender-200/80 sm:text-[15px]">
                  {card.description}
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* Playful closing note */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-12 text-center"
        >
          <p className="mx-auto max-w-lg rounded-2xl border border-blush-200/20 bg-midnight-900/55 px-5 py-4 font-handwriting text-2xl leading-snug text-blush-100 backdrop-blur-md sm:text-[1.7rem]">
            {SURPRISE_CONFIG.littleThings.playfulNote}
          </p>

          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={onNext}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-sm font-medium text-lavender-100 transition hover:border-champagne-200/40 hover:bg-white/10 active:scale-95"
            >
              <span>Ready for 5 quick questions?</span>
              <ArrowDown className="h-4 w-4 text-champagne-200" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
