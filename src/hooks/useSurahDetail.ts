import { useState, useEffect } from 'react';
import { QuranService, SurahDetail } from '../lib/quran-service';

export const useSurahDetail = (surahNumber: number) => {
  const [surahDetail, setSurahDetail] = useState<SurahDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!surahNumber || isNaN(surahNumber)) {
      setError("Nomor surah tidak valid.");
      setLoading(false);
      return;
    }

    const fetchSurahDetail = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await QuranService.getSurahDetail(surahNumber);
        setSurahDetail(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Gagal memuat detail surah');
      } finally {
        setLoading(false);
      }
    };

    fetchSurahDetail();
  }, [surahNumber]);

  return { surahDetail, loading, error };
};