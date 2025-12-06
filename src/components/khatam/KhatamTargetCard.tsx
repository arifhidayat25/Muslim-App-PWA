import { motion } from 'motion/react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Target, TrendingUp, Calendar, Award } from 'lucide-react';
import { useStore } from '@/lib/store';
import { calculateProgress, calculateDaysRemaining, isOnTrack } from '@/lib/khatam-calculator';
import { Link } from 'react-router-dom';

export function KhatamTargetCard() {
  const khatamTarget = useStore((state) => state.khatamTarget);

  if (!khatamTarget || !khatamTarget.isActive) {
    return (
      <Card className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-[#0f0b16] dark:via-[#1b1624] dark:to-[#241b33] border-purple-200 dark:border-white/5 dark:shadow-[0_0_40px_rgba(0,0,0,0.45)]">
        <div className="text-center">
          <Target className="size-12 mx-auto mb-3 text-purple-600 dark:text-purple-400" />
          <h3 className="mb-2">Belum Ada Target Khatam</h3>
          <p className="text-muted-foreground text-sm mb-4">
            Set target khatam Al-Quran dan track progress Anda
          </p>
          <Link to="/khatam">
            <Button className="bg-purple-600 hover:bg-purple-700 dark:bg-[#a46bff] dark:hover:bg-[#b78bff]">
              <Target className="size-4 mr-2" />
              Set Target
            </Button>
          </Link>
        </div>
      </Card>
    );
  }

  const progress = calculateProgress(khatamTarget.completedAyahs);
  const daysRemaining = calculateDaysRemaining(khatamTarget.targetDate);
  const onTrack = isOnTrack(khatamTarget);

  return (
    <Link to="/khatam">
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Card className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-[#0f0b16] dark:via-[#1b1624] dark:to-[#241b33] border-purple-200 dark:border-white/5 border-2 cursor-pointer hover:shadow-lg transition-shadow dark:shadow-[0_0_40px_rgba(0,0,0,0.45)]">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-purple-900 dark:text-white mb-1 font-bold">Target Khatam</h3>
              <p className="text-purple-700 dark:text-gray-300 text-sm">
                {khatamTarget.type === '1month' && '1 Bulan'}
                {khatamTarget.type === '3month' && '3 Bulan'}
                {khatamTarget.type === 'ramadhan' && 'Ramadhan'}
                {khatamTarget.type === 'custom' && 'Custom'}
              </p>
            </div>
            <div className={`px-3 py-1 rounded-full text-xs font-bold ${
              onTrack 
                ? 'bg-green-100 dark:bg-green-500/90 text-green-700 dark:text-green-950 border border-green-200 dark:border-green-400/50'
                : 'bg-orange-100 dark:bg-orange-500/90 text-orange-700 dark:text-orange-950 border border-orange-200 dark:border-orange-400/50'
            }`}>
              {onTrack ? '✓ On Track' : '⚠ Behind'}
            </div>
          </div>

          {/* Progress Circle */}
          <div className="flex items-center justify-center mb-4">
            <div className="relative size-32">
              <svg className="size-32 transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  className="text-purple-200 dark:text-white/10"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 56}`}
                  strokeDashoffset={`${2 * Math.PI * 56 * (1 - progress / 100)}`}
                  className="text-purple-600 dark:text-[#b76dff] transition-all duration-500"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-purple-900 dark:text-white">
                  {progress}%
                </span>
                <span className="text-xs text-purple-700 dark:text-gray-300 font-medium">
                  Complete
                </span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-900 dark:text-white">
                {khatamTarget.completedAyahs}
              </div>
              <div className="text-xs text-purple-700 dark:text-gray-300 font-medium">
                Ayat
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-900 dark:text-white">
                {daysRemaining}
              </div>
              <div className="text-xs text-purple-700 dark:text-gray-300 font-medium">
                Hari Lagi
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-900 dark:text-white">
                {khatamTarget.dailyTarget}
              </div>
              <div className="text-xs text-purple-700 dark:text-gray-300 font-medium">
                Per Hari
              </div>
            </div>
          </div>

          {/* Current Position */}
          <div className="flex items-center justify-between text-sm bg-white/50 dark:bg-white/5 p-2 rounded-lg border border-purple-100 dark:border-white/10">
            <div className="flex items-center gap-2 text-purple-900 dark:text-white font-bold">
              <TrendingUp className="size-4" />
              <span>Surah {khatamTarget.currentSurah}:{khatamTarget.currentAyah}</span>
            </div>
            <div className="flex items-center gap-2 text-purple-700 dark:text-gray-300 font-medium">
              <Calendar className="size-4" />
              <span>{new Date(khatamTarget.targetDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}</span>
            </div>
          </div>
        </Card>
      </motion.div>
    </Link>
  );
}
