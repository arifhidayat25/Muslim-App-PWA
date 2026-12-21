import { motion } from 'motion/react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bookmark, ChevronRight, History, Loader2, Search, SearchX } from 'lucide-react';
import { useStore } from '../lib/store';
import { useQuranSurahList } from '../hooks/useQuranSurahList';
import { PageHeader } from '../components/ui/PageHeader';

export function QuranPage() {
  const [search, setSearch] = useState('');
  const lastReadSurah = useStore((state) => state.lastReadSurah);
  const navigate = useNavigate();
  const { surahList, loading, error } = useQuranSurahList();

  const safeSurahList = surahList || [];
  const filteredSurah = safeSurahList.filter(
    (surah) =>
      surah.name.toLowerCase().includes(search.toLowerCase()) ||
      surah.translation.toLowerCase().includes(search.toLowerCase()) ||
      (surah.arabicName && surah.arabicName.includes(search))
  );

  const lastRead = lastReadSurah
    ? safeSurahList.find((s) => s.number === lastReadSurah)
    : null;

  if (loading) {
    return (
      <div className="bg-background-light dark:bg-background-dark min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-[#75857E]">
          <Loader2 className="size-8 text-primary animate-spin" />
          <p className="text-sm font-medium">Memuat daftar surah...</p>
        </div>
      </div>
    );
  }

  if (error && safeSurahList.length === 0) {
    return (
      <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col items-center justify-center gap-3 px-6">
        <span className="material-symbols-outlined text-[#D14343] text-4xl">error</span>
        <p className="text-center text-[#4D5E57] dark:text-[#8FB2A4] text-sm">{error}</p>
      </div>
    );
  }

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#0F1B17] dark:text-[#F0F5F2] min-h-screen flex flex-col pb-28">
      <PageHeader
        title="Al-Qur'an Digital"
        subtitle="114 Surah · Terjemahan & Murattal"
        showBack={false}
        rightElement={
          <button
            type="button"
            onClick={() => navigate('/bookmarks')}
            aria-label="Bookmark Ayat"
            className="size-[38px] rounded-[13px] bg-white dark:bg-card-dark border border-border-light dark:border-white/10 shadow-ns-soft flex items-center justify-center text-primary dark:text-primary-bright hover:bg-primary-soft/50 transition-colors"
          >
            <Bookmark className="size-[18px]" />
          </button>
        }
      />

      <main className="flex-1 px-4 sm:px-6 max-w-lg md:max-w-2xl lg:max-w-4xl w-full mx-auto space-y-5 mt-2">
        {/* Search Bar */}
        <div className="relative flex items-center bg-white dark:bg-card-dark rounded-[14px] border border-border-light dark:border-white/10 shadow-ns-soft px-3.5 h-11 focus-within:ring-2 focus-within:ring-primary/30 transition-all">
          <Search className="size-4 text-[#75857E] dark:text-[#8FB2A4] shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari surah atau arti (Al-Mulk, Yasin...)"
            className="flex-1 bg-transparent px-2.5 text-[13px] text-[#0F1B17] dark:text-white placeholder:text-[#75857E] dark:placeholder:text-[#8FB2A4] outline-none"
          />
        </div>

        {/* Last Read Hero Banner */}
        {lastRead && !search && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => navigate(`/quran/${lastRead.number}`)}
            className="relative overflow-hidden rounded-[22px] bg-grad-emerald-hero text-white p-4 sm:p-5 shadow-ns-card cursor-pointer active:scale-[0.99] transition-transform"
          >
            <div className="absolute -right-6 -top-6 size-32 rounded-full bg-gold/10 pointer-events-none" />
            <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold text-[#D1E4DC]">
                  <History className="size-3.5 text-gold" />
                  Terakhir Dibaca · Surah ke-{lastRead.number}
                </span>
                <h2 className="font-display font-bold text-xl mt-1.5 truncate">
                  QS. {lastRead.name}
                </h2>
                <p className="text-xs text-gold font-medium mt-0.5">
                  {lastRead.translation} · {lastRead.ayahs} Ayat
                </p>
              </div>

              <div className="text-right shrink-0">
                {lastRead.arabicName && (
                  <p className="font-arabic text-2xl text-white/95 leading-none mb-3">
                    {lastRead.arabicName}
                  </p>
                )}
                <span className="inline-flex items-center gap-1 rounded-xl bg-gold text-emerald-deep px-3.5 py-2 text-xs font-display font-bold shadow-sm">
                  Lanjutkan <ChevronRight className="size-3.5" strokeWidth={2.5} />
                </span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Surah List */}
        <section>
          <div className="flex items-center justify-between mb-3 px-0.5">
            <h2 className="font-display font-bold text-[15.5px]">Daftar Surah</h2>
            <span className="text-xs font-medium text-[#75857E] dark:text-[#8FB2A4]">
              {filteredSurah.length} surah
            </span>
          </div>

          <div className="rounded-[20px] border border-border-light dark:border-white/10 shadow-ns-card grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-px bg-white dark:bg-card-dark md:bg-[#ECF1EE] dark:md:bg-white/10 overflow-hidden">
            {filteredSurah.map((surah, index) => (
              <motion.button
                type="button"
                key={surah.number}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: Math.min(index * 0.015, 0.35) }}
                onClick={() => navigate(`/quran/${surah.number}`)}
                className="w-full text-left flex items-center gap-3.5 px-4 py-3.5 bg-white dark:bg-card-dark hover:bg-primary-soft/40 dark:hover:bg-white/5 transition-colors group"
              >
                {/* Emerald Number Badge */}
                <div className="relative flex items-center justify-center size-10 shrink-0">
                  <div className="absolute inset-0.5 bg-primary-soft dark:bg-primary/15 border border-primary-tint dark:border-primary/30 rounded-[10px] rotate-45 group-hover:bg-primary/20 transition-colors" />
                  <span className="relative font-display font-bold text-xs text-primary dark:text-primary-bright">
                    {surah.number}
                  </span>
                </div>

                {/* Surah Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display font-semibold text-sm text-[#0F1B17] dark:text-white truncate">
                      {surah.name}
                    </p>
                    <p className="font-arabic text-lg text-emerald-deep dark:text-primary-bright shrink-0">
                      {surah.arabicName}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-[#75857E] dark:text-[#8FB2A4] mt-0.5">
                    <span className="truncate">{surah.translation}</span>
                    <span>·</span>
                    <span className="shrink-0">{surah.ayahs} Ayat</span>
                    <span>·</span>
                    <span className="shrink-0">{surah.revelation}</span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          {filteredSurah.length === 0 && search && (
            <div className="py-12 text-center bg-white dark:bg-card-dark rounded-[20px] border border-border-light dark:border-white/10">
              <SearchX className="size-10 text-[#75857E] mx-auto mb-2 opacity-60" />
              <p className="text-sm font-medium text-[#4D5E57] dark:text-[#8FB2A4]">
                Surah &ldquo;{search}&rdquo; tidak ditemukan
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
