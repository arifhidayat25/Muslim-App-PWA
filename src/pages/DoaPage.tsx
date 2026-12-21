import { motion } from 'motion/react';
import { useState, useMemo } from 'react';
import { Bookmark, ChevronRight, Copy, Loader2, Search, SearchX, Sunrise } from 'lucide-react';
import { toast } from 'sonner';
import { useDoaList } from '../hooks/useDoaList';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '../components/ui/PageHeader';
import { getTopSuggestion } from '../lib/doa-suggester';

export function DoaPage() {
  const { doaList, categories, loading, error } = useDoaList();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [showSuggestionDetail, setShowSuggestionDetail] = useState(false);
  const navigate = useNavigate();

  const suggestion = useMemo(() => getTopSuggestion(), []);

  const handleCopy = (text: string, title: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${title} berhasil disalin`);
  };

  const filteredDoa = useMemo(() => {
    return doaList
      .filter((doa) => selectedCategory === 'Semua' || doa.category === selectedCategory)
      .filter(
        (doa) =>
          doa.title.toLowerCase().includes(search.toLowerCase()) ||
          doa.translation.toLowerCase().includes(search.toLowerCase())
      );
  }, [doaList, selectedCategory, search]);

  if (loading) {
    return (
      <div className="bg-background-light dark:bg-background-dark min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-[#75857E]">
          <Loader2 className="size-8 text-primary animate-spin" />
          <p className="text-sm font-medium">Memuat doa...</p>
        </div>
      </div>
    );
  }

  if (error) {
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
        title="Doa Harian"
        subtitle="Kumpulan doa harian & waktu mustajab"
        rightElement={
          <button
            type="button"
            onClick={() => navigate('/bookmarks')}
            aria-label="Bookmark"
            className="size-[38px] rounded-[13px] bg-white dark:bg-card-dark border border-border-light dark:border-white/10 shadow-ns-soft flex items-center justify-center text-primary dark:text-primary-bright"
          >
            <Bookmark className="size-[18px]" />
          </button>
        }
      />

      <main className="flex-1 px-4 sm:px-6 max-w-lg md:max-w-2xl lg:max-w-4xl w-full mx-auto space-y-4 mt-1">
        {/* Search Bar */}
        <div className="flex items-center bg-white dark:bg-card-dark rounded-[14px] border border-border-light dark:border-white/10 shadow-ns-soft px-3.5 h-11 focus-within:ring-2 focus-within:ring-primary/30 transition-all">
          <Search className="size-4 text-[#75857E] dark:text-[#8FB2A4] shrink-0" />
          <input
            className="flex-1 bg-transparent px-2.5 text-[13px] text-[#0F1B17] dark:text-white placeholder:text-[#75857E] dark:placeholder:text-[#8FB2A4] outline-none"
            placeholder="Cari doa (pagi, makan, safar...)"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Time-based Suggestion Banner */}
        {suggestion && !search && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-grad-next-prayer rounded-[20px] p-4 border border-primary-tint dark:border-white/10 shadow-ns-card"
          >
            <button
              type="button"
              onClick={() => setShowSuggestionDetail((v) => !v)}
              className="w-full text-left flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="size-11 rounded-[14px] bg-white/80 dark:bg-white/10 flex items-center justify-center text-primary dark:text-gold shrink-0">
                  <Sunrise className="size-5" />
                </div>
                <div className="min-w-0">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/80 dark:bg-white/15 text-emerald-deep dark:text-white text-[9.5px] font-bold">
                    Saran Otomatis
                  </span>
                  <p className="font-display font-bold text-[15px] text-emerald-deep dark:text-white mt-1 truncate">
                    {suggestion.title}
                  </p>
                  <p className="text-[11px] text-emerald-dark dark:text-[#D1E4DC] truncate">
                    {suggestion.translation}
                  </p>
                </div>
              </div>
              <ChevronRight
                className={`size-4 text-primary dark:text-gold shrink-0 transition-transform ${
                  showSuggestionDetail ? 'rotate-90' : ''
                }`}
              />
            </button>

            {showSuggestionDetail && (
              <div className="mt-3 pt-3 border-t border-primary/15 dark:border-white/15 space-y-2">
                <p className="font-arabic text-right text-xl leading-[2.1] text-emerald-deep dark:text-white">
                  {suggestion.arabic}
                </p>
                <p className="text-[11.5px] font-semibold text-primary dark:text-primary-bright">
                  {suggestion.latin}
                </p>
                <div className="flex items-center justify-between gap-2 pt-1">
                  <p className="text-xs text-emerald-dark dark:text-[#D1E4DC] flex-1">
                    {suggestion.translation}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        `${suggestion.title}\n\n${suggestion.arabic}\n\n${suggestion.translation}`,
                        suggestion.title
                      )
                    }
                    aria-label="Salin Doa Saran"
                    className="size-8 rounded-full bg-white/80 dark:bg-white/10 flex items-center justify-center text-primary dark:text-gold shrink-0"
                  >
                    <Copy className="size-3.5" />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto py-0.5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs transition-all border ${
                selectedCategory === cat
                  ? 'bg-primary text-white border-primary font-semibold shadow-ns-soft'
                  : 'bg-white dark:bg-card-dark text-[#4D5E57] dark:text-[#D1E4DC] border-border-light dark:border-white/10 font-medium'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Doa List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredDoa.length === 0 ? (
            <div className="md:col-span-2 py-12 text-center bg-white dark:bg-card-dark rounded-[20px] border border-border-light dark:border-white/10">
              <SearchX className="size-10 text-[#75857E] mx-auto mb-2 opacity-60" />
              <p className="text-sm font-medium text-[#4D5E57] dark:text-[#8FB2A4]">Doa tidak ditemukan</p>
            </div>
          ) : (
            filteredDoa.map((doa, index) => (
              <motion.article
                key={doa.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(index * 0.03, 0.35) }}
                className="bg-white dark:bg-card-dark p-4 rounded-[20px] shadow-ns-card border border-border-light dark:border-white/10 break-words flex flex-col"
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-primary-soft dark:bg-primary/20 text-primary dark:text-primary-bright text-[10px] font-bold">
                    {doa.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(`${doa.title}\n\n${doa.arabic}\n\n${doa.translation}`, doa.title)}
                    aria-label="Salin Doa"
                    className="size-8 rounded-full flex items-center justify-center text-[#75857E] hover:text-primary hover:bg-primary-soft/50 transition-colors"
                  >
                    <Copy className="size-4" />
                  </button>
                </div>

                <h3 className="font-display font-bold text-[15px] text-[#0F1B17] dark:text-white mb-3">
                  {doa.title}
                </h3>

                <div className="p-3.5 bg-surface-subtle dark:bg-white/5 rounded-2xl border border-[#ECF1EE] dark:border-white/5 mb-3">
                  <p className="font-arabic text-right leading-[2.1] text-xl text-emerald-deep dark:text-white">
                    {doa.arabic}
                  </p>
                </div>

                <p className="text-[11.5px] font-semibold text-primary dark:text-primary-bright mb-1.5">
                  {doa.latin}
                </p>
                <p className="text-xs text-[#4D5E57] dark:text-[#D1E4DC] leading-relaxed">
                  {doa.translation}
                </p>
              </motion.article>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
