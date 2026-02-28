import { motion } from 'motion/react';
import { useState } from 'react';
import { useStore } from '../lib/store';
import { useNavigate } from 'react-router-dom';
import { useQuranSurahList } from '../hooks/useQuranSurahList';

export function QuranPage() {
  const [search, setSearch] = useState('');
  const lastReadSurah = useStore((state) => state.lastReadSurah);
  const navigate = useNavigate();
  const { surahList, loading, error } = useQuranSurahList();

  const safeSurahList = surahList || [];
  const filteredSurah = safeSurahList.filter((surah) =>
    surah.name.toLowerCase().includes(search.toLowerCase()) ||
    surah.translation.toLowerCase().includes(search.toLowerCase()) ||
    (surah.arabicName && surah.arabicName.includes(search))
  );

  const lastRead = lastReadSurah
    ? safeSurahList.find((s) => s.number === lastReadSurah)
    : null;

  if (loading) {
    return (
      <div className="bg-background-light dark:bg-background-dark min-h-screen flex items-center justify-center font-display">
        <div className="flex flex-col items-center gap-3 text-slate-500">
          <span className="material-symbols-outlined text-primary text-4xl animate-spin">sync</span>
          <p className="text-sm font-medium">Memuat daftar surah...</p>
        </div>
      </div>
    );
  }

  if (error && safeSurahList.length === 0) {
    return (
      <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col items-center justify-center gap-3 px-6 font-display">
        <span className="material-symbols-outlined text-red-400 text-4xl">error</span>
        <p className="text-center text-slate-600 dark:text-slate-400 text-sm">{error}</p>
      </div>
    );
  }

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col pb-24 font-display">
      {/* Header */}
      <header className="flex items-center bg-white dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10 border-b border-slate-100 dark:border-slate-800">
        <div className="text-slate-900 dark:text-slate-100 flex size-10 shrink-0 items-center justify-center">
          <span className="material-symbols-outlined text-primary">menu_book</span>
        </div>
        <h2 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight flex-1 text-center uppercase tracking-wider">
          Al-Qur'an
        </h2>
        <div className="w-10 flex items-center justify-end">
          <button onClick={() => navigate('/bookmarks')} className="flex cursor-pointer items-center justify-center rounded-lg h-10 w-10 text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined">bookmark</span>
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto">
        {/* Search Bar */}
        <div className="px-4 py-4 bg-white dark:bg-background-dark">
          <label className="flex min-w-40 h-12 w-full">
            <div className="flex w-full flex-1 items-stretch rounded-xl h-full border border-slate-200 dark:border-slate-800 focus-within:ring-2 focus-within:ring-primary/50 transition-all bg-slate-50 dark:bg-slate-900/50">
              <div className="text-primary flex items-center justify-center pl-4">
                <span className="material-symbols-outlined">search</span>
              </div>
              <input
                className="form-input flex w-full min-w-0 flex-1 border-none bg-transparent focus:outline-none h-full placeholder:text-slate-400 px-3 text-sm font-medium text-slate-900 dark:text-white"
                placeholder="Cari Surah atau Terjemahan..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </label>
        </div>

        {/* Last Read Widget */}
        {lastRead && !search && (
          <div className="px-4 py-2">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative flex items-stretch justify-start rounded-2xl shadow-md overflow-hidden bg-primary text-white p-5 cursor-pointer active:scale-[0.98] transition-all"
              onClick={() => navigate(`/quran/${lastRead.number}`)}
            >
              <div className="absolute right-[-20px] bottom-[-20px] opacity-20">
                <span className="material-symbols-outlined" style={{ fontSize: 96 }}>menu_book</span>
              </div>
              <div className="flex items-center gap-2 mb-4 absolute top-5 left-5">
                <span className="material-symbols-outlined text-sm">history</span>
                <p className="text-white/90 text-sm font-medium uppercase tracking-widest">Terakhir Dibaca</p>
              </div>
              <div className="flex justify-between items-end w-full mt-8">
                <div className="z-10">
                  <h3 className="text-2xl font-bold leading-tight">{lastRead.name}</h3>
                  <p className="text-white/80 text-base font-normal mt-1">{lastRead.ayahs} Ayat</p>
                </div>
                <button className="z-10 flex items-center justify-center rounded-full bg-white text-primary px-4 py-2 text-sm font-bold shadow-md">
                  Lanjutkan
                  <span className="material-symbols-outlined ml-1 text-sm">arrow_forward_ios</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {/* Surah List */}
        <div className="px-4 mt-4">
          <div className="flex items-center justify-between pb-4">
            <h2 className="text-xl font-extrabold leading-tight tracking-tight">Daftar Surah</h2>
            <span className="text-xs text-slate-400">{filteredSurah.length} surah</span>
          </div>

          <div className="space-y-0">
            {filteredSurah.map((surah, index) => (
              <motion.div
                key={surah.number}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: Math.min(index * 0.02, 0.5) }}
                className="flex items-center gap-4 py-4 border-b border-slate-50 dark:border-slate-800/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors cursor-pointer group px-1"
                onClick={() => navigate(`/quran/${surah.number}`)}
              >
                {/* Surah Number Diamond */}
                <div className="relative flex items-center justify-center w-10 h-10 shrink-0">
                  <div className="absolute inset-0 bg-primary/10 rounded-lg rotate-45 group-hover:bg-primary/20 transition-colors" />
                  <span className="relative text-primary font-bold text-sm">{surah.number}</span>
                </div>

                {/* Surah Info */}
                <div className="flex flex-1 flex-col justify-center">
                  <div className="flex items-center justify-between">
                    <p className="text-base font-bold leading-none mb-1">{surah.name}</p>
                    <p className="text-primary font-serif text-xl" dir="rtl">{surah.arabicName}</p>
                  </div>
                  <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs font-medium uppercase tracking-tight">
                    <span>{surah.translation}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300" />
                    <span>{surah.ayahs} AYAT</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300" />
                    <span>{surah.revelation}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredSurah.length === 0 && search && (
            <div className="py-12 text-center">
              <span className="material-symbols-outlined text-slate-300 text-5xl mb-3 block">search_off</span>
              <p className="text-slate-500 font-medium">Surah "{search}" tidak ditemukan</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}