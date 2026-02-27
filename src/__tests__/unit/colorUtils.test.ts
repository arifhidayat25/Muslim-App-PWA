/**
 * Unit tests for color utility functions
 * Tests color conversion, contrast calculation, and theme utilities
 */

import {
  getColor,
  getAllColors,
  hexToRgb,
  rgbToHex,
  getContrastRatio,
  meetsWCAGAA,
  meetsWCAGAAA,
  getCSSVariableName,
  getThemeClass,
} from '../../lib/colorUtils';
import { lightModeColors, darkModeColors } from '../../lib/theme';

describe('Color Utilities', () => {
  describe('getColor', () => {
    it('should return correct light mode color', () => {
      const color = getColor('light', 'background');
      expect(color).toBe('#fefdfb');
    });

    it('should return correct dark mode color', () => {
      const color = getColor('dark', 'background');
      expect(color).toBe('#1a1a18');
    });

    it('should return primary color for light mode', () => {
      const color = getColor('light', 'primary');
      expect(color).toBe('#556b4a');
    });

    it('should return primary color for dark mode', () => {
      const color = getColor('dark', 'primary');
      expect(color).toBe('#8fa67a');
    });
  });

  describe('getAllColors', () => {
    it('should return all light mode colors', () => {
      const colors = getAllColors('light');
      expect(colors).toEqual(lightModeColors);
    });

    it('should return all dark mode colors', () => {
      const colors = getAllColors('dark');
      expect(colors).toEqual(darkModeColors);
    });
  });

  describe('hexToRgb', () => {
    it('should convert hex to RGB correctly', () => {
      const rgb = hexToRgb('#fefdfb');
      expect(rgb).toEqual({ r: 254, g: 253, b: 251 });
    });

    it('should handle hex without hash', () => {
      const rgb = hexToRgb('fefdfb');
      expect(rgb).toEqual({ r: 254, g: 253, b: 251 });
    });

    it('should return null for invalid hex', () => {
      const rgb = hexToRgb('invalid');
      expect(rgb).toBe(null);
    });

    it('should convert dark color correctly', () => {
      const rgb = hexToRgb('#1a1a18');
      expect(rgb).toEqual({ r: 26, g: 26, b: 24 });
    });
  });

  describe('rgbToHex', () => {
    it('should convert RGB to hex correctly', () => {
      const hex = rgbToHex(254, 253, 251);
      expect(hex).toBe('#fefdFb');
    });

    it('should handle single digit values', () => {
      const hex = rgbToHex(1, 2, 3);
      expect(hex).toBe('#010203');
    });

    it('should convert dark color correctly', () => {
      const hex = rgbToHex(26, 26, 24);
      expect(hex).toBe('#1a1a18');
    });
  });

  describe('getContrastRatio', () => {
    it('should calculate contrast ratio between light and dark colors', () => {
      const ratio = getContrastRatio('#fefdfb', '#1a1a18');
      expect(ratio).toBeGreaterThan(10);
    });

    it('should calculate contrast ratio between similar colors', () => {
      const ratio = getContrastRatio('#ffffff', '#f5f1ed');
      expect(ratio).toBeGreaterThan(1);
      expect(ratio).toBeLessThan(5);
    });

    it('should return 1 for identical colors', () => {
      const ratio = getContrastRatio('#ffffff', '#ffffff');
      expect(ratio).toBe(1);
    });

    it('should calculate contrast between olive and sand', () => {
      const ratio = getContrastRatio('#556b4a', '#fefdfb');
      expect(ratio).toBeGreaterThan(5);
    });
  });

  describe('meetsWCAGAA', () => {
    it('should return true for high contrast colors', () => {
      const meets = meetsWCAGAA('#fefdfb', '#1a1a18');
      expect(meets).toBe(true);
    });

    it('should return false for low contrast colors', () => {
      const meets = meetsWCAGAA('#ffffff', '#f5f1ed');
      expect(meets).toBe(false);
    });

    it('should validate light mode background and text', () => {
      const meets = meetsWCAGAA('#fefdfb', '#556b4a');
      expect(meets).toBe(true);
    });

    it('should validate dark mode background and text', () => {
      const meets = meetsWCAGAA('#1a1a18', '#c9b8a0');
      expect(meets).toBe(true);
    });
  });

  describe('meetsWCAGAAA', () => {
    it('should return true for very high contrast colors', () => {
      const meets = meetsWCAGAAA('#fefdfb', '#1a1a18');
      expect(meets).toBe(true);
    });

    it('should return false for medium contrast colors', () => {
      const meets = meetsWCAGAAA('#ffffff', '#f5f1ed');
      expect(meets).toBe(false);
    });
  });

  describe('getCSSVariableName', () => {
    it('should return correct CSS variable name', () => {
      const name = getCSSVariableName('background');
      expect(name).toBe('--color-background');
    });

    it('should return correct CSS variable name for primary', () => {
      const name = getCSSVariableName('primary');
      expect(name).toBe('--color-primary');
    });

    it('should return correct CSS variable name for border', () => {
      const name = getCSSVariableName('border');
      expect(name).toBe('--color-border');
    });
  });

  describe('getThemeClass', () => {
    it('should return light class for light mode', () => {
      const className = getThemeClass('light', 'bg-sand-50', 'bg-dark-bg');
      expect(className).toBe('bg-sand-50');
    });

    it('should return dark class for dark mode', () => {
      const className = getThemeClass('dark', 'bg-sand-50', 'bg-dark-bg');
      expect(className).toBe('bg-dark-bg');
    });

    it('should work with text classes', () => {
      const className = getThemeClass('light', 'text-olive-600', 'text-sand-300');
      expect(className).toBe('text-olive-600');
    });
  });
});

// Simple test runner for Node.js
function expect(value: any) {
  return {
    toBe(expected: any) {
      if (value !== expected) {
        throw new Error(`Expected ${value} to be ${expected}`);
      }
    },
    toEqual(expected: any) {
      if (JSON.stringify(value) !== JSON.stringify(expected)) {
        throw new Error(`Expected ${JSON.stringify(value)} to equal ${JSON.stringify(expected)}`);
      }
    },
    toBeGreaterThan(expected: number) {
      if (value <= expected) {
        throw new Error(`Expected ${value} to be > ${expected}`);
      }
    },
    toBeGreaterThanOrEqual(expected: number) {
      if (value < expected) {
        throw new Error(`Expected ${value} to be >= ${expected}`);
      }
    },
    toBeLessThan(expected: number) {
      if (value >= expected) {
        throw new Error(`Expected ${value} to be < ${expected}`);
      }
    },
    toBeLessThanOrEqual(expected: number) {
      if (value > expected) {
        throw new Error(`Expected ${value} to be <= ${expected}`);
      }
    },
  };
}

function describe(name: string, fn: () => void) {
  console.log(`\n${name}`);
  fn();
}

function it(name: string, fn: () => void) {
  try {
    fn();
    console.log(`  ✓ ${name}`);
  } catch (error) {
    console.error(`  ✗ ${name}`);
    console.error(`    ${(error as Error).message}`);
  }
}
