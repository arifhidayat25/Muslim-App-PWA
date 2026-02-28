import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getDailyHadith, refreshDailyHadith, searchHadiths, HADITH_BOOKS, CATEGORY_KEYWORDS } from '../lib/hadith-service';
import type { Hadith } from '../lib/hadith-service';
import { toast } from 'sonner';
import { HadithShareModal } from '../components/HadithShareModal';

const CATEGORIES = [
  { label: 'Adab', icon: 'star', color: 'bg-primary/10 text-primary' },
  { label: 'Ibadah', icon: 'mosque', color: 'bg-orange-100 text-orange-500' },
  { label: 'Akhlak', icon: 'favorite', color: 'bg-emerald-100 text-emerald-500' },
  { label: 'Pahala', icon: 'volunteer_activism', color: 'bg-purple-100 text-purple-500' },
  { label: 'Ilmu', icon: 'menu_book', color: 'bg-blue-100 text-blue-500' },
];

type SearchResult = { hadith: Hadith; book: string };

export function DailyHadithPage() {
  const navigate = useNavigate();
  const [dailyHadith, setDailyHadith] = useState<{ hadith: Hadith; book: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedBook, setSelectedBook] = useState<string>('bukhari');

  // Search state
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [searching, setSearching] = useState(false);

  // Category filter state
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [categoryResults, setCategoryResults] = useState<SearchResult[]>([]);
  const [loadingCategory, setLoadingCategory] = useState(false);

  // Share modal state
  const [shareTarget, setShareTarget] = useState<{ hadith: Hadith; book: string } | null>(null);

  useEffect(() => { loadDailyHadith(); }, []);

  const loadDailyHadith = async () => {
    setLoading(true);
    const daily = await getDailyHadith();
    setDailyHadith(daily);
    setLoading(false);
  };

  // Clears today's cache → always fetches a different hadith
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

  const handleShare = () => {
    if (!dailyHadith) return;
    setShareTarget(dailyHadith);
  };

  const handleSearch = async (query: string) => {
    if (!query.trim()) { setSearchResults([]); return; }
    setSearching(true);
    setActiveCategory(null);
    setCategoryResults([]);
    const results = await searchHadiths(query.trim(), 'bukhari', 10);
    setSearchResults(results);
    setSearching(false);
  };

  const handleCategoryClick = async (catLabel: string) => {
    if (activeCategory === catLabel) {
      // Deselect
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
    // Try each keyword until we get results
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
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen font-display">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-primary/10">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center size-10 rounded-full hover:bg-primary/10 transition-colors"
          >
            <span className="material-symbols-outlined text-primary">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold tracking-tight">Hadits Harian</h1>
          <button
            onClick={() => { setSearchOpen(v => !v); setActiveCategory(null); setCategoryResults([]); }}
            className="flex items-center justify-center size-10 rounded-full hover:bg-primary/10 transition-colors"
          >
            <span className="material-symbols-outlined text-primary">{searchOpen ? 'close' : 'search'}</span>
          </button>
        </div>

        {/* Inline Search Bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="px-4 pb-3">
                <div className="flex items-center gap-3 bg-slate-100 dark:bg-slate-800 rounded-xl px-3 py-2">
                  <span className="material-symbols-outlined text-slate-400 text-xl">search</span>
                  <input
                    autoFocus
                    type="text"
                    placeholder="Cari hadits... (contoh: sholat, sabar, sedekah)"
                    className="flex-1 bg-transparent text-sm outline-none placeholder-slate-400 dark:text-slate-100"
                    value={searchQuery}
                    onChange={e => {
                      setSearchQuery(e.target.value);
                      if (e.target.value.length === 0) setSearchResults([]);
                    }}
                    onKeyDown={e => e.key === 'Enter' && handleSearch(searchQuery)}
                  />
                  {searching ? (
                    <span className="material-symbols-outlined text-primary text-xl animate-spin">sync</span>
                  ) : searchQuery ? (
                    <button onClick={() => handleSearch(searchQuery)}>
                      <span className="material-symbols-outlined text-primary text-xl">send</span>
                    </button>
                  ) : null}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="pb-24">
        {/* Featured Hadith of the Day */}
        <section className="p-4">
          {loading ? (
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-[#009fb5] p-6 shadow-xl shadow-primary/20 flex items-center justify-center h-40">
              <span className="material-symbols-outlined text-white text-4xl animate-spin">sync</span>
            </div>
          ) : dailyHadith ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-[#009fb5] p-6 shadow-xl shadow-primary/20"
            >
              <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_center,_white_0%,_transparent_70%)]" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    Hadits Hari Ini
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => navigator.clipboard.writeText(dailyHadith.hadith.arab).then(() => toast.success('Disalin'))}
                      className="size-8 flex items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/40 transition-all"
                    >
                      <span className="material-symbols-outlined text-sm">content_copy</span>
                    </button>
                    <button
                      onClick={handleShare}
                      className="size-8 flex items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/40 transition-all"
                    >
                      <span className="material-symbols-outlined text-sm">share</span>
                    </button>
                  </div>
                </div>
                <div className="mb-6">
                  <p className="text-right text-2xl text-white leading-relaxed mb-4" dir="rtl" style={{ fontFamily: 'Amiri, serif', lineHeight: 1.8 }}>
                    {dailyHadith.hadith.arab}
                  </p>
                  {dailyHadith.hadith.translation && (
                    <p className="text-white/90 text-sm leading-relaxed font-medium italic">
                      "{dailyHadith.hadith.translation}"
                    </p>
                  )}
                </div>
                <div className="flex items-center justify-between border-t border-white/20 pt-4">
                  <p className="text-white/70 text-[11px] font-semibold uppercase tracking-wider">
                    {dailyHadith.book} #{dailyHadith.hadith.number}
                  </p>
                  <button
                    onClick={handleRefresh}
                    className="flex items-center gap-1.5 text-white bg-white/20 px-4 py-1.5 rounded-lg text-xs font-bold hover:bg-white/30 transition-all"
                  >
                    <span className="material-symbols-outlined text-sm">refresh</span>
                    Hadits Baru
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 text-center shadow-sm">
              <span className="material-symbols-outlined text-slate-300 text-4xl mb-2 block">error</span>
              <p className="text-slate-500 mb-4">Gagal memuat hadits</p>
              <button onClick={loadDailyHadith} className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-bold">Coba Lagi</button>
            </div>
          )}
        </section>

        {/* Search Results */}
        <AnimatePresence>
          {(searching || loadingCategory) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="px-4 py-6 flex flex-col items-center gap-3"
            >
              <span className="material-symbols-outlined text-primary text-3xl animate-spin">sync</span>
              <p className="text-slate-400 text-sm">{searching ? 'Mencari hadits...' : `Mencari hadits ${activeCategory}...`}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showResults && !searching && !loadingCategory && (
            <motion.section
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="px-4 mt-2 mb-4"
            >
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-bold text-base">
                  {activeCategory ? `Hadits tentang ${activeCategory}` : `Hasil Pencarian "${searchQuery}"`}
                </h2>
                <span className="text-slate-400 text-xs font-medium">{currentResults.length} ditemukan</span>
              </div>
              {currentResults.length === 0 ? (
                <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 text-center">
                  <span className="material-symbols-outlined text-slate-300 text-4xl mb-2 block">search_off</span>
                  <p className="text-slate-400 text-sm">Tidak ada hadits ditemukan</p>
                  <p className="text-slate-300 text-xs mt-1">Coba keyword lain</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {currentResults.map((result, i) => (
                    <motion.div
                      key={result.hadith.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04 }}
                      className="bg-white dark:bg-slate-800/50 rounded-2xl border border-primary/5 p-4"
                    >
                      <p
                        className="text-right text-lg text-slate-800 dark:text-slate-100 mb-3 leading-relaxed"
                        dir="rtl"
                        style={{ fontFamily: 'Amiri, serif', lineHeight: 1.8 }}
                      >
                        {result.hadith.arab}
                      </p>
                      {result.hadith.translation && (
                        <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed italic mb-2">
                          "{result.hadith.translation}"
                        </p>
                      )}
                      <div className="flex items-center justify-between mt-2">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          {result.book} No. {result.hadith.number}
                        </p>
                        <div className="flex gap-2">
                          <button
                            onClick={() => { const t = [result.hadith.arab, result.hadith.translation ? `"${result.hadith.translation}"` : '', `— ${result.book} No. ${result.hadith.number}`].filter(Boolean).join('\n\n'); navigator.clipboard.writeText(t); toast.success('Disalin!'); }}
                            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-500 text-xs font-semibold hover:bg-primary/10 hover:text-primary transition-all"
                          >
                            <span className="material-symbols-outlined text-sm">content_copy</span>
                            Salin
                          </button>
                          <button
                            onClick={() => setShareTarget(result)}
                            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-semibold hover:bg-primary/20 transition-all"
                          >
                            <span className="material-symbols-outlined text-sm">share</span>
                            Bagikan
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.section>
          )}
        </AnimatePresence>

        {/* Categories */}
        <section className="mt-2">
          <div className="px-4 mb-3 flex items-center justify-between">
            <h2 className="font-bold text-base">Kategori Tema</h2>
            <button
              onClick={() => navigate('/hadith/bukhari')}
              className="text-primary text-xs font-bold"
            >
              Lihat Semua
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto [scrollbar-width:none] px-4 pb-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.label}
                onClick={() => handleCategoryClick(cat.label)}
                className="flex flex-col items-center gap-2 min-w-[72px] transition-transform active:scale-95"
              >
                <div className={`size-14 rounded-2xl flex items-center justify-center transition-all ${
                  activeCategory === cat.label
                    ? 'ring-2 ring-primary ring-offset-2 ' + cat.color
                    : cat.color
                }`}>
                  <span className="material-symbols-outlined text-2xl">{cat.icon}</span>
                </div>
                <span className={`text-[11px] font-bold ${activeCategory === cat.label ? 'text-primary' : ''}`}>
                  {cat.label}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Hadith Books */}
        <section className="mt-6 px-4">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-bold text-base">Pilih Kitab Hadits</h2>
          </div>
          <div className="space-y-3">
            {HADITH_BOOKS.map((book, i) => (
              <motion.button
                key={book.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => handleBookClick(book.id)}
                className={`w-full bg-white dark:bg-slate-800/50 p-4 rounded-xl border flex gap-4 items-center text-left transition-all ${
                  selectedBook === book.id
                    ? 'border-primary/30 bg-primary/5 dark:bg-primary/10'
                    : 'border-primary/5 hover:border-primary/30'
                }`}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    {selectedBook === book.id && (
                      <span className="text-[10px] font-bold text-primary px-2 py-0.5 bg-primary/10 rounded">Aktif</span>
                    )}
                  </div>
                  <p className="text-sm font-semibold leading-relaxed text-slate-700 dark:text-slate-200">{book.name}</p>
                  <p className="text-[11px] font-bold text-slate-400">{book.total.toLocaleString('id-ID')} Hadits</p>
                </div>
                <div className="flex flex-col justify-between items-end">
                  <span className="material-symbols-outlined text-slate-300">chevron_right</span>
                </div>
              </motion.button>
            ))}
          </div>
        </section>
      </main>

      {/* Share Modal */}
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
