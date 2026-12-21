import { motion } from 'motion/react';
import { Card } from '../ui/card';
import { Sparkles, Clock, Cloud, MapPin } from 'lucide-react';
import { getTopSuggestion } from '../../lib/doa-suggester';
import type { DoaSuggestion } from '../../lib/doa-suggester';
import { useEffect, useState } from 'react';

export function DoaSuggestionCard() {
  const [suggestion, setSuggestion] = useState<DoaSuggestion | null>(null);

  useEffect(() => {
    const topSuggestion = getTopSuggestion();
    setSuggestion(topSuggestion);

    const interval = setInterval(() => {
      const newSuggestion = getTopSuggestion();
      setSuggestion(newSuggestion);
    }, 60000);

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
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25 }}
    >
      <Card className="p-5 bg-grad-next-prayer border-primary-tint dark:border-white/10 rounded-[20px] shadow-ns-card overflow-hidden relative">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="size-11 rounded-[14px] bg-white/80 dark:bg-white/10 flex items-center justify-center text-primary dark:text-gold shrink-0">
              <Icon className="size-5" />
            </div>
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/80 dark:bg-white/15 text-emerald-deep dark:text-white text-[10px] font-bold">
                Saran Doa Waktu Ini
              </span>
              <h3 className="text-emerald-deep dark:text-white font-display font-bold text-base mt-1">
                {suggestion.title}
              </h3>
            </div>
          </div>

          <div className="mb-3 p-4 bg-white/85 dark:bg-card-dark/70 rounded-2xl border border-primary-tint/70 dark:border-white/10">
            <p className="font-arabic text-right text-xl leading-loose text-emerald-deep dark:text-white">
              {suggestion.arabic}
            </p>
          </div>

          <p className="text-xs font-semibold text-primary dark:text-primary-bright mb-2 px-1">
            {suggestion.latin}
          </p>

          <div className="p-3.5 bg-white/65 dark:bg-white/10 rounded-xl">
            <p className="text-xs text-emerald-dark dark:text-[#D1E4DC] leading-relaxed">
              <span className="font-bold">Artinya:</span> {suggestion.translation}
            </p>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
