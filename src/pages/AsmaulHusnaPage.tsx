import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { Bookmark, ChevronLeft, ChevronRight, LayoutGrid, Search, Share2, Shuffle, Star, X } from 'lucide-react';
import asmaulHusnaData from '../../dataAsmaulHusna.json';
import { PageHeader } from '../components/ui/PageHeader';

const asmaulHusna = asmaulHusnaData.data;

export function AsmaulHusnaPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [bookmarked, setBookmarked] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showGrid, setShowGrid] = useState(false);

  const current = asmaulHusna[currentIndex];
  const featuredIndex = new Date().getDate() % 99;
  const featured = asmaulHusna[featuredIndex];

  useEffect(() => {
    const saved = localStorage.getItem('asmaulHusna_bookmarks');
    if (saved) setBookmarked(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('asmaulHusna_bookmarks', JSON.stringify(bookmarked));
  }, [bookmarked]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'Escape') {
        setShowGrid(false);
        setSearchQuery('');
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex]);

  const next = () => {
    setDirection(1);
    setCurrentIndex((i) => (i + 1) % asmaulHusna.length);
  };
  const prev = () => {
    setDirection(-1);
    setCurrentIndex((i) => (i - 1 + asmaulHusna.length) % asmaulHusna.length);
  };
  const jumpTo = (i: number) => {
    setDirection(i > currentIndex ? 1 : -1);
    setCurrentIndex(i);
    setShowGrid(false);
    setSearchQuery('');
  };
  const toggleBookmark = () => {
    setBookmarked((b) =>
      b.includes(currentIndex) ? b.filter((x) => x !== currentIndex) : [...b, currentIndex]
    );
  };
  const share = async () => {
    const text = `${current.arabic} - ${current.latin}\n${current.translation_id}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: current.latin, text });
      } catch {}
    } else {
      navigator.clipboard.writeText(text);
    }
  };

  const filtered = searchQuery
    ? asmaulHusna.filter(
        (a) =>
          a.latin.toLowerCase().includes(searchQuery.toLowerCase()) ||
          a.translation_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
          a.arabic.includes(searchQuery)
      )
    : [];

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen pb-28 text-[#0F1B17] dark:text-[#F0F5F2]">
      <PageHeader
        title="Asmaul Husna"
        subtitle="99 Nama Indah Allah SWT"
        rightElement={
          <button
            type="button"
            onClick={() => setShowGrid(true)}
            aria-label="Tampilan Grid 99 Nama"
            className="size-[38px] rounded-[13px] bg-white dark:bg-card-dark border border-border-light dark:border-white/10 shadow-ns-soft flex items-center justify-center text-primary dark:text-primary-bright"
          >
            <LayoutGrid className="size-[18px]" />
          </button>
        }
      />

      <main className="max-w-lg md:max-w-2xl lg:max-w-4xl mx-auto px-4 sm:px-6 space-y-5 mt-1">
        {/* Search Bar */}
        <div className="relative">
          <div className="flex items-center bg-white dark:bg-card-dark rounded-[14px] border border-border-light dark:border-white/10 shadow-ns-soft px-3.5 h-11 focus-within:ring-2 focus-within:ring-primary/30 transition-all">
            <Search className="size-4 text-[#75857E] shrink-0" />
            <input
              className="flex-1 bg-transparent px-2.5 text-[13px] outline-none placeholder:text-[#75857E] dark:text-white"
              placeholder="Cari nama Allah (Ar-Rahman, Al-Latif...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {searchQuery && (
            <div className="absolute top-full left-0 right-0 z-20 mt-1.5 bg-white dark:bg-card-dark rounded-2xl shadow-ns-float border border-border-light dark:border-white/10 max-h-56 overflow-y-auto divide-y divide-[#ECF1EE] dark:divide-white/5">
              {filtered.length > 0 ? (
                filtered.map((item) => (
                  <button
                    key={item.index}
                    type="button"
                    onClick={() => {
                      jumpTo(parseInt(item.index) - 1);
                      setSearchQuery('');
                    }}
                    className="w-full p-3 text-left flex items-center gap-3 hover:bg-primary-soft/40 transition-colors"
                  >
                    <div className="size-8 rounded-lg bg-primary text-white flex items-center justify-center text-xs font-bold shrink-0">
                      {item.index}
                    </div>
                    <div className="min-w-0">
                      <p className="font-display font-bold text-sm">{item.latin}</p>
                      <p className="text-xs text-[#75857E] truncate">{item.translation_id}</p>
                    </div>
                  </button>
                ))
              ) : (
                <div className="p-4 text-center text-xs text-[#75857E]">Tidak ditemukan</div>
              )}
            </div>
          )}
        </div>

        {/* Featured Hero Card (Screen 08 style) */}
        <section
          onClick={() => jumpTo(parseInt(featured.index) - 1)}
          className="relative overflow-hidden rounded-[24px] bg-grad-emerald-hero p-5 shadow-ns-card text-white cursor-pointer"
        >
          <div className="absolute -right-8 -top-8 size-36 rounded-full bg-gold/10 pointer-events-none" />
          <div className="relative z-10 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <span className="inline-block px-3 py-1 bg-white/15 rounded-full text-[10px] font-bold text-gold">
                Nama ke-{featured.index} dari 99
              </span>
              <h2 className="font-display font-bold text-xl sm:text-2xl mt-2.5 truncate">{featured.latin}</h2>
              <p className="text-[#D1E4DC] text-xs font-medium mt-0.5">{featured.translation_id}</p>
            </div>
            <p className="font-arabic text-3xl sm:text-4xl text-white shrink-0">{featured.arabic}</p>
          </div>
        </section>

        {/* Progress Bar */}
        <div>
          <div className="flex justify-between text-xs text-[#75857E] dark:text-[#8FB2A4] mb-1.5">
            <span>Nama ke-{current.index} dari 99</span>
            <button
              type="button"
              onClick={() => jumpTo(Math.floor(Math.random() * 99))}
              className="text-primary dark:text-primary-bright font-bold inline-flex items-center gap-1"
            >
              <Shuffle className="size-3.5" /> Acak
            </button>
          </div>
          <div className="w-full h-1.5 bg-[#E5EBE7] dark:bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-primary rounded-full"
              animate={{ width: `${(parseInt(current.index) / 99) * 100}%` }}
              transition={{ duration: 0.35 }}
            />
          </div>
        </div>

        {/* Interactive Flashcard */}
        <div className="relative min-h-[260px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.index}
              custom={direction}
              initial={{ x: direction > 0 ? 70 : -70, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: direction > 0 ? -70 : 70, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              className="bg-white dark:bg-card-dark rounded-[24px] p-5 sm:p-6 shadow-ns-card border border-border-light dark:border-white/10 min-h-[260px] flex flex-col justify-between text-center"
            >
              <div className="flex justify-between items-center w-full mb-3">
                <span className="text-[10.5px] font-bold text-primary bg-primary-soft dark:bg-primary/20 px-2.5 py-0.5 rounded-lg">
                  {current.index}
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={toggleBookmark}
                    aria-label="Tandai"
                    className={bookmarked.includes(currentIndex) ? 'text-gold-warm' : 'text-[#75857E] hover:text-primary'}
                  >
                    <Bookmark
                      className="size-4"
                      fill={bookmarked.includes(currentIndex) ? 'currentColor' : 'none'}
                    />
                  </button>
                  <button type="button" onClick={share} aria-label="Bagikan" className="text-[#75857E] hover:text-primary">
                    <Share2 className="size-4" />
                  </button>
                </div>
              </div>
              <div className="my-auto py-2">
                <p className="font-arabic text-4xl sm:text-5xl text-emerald-deep dark:text-white mb-3 break-words">{current.arabic}</p>
                <h3 className="font-display text-lg sm:text-xl font-bold">{current.latin}</h3>
                <p className="text-[#4D5E57] dark:text-[#D1E4DC] text-sm mt-1">{current.translation_id}</p>
                {(current as any).tafsir && (
                  <p className="text-xs text-[#75857E] mt-2.5 px-2 sm:px-4 line-clamp-2">{(current as any).tafsir}</p>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex gap-3">
          <button
            type="button"
            onClick={prev}
            className="flex-1 py-3 rounded-[14px] bg-white dark:bg-card-dark border border-border-light dark:border-white/10 shadow-ns-soft flex items-center justify-center gap-1.5 font-display font-bold text-xs"
          >
            <ChevronLeft className="size-4" />
            Sebelumnya
          </button>
          <button
            type="button"
            onClick={next}
            className="flex-1 py-3 rounded-[14px] bg-primary text-white shadow-ns-soft flex items-center justify-center gap-1.5 font-display font-bold text-xs"
          >
            Selanjutnya
            <ChevronRight className="size-4" />
          </button>
        </div>

        {/* 2-Column 99 Names Grid Preview */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display text-[15.5px] font-bold">99 Nama Allah</h2>
            <button
              type="button"
              onClick={() => setShowGrid(true)}
              className="text-primary dark:text-primary-bright text-xs font-semibold"
            >
              Lihat Semua &gt;
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {asmaulHusna.slice(0, 6).map((item, idx) => {
              const isFav = bookmarked.includes(idx);
              return (
                <button
                  type="button"
                  key={item.index}
                  onClick={() => jumpTo(idx)}
                  className="bg-white dark:bg-card-dark p-4 rounded-[18px] border border-border-light dark:border-white/10 shadow-ns-card hover:border-primary/40 transition-all text-center"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] font-bold text-primary bg-primary-soft dark:bg-primary/20 px-2 py-0.5 rounded-md">
                      {item.index}
                    </span>
                    <Star
                      className={`size-3.5 ${isFav ? 'text-gold-warm' : 'text-border-light dark:text-white/15'}`}
                      fill={isFav ? 'currentColor' : 'none'}
                    />
                  </div>
                  <p className="font-arabic text-2xl text-emerald-deep dark:text-white mb-1.5">{item.arabic}</p>
                  <p className="font-display text-xs font-bold">{item.latin}</p>
                  <p className="text-[10.5px] text-[#75857E] dark:text-[#8FB2A4] leading-tight mt-0.5 truncate">
                    {item.translation_id}
                  </p>
                </button>
              );
            })}
          </div>
        </section>
      </main>

      {/* Grid Modal */}
      <AnimatePresence>
        {showGrid && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-50 flex items-end justify-center"
            onClick={() => setShowGrid(false)}
          >
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              className="bg-white dark:bg-card-dark rounded-t-3xl p-5 sm:p-6 w-full max-w-lg md:max-w-2xl max-h-[82dvh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-display text-base font-bold">Pilih Asmaul Husna (1–99)</h3>
                <button
                  type="button"
                  onClick={() => setShowGrid(false)}
                  className="size-8 rounded-full bg-surface-subtle dark:bg-white/10 flex items-center justify-center"
                >
                  <X className="size-4" />
                </button>
              </div>
              <div className="grid grid-cols-5 sm:grid-cols-7 md:grid-cols-9 gap-2">
                {asmaulHusna.map((item) => {
                  const idx = parseInt(item.index) - 1;
                  return (
                    <button
                      key={item.index}
                      type="button"
                      onClick={() => jumpTo(idx)}
                      className={`aspect-square rounded-xl flex items-center justify-center text-xs font-bold transition-all ${
                        idx === currentIndex
                          ? 'bg-primary text-white shadow-md'
                          : 'bg-surface-subtle dark:bg-white/10 hover:bg-primary-soft text-[#0F1B17] dark:text-white'
                      } ${bookmarked.includes(idx) ? 'ring-2 ring-gold' : ''}`}
                    >
                      {item.index}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
