import { useState, useEffect } from 'react';
import { PrayerService } from '../lib/prayer-service';

interface Location {
  lat: number;
  lon: number;
}

const KAABA_LAT = 21.4225;
const KAABA_LON = 39.8262;

/**
 * Calculates great-circle bearing in degrees [0, 360) from coordinates to the Ka'bah.
 */
export function calculateQiblaBearing(lat: number, lon: number): number {
  const phi1 = (lat * Math.PI) / 180;
  const phi2 = (KAABA_LAT * Math.PI) / 180;
  const deltaLambda = ((KAABA_LON - lon) * Math.PI) / 180;

  const y = Math.sin(deltaLambda);
  const x = Math.cos(phi1) * Math.tan(phi2) - Math.sin(phi1) * Math.cos(deltaLambda);
  const bearing = (Math.atan2(y, x) * 180) / Math.PI;

  return (bearing + 360) % 360;
}

export const useQiblaDirection = (location: Location | null) => {
  const lat = location?.lat;
  const lon = location?.lon;

  const [qiblaDirection, setQiblaDirection] = useState<number>(() =>
    lat !== undefined && lon !== undefined ? calculateQiblaBearing(lat, lon) : 0
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (lat === undefined || lon === undefined) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    const localBearing = calculateQiblaBearing(lat, lon);
    setQiblaDirection(localBearing);

    const fetchQiblaDirection = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await PrayerService.getQiblaDirection(lat, lon);
        if (!cancelled && typeof data?.data?.direction === 'number') {
          setQiblaDirection(data.data.direction);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to fetch qibla direction');
          setQiblaDirection(localBearing);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchQiblaDirection();

    return () => {
      cancelled = true;
    };
  }, [lat, lon]);

  return { qiblaDirection, loading, error };
};