import { motion } from 'motion/react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Bookmark, BookmarkX, ArrowRight, Trash2 } from 'lucide-react';
import { useStore } from '../lib/store';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

export function BookmarksPage() {
  const { bookmarks, removeBookmark } = useStore();
  const navigate = useNavigate();

  const handleRemoveBookmark = (id: string, title: string) => {
    removeBookmark(id);
    toast.success(`Bookmark dihapus: ${title}`);
  };

  const handleNavigateToAyah = (surahNumber?: number, ayahNumber?: number) => {
    if (surahNumber) {
      navigate(`/quran/${surahNumber}`);
      // TODO: Scroll to specific ayah if ayahNumber is provided
    }
  };

  // Group bookmarks by type
  const ayahBookmarks = bookmarks.filter(b => b.type === 'ayah');
  const surahBookmarks = bookmarks.filter(b => b.type === 'surah');
  const doaBookmarks = bookmarks.filter(b => b.type === 'doa');

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white dark:from-emerald-950/20 dark:to-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-700 dark:to-teal-700 text-white px-6 pt-12 pb-8">
        <div className="flex items-center gap-3 mb-2">
          <Bookmark className="size-8" />
          <h1>Bookmark Saya</h1>
        </div>
        <p className="opacity-90">
          {bookmarks.length} bookmark tersimpan
        </p>
      </div>

      <div className="px-6 mt-6">
        {/* Empty State */}
        {bookmarks.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="p-12 text-center">
              <BookmarkX className="size-16 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="mb-2">Belum Ada Bookmark</h3>
              <p className="text-muted-foreground mb-6">
                Bookmark ayat-ayat favorit Anda saat membaca Al-Quran
              </p>
              <Button onClick={() => navigate('/quran')}>
                Buka Al-Quran
              </Button>
            </Card>
          </motion.div>
        )}

        {/* Ayah Bookmarks */}
        {ayahBookmarks.length > 0 && (
          <div className="mb-8">
            <h2 className="mb-4 flex items-center gap-2">
              <Bookmark className="size-5 text-emerald-600 dark:text-emerald-400" />
              Ayat Al-Quran ({ayahBookmarks.length})
            </h2>
            <div className="space-y-3">
              {ayahBookmarks.map((bookmark, index) => (
                <motion.div
                  key={bookmark.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-4">
                      <div className="size-12 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0 font-semibold">
                        <Bookmark className="size-6 fill-current" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="mb-1">{bookmark.title}</h3>
                        <p className="text-muted-foreground text-sm">
                          Ditambahkan {formatDate(bookmark.date)}
                        </p>
                      </div>

                      <div className="flex gap-2 flex-shrink-0">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleNavigateToAyah(bookmark.surahNumber, bookmark.ayahNumber)}
                          title="Buka ayat"
                        >
                          <ArrowRight className="size-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleRemoveBookmark(bookmark.id, bookmark.title)}
                          title="Hapus bookmark"
                        >
                          <Trash2 className="size-4 text-red-500" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Surah Bookmarks */}
        {surahBookmarks.length > 0 && (
          <div className="mb-8">
            <h2 className="mb-4 flex items-center gap-2">
              <Bookmark className="size-5 text-blue-600 dark:text-blue-400" />
              Surah ({surahBookmarks.length})
            </h2>
            <div className="space-y-3">
              {surahBookmarks.map((bookmark, index) => (
                <motion.div
                  key={bookmark.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => handleNavigateToAyah(bookmark.surahNumber)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="mb-1">{bookmark.title}</h3>
                        <p className="text-muted-foreground text-sm">
                          {formatDate(bookmark.date)}
                        </p>
                      </div>
                      <ArrowRight className="size-5 text-muted-foreground" />
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Doa Bookmarks */}
        {doaBookmarks.length > 0 && (
          <div className="mb-8">
            <h2 className="mb-4 flex items-center gap-2">
              <Bookmark className="size-5 text-purple-600 dark:text-purple-400" />
              Doa ({doaBookmarks.length})
            </h2>
            <div className="space-y-3">
              {doaBookmarks.map((bookmark, index) => (
                <motion.div
                  key={bookmark.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="mb-1">{bookmark.title}</h3>
                        <p className="text-muted-foreground text-sm">
                          {formatDate(bookmark.date)}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleRemoveBookmark(bookmark.id, bookmark.title)}
                      >
                        <Trash2 className="size-4 text-red-500" />
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
