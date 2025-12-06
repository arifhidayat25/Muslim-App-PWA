/**
 * Daily Dzikr Sunnah Data
 * Morning and Evening dzikr based on authentic Sunnah
 */

export interface DzikrItem {
  id: string;
  arabic: string;
  latin: string;
  translation: string;
  count: number; // How many times to recite
  source: string; // Hadith source
  category: 'morning' | 'evening' | 'both';
}

// Morning Dzikr (Dzikr Pagi)
export const MORNING_DZIKR: DzikrItem[] = [
  {
    id: 'ayat-kursi',
    arabic: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ...',
    latin: 'Allāhu lā ilāha illā huwal-ḥayyul-qayyūm...',
    translation: 'Allah, tidak ada Tuhan selain Dia. Yang Mahahidup, Yang terus menerus mengurus (makhluk-Nya)...',
    count: 1,
    source: 'Al-Baqarah: 255',
    category: 'both'
  },
  {
    id: 'qul-huwa',
    arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ',
    latin: 'Qul huwallāhu aḥad',
    translation: 'Katakanlah: Dia-lah Allah, Yang Maha Esa',
    count: 3,
    source: 'Al-Ikhlas',
    category: 'both'
  },
  {
    id: 'qul-audhu-falaq',
    arabic: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ',
    latin: 'Qul a\'ūdhu birabbil-falaq',
    translation: 'Katakanlah: Aku berlindung kepada Tuhan Yang Menguasai subuh',
    count: 3,
    source: 'Al-Falaq',
    category: 'both'
  },
  {
    id: 'qul-audhu-nas',
    arabic: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ',
    latin: 'Qul a\'ūdhu rabbin-nās',
    translation: 'Katakanlah: Aku berlindung kepada Tuhan manusia',
    count: 3,
    source: 'An-Nas',
    category: 'both'
  },
  {
    id: 'asbahna',
    arabic: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ',
    latin: 'Aṣbaḥnā wa aṣbaḥal-mulku lillāh, walḥamdu lillāh',
    translation: 'Kami telah memasuki waktu pagi dan kerajaan hanya milik Allah, segala puji bagi Allah',
    count: 1,
    source: 'HR. Muslim',
    category: 'morning'
  },
  {
    id: 'subhanallah-100',
    arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    latin: 'Subḥānallāhi wa biḥamdih',
    translation: 'Maha Suci Allah dan segala puji bagi-Nya',
    count: 100,
    source: 'HR. Muslim',
    category: 'both'
  },
  {
    id: 'la-ilaha-illa-allah',
    arabic: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ',
    latin: 'Lā ilāha illallāhu waḥdahu lā sharīka lah',
    translation: 'Tidak ada Tuhan selain Allah Yang Maha Esa, tidak ada sekutu bagi-Nya',
    count: 10,
    source: 'HR. Ahmad',
    category: 'both'
  },
  {
    id: 'astaghfirullah',
    arabic: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ',
    latin: 'Astaghfirullāha wa atūbu ilaih',
    translation: 'Aku memohon ampun kepada Allah dan bertaubat kepada-Nya',
    count: 100,
    source: 'HR. Bukhari',
    category: 'both'
  }
];

// Evening Dzikr (Dzikr Sore)
export const EVENING_DZIKR: DzikrItem[] = [
  {
    id: 'ayat-kursi',
    arabic: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ...',
    latin: 'Allāhu lā ilāha illā huwal-ḥayyul-qayyūm...',
    translation: 'Allah, tidak ada Tuhan selain Dia. Yang Mahahidup, Yang terus menerus mengurus (makhluk-Nya)...',
    count: 1,
    source: 'Al-Baqarah: 255',
    category: 'both'
  },
  {
    id: 'qul-huwa',
    arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ',
    latin: 'Qul huwallāhu aḥad',
    translation: 'Katakanlah: Dia-lah Allah, Yang Maha Esa',
    count: 3,
    source: 'Al-Ikhlas',
    category: 'both'
  },
  {
    id: 'qul-audhu-falaq',
    arabic: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ',
    latin: 'Qul a\'ūdhu birabbil-falaq',
    translation: 'Katakanlah: Aku berlindung kepada Tuhan Yang Menguasai subuh',
    count: 3,
    source: 'Al-Falaq',
    category: 'both'
  },
  {
    id: 'qul-audhu-nas',
    arabic: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ',
    latin: 'Qul a\'ūdhu rabbin-nās',
    translation: 'Katakanlah: Aku berlindung kepada Tuhan manusia',
    count: 3,
    source: 'An-Nas',
    category: 'both'
  },
  {
    id: 'amsaina',
    arabic: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ',
    latin: 'Amsainā wa amsāl-mulku lillāh, walḥamdu lillāh',
    translation: 'Kami telah memasuki waktu sore dan kerajaan hanya milik Allah, segala puji bagi Allah',
    count: 1,
    source: 'HR. Muslim',
    category: 'evening'
  },
  {
    id: 'subhanallah-100',
    arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    latin: 'Subḥānallāhi wa biḥamdih',
    translation: 'Maha Suci Allah dan segala puji bagi-Nya',
    count: 100,
    source: 'HR. Muslim',
    category: 'both'
  },
  {
    id: 'la-ilaha-illa-allah',
    arabic: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ',
    latin: 'Lā ilāha illallāhu waḥdahu lā sharīka lah',
    translation: 'Tidak ada Tuhan selain Allah Yang Maha Esa, tidak ada sekutu bagi-Nya',
    count: 10,
    source: 'HR. Ahmad',
    category: 'both'
  },
  {
    id: 'astaghfirullah',
    arabic: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ',
    latin: 'Astaghfirullāha wa atūbu ilaih',
    translation: 'Aku memohon ampun kepada Allah dan bertaubat kepada-Nya',
    count: 100,
    source: 'HR. Bukhari',
    category: 'both'
  }
];

/**
 * Get dzikr for specific time
 */
export function getDzikrByTime(time: 'morning' | 'evening'): DzikrItem[] {
  if (time === 'morning') {
    return MORNING_DZIKR;
  }
  return EVENING_DZIKR;
}

/**
 * Get current time category
 */
export function getCurrentDzikrTime(): 'morning' | 'evening' {
  const hour = new Date().getHours();
  // Morning: 4 AM - 12 PM
  // Evening: 3 PM - 7 PM
  if (hour >= 4 && hour < 12) {
    return 'morning';
  }
  return 'evening';
}
