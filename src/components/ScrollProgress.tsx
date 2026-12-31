import { motion, useScroll, useSpring } from 'framer-motion';

interface ScrollProgressProps {
  visible: boolean;
}

export function ScrollProgress({ visible }: ScrollProgressProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (!visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 right-0 top-0 z-40 h-[3px] origin-left bg-gradient-to-r from-lavender-400 via-blush-300 to-champagne-200"
      style={{ scaleX }}
    />
  );
}
