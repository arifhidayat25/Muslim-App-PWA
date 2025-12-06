import { useCallback } from 'react';

/**
 * Hook for haptic feedback on supported devices
 * Provides subtle vibration feedback for user interactions
 */
export function useHaptic() {
  const vibrate = useCallback((pattern: number | number[] = 10) => {
    // Check if vibration API is supported
    if ('vibrate' in navigator) {
      try {
        navigator.vibrate(pattern);
      } catch (error) {
        console.warn('Haptic feedback failed:', error);
      }
    }
  }, []);

  const light = useCallback(() => vibrate(10), [vibrate]);
  const medium = useCallback(() => vibrate(20), [vibrate]);
  const heavy = useCallback(() => vibrate(30), [vibrate]);
  const success = useCallback(() => vibrate([10, 50, 10]), [vibrate]);
  const error = useCallback(() => vibrate([20, 100, 20, 100, 20]), [vibrate]);
  const selection = useCallback(() => vibrate(5), [vibrate]);

  return {
    vibrate,
    light,
    medium,
    heavy,
    success,
    error,
    selection,
  };
}
