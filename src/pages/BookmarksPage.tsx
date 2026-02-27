import { motion } from 'motion/react';
import { useStore } from '../lib/store';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

export function BookmarksPage() {
  const { bookmarks, removeBookmark } = useStore();
  const navigate = useNavigate();

  const handleRemove = (id: string, title: string) => {
    removeBookmark(id);
    toast.success(`Bookmark dihapus`);
  };

  const ayahBookmarks = bookmarks.filter((b) => b.type === 'ayah');
  const surahBookmarks = bookmarks.filter((b) => b.type === 'surah');
  const doaBookmarks = bookmarks.filter((b) => b.type === 'doa');

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

  const typeConfig = {
    ayah: { icon: 'bookmark', color: 'bg-primary/10 text-primary', label: 'Ayat Al-Quran' },
    surah: { icon: 'menu_book', color: 'bg-blue-100 text-blue-500', label: 'Surah' },
    doa: { icon: 'front_hand', color: 'bg-purple-100 text-purple-500', label: 'Doa' },
  };

  const groups = [
    { key: 'ayah', items: ayahBookmarks },
    { key: 'surah', items: surahBookmarks },
    { key: 'doa', items: doaBookmarks },
  ] as const;

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen pb-24 font-display">
      <header className="sticky top-0 z-30 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md px-4 py-3 border-b border-primary/10 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-primary/10 transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div className="text-center">
          <h1 className="text-lg font-bold">Bookmark Saya</h1>
          <p className="text-xs text-primary font-medium">{bookmarks.length} tersimpan</p>
        </div>
        <div className="w-10" />
      </header>

      <main className="px-4 py-5">
        {bookmarks.length === 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-primary text-4xl">bookmark</span>
            </div>
            <h3 className="font-bold text-lg mb-2">Belum Ada Bookmark</h3>
            <p className="text-slate-500 text-sm mb-6 max-w-xs">Bookmark ayat-ayat favorit saat membaca Al-Quran</p>
            <button onClick={() => navigate('/quran')} className="bg-primary text-white font-bold px-6 py-3 rounded-xl shadow-lg shadow-primary/20">
              Buka Al-Quran
            </button>
          </motion.div>
        )}

        <div className="space-y-6">
          {groups.map(({ key, items }) => {
            if (items.length === 0) return null;
            const cfg = typeConfig[key];
            return (
              <section key={key}>
                <div className="flex items-center gap-2 mb-3">
                  <div className={`p-1.5 rounded-lg ${cfg.color}`}>
                    <span className="material-symbols-outlined text-sm">{cfg.icon}</span>
                  </div>
                  <h2 className="font-bold text-sm">{cfg.label} ({items.length})</h2>
                </div>
                <div className="space-y-3">
                  {items.map((bookmark, i) => (
                    <motion.div key={bookmark.id}
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      onClick={() => {
                        if (bookmark.surahNumber) {
                          navigate(`/quran/${bookmark.surahNumber}${bookmark.ayahNumber ? `#ayah-${bookmark.ayahNumber}` : ''}`);
                        }
                      }}
                      className="bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm p-4 flex items-center gap-3 cursor-pointer hover:border-primary/30 hover:shadow-md transition-all group"
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${cfg.color}`}>
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>{cfg.icon}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm truncate group-hover:text-primary transition-colors">{bookmark.title}</p>
                        <p className="text-xs text-slate-400 mt-0.5">{formatDate(bookmark.date)}</p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemove(bookmark.id, bookmark.title);
                          }}
                          className="w-8 h-8 flex items-center justify-center rounded-full text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                        >
                          <span className="material-symbols-outlined text-sm">delete</span>
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </main>
    </div>
  );
}
