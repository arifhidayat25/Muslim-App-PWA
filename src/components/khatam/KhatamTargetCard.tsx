import { motion } from 'motion/react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Target, TrendingUp, Calendar } from 'lucide-react';
import { useStore } from '@/lib/store';
import { calculateProgress, calculateDaysRemaining, isOnTrack } from '@/lib/khatam-calculator';
import { Link } from 'react-router-dom';

export function KhatamTargetCard() {
  const khatamTarget = useStore((state) => state.khatamTarget);

  if (!khatamTarget || !khatamTarget.isActive) {
    return (
      <Card className="p-6 bg-grad-emerald-hero text-white border-0 rounded-[22px] shadow-ns-card">
        <div className="text-center">
          <Target className="size-10 mx-auto mb-3 text-gold" />
          <h3 className="font-display font-bold text-base mb-1">Belum Ada Target Khatam</h3>
          <p className="text-[#D1E4DC] text-xs mb-4">
            Atur target khatam Al-Qur&apos;an dan pantau progres harian Anda.
          </p>
          <Link to="/khatam">
            <Button className="bg-gold hover:bg-gold-bright text-emerald-deep font-display font-bold text-xs rounded-xl">
              <Target className="size-4 mr-1.5" />
              Atur Target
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
      <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
        <Card className="p-5 bg-grad-emerald-hero text-white border-0 rounded-[22px] shadow-ns-card cursor-pointer">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-display font-bold text-base mb-0.5">Target Khatam</h3>
              <p className="text-[#D1E4DC] text-xs">
                {khatamTarget.type === '1month' && 'Program 1 Bulan'}
                {khatamTarget.type === '3month' && 'Program 3 Bulan'}
                {khatamTarget.type === 'ramadhan' && 'Program Ramadhan'}
                {khatamTarget.type === 'custom' && 'Program Custom'}
              </p>
            </div>
            <span
              className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                onTrack ? 'bg-white/15 text-gold' : 'bg-amber-soft text-amber-streak'
              }`}
            >
              {onTrack ? 'On Track' : 'Perlu Dikejar'}
            </span>
          </div>

          <div className="flex items-center justify-center mb-4">
            <div className="relative size-28">
              <svg className="size-full -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="50" stroke="rgba(255,255,255,0.16)" strokeWidth="9" fill="none" />
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  stroke="#F6C424"
                  strokeWidth="9"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 50}`}
                  strokeDashoffset={`${2 * Math.PI * 50 * (1 - progress / 100)}`}
                  className="transition-all duration-500"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-2xl font-bold">{progress}%</span>
                <span className="text-[10px] text-[#D1E4DC]">Selesai</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 mb-3.5 text-center">
            <div>
              <div className="font-display text-lg font-bold">{khatamTarget.completedAyahs}</div>
              <div className="text-[10px] text-[#D1E4DC]">Ayat</div>
            </div>
            <div>
              <div className="font-display text-lg font-bold">{daysRemaining}</div>
              <div className="text-[10px] text-[#D1E4DC]">Hari Lagi</div>
            </div>
            <div>
              <div className="font-display text-lg font-bold">{khatamTarget.dailyTarget}</div>
              <div className="text-[10px] text-[#D1E4DC]">Per Hari</div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs bg-white/10 px-3 py-2 rounded-xl">
            <div className="flex items-center gap-1.5 font-semibold">
              <TrendingUp className="size-3.5 text-gold" />
              <span>
                Surah {khatamTarget.currentSurah}:{khatamTarget.currentAyah}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[#D1E4DC]">
              <Calendar className="size-3.5" />
              <span>
                {new Date(khatamTarget.targetDate).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'short',
                })}
              </span>
            </div>
          </div>
        </Card>
      </motion.div>
    </Link>
  );
}
