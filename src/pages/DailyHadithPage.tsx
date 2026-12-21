import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { BookOpen, ChevronRight, Copy, Loader2, RefreshCw, Search, SearchX, Send, Share2, X } from 'lucide-react';
import { getDailyHadith, refreshDailyHadith, searchHadiths, HADITH_BOOKS, CATEGORY_KEYWORDS } from '../lib/hadith-service';
import type { Hadith } from '../lib/hadith-service';
import { toast } from 'sonner';
import { HadithShareModal } from '../components/HadithShareModal';
import { PageHeader } from '../components/ui/PageHeader';

const CATEGORIES = [
  { label: 'Adab', icon: 'star', color: 'bg-primary-soft text-primary dark:bg-primary/20 dark:text-primary-bright' },
  { label: 'Ibadah', icon: 'mosque', color: 'bg-amber-soft text-amber-streak dark:bg-orange-900/30 dark:text-amber-300' },
  { label: 'Akhlak', icon: 'favorite', color: 'bg-[#E6F4F2] text-[#0C7D71] dark:bg-teal-900/30 dark:text-teal-300' },
  { label: 'Pahala', icon: 'volunteer_activism', color: 'bg-gold-soft text-gold-deep dark:bg-amber-900/30 dark:text-gold' },
  { label: 'Ilmu', icon: 'menu_book', color: 'bg-purple-50 text-[#6842EB] dark:bg-purple-900/30 dark:text-purple-300' },
];

type SearchResult = { hadith: Hadith; book: string };

export function DailyHadithPage() {
  const navigate = useNavigate();
  const [dailyHadith, setDailyHadith] = useState<{ hadith: Hadith; book: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedBook, setSelectedBook] = useState<string>('bukhari');

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [searching, setSearching] = useState(false);

  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [categoryResults, setCategoryResults] = useState<SearchResult[]>([]);
  const [loadingCategory, setLoadingCategory] = useState(false);

  const [shareTarget, setShareTarget] = useState<{ hadith: Hadith; book: string } | null>(null);

  useEffect(() => {
    loadDailyHadith();
  }, []);

  const loadDailyHadith = async () => {
    setLoading(true);
    const daily = await getDailyHadith();
    setDailyHadith(daily);
    setLoading(false);
  };

  const handleRefresh = async () => {
    setLoading(true);
    const fresh = await refreshDailyHadith();
    setDailyHadith(fresh);
    setLoading(false);
  };

  const handleBookClick = (bookId: string) => {
    setSelectedBook(bookId);
    navigate(`/hadith/${bookId}`);
  };

  const handleSearch = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }
    setSearching(true);
    setActiveCategory(null);
    setCategoryResults([]);
    const results = await searchHadiths(query.trim(), 'bukhari', 10);
    setSearchResults(results);
    setSearching(false);
  };

  const handleCategoryClick = async (catLabel: string) => {
    if (activeCategory === catLabel) {
      setActiveCategory(null);
      setCategoryResults([]);
      return;
    }
    setActiveCategory(catLabel);
    setSearchOpen(false);
    setSearchQuery('');
    setSearchResults([]);
    setLoadingCategory(true);
    const keywords = CATEGORY_KEYWORDS[catLabel] ?? [catLabel.toLowerCase()];
    let results: SearchResult[] = [];
    for (const kw of keywords) {
      results = await searchHadiths(kw, 'bukhari', 8);
      if (results.length > 0) break;
    }
    setCategoryResults(results);
    setLoadingCategory(false);
  };

  const showResults = searchResults.length > 0 || categoryResults.length > 0;
  const currentResults = searchResults.length > 0 ? searchResults : categoryResults;

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#0F1B17] dark:text-[#F0F5F2] min-h-screen pb-28">
      <PageHeader
        title="Hadits Harian"
        subtitle="Update pilihan shahih setiap hari"
        rightElement={
          <button
            type="button"
            onClick={() => {
              setSearchOpen((v) => !v);
              setActiveCategory(null);
              setCategoryResults([]);
            }}
            aria-label="Cari Hadits"
            className="size-[38px] rounded-[13px] bg-white dark:bg-card-dark border border-border-light dark:border-white/10 shadow-ns-soft flex items-center justify-center text-primary dark:text-primary-bright"
          >
            {searchOpen ? <X className="size-[18px]" /> : <Search className="size-[18px]" />}
          </button>
        }
      />

      {/* Inline Search Bar */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden max-w-lg md:max-w-2xl lg:max-w-4xl mx-auto px-4 sm:px-6"
          >
            <div className="flex items-center gap-2.5 bg-white dark:bg-card-dark rounded-[14px] border border-border-light dark:border-white/10 shadow-ns-soft px-3.5 h-11 mb-3">
              <Search className="size-4 text-[#75857E] shrink-0" />
              <input
                autoFocus
                type="text"
                placeholder="Cari hadits (contoh: sholat, sabar, sedekah)..."
                className="flex-1 bg-transparent text-[13px] outline-none placeholder:text-[#75857E] dark:text-white"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (e.target.value.length === 0) setSearchResults([]);
                }}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch(searchQuery)}
              />
              {searching ? (
                <Loader2 className="size-4 text-primary animate-spin" />
              ) : searchQuery ? (
                <button type="button" onClick={() => handleSearch(searchQuery)} className="text-primary">
                  <Send className="size-4" />
                </button>
              ) : null}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="px-4 sm:px-6 max-w-lg md:max-w-2xl lg:max-w-4xl mx-auto space-y-5 mt-1">
        {/* Kitab Quick Pills */}
        <div className="flex gap-2 overflow-x-auto [scrollbar-width:none] pb-0.5">
          {HADITH_BOOKS.slice(0, 4).map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => handleBookClick(b.id)}
              className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs transition-all border ${
                selectedBook === b.id
                  ? 'bg-primary text-white border-primary font-semibold shadow-ns-soft'
                  : 'bg-white dark:bg-card-dark text-[#4D5E57] dark:text-[#D1E4DC] border-border-light dark:border-white/10 font-medium'
              }`}
            >
              {b.name.replace('HR. ', '')}
            </button>
          ))}
        </div>

        {/* Featured Hadith Card (Screen 07 style) */}
        <section>
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="font-display font-bold text-[15px]">Hadits Pilihan Hari Ini</h2>
            <span className="px-2.5 py-0.5 rounded-full bg-gold-soft text-gold-deep text-[10px] font-bold">
              Kartu Hadits
            </span>
          </div>

          {loading ? (
            <div className="rounded-[24px] bg-grad-share-emerald p-8 shadow-ns-float flex items-center justify-center h-56">
              <Loader2 className="size-8 text-gold animate-spin" />
            </div>
          ) : dailyHadith ? (
            <>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative overflow-hidden rounded-[24px] bg-grad-share-emerald p-4 shadow-ns-float"
              >
                <div className="rounded-2xl border border-[#E8C76A]/35 px-4 py-5 text-center">
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-block bg-[#E8C76A]/20 text-[#E8C76A] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                      {dailyHadith.book} No. {dailyHadith.hadith.number}
                    </span>
                    <button
                      type="button"
                      onClick={handleRefresh}
                      aria-label="Muat hadits lain"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#D1E4DC] hover:text-gold transition-colors"
                    >
                      <RefreshCw className="size-3.5" />
                      Ganti
                    </button>
                  </div>

                  <p className="font-arabic text-xl sm:text-2xl text-white leading-[2] text-center mb-4">
                    {dailyHadith.hadith.arab}
                  </p>

                  <div className="w-20 h-[1.5px] bg-[#E8C76A]/50 mx-auto mb-3.5" />

                  {dailyHadith.hadith.translation && (
                    <p className="text-[#D1E4DC] text-xs leading-relaxed mb-4">
                      “{dailyHadith.hadith.translation}”
                    </p>
                  )}

                  <p className="text-[11px] font-bold text-[#E8C76A]">
                    HR. {dailyHadith.book} #{dailyHadith.hadith.number}
                  </p>
                </div>
              </motion.div>

              <div className="flex gap-3 mt-3.5">
                <button
                  type="button"
                  onClick={() =>
                    navigator.clipboard
                      .writeText(
                        `${dailyHadith.hadith.arab}\n\n"${dailyHadith.hadith.translation}"\n— ${dailyHadith.book} No. ${dailyHadith.hadith.number}`
                      )
                      .then(() => toast.success('Hadits disalin'))
                  }
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-[14px] bg-white dark:bg-card-dark border border-border-light dark:border-white/10 shadow-ns-soft text-xs font-semibold"
                >
                  <Copy className="size-4 text-primary" />
                  Salin Hadits
                </button>
                <button
                  type="button"
                  onClick={() => setShareTarget(dailyHadith)}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-[14px] bg-gold text-emerald-deep shadow-ns-soft font-display font-bold text-xs hover:bg-gold-bright transition-colors"
                >
                  <Share2 className="size-4" />
                  Bagikan Kartu
                </button>
              </div>
            </>
          ) : (
            <div className="bg-white dark:bg-card-dark rounded-[20px] p-8 text-center border border-border-light dark:border-white/10">
              <p className="text-[#75857E] text-sm mb-3">Gagal memuat hadits hari ini</p>
              <button
                type="button"
                onClick={loadDailyHadith}
                className="bg-primary text-white px-4 py-2 rounded-xl text-xs font-bold"
              >
                Coba Lagi
              </button>
            </div>
          )}
        </section>

        {/* Search / Category Loading */}
        {(searching || loadingCategory) && (
          <div className="py-6 flex flex-col items-center gap-2">
            <Loader2 className="size-6 text-primary animate-spin" />
            <p className="text-[#75857E] text-xs">
              {searching ? 'Mencari hadits...' : `Mencari hadits ${activeCategory}...`}
            </p>
          </div>
        )}

        {/* Search / Category Results */}
        {showResults && !searching && !loadingCategory && (
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-sm">
                {activeCategory ? `Hadits tentang ${activeCategory}` : `Hasil "${searchQuery}"`}
              </h2>
              <span className="text-[#75857E] text-xs">{currentResults.length} ditemukan</span>
            </div>
            {currentResults.length === 0 ? (
              <div className="bg-white dark:bg-card-dark rounded-[20px] p-6 text-center border border-border-light dark:border-white/10">
                <SearchX className="size-8 text-[#75857E] mx-auto mb-2 opacity-60" />
                <p className="text-[#75857E] text-xs">Tidak ada hadits ditemukan</p>
              </div>
            ) : (
              currentResults.map((result, i) => (
                <motion.div
                  key={result.hadith.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="bg-white dark:bg-card-dark rounded-[20px] border border-border-light dark:border-white/10 shadow-ns-card p-4"
                >
                  <p className="font-arabic text-right text-lg text-emerald-deep dark:text-white mb-2.5 leading-loose">
                    {result.hadith.arab}
                  </p>
                  {result.hadith.translation && (
                    <p className="text-[#4D5E57] dark:text-[#D1E4DC] text-xs leading-relaxed italic mb-3">
                      “{result.hadith.translation}”
                    </p>
                  )}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10.5px] font-bold text-[#75857E] uppercase">
                      {result.book} No. {result.hadith.number}
                    </span>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          const t = [
                            result.hadith.arab,
                            result.hadith.translation ? `"${result.hadith.translation}"` : '',
                            `— ${result.book} No. ${result.hadith.number}`,
                          ]
                            .filter(Boolean)
                            .join('\n\n');
                          navigator.clipboard.writeText(t);
                          toast.success('Disalin!');
                        }}
                        className="px-2.5 py-1.5 rounded-lg bg-surface-subtle dark:bg-white/10 text-xs font-semibold flex items-center gap-1"
                      >
                        <Copy className="size-3.5 text-primary" />
                        Salin
                      </button>
                      <button
                        type="button"
                        onClick={() => setShareTarget(result)}
                        className="px-2.5 py-1.5 rounded-lg bg-primary-soft dark:bg-primary/20 text-primary dark:text-primary-bright text-xs font-semibold flex items-center gap-1"
                      >
                        <Share2 className="size-3.5" />
                        Bagikan
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </section>
        )}

        {/* Categories */}
        <section>
          <div className="mb-2.5 flex items-center justify-between">
            <h2 className="font-display font-bold text-[15px]">Kategori Tema</h2>
            <button
              type="button"
              onClick={() => navigate('/hadith/bukhari')}
              className="text-primary dark:text-primary-bright text-xs font-semibold"
            >
              Lihat Semua
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto sm:grid sm:grid-cols-5 [scrollbar-width:none] pb-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.label}
                type="button"
                onClick={() => handleCategoryClick(cat.label)}
                className="flex flex-col items-center gap-1.5 min-w-[68px] sm:min-w-0 active:scale-95 transition-transform"
              >
                <div
                  className={`size-12 sm:size-14 p-3 rounded-[16px] flex items-center justify-center transition-all ${
                    activeCategory === cat.label
                      ? `ring-2 ring-primary ring-offset-2 ${cat.color}`
                      : cat.color
                  }`}
                >
                  <span className="material-symbols-outlined text-[22px]">{cat.icon}</span>
                </div>
                <span
                  className={`text-[11px] font-semibold ${
                    activeCategory === cat.label ? 'text-primary' : 'text-[#4D5E57] dark:text-[#D1E4DC]'
                  }`}
                >
                  {cat.label}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Hadith Books */}
        <section>
          <h2 className="font-display font-bold text-[15px] mb-2.5">Pilih Kitab Hadits</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {HADITH_BOOKS.map((book) => (
              <button
                key={book.id}
                type="button"
                onClick={() => handleBookClick(book.id)}
                className={`w-full bg-white dark:bg-card-dark p-3.5 rounded-[16px] border shadow-ns-soft flex items-center justify-between gap-3 text-left transition-all ${
                  selectedBook === book.id
                    ? 'border-primary/40 bg-primary-soft/30 dark:bg-primary/10'
                    : 'border-border-light dark:border-white/10 hover:border-primary/30'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="size-10 rounded-[12px] bg-primary-soft dark:bg-primary/20 flex items-center justify-center text-primary dark:text-primary-bright shrink-0">
                    <BookOpen className="size-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display font-bold text-[13.5px] text-[#0F1B17] dark:text-white truncate">
                      {book.name}
                    </p>
                    <p className="text-[11px] text-[#75857E] dark:text-[#8FB2A4]">
                      {book.total.toLocaleString('id-ID')} Hadits Shahih
                    </p>
                  </div>
                </div>
                <ChevronRight className="size-4 text-[#75857E] shrink-0" />
              </button>
            ))}
          </div>
        </section>
      </main>

      {shareTarget && (
        <HadithShareModal
          hadith={shareTarget.hadith}
          bookName={shareTarget.book}
          open={!!shareTarget}
          onClose={() => setShareTarget(null)}
        />
      )}
    </div>
  );
}
