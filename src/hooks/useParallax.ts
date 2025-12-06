import { useEffect, useState, RefObject } from 'react';

interface ParallaxOptions {
  speed?: number; // 0.1 to 1, lower is slower
  direction?: 'up' | 'down';
}

/**
 * Hook for parallax scroll effect
 * Returns transform value to apply to element
 */
export function useParallax(
  ref: RefObject<HTMLElement>,
  options: ParallaxOptions = {}
) {
  const { speed = 0.5, direction = 'up' } = options;
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (!ref.current) return;

    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!ref.current) return;

          const rect = ref.current.getBoundingClientRect();
          const scrolled = window.scrollY;
          const elementTop = rect.top + scrolled;
          const windowHeight = window.innerHeight;

          // Only calculate when element is in viewport
          if (rect.top < windowHeight && rect.bottom > 0) {
            const distance = scrolled - elementTop + windowHeight;
            const movement = distance * speed;
            setOffset(direction === 'up' ? -movement : movement);
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial calculation

    return () => window.removeEventListener('scroll', handleScroll);
  }, [ref, speed, direction]);

  return offset;
}

/**
 * Simple parallax hook that returns scroll-based offset
 * For lightweight parallax effects
 */
export function useSimpleParallax(speed = 0.5) {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setOffset(window.scrollY * speed);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return offset;
}
