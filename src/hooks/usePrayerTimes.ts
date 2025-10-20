import { useState, useEffect } from 'react';
import { PrayerService, PrayerTimes } from '../lib/prayer-service';

interface Location {
  lat: number;
  lon: number;
}

export const usePrayerTimes = (location: Location | null) => {
  const [prayerTimes, setPrayerTimes] = useState<PrayerTimes | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!location) {
      setLoading(false);
      return;
    }

    const fetchPrayerTimes = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log('🕌 Fetching prayer times for location:', location);
        
        const data = await PrayerService.getPrayerTimes(location.lat, location.lon);
        
        if (data && data.data && data.data.timings) {
          // Normalize prayer times (handle both uppercase and lowercase keys)
          const normalizedTimes = PrayerService.normalizePrayerTimes(data.data.timings);
          console.log('✅ Normalized prayer times:', normalizedTimes);
          setPrayerTimes(normalizedTimes);
        } else {
          throw new Error('Invalid API response format - missing timings data');
        }
      } catch (err) {
        console.error('❌ Error fetching prayer times:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch prayer times');
        
        // Fallback to mock data
        const fallbackTimes: PrayerTimes = {
          fajr: '04:32',
          sunrise: '05:47',
          dhuhr: '11:58',
          asr: '15:17',
          maghrib: '18:02',
          isha: '19:13'
        };
        console.log('🔄 Using fallback prayer times:', fallbackTimes);
        setPrayerTimes(fallbackTimes);
      } finally {
        setLoading(false);
      }
    };

    fetchPrayerTimes();
  }, [location]);

  return { prayerTimes, loading, error };
};