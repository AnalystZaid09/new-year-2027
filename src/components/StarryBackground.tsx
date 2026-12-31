import { useMemo } from 'react';
import { motion } from 'framer-motion';

interface Star {
  id: number;
  left: string;
  top: string;
  size: number;
  delay: number;
  duration: number;
  color: string;
}

interface FloatingParticle {
  id: number;
  left: string;
  size: number;
  delay: number;
  duration: number;
  driftX: number;
  type: 'heart' | 'spark';
  color: string;
}

// Deterministic pseudo-random helper so stars never jump on re-render
function seeded(index: number, offset: number) {
  const x = Math.sin(index * 127.1 + offset * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

const STAR_COLORS = ['#ffffff', '#fde68a', '#f9a8d4', '#e9d5ff'];
const HEART_COLORS = ['#f9a8d4', '#fbcfe8', '#d8b4fe', '#fde68a'];

export function StarryBackground() {
  const stars = useMemo<Star[]>(() => {
    return Array.from({ length: 58 }, (_, i) => ({
      id: i,
      left: `${(seeded(i, 1) * 98 + 1).toFixed(2)}%`,
      top: `${(seeded(i, 2) * 98 + 1).toFixed(2)}%`,
      size: seeded(i, 3) > 0.78 ? 3 : seeded(i, 3) > 0.4 ? 2 : 1.5,
      delay: Number((seeded(i, 4) * 5).toFixed(2)),
      duration: Number((2.8 + seeded(i, 5) * 3.4).toFixed(2)),
      color: STAR_COLORS[i % STAR_COLORS.length],
    }));
  }, []);

  const particles = useMemo<FloatingParticle[]>(() => {
    return Array.from({ length: 16 }, (_, i) => ({
      id: i,
      left: `${(seeded(i, 10) * 92 + 4).toFixed(2)}%`,
      size: i % 3 === 0 ? 13 : 9,
      delay: Number((seeded(i, 11) * 10).toFixed(2)),
      duration: Number((12 + seeded(i, 12) * 10).toFixed(2)),
      driftX: Math.round((seeded(i, 13) - 0.5) * 48),
      type: i % 2 === 0 ? 'heart' : 'spark',
      color: HEART_COLORS[i % HEART_COLORS.length],
    }));
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Soft aurora glow blobs */}
      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-lavender-400/15 blur-[95px] sm:h-96 sm:w-96" />
      <div className="absolute -right-24 top-1/3 h-72 w-72 rounded-full bg-blush-400/15 blur-[100px] sm:h-[26rem] sm:w-[26rem]" />
      <div className="absolute bottom-10 left-1/4 h-64 w-64 rounded-full bg-champagne-300/10 blur-[95px] sm:h-80 sm:w-80" />

      {/* Twinkling star field */}
      {stars.map((star) => (
        <span
          key={star.id}
          className="absolute rounded-full animate-twinkle"
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            backgroundColor: star.color,
            boxShadow: `0 0 ${star.size * 3.5}px ${star.color}`,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
          }}
        />
      ))}

      {/* Subtle drifting hearts & tiny glowing particles */}
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          initial={{ y: '108vh', opacity: 0, x: 0, scale: 0.75 }}
          animate={{
            y: '-10vh',
            opacity: [0, 0.55, 0.45, 0],
            x: [0, particle.driftX, particle.driftX * -0.5, 0],
            scale: [0.75, 1, 0.95, 0.8],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-0 select-none"
          style={{
            left: particle.left,
            color: particle.color,
          }}
        >
          {particle.type === 'heart' ? (
            <svg
              width={particle.size}
              height={particle.size}
              viewBox="0 0 24 24"
              fill="currentColor"
              style={{ filter: `drop-shadow(0 0 6px ${particle.color})` }}
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            <span
              className="block rounded-full"
              style={{
                width: `${particle.size * 0.48}px`,
                height: `${particle.size * 0.48}px`,
                backgroundColor: particle.color,
                boxShadow: `0 0 10px ${particle.color}`,
              }}
            />
          )}
        </motion.span>
      ))}
    </div>
  );
}
