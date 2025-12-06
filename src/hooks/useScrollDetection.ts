import { useState, useEffect } from 'react';

interface ScrollState {
  scrollY: number;
  scrollDirection: 'up' | 'down' | null;
  isScrolled: boolean;
  isAtTop: boolean;
  isAtBottom: boolean;
}

/**
 * Hook to detect scroll position and direction
 * Useful for auto-hiding navigation bars
 */
export function useScrollDetection(threshold = 10) {
  const [scrollState, setScrollState] = useState<ScrollState>({
    scrollY: 0,
    scrollDirection: null,
    isScrolled: false,
    isAtTop: true,
    isAtBottom: false,
  });

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const updateScrollState = () => {
      const scrollY = window.scrollY;
      const scrollDirection = scrollY > lastScrollY ? 'down' : scrollY < lastScrollY ? 'up' : null;
      const isScrolled = scrollY > threshold;
      const isAtTop = scrollY < threshold;
      const isAtBottom = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 10;

      setScrollState({
        scrollY,
        scrollDirection,
        isScrolled,
        isAtTop,
        isAtBottom,
      });

      lastScrollY = scrollY;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollState);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    
    // Initial state
    updateScrollState();

    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return scrollState;
}

/**
 * Hook to determine if element should be hidden based on scroll
 * Returns true when scrolling down, false when scrolling up or at top
 */
export function useAutoHide(threshold = 50) {
  const { scrollY, scrollDirection, isAtTop } = useScrollDetection(threshold);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    if (isAtTop) {
      setIsHidden(false);
    } else if (scrollDirection === 'down' && scrollY > threshold) {
      setIsHidden(true);
    } else if (scrollDirection === 'up') {
      setIsHidden(false);
    }
  }, [scrollDirection, scrollY, isAtTop, threshold]);

  return isHidden;
}
