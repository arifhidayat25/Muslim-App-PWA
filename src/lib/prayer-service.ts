export interface PrayerTimes {
  fajr: string;
  sunrise: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  isha: string;
  imsak?: string;
  midnight?: string;
}

export interface PrayerApiResponse {
  code: number;
  status: string;
  data: {
    timings: {
      [key: string]: string | undefined;
    };
    date?: {
      hijri?: {
        day: string;
        month: {
          en: string;
          ar: string;
        };
        year: string;
      };
    };
  };
}

export interface QiblaResponse {
  code: number;
  status: string;
  data: {
    direction: number;
  };
}

// Interface untuk data kalender dari API Al-Adhan
export interface HijriDateInfo {
  date: {
    gregorian: {
      date: string; // "DD-MM-YYYY"
      day: string; // "01"-"31"
      month: {
        number: number;
        en: string;
      };
      year: string;
    };
  };
  hijri: {
    day: string;
    month: {
      number: number;
      en: string;
      ar: string;
    };
    year: string;
    holidays?: string[]; // Optional karena tidak semua hari ada holiday
  };
}

export interface HijriCalendarResponse {
  code: number;
  status: string;
  data: HijriDateInfo[];
}

export class PrayerService {
  static async getPrayerTimes(latitude: number, longitude: number, date?: Date): Promise<PrayerApiResponse> {
    const today = date || new Date();
    const day = today.getDate();
    const month = today.getMonth() + 1;
    const year = today.getFullYear();

    const response = await fetch(
      `https://api.aladhan.com/v1/timings/${day}-${month}-${year}?latitude=${latitude}&longitude=${longitude}&method=2`
    );
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return response.json();
  }

  static async getQiblaDirection(latitude: number, longitude: number): Promise<QiblaResponse> {
    const response = await fetch(`https://api.aladhan.com/v1/qibla/${latitude}/${longitude}`);
    if (!response.ok) throw new Error('Failed to fetch qibla direction');
    return response.json();
  }

  static async getHijriDate(date?: Date): Promise<string> {
    const today = date || new Date();
    const day = today.getDate();
    const month = today.getMonth() + 1;
    const year = today.getFullYear();

    const response = await fetch(`https://api.aladhan.com/v1/gToH/${day}-${month}-${year}`);
    if (!response.ok) throw new Error('Failed to fetch hijri date');
    const data = await response.json();
    
    if (data.code !== 200) {
      throw new Error(data.data || 'Failed to get hijri date');
    }
    
    const hijri = data.data.hijri;
    return `${hijri.day} ${hijri.month.en} ${hijri.year} Hijriyah`;
  }
  
  // Fungsi untuk mendapatkan kalender Hijriyah
  static async getHijriCalendar(year: number, month: number, latitude: number, longitude: number): Promise<HijriCalendarResponse> {
    const response = await fetch(
      `https://api.aladhan.com/v1/calendar/${year}/${month}?latitude=${latitude}&longitude=${longitude}`
    );
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (data.code !== 200) {
      throw new Error(data.data || "Gagal mengambil data kalender dari API");
    }
    
    return data;
  }

  static normalizePrayerTimes(timings: any): PrayerTimes {
    return {
      fajr: timings.Fajr || '00:00',
      sunrise: timings.Sunrise || '00:00',
      dhuhr: timings.Dhuhr || '00:00',
      asr: timings.Asr || '00:00',
      maghrib: timings.Maghrib || '00:00',
      isha: timings.Isha || '00:00',
      imsak: timings.Imsak,
      midnight: timings.Midnight,
    };
  }
}