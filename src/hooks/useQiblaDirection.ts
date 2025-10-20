import { useState, useEffect } from 'react';
import { PrayerService } from '../lib/prayer-service';

interface Location {
  lat: number;
  lon: number;
}

export const useQiblaDirection = (location: Location | null) => {
  const [qiblaDirection, setQiblaDirection] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!location) {
      setLoading(false);
      return;
    }

    const fetchQiblaDirection = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await PrayerService.getQiblaDirection(location.lat, location.lon);
        setQiblaDirection(data.data.direction);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch qibla direction');
        // Fallback to mock data for Jakarta
        setQiblaDirection(294);
      } finally {
        setLoading(false);
      }
    };

    fetchQiblaDirection();
  }, [location]);

  return { qiblaDirection, loading, error };
};