import { useEffect, useState } from 'react';
import { useScrollDetection } from './useScrollDetection';

interface DynamicTheme {
  primary: string;
  secondary: string;
  accent: string;
  opacity: number;
}

/**
 * Hook for dynamic theming based on scroll position
 * Subtly changes theme colors as user scrolls
 */
export function useDynamicTheme() {
  const { scrollY, isAtTop } = useScrollDetection();
  const [theme, setTheme] = useState<DynamicTheme>({
    primary: 'rgb(16, 185, 129)', // emerald-500
    secondary: 'rgb(20, 184, 166)', // teal-500
    accent: 'rgb(59, 130, 246)', // blue-500
    opacity: 1,
  });

  useEffect(() => {
    const maxScroll = 500; // Maximum scroll for full theme transition
    const scrollProgress = Math.min(scrollY / maxScroll, 1);

    // Interpolate between emerald and teal
    const r = Math.round(16 + (20 - 16) * scrollProgress);
    const g = Math.round(185 + (184 - 185) * scrollProgress);
    const b = Math.round(129 + (166 - 129) * scrollProgress);

    // Subtle opacity change
    const opacity = 1 - scrollProgress * 0.1; // Max 10% opacity reduction

    setTheme({
      primary: `rgb(${r}, ${g}, ${b})`,
      secondary: `rgb(20, 184, 166)`,
      accent: `rgb(59, 130, 246)`,
      opacity: Math.max(opacity, 0.9),
    });
  }, [scrollY]);

  return { theme, isAtTop };
}

/**
 * Hook for time-based dynamic theming
 * Changes theme based on time of day (prayer times aware)
 */
export function useTimeBasedTheme() {
  const [timeTheme, setTimeTheme] = useState({
    isDawn: false,
    isDay: false,
    isDusk: false,
    isNight: false,
    themeColor: 'emerald',
  });

  useEffect(() => {
    const updateTimeTheme = () => {
      const hour = new Date().getHours();

      if (hour >= 4 && hour < 6) {
        // Dawn (Subuh time)
        setTimeTheme({
          isDawn: true,
          isDay: false,
          isDusk: false,
          isNight: false,
          themeColor: 'purple', // Purple for dawn
        });
      } else if (hour >= 6 && hour < 17) {
        // Day
        setTimeTheme({
          isDawn: false,
          isDay: true,
          isDusk: false,
          isNight: false,
          themeColor: 'emerald', // Emerald for day
        });
      } else if (hour >= 17 && hour < 19) {
        // Dusk (Maghrib time)
        setTimeTheme({
          isDawn: false,
          isDay: false,
          isDusk: true,
          isNight: false,
          themeColor: 'orange', // Orange for dusk
        });
      } else {
        // Night
        setTimeTheme({
          isDawn: false,
          isDay: false,
          isDusk: false,
          isNight: true,
          themeColor: 'blue', // Blue for night
        });
      }
    };

    updateTimeTheme();
    const interval = setInterval(updateTimeTheme, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  return timeTheme;
}
