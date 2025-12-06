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
      <Card className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-[#0f0b08] dark:via-[#1a1410] dark:to-[#1f1814] border-amber-200 dark:border-white/5 border-2 overflow-hidden relative dark:shadow-[0_0_40px_rgba(0,0,0,0.45)]">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 size-32 bg-amber-400/10 dark:bg-amber-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 size-40 bg-orange-400/10 dark:bg-orange-500/5 rounded-full blur-3xl" />

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <div className="size-10 rounded-full bg-amber-100 dark:bg-white/10 flex items-center justify-center">
              <Icon className="size-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <p className="text-sm text-amber-700 dark:text-[#f5d9b8] font-medium">
                Doa untuk Anda
              </p>
              <h3 className="text-amber-900 dark:text-[#ffefd5] font-bold">
                {suggestion.title}
              </h3>
            </div>
          </div>

          {/* Arabic Text */}
          <div className="mb-3 p-4 bg-white/50 dark:bg-white/5 rounded-lg border border-amber-100 dark:border-white/10">
            <p 
              className="text-right text-xl leading-loose text-amber-900 dark:text-[#ffefd5]"
              style={{ fontFamily: 'Amiri, serif' }}
            >
              {suggestion.arabic}
            </p>
          </div>

          {/* Latin */}
          <div className="mb-2">
            <p className="text-sm italic text-amber-800 dark:text-[#f5d9b8]">
              {suggestion.latin}
            </p>
          </div>

          {/* Translation */}
          <div className="p-3 bg-amber-100/50 dark:bg-white/5 rounded-lg border border-amber-100 dark:border-white/10">
            <p className="text-sm text-amber-900 dark:text-[#ffefd5]">
              <span className="font-semibold text-amber-800 dark:text-[#f5d9b8]">Artinya:</span> {suggestion.translation}
            </p>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
