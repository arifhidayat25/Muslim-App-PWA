import { motion } from 'motion/react';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Search, Bookmark, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../lib/store';
import { Badge } from '../components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { useQuranSurahList } from '../hooks/useQuranSurahList';

export function QuranPage() {
  const [search, setSearch] = useState('');
  const lastReadSurah = useStore((state) => state.lastReadSurah);
  const navigate = useNavigate();
  const { surahList, loading, error } = useQuranSurahList();
  
  // Safety check - ensure surahList is always an array
  const safeSurahList = surahList || [];
  
  const filteredSurah = safeSurahList.filter(surah => 
    surah.name.toLowerCase().includes(search.toLowerCase()) ||
    surah.translation.toLowerCase().includes(search.toLowerCase()) ||
    (surah.arabicName && surah.arabicName.includes(search))
  );

  const handleSurahClick = (surahNumber: number) => {
    navigate(`/quran/${surahNumber}`);
  };

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white dark:from-emerald-950/20 dark:to-background flex items-center justify-center">
        <Card className="p-8 text-center">
          <Loader2 className="size-8 animate-spin mx-auto mb-4 text-emerald-600" />
          <p>Memuat daftar surah...</p>
        </Card>
      </div>
    );
  }

  // Show error state but with fallback data
  if (error && safeSurahList.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white dark:from-emerald-950/20 dark:to-background flex items-center justify-center">
        <Card className="p-8 text-center">
          <p className="text-red-600 dark:text-red-400 mb-4">Error: {error}</p>
          <p className="text-muted-foreground">Tidak dapat memuat data surah</p>
        </Card>
      </div>
    );
  }

  const totalAyahs = safeSurahList.reduce((acc, surah) => acc + (surah.ayahs || 0), 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white dark:from-emerald-950/20 dark:to-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-700 dark:to-teal-700 text-white px-6 pt-12 pb-8">
        <h1 className="mb-2">Al-Qur'an Digital</h1>
        <p className="opacity-90">{safeSurahList.length} Surah • {totalAyahs} Ayat</p>
        {error && (
          <p className="text-yellow-200 text-sm mt-2">
            Menggunakan data offline - {error}
          </p>
        )}
      </div>

      <div className="px-6 -mt-4">
        {/* Search */}
        <Card className="p-4 shadow-lg mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Cari surah..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
        </Card>

        {/* Last Read */}
        {lastReadSurah && safeSurahList.find(s => s.number === lastReadSurah) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <Card 
              className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-5 shadow-lg cursor-pointer hover:shadow-xl transition-shadow"
              onClick={() => handleSurahClick(lastReadSurah)}
            >
              <div className="flex items-center gap-3">
                <div className="size-12 rounded-full bg-white/20 flex items-center justify-center">
                  <Bookmark className="size-6" />
                </div>
                <div className="flex-1">
                  <p className="opacity-90">Terakhir Dibaca</p>
                  <p>Surah {safeSurahList.find(s => s.number === lastReadSurah)?.name}</p>
                </div>
                <button className="px-4 py-2 bg-white/20 rounded-lg backdrop-blur-sm hover:bg-white/30 transition-colors">
                  Lanjut
                </button>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Surah List */}
        <div className="space-y-3 pb-6">
          {filteredSurah.map((surah, index) => (
            <motion.div
              key={surah.number}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.03 }}
            >
              <Card 
                className="p-4 hover:shadow-md transition-shadow cursor-pointer border-2 border-transparent hover:border-emerald-200 dark:hover:border-emerald-800"
                onClick={() => handleSurahClick(surah.number)}
              >
                <div className="flex items-center gap-4">
                  <div className="size-12 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0 font-semibold">
                    <span>{surah.number}</span>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="truncate">{surah.name}</h3>
                      <Badge variant="secondary" className="text-xs">
                        {surah.revelation}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground truncate">
                      {surah.translation} • {surah.ayahs} Ayat
                    </p>
                  </div>
                  
                  <div className="text-right flex-shrink-0">
                    <p className="text-emerald-600 dark:text-emerald-400" style={{ fontSize: '1.25rem' }}>
                      {surah.arabicName}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* No Results */}
        {filteredSurah.length === 0 && search && (
          <Card className="p-6 text-center">
            <Search className="size-12 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-muted-foreground mb-2">Surah tidak ditemukan</h3>
            <p className="text-muted-foreground">Coba kata kunci pencarian lain</p>
          </Card>
        )}

        {/* Empty State */}
        {filteredSurah.length === 0 && !search && (
          <Card className="p-6 text-center">
            <p className="text-muted-foreground">Tidak ada surah yang tersedia</p>
          </Card>
        )}
      </div>
    </div>
  );
}