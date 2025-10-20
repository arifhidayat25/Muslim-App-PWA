import { useState, useEffect } from 'react';
import { PrayerService } from '../lib/prayer-service';

export const useHijriDate = () => {
  const [hijriDate, setHijriDate] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchHijriDate = async () => {
      try {
        setLoading(true);
        setError(null);
        const date = await PrayerService.getHijriDate();
        setHijriDate(date);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch hijri date');
        // Fallback to mock data
        setHijriDate('22 Rabiul Akhir 1447');
      } finally {
        setLoading(false);
      }
    };

    fetchHijriDate();
  }, []);

  return { hijriDate, loading, error };
};