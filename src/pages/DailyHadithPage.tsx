import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getDailyHadith, getRandomHadith, HADITH_BOOKS } from '../lib/hadith-service';
import type { Hadith } from '../lib/hadith-service';
import { toast } from 'sonner';

const CATEGORIES = [
  { label: 'Adab', icon: 'star', color: 'bg-primary/10 text-primary' },
  { label: 'Ibadah', icon: 'mosque', color: 'bg-orange-100 text-orange-500' },
  { label: 'Akhlak', icon: 'favorite', color: 'bg-emerald-100 text-emerald-500' },
  { label: 'Pahala', icon: 'volunteer_activism', color: 'bg-purple-100 text-purple-500' },
  { label: 'Ilmu', icon: 'menu_book', color: 'bg-blue-100 text-blue-500' },
];

export function DailyHadithPage() {
  const navigate = useNavigate();
  const [dailyHadith, setDailyHadith] = useState<{ hadith: Hadith; book: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedBook, setSelectedBook] = useState<string>('bukhari');

  useEffect(() => { loadDailyHadith(); }, []);

  const loadDailyHadith = async () => {
    setLoading(true);
    const daily = await getDailyHadith();
    setDailyHadith(daily);
    setLoading(false);
  };

  const loadRandomFromBook = async (bookId: string) => {
    setLoading(true);
    setSelectedBook(bookId);
    const hadith = await getRandomHadith(bookId);
    if (hadith) {
      const book = HADITH_BOOKS.find((b) => b.id === bookId);
      setDailyHadith({ hadith, book: book?.name || bookId });
    }
    setLoading(false);
  };

  const handleShare = async () => {
    if (!dailyHadith) return;
    const text = `Hadith\n\n${dailyHadith.hadith.arab}\n\n— ${dailyHadith.book} #${dailyHadith.hadith.number}`;
    if (navigator.share) {
      try { await navigator.share({ title: 'Hadith', text }); toast.success('Berhasil dibagikan'); } catch {}
    } else {
      navigator.clipboard.writeText(text);
      toast.success('Disalin ke clipboard');
    }
  };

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
          <button className="flex items-center justify-center size-10 rounded-full hover:bg-primary/10 transition-colors">
            <span className="material-symbols-outlined text-primary">search</span>
          </button>
        </div>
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
                    onClick={loadDailyHadith}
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

        {/* Categories */}
        <section className="mt-2">
          <div className="px-4 mb-3 flex items-center justify-between">
            <h2 className="font-bold text-base">Kategori Tema</h2>
            <span className="text-primary text-xs font-bold">Lihat Semua</span>
          </div>
          <div className="flex gap-3 overflow-x-auto [scrollbar-width:none] px-4 pb-2">
            {CATEGORIES.map((cat) => (
              <button key={cat.label} className="flex flex-col items-center gap-2 min-w-[72px]">
                <div className={`size-14 rounded-2xl flex items-center justify-center ${cat.color}`}>
                  <span className="material-symbols-outlined text-2xl">{cat.icon}</span>
                </div>
                <span className="text-[11px] font-bold">{cat.label}</span>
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
                onClick={() => loadRandomFromBook(book.id)}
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
          <button className="w-full mt-6 py-3 rounded-xl border-2 border-dashed border-primary/20 text-primary font-bold text-sm hover:bg-primary/5 transition-all">
            Muat Lebih Banyak
          </button>
        </section>
      </main>
    </div>
  );
}
