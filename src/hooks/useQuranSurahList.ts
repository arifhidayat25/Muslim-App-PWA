import { useState, useEffect } from 'react';
import { QuranService, Surah } from '../lib/quran-service';

export const useQuranSurahList = () => {
  const [surahList, setSurahList] = useState<Surah[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSurahList = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log('📖 Starting to fetch surah list...');
        
        const data = await QuranService.getSurahList();
        console.log('✅ Surah list fetch completed:', data.length, 'surahs');
        
        if (data && data.length > 0) {
          setSurahList(data);
        } else {
          throw new Error('No surah data received');
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to fetch surah list';
        console.error('❌ Error in useQuranSurahList:', errorMessage);
        setError(errorMessage);
        
        // Try to get mock data as fallback
        try {
          const mockData = QuranService.getMockSurahList();
          setSurahList(mockData);
          setError(null); // Clear error since we have mock data
        } catch (mockError) {
          console.error('❌ Even mock data failed:', mockError);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchSurahList();
  }, []);

  return { surahList, loading, error };
};