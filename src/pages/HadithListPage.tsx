import { motion, AnimatePresence } from 'motion/react';
import { useNavigate, useParams } from 'react-router-dom';
import { useState, useEffect, useCallback } from 'react';
import { getHadithsByRange, HADITH_BOOKS } from '../lib/hadith-service';
import type { Hadith } from '../lib/hadith-service';
import { toast } from 'sonner';
import { HadithShareModal } from '../components/HadithShareModal';

const PAGE_SIZE = 10;

export function HadithListPage() {
  const navigate = useNavigate();
  const { bookId = 'bukhari' } = useParams<{ bookId: string }>();

  const book = HADITH_BOOKS.find(b => b.id === bookId);
  const [hadiths, setHadiths] = useState<Hadith[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [shareTarget, setShareTarget] = useState<Hadith | null>(null);

  const loadHadiths = useCallback(async (page: number, append = false) => {
    if (!book) return;
    if (page === 1) setLoading(true); else setLoadingMore(true);

    const startNum = (page - 1) * PAGE_SIZE + 1;
    const data = await getHadithsByRange(bookId, startNum, PAGE_SIZE);

    if (append) {
      setHadiths(prev => [...prev, ...data]);
    } else {
      setHadiths(data);
    }

    setHasMore(data.length === PAGE_SIZE && startNum + PAGE_SIZE <= (book?.total ?? 0));
    if (page === 1) setLoading(false); else setLoadingMore(false);
  }, [bookId, book]);

  useEffect(() => {
    setHadiths([]);
    setCurrentPage(1);
    setHasMore(true);
    loadHadiths(1, false);
  }, [bookId]);

  const handleLoadMore = async () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    await loadHadiths(nextPage, true);
  };

  const buildHadithText = (hadith: Hadith) => {
    const bookName = book?.name ?? bookId;
    return [
      hadith.arab,
      hadith.translation ? `"${hadith.translation}"` : '',
      `— ${bookName} No. ${hadith.number}`,
    ].filter(Boolean).join('\n\n');
  };

  const handleCopy = (hadith: Hadith) => {
    navigator.clipboard.writeText(buildHadithText(hadith));
    toast.success('Hadits disalin ke clipboard');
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
          <div className="text-center">
            <h1 className="text-base font-bold tracking-tight leading-tight">Kitab {book?.name ?? bookId}</h1>
            <p className="text-[11px] text-slate-400 font-medium">
              {book?.total.toLocaleString('id-ID')} Hadits
            </p>
          </div>
          <div className="size-10" />
        </div>
      </header>

      <main className="pb-24">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <span className="material-symbols-outlined text-primary text-4xl animate-spin">sync</span>
            <p className="text-slate-400 text-sm font-medium">Memuat hadits...</p>
          </div>
        ) : hadiths.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <span className="material-symbols-outlined text-slate-300 text-5xl">menu_book</span>
            <p className="text-slate-400 text-sm font-medium">Tidak ada hadits ditemukan</p>
          </div>
        ) : (
          <div className="px-4 pt-4 space-y-3">
            <AnimatePresence initial={false}>
              {hadiths.map((hadith, i) => {
                const isExpanded = expandedId === hadith.id;
                return (
                  <motion.div
                    key={hadith.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(i * 0.03, 0.3) }}
                    className="bg-white dark:bg-slate-800/50 rounded-2xl border border-primary/5 overflow-hidden"
                  >
                    {/* Card header */}
                    <button
                      onClick={() => setExpandedId(isExpanded ? null : hadith.id)}
                      className="w-full flex items-center gap-3 p-4 text-left"
                    >
                      <div className="shrink-0 size-9 rounded-xl bg-primary/10 flex items-center justify-center">
                        <span className="text-primary text-xs font-bold">{hadith.number}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p
                          className="text-right text-base text-slate-800 dark:text-slate-100 leading-relaxed line-clamp-2"
                          dir="rtl"
                          style={{ fontFamily: 'Amiri, serif', lineHeight: 1.8 }}
                        >
                          {hadith.arab}
                        </p>
                      </div>
                      <span className={`material-symbols-outlined text-slate-300 shrink-0 transition-transform ${isExpanded ? 'rotate-90' : ''}`}>
                        chevron_right
                      </span>
                    </button>

                    {/* Expanded translation */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-4 pt-0 border-t border-primary/5">
                            {hadith.translation ? (
                              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed italic mt-3 mb-3">
                                "{hadith.translation}"
                              </p>
                            ) : (
                              <p className="text-slate-300 text-xs italic mt-3 mb-3">Terjemahan tidak tersedia</p>
                            )}
                            <div className="flex items-center justify-between">
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                {book?.name} No. {hadith.number}
                              </p>
                              <div className="flex gap-2">
                                <button
                                  onClick={(e) => { e.stopPropagation(); handleCopy(hadith); }}
                                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300 text-xs font-semibold hover:bg-primary/10 hover:text-primary transition-all"
                                >
                                  <span className="material-symbols-outlined text-sm">content_copy</span>
                                  Salin
                                </button>
                                <button
                                  onClick={(e) => { e.stopPropagation(); setShareTarget(hadith); }}
                                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-semibold hover:bg-primary/20 transition-all"
                                >
                                  <span className="material-symbols-outlined text-sm">share</span>
                                  Bagikan
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Load More */}
            {hasMore && (
              <button
                onClick={handleLoadMore}
                disabled={loadingMore}
                className="w-full mt-4 py-3.5 rounded-2xl border-2 border-dashed border-primary/20 text-primary font-bold text-sm hover:bg-primary/5 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loadingMore ? (
                  <>
                    <span className="material-symbols-outlined text-sm animate-spin">sync</span>
                    Memuat...
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-sm">expand_more</span>
                    Muat Lebih Banyak
                  </>
                )}
              </button>
            )}

            {!hasMore && hadiths.length > 0 && (
              <p className="text-center text-slate-400 text-xs py-4">
                Menampilkan {hadiths.length} hadits dari {book?.name}
              </p>
            )}
          </div>
        )}
      </main>

      {/* Share Modal */}
      {shareTarget && (
        <HadithShareModal
          hadith={shareTarget}
          bookName={book?.name ?? bookId}
          open={!!shareTarget}
          onClose={() => setShareTarget(null)}
        />
      )}
    </div>
  );
}
