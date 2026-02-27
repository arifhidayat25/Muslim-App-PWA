import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import asmaulHusnaData from '../../dataAsmaulHusna.json';

const asmaulHusna = asmaulHusnaData.data;

export function AsmaulHusnaPage() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [bookmarked, setBookmarked] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showGrid, setShowGrid] = useState(false);

  const current = asmaulHusna[currentIndex];
  const featuredIndex = new Date().getDate() % 99; // "Name of the Day"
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
      if (e.key === 'Escape') { setShowGrid(false); setSearchQuery(''); }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [currentIndex]);

  const next = () => { setDirection(1); setCurrentIndex((i) => (i + 1) % asmaulHusna.length); };
  const prev = () => { setDirection(-1); setCurrentIndex((i) => (i - 1 + asmaulHusna.length) % asmaulHusna.length); };
  const jumpTo = (i: number) => { setDirection(i > currentIndex ? 1 : -1); setCurrentIndex(i); setShowGrid(false); setSearchQuery(''); };
  const toggleBookmark = () => {
    setBookmarked((b) => b.includes(currentIndex) ? b.filter((x) => x !== currentIndex) : [...b, currentIndex]);
  };
  const share = async () => {
    const text = `${current.arabic} - ${current.latin}\n${current.translation_id}`;
    if (navigator.share) { try { await navigator.share({ title: current.latin, text }); } catch {} }
    else { navigator.clipboard.writeText(text); }
  };

  const filtered = searchQuery
    ? asmaulHusna.filter((a) =>
        a.latin.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.translation_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.arabic.includes(searchQuery)
      )
    : [];

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen pb-24 font-display text-slate-900 dark:text-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-4 py-4 flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-primary/10 transition-colors"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-xl font-extrabold tracking-tight">Asmaul Husna</h1>
        <button
          onClick={() => setShowGrid(true)}
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-primary/10 transition-colors"
        >
          <span className="material-symbols-outlined">grid_view</span>
        </button>
      </header>

      <main className="max-w-xl mx-auto px-4">
        {/* Search Bar */}
        <div className="relative mb-6">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <span className="material-symbols-outlined text-primary">search</span>
          </div>
          <input
            className="block w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-800 border-none rounded-xl shadow-sm focus:ring-2 focus:ring-primary outline-none placeholder-slate-400"
            placeholder="Cari Nama Allah (Transliterasi atau Arti)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {/* Search results */}
          {searchQuery && (
            <div className="absolute top-full left-0 right-0 z-20 mt-1 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 max-h-56 overflow-y-auto">
              {filtered.length > 0 ? filtered.map((item, i) => (
                <button
                  key={item.index}
                  onClick={() => { jumpTo(parseInt(item.index) - 1); setSearchQuery(''); }}
                  className={`w-full p-3 text-left flex items-center gap-3 hover:bg-primary/5 transition-colors ${i < filtered.length - 1 ? 'border-b border-slate-50 dark:border-slate-700' : ''}`}
                >
                  <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">{item.index}</div>
                  <div>
                    <p className="font-bold text-sm">{item.latin}</p>
                    <p className="text-xs text-slate-500">{item.translation_id}</p>
                  </div>
                </button>
              )) : (
                <div className="p-4 text-center text-sm text-slate-400">Tidak ditemukan</div>
              )}
            </div>
          )}
        </div>

        {/* Featured Name of the Day */}
        <section className="mb-8">
          <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-3">Nama Hari Ini</h2>
          <div className="relative overflow-hidden rounded-2xl bg-primary p-6 shadow-xl shadow-primary/20 text-white">
            <div className="absolute -top-10 -right-10 opacity-10 pointer-events-none">
              <span className="material-symbols-outlined" style={{ fontSize: 160 }}>auto_awesome</span>
            </div>
            <div className="relative z-10 flex justify-between items-start">
              <div className="flex-1">
                <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-bold mb-3 uppercase tracking-wider">
                  No. {featured.index}
                </span>
                <h3 className="text-3xl font-bold mb-1">{featured.latin}</h3>
                <p className="text-white/90 text-sm font-medium italic mb-4">{featured.translation_id}</p>
                <button
                  onClick={() => jumpTo(parseInt(featured.index) - 1)}
                  className="px-5 py-2 bg-white text-primary rounded-lg text-sm font-bold flex items-center gap-2"
                >
                  Pelajari Selengkapnya
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
              <div className="flex-shrink-0 text-center ml-4">
                <div className="text-5xl leading-none mb-3" style={{ fontFamily: 'serif' }}>{featured.arabic}</div>
              </div>
            </div>
          </div>
        </section>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-xs text-slate-500 mb-1">
            <span>Nama ke-{current.index} dari 99</span>
            <button onClick={() => jumpTo(Math.floor(Math.random() * 99))} className="text-primary font-bold">🎲 Acak</button>
          </div>
          <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-primary rounded-full"
              animate={{ width: `${(parseInt(current.index) / 99) * 100}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </div>

        {/* Main Card */}
        <div className="relative h-72 mb-6">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.index}
              custom={direction}
              initial={{ x: direction > 0 ? 80 : -80, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: direction > 0 ? -80 : 80, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="absolute inset-0 bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center text-center"
            >
              <div className="flex justify-between items-start w-full mb-4 absolute top-4 left-4 right-4">
                <span className="text-[10px] font-bold text-slate-400 bg-slate-50 dark:bg-slate-800 px-2 py-0.5 rounded-full">{current.index}</span>
                <div className="flex gap-2">
                  <button onClick={toggleBookmark} className="text-slate-400 hover:text-primary transition-colors">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: bookmarked.includes(currentIndex) ? "'FILL' 1" : "'FILL' 0" }}>
                      {bookmarked.includes(currentIndex) ? 'bookmark' : 'bookmark_border'}
                    </span>
                  </button>
                  <button onClick={share} className="text-slate-400 hover:text-primary transition-colors">
                    <span className="material-symbols-outlined">share</span>
                  </button>
                </div>
              </div>
              <div className="text-5xl text-primary mb-3" style={{ fontFamily: 'serif' }}>{current.arabic}</div>
              <h2 className="text-xl font-bold mb-1">{current.latin}</h2>
              <p className="text-slate-500 dark:text-slate-400 text-base">{current.translation_id}</p>
              {(current as any).tafsir && (
                <p className="text-xs text-slate-400 mt-3 px-4 line-clamp-2">{(current as any).tafsir}</p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex gap-3 mb-8">
          <button
            onClick={prev}
            className="flex-1 py-3 rounded-xl border-2 border-slate-200 dark:border-slate-700 flex items-center justify-center gap-2 font-bold text-slate-700 dark:text-slate-200"
          >
            <span className="material-symbols-outlined">chevron_left</span>
            Sebelumnya
          </button>
          <button
            onClick={next}
            className="flex-1 py-3 rounded-xl bg-primary text-white flex items-center justify-center gap-2 font-bold shadow-lg shadow-primary/20"
          >
            Selanjutnya
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>

        {/* 99 Names Grid */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold">99 Nama Allah</h2>
            <button onClick={() => setShowGrid(true)} className="text-primary text-sm font-bold flex items-center gap-1">
              Lihat Semua <span className="material-symbols-outlined text-sm">sort</span>
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {asmaulHusna.slice(0, 6).map((item) => (
              <div
                key={item.index}
                onClick={() => jumpTo(parseInt(item.index) - 1)}
                className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm hover:border-primary/30 transition-all group cursor-pointer"
              >
                <div className="flex justify-between items-start mb-3">
                  <span className="text-[10px] font-bold text-slate-400 bg-slate-50 dark:bg-slate-900 px-2 py-0.5 rounded-full">{item.index}</span>
                  <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors text-lg">play_circle</span>
                </div>
                <div className="text-3xl text-primary text-center mb-2" style={{ fontFamily: 'serif' }}>{item.arabic}</div>
                <div className="text-center">
                  <p className="text-sm font-bold">{item.latin}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">{item.translation_id}</p>
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={() => setShowGrid(true)}
            className="w-full mt-6 py-3 bg-primary/10 text-primary font-bold rounded-full hover:bg-primary/20 transition-all"
          >
            Muat Lebih Banyak
          </button>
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
              className="bg-white dark:bg-slate-900 rounded-t-3xl p-6 w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold">Pilih Asmaul Husna</h3>
                <button onClick={() => setShowGrid(false)} className="text-slate-400 hover:text-primary">
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
              <div className="grid grid-cols-6 gap-2">
                {asmaulHusna.map((item) => (
                  <button
                    key={item.index}
                    onClick={() => jumpTo(parseInt(item.index) - 1)}
                    className={`aspect-square rounded-xl flex items-center justify-center text-sm font-bold transition-all ${
                      parseInt(item.index) - 1 === currentIndex
                        ? 'bg-primary text-white shadow-lg'
                        : 'bg-slate-100 dark:bg-slate-800 hover:bg-primary/20 text-slate-700 dark:text-slate-300'
                    } ${bookmarked.includes(parseInt(item.index) - 1) ? 'ring-2 ring-primary/40' : ''}`}
                  >
                    {item.index}
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}