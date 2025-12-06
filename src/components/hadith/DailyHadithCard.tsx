import { motion } from 'motion/react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { BookText, RefreshCw, Share2, Bookmark } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getDailyHadith } from '../../lib/hadith-service';
import type { Hadith } from '../../lib/hadith-service';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';

export function DailyHadithCard() {
  const [hadith, setHadith] = useState<{ hadith: Hadith; book: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDailyHadith();
  }, []);

  const loadDailyHadith = async () => {
    setLoading(true);
    const daily = await getDailyHadith();
    setHadith(daily);
    setLoading(false);
  };

  const handleShare = async () => {
    if (!hadith) return;

    const text = `Hadith Hari Ini\n\n${hadith.hadith.arab}\n\n— ${hadith.book} #${hadith.hadith.number}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Hadith Hari Ini',
          text: text
        });
        toast.success('Hadith berhasil dibagikan');
      } catch (error) {
        // User cancelled
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(text);
      toast.success('Hadith disalin ke clipboard');
    }
  };

  if (loading) {
    return (
      <Card className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 border-indigo-200 dark:border-indigo-800">
        <div className="flex items-center justify-center py-8">
          <RefreshCw className="size-8 animate-spin text-indigo-600 dark:text-indigo-400" />
        </div>
      </Card>
    );
  }

  if (!hadith) {
    return (
      <Card className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 border-indigo-200 dark:border-indigo-800">
        <div className="text-center py-4">
          <BookText className="size-12 mx-auto mb-3 text-indigo-600 dark:text-indigo-400 opacity-50" />
          <p className="text-muted-foreground">Gagal memuat hadith</p>
          <Button
            onClick={loadDailyHadith}
            size="sm"
            variant="outline"
            className="mt-3"
          >
            <RefreshCw className="size-4 mr-2" />
            Coba Lagi
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      <Card className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 border-indigo-200 dark:border-indigo-800 overflow-hidden relative">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 size-32 bg-indigo-400/10 dark:bg-indigo-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 size-40 bg-purple-400/10 dark:bg-purple-500/5 rounded-full blur-3xl" />

        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="size-10 rounded-full bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center">
                <BookText className="size-5 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <p className="text-sm text-indigo-700 dark:text-indigo-300 font-medium">
                  Hadith Hari Ini
                </p>
                <p className="text-xs text-muted-foreground">
                  {hadith.book} #{hadith.hadith.number}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                size="icon"
                variant="ghost"
                onClick={handleShare}
                className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-950"
              >
                <Share2 className="size-4" />
              </Button>
            </div>
          </div>

          {/* Arabic Text */}
          <div className="mb-3 p-4 bg-white/50 dark:bg-black/20 rounded-lg">
            <p 
              className="text-right text-lg leading-loose text-indigo-900 dark:text-indigo-100"
              style={{ fontFamily: 'Amiri, serif' }}
            >
              {hadith.hadith.arab}
            </p>
          </div>

          {/* Indonesian Translation */}
          {hadith.hadith.translation && (
            <div className="mb-4 p-4 bg-indigo-100/50 dark:bg-indigo-950/30 rounded-lg">
              <p className="text-sm font-semibold text-indigo-900 dark:text-indigo-100 mb-2">
                Terjemahan:
              </p>
              <p className="text-sm text-indigo-800 dark:text-indigo-200 leading-relaxed">
                {hadith.hadith.translation}
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between">
            <Link to="/hadith">
              <Button
                size="sm"
                variant="outline"
                className="border-indigo-600 text-indigo-600 hover:bg-indigo-50 dark:border-indigo-400 dark:text-indigo-400 dark:hover:bg-indigo-950"
              >
                Lihat Lebih Banyak
              </Button>
            </Link>

            <Button
              size="sm"
              onClick={loadDailyHadith}
              variant="ghost"
              className="text-indigo-600 dark:text-indigo-400"
            >
              <RefreshCw className="size-4 mr-2" />
              Hadith Lain
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
