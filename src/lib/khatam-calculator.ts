/**
 * Khatam Calculator Utility
 * Calculates daily targets and progress for Quran completion
 */

export interface KhatamTarget {
  id: string;
  type: '1month' | '3month' | 'ramadhan' | 'custom';
  startDate: string; // ISO date
  targetDate: string; // ISO date
  totalAyahs: number; // Always 6236
  completedAyahs: number;
  currentSurah: number;
  currentAyah: number;
  dailyTarget: number; // Ayat per hari
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ReadProgress {
  surahNumber: number;
  ayahsRead: number[]; // Array of ayah numbers that have been read
  lastRead: string; // ISO date
  duration?: number; // Seconds spent reading
}

// Total ayat in Quran
export const TOTAL_AYAHS = 6236;

// Ayat count per surah
export const SURAH_AYAH_COUNTS: Record<number, number> = {
  1: 7, 2: 286, 3: 200, 4: 176, 5: 120, 6: 165, 7: 206, 8: 75, 9: 129, 10: 109,
  11: 123, 12: 111, 13: 43, 14: 52, 15: 99, 16: 128, 17: 111, 18: 110, 19: 98, 20: 135,
  21: 112, 22: 78, 23: 118, 24: 64, 25: 77, 26: 227, 27: 93, 28: 88, 29: 69, 30: 60,
  31: 34, 32: 30, 33: 73, 34: 54, 35: 45, 36: 83, 37: 182, 38: 88, 39: 75, 40: 85,
  41: 54, 42: 53, 43: 89, 44: 59, 45: 37, 46: 35, 47: 38, 48: 29, 49: 18, 50: 45,
  51: 60, 52: 49, 53: 62, 54: 55, 55: 78, 56: 96, 57: 29, 58: 22, 59: 24, 60: 13,
  61: 14, 62: 11, 63: 11, 64: 18, 65: 12, 66: 12, 67: 30, 68: 52, 69: 52, 70: 44,
  71: 28, 72: 28, 73: 20, 74: 56, 75: 40, 76: 31, 77: 50, 78: 40, 79: 46, 80: 42,
  81: 29, 82: 19, 83: 36, 84: 25, 85: 22, 86: 17, 87: 19, 88: 26, 89: 30, 90: 20,
  91: 15, 92: 21, 93: 11, 94: 8, 95: 8, 96: 19, 97: 5, 98: 8, 99: 8, 100: 11,
  101: 11, 102: 8, 103: 3, 104: 9, 105: 5, 106: 4, 107: 7, 108: 3, 109: 6, 110: 3,
  111: 5, 112: 4, 113: 5, 114: 6
};

/**
 * Calculate daily target based on target type
 */
export function calculateDailyTarget(type: KhatamTarget['type'], customDays?: number): number {
  let days: number;
  
  switch (type) {
    case '1month':
      days = 30;
      break;
    case '3month':
      days = 90;
      break;
    case 'ramadhan':
      days = 30;
      break;
    case 'custom':
      days = customDays || 30;
      break;
    default:
      days = 30;
  }
  
  return Math.ceil(TOTAL_AYAHS / days);
}

/**
 * Calculate days between two dates
 */
export function calculateDaysBetween(startDate: string, endDate: string): number {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end.getTime() - start.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

/**
 * Calculate target end date based on type
 */
export function calculateTargetDate(startDate: string, type: KhatamTarget['type'], customDays?: number): string {
  const start = new Date(startDate);
  let days: number;
  
  switch (type) {
    case '1month':
      days = 30;
      break;
    case '3month':
      days = 90;
      break;
    case 'ramadhan':
      days = 30;
      break;
    case 'custom':
      days = customDays || 30;
      break;
    default:
      days = 30;
  }
  
  const targetDate = new Date(start);
  targetDate.setDate(targetDate.getDate() + days);
  return targetDate.toISOString();
}

/**
 * Calculate progress percentage
 */
export function calculateProgress(completedAyahs: number): number {
  return Math.round((completedAyahs / TOTAL_AYAHS) * 100);
}

/**
 * Calculate days remaining
 */
export function calculateDaysRemaining(targetDate: string): number {
  const now = new Date();
  const target = new Date(targetDate);
  const diffTime = target.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return Math.max(0, diffDays);
}

/**
 * Check if on track (comparing actual vs expected progress)
 */
export function isOnTrack(target: KhatamTarget): boolean {
  const daysPassed = calculateDaysBetween(target.startDate, new Date().toISOString());
  const expectedAyahs = daysPassed * target.dailyTarget;
  return target.completedAyahs >= expectedAyahs;
}

/**
 * Calculate estimated completion date based on current pace
 */
export function calculateEstimatedCompletion(target: KhatamTarget): string {
  const daysPassed = calculateDaysBetween(target.startDate, new Date().toISOString());
  if (daysPassed === 0) return target.targetDate;
  
  const dailyAverage = target.completedAyahs / daysPassed;
  if (dailyAverage === 0) return target.targetDate;
  
  const remainingAyahs = TOTAL_AYAHS - target.completedAyahs;
  const daysNeeded = Math.ceil(remainingAyahs / dailyAverage);
  
  const estimatedDate = new Date();
  estimatedDate.setDate(estimatedDate.getDate() + daysNeeded);
  return estimatedDate.toISOString();
}

/**
 * Get total ayahs read up to a specific surah and ayah
 */
export function getTotalAyahsRead(surahNumber: number, ayahNumber: number): number {
  let total = 0;
  
  // Add all ayahs from previous surahs
  for (let i = 1; i < surahNumber; i++) {
    total += SURAH_AYAH_COUNTS[i] || 0;
  }
  
  // Add ayahs from current surah
  total += ayahNumber;
  
  return total;
}

/**
 * Get surah and ayah from total ayah count
 */
export function getSurahAndAyahFromTotal(totalAyahs: number): { surah: number; ayah: number } {
  let remaining = totalAyahs;
  
  for (let surah = 1; surah <= 114; surah++) {
    const ayahCount = SURAH_AYAH_COUNTS[surah] || 0;
    
    if (remaining <= ayahCount) {
      return { surah, ayah: remaining };
    }
    
    remaining -= ayahCount;
  }
  
  // If somehow we exceed, return last ayah
  return { surah: 114, ayah: SURAH_AYAH_COUNTS[114] };
}

/**
 * Create a new Khatam target
 */
export function createKhatamTarget(
  type: KhatamTarget['type'],
  customDays?: number
): Omit<KhatamTarget, 'id' | 'createdAt' | 'updatedAt'> {
  const startDate = new Date().toISOString();
  const targetDate = calculateTargetDate(startDate, type, customDays);
  const dailyTarget = calculateDailyTarget(type, customDays);
  
  return {
    type,
    startDate,
    targetDate,
    totalAyahs: TOTAL_AYAHS,
    completedAyahs: 0,
    currentSurah: 1,
    currentAyah: 0,
    dailyTarget,
    isActive: true,
  };
}
