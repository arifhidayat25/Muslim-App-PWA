/**
 * Doa Suggester Engine
 * Rule-based system untuk suggest doa berdasarkan context
 */

export interface DoaSuggestion {
  id: string;
  title: string;
  arabic: string;
  latin: string;
  translation: string;
  category: 'time' | 'weather' | 'activity' | 'location';
  priority: number; // 1-10, higher = more important
  conditions: {
    timeOfDay?: 'dawn' | 'morning' | 'noon' | 'afternoon' | 'evening' | 'night';
    weather?: 'rain' | 'thunder' | 'clear';
    activity?: 'waking' | 'sleeping' | 'eating' | 'traveling' | 'studying';
    location?: 'mosque' | 'home' | 'traveling';
  };
}

// Database doa dengan kondisi
const DOA_DATABASE: DoaSuggestion[] = [
  // Time-based Doa
  {
    id: 'doa-pagi',
    title: 'Doa Pagi Hari',
    arabic: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ',
    latin: 'Ashbahnaa wa ashbahal mulku lillah, walhamdulillah',
    translation: 'Kami telah memasuki waktu pagi dan kerajaan hanya milik Allah, segala puji bagi Allah',
    category: 'time',
    priority: 8,
    conditions: {
      timeOfDay: 'morning'
    }
  },
  {
    id: 'doa-sore',
    title: 'Doa Sore Hari',
    arabic: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ',
    latin: 'Amsainaa wa amsaal mulku lillah, walhamdulillah',
    translation: 'Kami telah memasuki waktu sore dan kerajaan hanya milik Allah, segala puji bagi Allah',
    category: 'time',
    priority: 8,
    conditions: {
      timeOfDay: 'evening'
    }
  },
  {
    id: 'doa-sebelum-tidur',
    title: 'Doa Sebelum Tidur',
    arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    latin: 'Bismika Allahumma amuutu wa ahyaa',
    translation: 'Dengan nama-Mu ya Allah aku mati dan aku hidup',
    category: 'time',
    priority: 9,
    conditions: {
      timeOfDay: 'night'
    }
  },
  {
    id: 'doa-bangun-tidur',
    title: 'Doa Bangun Tidur',
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    latin: 'Alhamdulillahil ladzi ahyana ba\'da ma amatana wa ilaihin nusyur',
    translation: 'Segala puji bagi Allah yang telah menghidupkan kami setelah mematikan kami dan kepada-Nya kami akan kembali',
    category: 'activity',
    priority: 9,
    conditions: {
      timeOfDay: 'dawn',
      activity: 'waking'
    }
  },

  // Weather-based Doa
  {
    id: 'doa-hujan',
    title: 'Doa Ketika Hujan',
    arabic: 'اللَّهُمَّ صَيِّبًا نَافِعًا',
    latin: 'Allahumma shayyiban nafi\'a',
    translation: 'Ya Allah, turunkanlah hujan yang bermanfaat',
    category: 'weather',
    priority: 10,
    conditions: {
      weather: 'rain'
    }
  },
  {
    id: 'doa-petir',
    title: 'Doa Mendengar Petir',
    arabic: 'سُبْحَانَ الَّذِي يُسَبِّحُ الرَّعْدُ بِحَمْدِهِ وَالْمَلَائِكَةُ مِنْ خِيفَتِهِ',
    latin: 'Subhanalladzii yusabbihur ra\'du bihamdihi wal malaaikatu min khiifatihi',
    translation: 'Maha Suci Allah yang guntur bertasbih memuji-Nya dan para malaikat karena takut kepada-Nya',
    category: 'weather',
    priority: 10,
    conditions: {
      weather: 'thunder'
    }
  },

  // Activity-based Doa
  {
    id: 'doa-sebelum-makan',
    title: 'Doa Sebelum Makan',
    arabic: 'بِسْمِ اللَّهِ',
    latin: 'Bismillah',
    translation: 'Dengan menyebut nama Allah',
    category: 'activity',
    priority: 7,
    conditions: {
      activity: 'eating'
    }
  },
  {
    id: 'doa-sesudah-makan',
    title: 'Doa Sesudah Makan',
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ',
    latin: 'Alhamdulillahil ladzi ath\'amana wa saqana wa ja\'alana muslimin',
    translation: 'Segala puji bagi Allah yang telah memberi kami makan dan minum serta menjadikan kami muslim',
    category: 'activity',
    priority: 7,
    conditions: {
      activity: 'eating'
    }
  },
  {
    id: 'doa-bepergian',
    title: 'Doa Bepergian',
    arabic: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ',
    latin: 'Subhanalladzii sakhkhara lana hadza wa ma kunna lahu muqrinin',
    translation: 'Maha Suci Allah yang telah menundukkan semua ini bagi kami padahal kami sebelumnya tidak mampu menguasainya',
    category: 'activity',
    priority: 8,
    conditions: {
      activity: 'traveling'
    }
  },

  // Location-based Doa
  {
    id: 'doa-masuk-masjid',
    title: 'Doa Masuk Masjid',
    arabic: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
    latin: 'Allahummaftah lii abwaaba rahmatik',
    translation: 'Ya Allah, bukakanlah untukku pintu-pintu rahmat-Mu',
    category: 'location',
    priority: 9,
    conditions: {
      location: 'mosque'
    }
  },
  {
    id: 'doa-keluar-masjid',
    title: 'Doa Keluar Masjid',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',
    latin: 'Allahumma inni as\'aluka min fadhlika',
    translation: 'Ya Allah, sesungguhnya aku mohon kepada-Mu dari karunia-Mu',
    category: 'location',
    priority: 9,
    conditions: {
      location: 'mosque'
    }
  }
];

/**
 * Get current time of day
 */
export function getCurrentTimeOfDay(): DoaSuggestion['conditions']['timeOfDay'] {
  const hour = new Date().getHours();
  
  if (hour >= 4 && hour < 6) return 'dawn';
  if (hour >= 6 && hour < 11) return 'morning';
  if (hour >= 11 && hour < 15) return 'noon';
  if (hour >= 15 && hour < 18) return 'afternoon';
  if (hour >= 18 && hour < 20) return 'evening';
  return 'night';
}

/**
 * Get doa suggestions based on current context
 */
export function getDoaSuggestions(context?: {
  timeOfDay?: DoaSuggestion['conditions']['timeOfDay'];
  weather?: DoaSuggestion['conditions']['weather'];
  activity?: DoaSuggestion['conditions']['activity'];
  location?: DoaSuggestion['conditions']['location'];
}): DoaSuggestion[] {
  const currentContext = {
    timeOfDay: context?.timeOfDay || getCurrentTimeOfDay(),
    weather: context?.weather,
    activity: context?.activity,
    location: context?.location
  };

  // Filter doa yang match dengan context
  const matchedDoas = DOA_DATABASE.filter(doa => {
    let matches = 0;
    let totalConditions = 0;

    // Check each condition
    if (doa.conditions.timeOfDay) {
      totalConditions++;
      if (doa.conditions.timeOfDay === currentContext.timeOfDay) {
        matches++;
      }
    }

    if (doa.conditions.weather && currentContext.weather) {
      totalConditions++;
      if (doa.conditions.weather === currentContext.weather) {
        matches++;
      }
    }

    if (doa.conditions.activity && currentContext.activity) {
      totalConditions++;
      if (doa.conditions.activity === currentContext.activity) {
        matches++;
      }
    }

    if (doa.conditions.location && currentContext.location) {
      totalConditions++;
      if (doa.conditions.location === currentContext.location) {
        matches++;
      }
    }

    // Return true if at least one condition matches
    return matches > 0 && matches === totalConditions;
  });

  // Sort by priority (highest first)
  return matchedDoas.sort((a, b) => b.priority - a.priority);
}

/**
 * Get top suggestion
 */
export function getTopSuggestion(context?: Parameters<typeof getDoaSuggestions>[0]): DoaSuggestion | null {
  const suggestions = getDoaSuggestions(context);
  return suggestions.length > 0 ? suggestions[0] : null;
}

/**
 * Get all available doa
 */
export function getAllDoa(): DoaSuggestion[] {
  return DOA_DATABASE;
}
