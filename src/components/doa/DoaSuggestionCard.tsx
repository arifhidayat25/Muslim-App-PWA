import { motion } from 'motion/react';
import { Card } from '../ui/card';
import { Sparkles, Clock, Cloud, MapPin } from 'lucide-react';
import { getTopSuggestion } from '../../lib/doa-suggester';
import type { DoaSuggestion } from '../../lib/doa-suggester';
import { useEffect, useState } from 'react';

export function DoaSuggestionCard() {
  const [suggestion, setSuggestion] = useState<DoaSuggestion | null>(null);

  useEffect(() => {
    // Get suggestion based on current time
    const topSuggestion = getTopSuggestion();
    setSuggestion(topSuggestion);

    // Update every minute
    const interval = setInterval(() => {
      const newSuggestion = getTopSuggestion();
      setSuggestion(newSuggestion);
    }, 60000); // 1 minute

    return () => clearInterval(interval);
  }, []);

  if (!suggestion) {
    return null;
  }

  const getCategoryIcon = () => {
    switch (suggestion.category) {
      case 'time':
        return Clock;
      case 'weather':
        return Cloud;
      case 'location':
        return MapPin;
      default:
        return Sparkles;
    }
  };

  const Icon = getCategoryIcon();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      <Card className="p-6 from-amber-50 to-orange-50 dark:bg-gradient-to-br dark:from-amber-950 dark:via-amber-900 dark:to-amber-800 border-amber-200 dark:border-amber-700 border-2 overflow-hidden relative dark:shadow-2xl dark:shadow-amber-950/50">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 size-32 bg-amber-400/10 dark:bg-amber-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 size-40 bg-orange-400/10 dark:bg-amber-700/20 rounded-full blur-3xl" />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="size-11 rounded-full bg-gradient-to-br from-amber-100 to-orange-100 dark:bg-gradient-to-br dark:from-amber-700 dark:to-amber-800 flex items-center justify-center ring-2 ring-amber-200 dark:ring-amber-600">
              <Icon className="size-5 text-amber-700 dark:text-amber-100" />
            </div>
            <div>
              <p className="text-sm text-amber-700 dark:text-amber-300 font-medium">
                Doa untuk Anda
              </p>
              <h3 className="text-amber-900 dark:text-amber-50 font-bold text-lg">
                {suggestion.title}
              </h3>
            </div>
          </div>

          {/* Arabic Text */}
          <div className="mb-4 p-4 bg-white dark:bg-amber-900/40 rounded-lg border border-amber-100 dark:border-amber-700">
            <p 
              className="text-right text-xl leading-loose text-amber-900 dark:text-amber-50"
              style={{ fontFamily: 'Amiri, serif' }}
            >
              {suggestion.arabic}
            </p>
          </div>

          {/* Latin */}
          <div className="mb-3 px-1">
            <p className="text-sm italic text-amber-800 dark:text-amber-200">
              {suggestion.latin}
            </p>
          </div>

          {/* Translation */}
          <div className="p-4 bg-amber-100/80 dark:bg-amber-900/60 rounded-lg border border-amber-200 dark:border-amber-700">
            <p className="text-sm text-amber-900 dark:text-amber-100">
              <span className="font-semibold text-amber-800 dark:text-amber-300">Artinya:</span> {suggestion.translation}
            </p>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}