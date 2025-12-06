import { motion } from 'motion/react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ArrowLeft, BookText, RefreshCw, Share2, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getDailyHadith, getRandomHadith, HADITH_BOOKS } from '../lib/hadith-service';
import type { Hadith } from '../lib/hadith-service';
import { toast } from 'sonner';

export function DailyHadithPage() {
  const navigate = useNavigate();
  const [dailyHadith, setDailyHadith] = useState<{ hadith: Hadith; book: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedBook, setSelectedBook] = useState<string>('bukhari');

  useEffect(() => {
    loadDailyHadith();
  }, []);

  const loadDailyHadith = async () => {
    setLoading(true);
    const daily = await getDailyHadith();
    setDailyHadith(daily);
    setLoading(false);
  };

  const loadRandomFromBook = async (bookId: string) => {
    setLoading(true);
    const hadith = await getRandomHadith(bookId);
    if (hadith) {
      const book = HADITH_BOOKS.find(b => b.id === bookId);
      setDailyHadith({
        hadith,
        book: book?.name || bookId
      });
    }
    setLoading(false);
  };

  const handleShare = async () => {
    if (!dailyHadith) return;

    const text = `Hadith\n\n${dailyHadith.hadith.arab}\n\n— ${dailyHadith.book} #${dailyHadith.hadith.number}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Hadith',
          text: text
        });
        toast.success('Hadith berhasil dibagikan');
      } catch (error) {
        // User cancelled
      }
    } else {
      navigator.clipboard.writeText(text);
      toast.success('Hadith disalin ke clipboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white dark:from-indigo-950/20 dark:to-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-700 dark:to-purple-700 text-white px-6 pt-12 pb-8">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('/')}
          className="text-white hover:bg-white/20 mb-4"
        >
          <ArrowLeft className="size-5" />
        </Button>
        <div className="flex items-center gap-3 mb-2">
          <BookText className="size-8" />
          <h1>Hadith Harian</h1>
        </div>
        <p className="opacity-90">
          Kumpulan hadith shahih dari 9 kitab
        </p>
      </div>

      <div className="px-6 mt-6">
        {/* Daily Hadith Card */}
        {loading ? (
          <Card className="p-12 text-center">
            <RefreshCw className="size-12 mx-auto mb-4 animate-spin text-indigo-600 dark:text-indigo-400" />
            <p className="text-muted-foreground">Memuat hadith...</p>
          </Card>
        ) : dailyHadith ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="p-6 mb-6">
              {/* Source */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground">Sumber</p>
                  <p className="font-semibold text-indigo-900 dark:text-indigo-100">
                    {dailyHadith.book} #{dailyHadith.hadith.number}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="icon"
                    variant="outline"
                    onClick={handleShare}
                  >
                    <Share2 className="size-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="outline"
                    onClick={loadDailyHadith}
                  >
                    <RefreshCw className="size-4" />
                  </Button>
                </div>
              </div>

              {/* Arabic Text */}
              <div className="p-6 bg-indigo-50 dark:bg-indigo-950/30 rounded-lg mb-4">
                <p 
                  className="text-right text-xl leading-loose text-indigo-900 dark:text-indigo-100"
                  style={{ fontFamily: 'Amiri, serif' }}
                >
                  {dailyHadith.hadith.arab}
                </p>
              </div>

              {/* Indonesian Translation */}
              {dailyHadith.hadith.translation && (
                <div className="p-6 bg-white dark:bg-card rounded-lg border border-indigo-200 dark:border-indigo-800">
                  <p className="text-sm font-semibold text-indigo-900 dark:text-indigo-100 mb-3">
                    Terjemahan Indonesia:
                  </p>
                  <p className="text-sm text-foreground leading-relaxed">
                    {dailyHadith.hadith.translation}
                  </p>
                </div>
              )}
            </Card>
          </motion.div>
        ) : (
          <Card className="p-12 text-center">
            <BookText className="size-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="mb-2">Gagal Memuat Hadith</h3>
            <p className="text-muted-foreground mb-6">
              Terjadi kesalahan saat memuat hadith
            </p>
            <Button onClick={loadDailyHadith}>
              <RefreshCw className="size-4 mr-2" />
              Coba Lagi
            </Button>
          </Card>
        )}

        {/* Hadith Books */}
        <div className="mb-6">
          <h3 className="mb-4">Pilih Kitab Hadith</h3>
          <div className="grid grid-cols-2 gap-3">
            {HADITH_BOOKS.map((book, index) => (
              <motion.div
                key={book.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <button
                  onClick={() => {
                    setSelectedBook(book.id);
                    loadRandomFromBook(book.id);
                  }}
                  className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                    selectedBook === book.id
                      ? 'bg-indigo-100 dark:bg-indigo-950 border-indigo-600 dark:border-indigo-400'
                      : 'bg-card border-border hover:border-indigo-200 dark:hover:border-indigo-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold">{book.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {book.total.toLocaleString()} hadith
                      </p>
                    </div>
                    <ChevronRight className="size-5 text-muted-foreground" />
                  </div>
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Info */}
        <Card className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 border-indigo-200 dark:border-indigo-800">
          <h3 className="mb-3 text-indigo-900 dark:text-indigo-100">
            Tentang Hadith
          </h3>
          <p className="text-sm text-indigo-800 dark:text-indigo-200 leading-relaxed">
            Hadith adalah perkataan, perbuatan, dan persetujuan Nabi Muhammad ﷺ yang diriwayatkan oleh para sahabat. 
            Aplikasi ini menyediakan hadith dari 9 kitab shahih yang telah diverifikasi.
          </p>
        </Card>
      </div>
    </div>
  );
}
