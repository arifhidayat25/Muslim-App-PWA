import { useState, useEffect } from 'react';
import { PrayerService, HijriDateInfo } from '../lib/prayer-service';

export interface IslamicEvent {
  gregorianDate: string; // YYYY-MM-DD
  hijriDate: string;
  title: string;
  day: string; // "01"-"31"
  date: Date; // Untuk sorting dan comparison
}

// Hook dengan error handling yang lebih baik
export const useIslamicEvents = (year: number, month: number, latitude: number, longitude: number) => {
  const [events, setEvents] = useState<IslamicEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Validasi input
    if (!latitude || !longitude) {
      setLoading(false);
      setError("Lokasi belum diatur. Silakan atur di halaman Menu.");
      return;
    }

    if (isNaN(year) || isNaN(month) || month < 1 || month > 12) {
      setLoading(false);
      setError("Tahun atau bulan tidak valid.");
      return;
    }

    const fetchEvents = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const response = await PrayerService.getHijriCalendar(year, month, latitude, longitude);
        
        // Validasi response
        if (!response.data || !Array.isArray(response.data)) {
          throw new Error('Format data kalender tidak valid');
        }

        // Process holidays dengan error handling
        const holidays: IslamicEvent[] = [];
        
        response.data.forEach((day: HijriDateInfo) => {
          try {
            // Pastikan struktur data ada
            if (!day.hijri || !day.date || !day.date.gregorian) {
              return; // Skip jika data tidak lengkap
            }

            // Cek apakah ada holidays
            const hasHolidays = day.hijri.holidays && 
                               Array.isArray(day.hijri.holidays) && 
                               day.hijri.holidays.length > 0;

            if (hasHolidays) {
              // Konversi DD-MM-YYYY ke YYYY-MM-DD
              const [dayStr, monthStr, yearStr] = day.date.gregorian.date.split('-');
              const gregorianDate = `${yearStr}-${monthStr}-${dayStr}`;
              
              // Validasi date
              const dateObj = new Date(gregorianDate);
              if (isNaN(dateObj.getTime())) {
                console.warn('Invalid date:', gregorianDate);
                return;
              }

              holidays.push({
                gregorianDate: gregorianDate,
                hijriDate: `${day.hijri.day} ${day.hijri.month.en} ${day.hijri.year}`,
                title: day.hijri.holidays.join(', '),
                day: day.date.gregorian.day,
                date: dateObj
              });
            }
          } catch (err) {
            console.warn('Error processing day data:', err);
            // Continue processing other days
          }
        });

        // Sort events by date
        holidays.sort((a, b) => a.date.getTime() - b.date.getTime());
        setEvents(holidays);
        
      } catch (err) {
        console.error('Error fetching islamic events:', err);
        setError(err instanceof Error ? err.message : 'Gagal memuat event Islami');
        setEvents([]);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [year, month, latitude, longitude]);

  return { events, loading, error };
};
