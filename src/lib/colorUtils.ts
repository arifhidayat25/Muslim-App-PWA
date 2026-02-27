/**
 * Color utility functions for consistent color application
 * Provides helper functions for working with semantic color tokens
 */

import { ThemeMode, getColorTokens, ColorTokens } from './theme';

/**
 * Get a specific color from the current theme
 * @param mode - The current theme mode (light or dark)
 * @param colorKey - The semantic color key
 * @returns The hex color value
 */
export function getColor(mode: ThemeMode, colorKey: keyof ColorTokens): string {
  const colors = getColorTokens(mode);
  return colors[colorKey];
}

/**
 * Get all colors for the current theme
 * @param mode - The current theme mode (light or dark)
 * @returns All color tokens for the theme
 */
export function getAllColors(mode: ThemeMode) {
  return getColorTokens(mode);
}

/**
 * Convert hex color to RGB
 * @param hex - Hex color value (e.g., '#fefdfb')
 * @returns RGB values as object {r, g, b}
 */
export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
}

/**
 * Convert RGB to hex color
 * @param r - Red value (0-255)
 * @param g - Green value (0-255)
 * @param b - Blue value (0-255)
 * @returns Hex color value
 */
export function rgbToHex(r: number, g: number, b: number): string {
  return '#' + [r, g, b].map((x) => {
    const hex = x.toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  }).join('');
}

/**
 * Calculate contrast ratio between two colors
 * Used for WCAG accessibility compliance
 * @param hex1 - First hex color
 * @param hex2 - Second hex color
 * @returns Contrast ratio
 */
export function getContrastRatio(hex1: string, hex2: string): number {
  const rgb1 = hexToRgb(hex1);
  const rgb2 = hexToRgb(hex2);

  if (!rgb1 || !rgb2) return 0;

  const getLuminance = (r: number, g: number, b: number): number => {
    const [rs, gs, bs] = [r, g, b].map((x) => {
      x = x / 255;
      return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
  };

  const lum1 = getLuminance(rgb1.r, rgb1.g, rgb1.b);
  const lum2 = getLuminance(rgb2.r, rgb2.g, rgb2.b);

  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);

  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Check if contrast ratio meets WCAG AA standards
 * @param hex1 - First hex color
 * @param hex2 - Second hex color
 * @returns true if contrast ratio >= 4.5 (WCAG AA for normal text)
 */
export function meetsWCAGAA(hex1: string, hex2: string): boolean {
  return getContrastRatio(hex1, hex2) >= 4.5;
}

/**
 * Check if contrast ratio meets WCAG AAA standards
 * @param hex1 - First hex color
 * @param hex2 - Second hex color
 * @returns true if contrast ratio >= 7 (WCAG AAA for normal text)
 */
export function meetsWCAGAAA(hex1: string, hex2: string): boolean {
  return getContrastRatio(hex1, hex2) >= 7;
}

/**
 * Get CSS variable name for a color
 * @param colorKey - The semantic color key
 * @returns CSS variable name (e.g., '--color-primary')
 */
export function getCSSVariableName(colorKey: keyof ColorTokens): string {
  return `--color-${colorKey}`;
}

/**
 * Apply theme colors to CSS variables
 * @param mode - The current theme mode
 * @param element - The element to apply colors to (defaults to document root)
 */
export function applyThemeColors(mode: ThemeMode, element: HTMLElement = document.documentElement): void {
  const colors = getAllColors(mode);
  
  Object.entries(colors).forEach(([key, value]) => {
    const cssVarName = getCSSVariableName(key as keyof ColorTokens);
    element.style.setProperty(cssVarName, value);
  });
}

/**
 * Get theme-aware class names for styling
 * @param mode - The current theme mode
 * @param lightClass - Class name for light mode
 * @param darkClass - Class name for dark mode
 * @returns The appropriate class name
 */
export function getThemeClass(mode: ThemeMode, lightClass: string, darkClass: string): string {
  return mode === 'light' ? lightClass : darkClass;
}
