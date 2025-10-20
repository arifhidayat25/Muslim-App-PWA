import { useState, useEffect } from 'react';
import { DoaService, Doa } from '../lib/doa-service';

export const useDoaList = () => {
  const [doaList, setDoaList] = useState<Doa[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [categories, setCategories] = useState<string[]>(['Semua']);

  useEffect(() => {
    const fetchDoaList = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await DoaService.getAllDoa();
        setDoaList(data);
        
        // Ekstrak kategori unik dari data doa
        const uniqueCategories = ['Semua', ...Array.from(new Set(data.map(d => d.category)))];
        setCategories(uniqueCategories);

      } catch (err) {
        setError(err instanceof Error ? err.message : 'Gagal memuat daftar doa');
      } finally {
        setLoading(false);
      }
    };

    fetchDoaList();
  }, []);

  return { doaList, categories, loading, error };
};