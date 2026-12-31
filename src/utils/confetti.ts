import confetti from 'canvas-confetti';

const PASTEL_COLORS = ['#f9a8d4', '#fbcfe8', '#d8b4fe', '#c084fc', '#fde68a', '#ffffff'];

export function fireCelebrationConfetti() {
  const end = Date.now() + 2100;

  // Initial heart-warming center pop
  confetti({
    particleCount: 65,
    spread: 72,
    origin: { y: 0.62 },
    colors: PASTEL_COLORS,
    ticks: 240,
    scalar: 1.05,
    disableForReducedMotion: true,
  });

  // Gentle side sparkles
  const interval = window.setInterval(() => {
    if (Date.now() > end) {
      window.clearInterval(interval);
      return;
    }

    confetti({
      particleCount: 18,
      angle: 60,
      spread: 58,
      origin: { x: 0.08, y: 0.68 },
      colors: PASTEL_COLORS,
      ticks: 220,
      scalar: 0.95,
      disableForReducedMotion: true,
    });

    confetti({
      particleCount: 18,
      angle: 120,
      spread: 58,
      origin: { x: 0.92, y: 0.68 },
      colors: PASTEL_COLORS,
      ticks: 220,
      scalar: 0.95,
      disableForReducedMotion: true,
    });
  }, 340);
}

export function fireMiniSparkle() {
  confetti({
    particleCount: 38,
    spread: 60,
    startVelocity: 28,
    origin: { y: 0.65 },
    colors: PASTEL_COLORS,
    ticks: 180,
    scalar: 0.9,
    disableForReducedMotion: true,
  });
}
