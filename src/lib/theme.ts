/**
 * Semantic color token definitions for light and dark modes
 * Implements the design system for the Ramadhan 1447 H Redesign
 */

export type ThemeMode = 'light' | 'dark';

/**
 * Light mode color palette
 * Based on Sand × Olive Green design system
 */
export const lightModeColors = {
  // Backgrounds
  background: '#fefdfb', // sand-50
  secondary: '#f5f1ed', // sand-100
  
  // Primary elements
  primary: '#556b4a', // olive-600
  
  // Borders and accents
  border: '#d4b896', // sand-400
  
  // Text
  text: '#1a1a18', // dark-bg (for contrast)
  textSecondary: '#556b4a', // olive-600
} as const;

/**
 * Dark mode color palette
 * Based on Sand × Olive Green design system
 */
export const darkModeColors = {
  // Backgrounds
  background: '#1a1a18', // dark-bg
  secondary: '#2a2a28', // dark-secondary
  
  // Accents
  primary: '#8fa67a', // olive-400
  
  // Text
  text: '#c9b8a0', // sand-300
  textSecondary: '#d4b896', // sand-400
  
  // Borders
  border: '#c9b8a0', // sand-300
} as const;

/**
 * Spacing tokens
 * Defines consistent spacing values across the application
 */
export const spacingTokens = {
  gap4: '1rem', // 16px
  gap6: '1.5rem', // 24px
  gap8: '2rem', // 32px
  gap12: '3rem', // 48px
} as const;

/**
 * Border radius tokens
 * Defines consistent border radius values
 */
export const borderRadiusTokens = {
  small: '12px',
  medium: '16px',
  large: '20px',
  xlarge: '24px',
} as const;

/**
 * Animation tokens
 * Defines consistent animation values
 */
export const animationTokens = {
  transitionDuration: '250ms',
  slideUpDuration: '300ms',
  slideUpTiming: 'ease-out',
  pulseDuration: '2s',
  pulseTiming: 'infinite',
} as const;

/**
 * Get color tokens for a specific theme mode
 */
export function getColorTokens(mode: ThemeMode) {
  return mode === 'light' ? lightModeColors : darkModeColors;
}

/**
 * Color token type for TypeScript support
 */
export type ColorTokens = typeof lightModeColors;
export type SpacingTokens = typeof spacingTokens;
export type BorderRadiusTokens = typeof borderRadiusTokens;
export type AnimationTokens = typeof animationTokens;
