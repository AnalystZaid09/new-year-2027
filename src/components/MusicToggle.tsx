import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';

interface MusicToggleProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export function MusicToggle({ isPlaying, onToggle }: MusicToggleProps) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.35 }}
      aria-label={isPlaying ? 'Turn background music off' : 'Turn background music on'}
      aria-pressed={isPlaying}
      className="safe-top safe-right fixed z-50 flex items-center gap-2 rounded-full border border-white/15 bg-midnight-900/65 px-3.5 py-2 text-xs font-medium text-lavender-100 backdrop-blur-md transition hover:border-blush-300/40 hover:bg-midnight-800/80 active:scale-95"
    >
      {isPlaying ? (
        <>
          <Volume2 className="h-3.5 w-3.5 text-champagne-200" />
          <span className="flex items-end gap-[2px] h-3" aria-hidden="true">
            {[0, 0.2, 0.4].map((delay, i) => (
              <motion.span
                key={i}
                className="w-[2px] rounded-full bg-blush-300"
                animate={{ height: ['35%', '100%', '45%'] }}
                transition={{
                  duration: 0.9,
                  repeat: Infinity,
                  delay,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </span>
          <span className="hidden sm:inline text-lavender-100/90">Music On</span>
        </>
      ) : (
        <>
          <VolumeX className="h-3.5 w-3.5 text-lavender-300/75" />
          <span className="text-lavender-200/80">Music</span>
        </>
      )}
    </motion.button>
  );
}
