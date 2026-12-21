import { motion, AnimatePresence } from 'motion/react';
import { useParams } from 'react-router-dom';
import { useState, useEffect, useCallback } from 'react';
import { BookOpen, ChevronDown, ChevronRight, Copy, Loader2, Share2 } from 'lucide-react';
import { getHadithsByRange, HADITH_BOOKS } from '../lib/hadith-service';
import type { Hadith } from '../lib/hadith-service';
import { toast } from 'sonner';
import { HadithShareModal } from '../components/HadithShareModal';
import { PageHeader } from '../components/ui/PageHeader';

const PAGE_SIZE = 10;

export function HadithListPage() {
  const { bookId = 'bukhari' } = useParams<{ bookId: string }>();

  const book = HADITH_BOOKS.find((b) => b.id === bookId);
  const [hadiths, setHadiths] = useState<Hadith[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [shareTarget, setShareTarget] = useState<Hadith | null>(null);

  const loadHadiths = useCallback(
    async (page: number, append = false) => {
      if (!book) return;
      if (page === 1) setLoading(true);
      else setLoadingMore(true);

      const startNum = (page - 1) * PAGE_SIZE + 1;
      const data = await getHadithsByRange(bookId, startNum, PAGE_SIZE);

      if (append) {
        setHadiths((prev) => [...prev, ...data]);
      } else {
        setHadiths(data);
      }

      setHasMore(data.length === PAGE_SIZE && startNum + PAGE_SIZE <= (book?.total ?? 0));
      if (page === 1) setLoading(false);
      else setLoadingMore(false);
    },
    [bookId, book]
  );

  useEffect(() => {
    setHadiths([]);
    setCurrentPage(1);
    setHasMore(true);
    loadHadiths(1, false);
  }, [bookId, loadHadiths]);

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
    ]
      .filter(Boolean)
      .join('\n\n');
  };

  const handleCopy = (hadith: Hadith) => {
    navigator.clipboard.writeText(buildHadithText(hadith));
    toast.success('Hadits disalin ke clipboard');
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#0F1B17] dark:text-[#F0F5F2] min-h-screen pb-28">
      <PageHeader
        title={`Kitab ${book?.name ?? bookId}`}
        subtitle={`${book?.total.toLocaleString('id-ID') ?? '0'} Hadits Shahih`}
      />

      <main className="px-4 sm:px-6 max-w-lg md:max-w-2xl lg:max-w-4xl mx-auto mt-1">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <Loader2 className="size-8 text-primary animate-spin" />
            <p className="text-[#75857E] text-sm font-medium">Memuat hadits...</p>
          </div>
        ) : hadiths.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <BookOpen className="size-10 text-[#75857E] opacity-50" />
            <p className="text-[#75857E] text-sm font-medium">Tidak ada hadits ditemukan</p>
          </div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence initial={false}>
              {hadiths.map((hadith, i) => {
                const isExpanded = expandedId === hadith.id;
                return (
                  <motion.div
                    key={hadith.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(i * 0.025, 0.25) }}
                    className="bg-white dark:bg-card-dark rounded-[20px] border border-border-light dark:border-white/10 shadow-ns-card overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : hadith.id)}
                      className="w-full flex items-center gap-3 p-4 text-left"
                    >
                      <div className="shrink-0 size-9 rounded-[11px] bg-primary-soft dark:bg-primary/20 flex items-center justify-center">
                        <span className="text-primary dark:text-primary-bright text-xs font-display font-bold">
                          {hadith.number}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-arabic text-right text-base text-emerald-deep dark:text-white leading-loose line-clamp-2">
                          {hadith.arab}
                        </p>
                      </div>
                      <ChevronRight
                        className={`size-4 text-[#75857E] shrink-0 transition-transform ${
                          isExpanded ? 'rotate-90 text-primary' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-4 border-t border-[#ECF1EE] dark:border-white/10">
                            {hadith.translation ? (
                              <p className="text-[#4D5E57] dark:text-[#D1E4DC] text-xs leading-relaxed italic mt-3 mb-3.5">
                                “{hadith.translation}”
                              </p>
                            ) : (
                              <p className="text-[#75857E] text-xs italic mt-3 mb-3">
                                Terjemahan tidak tersedia
                              </p>
                            )}
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-[10.5px] font-bold text-[#75857E] uppercase">
                                {book?.name} No. {hadith.number}
                              </span>
                              <div className="flex gap-2">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleCopy(hadith);
                                  }}
                                  className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-surface-subtle dark:bg-white/10 text-xs font-semibold"
                                >
                                  <Copy className="size-3.5 text-primary" />
                                  Salin
                                </button>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setShareTarget(hadith);
                                  }}
                                  className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-gold text-emerald-deep text-xs font-display font-bold"
                                >
                                  <Share2 className="size-3.5" />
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

            {hasMore && (
              <button
                type="button"
                onClick={handleLoadMore}
                disabled={loadingMore}
                className="w-full mt-3 py-3 rounded-2xl border border-dashed border-primary/40 text-primary dark:text-primary-bright font-display font-bold text-xs hover:bg-primary-soft/40 transition-all disabled:opacity-50 flex items-center justify-center gap-1.5"
              >
                {loadingMore ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Memuat...
                  </>
                ) : (
                  <>
                    <ChevronDown className="size-4" />
                    Muat Lebih Banyak
                  </>
                )}
              </button>
            )}

            {!hasMore && hadiths.length > 0 && (
              <p className="text-center text-[#75857E] text-xs py-4">
                Menampilkan {hadiths.length} hadits dari {book?.name}
              </p>
            )}
          </div>
        )}
      </main>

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
