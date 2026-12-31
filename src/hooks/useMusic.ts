import { useCallback, useEffect, useState } from 'react';
import { ambientMusic } from '../utils/ambientMusic';

/**
 * Background music toggle hook.
 * Always starts OFF by default.
 */
export function useMusic() {
  const [isPlaying, setIsPlaying] = useState(false);

  const toggle = useCallback(async () => {
    if (isPlaying) {
      ambientMusic.stop();
      setIsPlaying(false);
    } else {
      try {
        await ambientMusic.start();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  }, [isPlaying]);

  useEffect(() => {
    return () => {
      ambientMusic.stop();
    };
  }, []);

  return { isPlaying, toggle };
}
