import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Bookmark, BookOpen, Heart, Trash2 } from 'lucide-react';
import { useStore } from '../lib/store';
import { toast } from 'sonner';
import { PageHeader } from '../components/ui/PageHeader';

export function BookmarksPage() {
  const { bookmarks, removeBookmark } = useStore();
  const navigate = useNavigate();

  const handleRemove = (id: string) => {
    removeBookmark(id);
    toast.success('Bookmark dihapus');
  };

  const ayahBookmarks = bookmarks.filter((b) => b.type === 'ayah');
  const surahBookmarks = bookmarks.filter((b) => b.type === 'surah');
  const doaBookmarks = bookmarks.filter((b) => b.type === 'doa');

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

  const typeConfig = {
    ayah: {
      icon: Bookmark,
      color: 'bg-primary-soft text-primary dark:bg-primary/20 dark:text-primary-bright',
      label: "Ayat Al-Qur'an",
    },
    surah: {
      icon: BookOpen,
      color: 'bg-gold-soft text-gold-deep dark:bg-amber-900/30 dark:text-gold',
      label: 'Surah',
    },
    doa: {
      icon: Heart,
      color: 'bg-[#E6F4F2] text-[#0C7D71] dark:bg-teal-900/30 dark:text-teal-300',
      label: 'Doa',
    },
  };

  const groups = [
    { key: 'ayah', items: ayahBookmarks },
    { key: 'surah', items: surahBookmarks },
    { key: 'doa', items: doaBookmarks },
  ] as const;

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#0F1B17] dark:text-[#F0F5F2] min-h-screen pb-28">
      <PageHeader title="Bookmark Saya" subtitle={`${bookmarks.length} ayat & bacaan tersimpan`} />

      <main className="px-4 sm:px-6 max-w-lg md:max-w-2xl lg:max-w-4xl mx-auto space-y-5 mt-1">
        {bookmarks.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-16 text-center bg-white dark:bg-card-dark rounded-[22px] border border-border-light dark:border-white/10 shadow-ns-card p-6"
          >
            <div className="size-16 rounded-2xl bg-primary-soft dark:bg-primary/20 flex items-center justify-center mb-4 text-primary dark:text-primary-bright">
              <Bookmark className="size-7" />
            </div>
            <h2 className="font-display font-bold text-base mb-1">Belum Ada Bookmark</h2>
            <p className="text-[#75857E] dark:text-[#8FB2A4] text-xs mb-5 max-w-xs">
              Tandai ayat favorit Anda saat membaca Al-Qur&apos;an agar mudah dibuka kembali.
            </p>
            <button
              type="button"
              onClick={() => navigate('/quran')}
              className="bg-gold hover:bg-gold-bright text-emerald-deep font-display font-bold text-xs px-6 py-3 rounded-xl shadow-ns-soft transition-colors"
            >
              Buka Al-Qur&apos;an
            </button>
          </motion.div>
        )}

        <div className="space-y-5">
          {groups.map(({ key, items }) => {
            if (items.length === 0) return null;
            const cfg = typeConfig[key];
            const Icon = cfg.icon;
            return (
              <section key={key}>
                <div className="flex items-center gap-2 mb-3 px-0.5">
                  <div className={`size-7 rounded-[10px] flex items-center justify-center ${cfg.color}`}>
                    <Icon className="size-4" />
                  </div>
                  <h2 className="font-display font-bold text-sm">
                    {cfg.label} ({items.length})
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {items.map((bookmark, i) => (
                    <motion.div
                      key={bookmark.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03 }}
                      onClick={() => {
                        if (bookmark.surahNumber) {
                          navigate(
                            `/quran/${bookmark.surahNumber}${
                              bookmark.ayahNumber ? `#ayah-${bookmark.ayahNumber}` : ''
                            }`
                          );
                        }
                      }}
                      className="bg-white dark:bg-card-dark rounded-[18px] border border-border-light dark:border-white/10 shadow-ns-soft p-4 flex items-center gap-3 cursor-pointer hover:border-primary/40 transition-all group"
                    >
                      <div className={`size-10 rounded-[12px] flex items-center justify-center shrink-0 ${cfg.color}`}>
                        <Icon className="size-4" fill={key === 'ayah' ? 'currentColor' : 'none'} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-display font-semibold text-sm truncate group-hover:text-primary transition-colors">
                          {bookmark.title}
                        </p>
                        <p className="text-[11px] text-[#75857E] dark:text-[#8FB2A4] mt-0.5">
                          {formatDate(bookmark.date)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemove(bookmark.id);
                        }}
                        aria-label="Hapus Bookmark"
                        className="size-8 flex items-center justify-center rounded-full text-[#D14343] hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors shrink-0"
                      >
                        <Trash2 className="size-4" />
                      </button>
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
