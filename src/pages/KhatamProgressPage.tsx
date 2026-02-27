import { motion } from 'motion/react';
import { useStore } from '../lib/store';
import { calculateProgress, calculateDaysRemaining, isOnTrack, calculateEstimatedCompletion } from '../lib/khatam-calculator';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { SetTargetDialog } from '../components/khatam/SetTargetDialog';
import { toast } from 'sonner';

const TYPE_LABELS: Record<string, string> = {
  '1month': '1 Bulan', '3month': '3 Bulan', 'ramadhan': 'Ramadhan', 'custom': 'Custom',
};

export function KhatamProgressPage() {
  const navigate = useNavigate();
  const { khatamTarget, completeKhatam } = useStore();
  const [showSetTarget, setShowSetTarget] = useState(false);

  if (!khatamTarget) {
    return (
      <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen pb-24 font-display">
        <header className="sticky top-0 z-30 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md px-4 py-3 border-b border-primary/10 flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-primary/10">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold">Target Khatam</h1>
          <div className="w-10" />
        </header>
        <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <span className="material-symbols-outlined text-primary text-4xl">flag</span>
          </div>
          <h3 className="font-bold text-lg mb-2">Belum Ada Target</h3>
          <p className="text-slate-500 text-sm mb-6">Set target khatam dan mulai tracking progress Anda</p>
          <button onClick={() => setShowSetTarget(true)} className="bg-primary text-white font-bold px-6 py-3 rounded-xl shadow-lg shadow-primary/20 flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">add_circle</span>
            Set Target Sekarang
          </button>
        </div>
        <SetTargetDialog open={showSetTarget} onOpenChange={setShowSetTarget} />
      </div>
    );
  }

  const progress = calculateProgress(khatamTarget.completedAyahs);
  const daysRemaining = calculateDaysRemaining(khatamTarget.targetDate);
  const onTrack = isOnTrack(khatamTarget);
  const estimatedCompletion = calculateEstimatedCompletion(khatamTarget);
  const circumference = 2 * Math.PI * 88;

  const handleCompleteKhatam = () => {
    completeKhatam();
    toast.success('🎉 Alhamdulillah! Khatam Al-Quran berhasil diselesaikan!');
  };

  const fmtDate = (d: string) => new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen pb-24 font-display">
      <header className="sticky top-0 z-30 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md px-4 py-3 border-b border-primary/10 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-primary/10">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div className="text-center">
          <h1 className="text-lg font-bold">Target Khatam</h1>
          <p className="text-xs font-medium text-primary">{TYPE_LABELS[khatamTarget.type] ?? 'Custom'}</p>
        </div>
        <button onClick={() => setShowSetTarget(true)} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-primary/10">
          <span className="material-symbols-outlined text-slate-600 dark:text-slate-300">settings</span>
        </button>
      </header>

      <main className="px-4 py-5 space-y-4">
        {/* Status Badge */}
        <div className="flex justify-center">
          <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold ${onTrack ? 'bg-emerald-100 text-emerald-600' : 'bg-orange-100 text-orange-600'}`}>
            <span className="material-symbols-outlined text-sm">{onTrack ? 'check_circle' : 'schedule'}</span>
            {onTrack ? 'On Track' : 'Behind Schedule'}
          </span>
        </div>

        {/* Circular Progress */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm p-6">
          <div className="flex justify-center mb-6">
            <div className="relative size-48">
              <svg className="size-48 -rotate-90">
                <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="none" className="text-slate-100 dark:text-slate-800" />
                <motion.circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="none"
                  strokeDasharray={circumference}
                  animate={{ strokeDashoffset: circumference * (1 - progress / 100) }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className="text-primary"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-5xl font-extrabold text-primary">{progress}%</span>
                <span className="text-xs text-slate-400 font-medium">Selesai</span>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Ayat Selesai', value: khatamTarget.completedAyahs },
              { label: 'Ayat Tersisa', value: 6236 - khatamTarget.completedAyahs },
              { label: 'Hari Tersisa', value: daysRemaining },
              { label: 'Target Harian', value: `${khatamTarget.dailyTarget} ayat` },
            ].map((s) => (
              <div key={s.label} className="bg-primary/5 dark:bg-primary/10 rounded-xl p-4 text-center">
                <p className="text-2xl font-extrabold text-primary">{s.value}</p>
                <p className="text-xs text-slate-500 font-medium mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Current Position */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 mb-1">Posisi Saat Ini</p>
            <p className="font-bold">Surah {khatamTarget.currentSurah}:{khatamTarget.currentAyah}</p>
          </div>
          <button onClick={() => navigate(`/quran/${khatamTarget.currentSurah}`)}
            className="flex items-center gap-2 bg-primary text-white text-sm font-bold px-4 py-2 rounded-xl shadow-md shadow-primary/20">
            <span className="material-symbols-outlined text-sm">auto_stories</span>
            Lanjut Baca
          </button>
        </div>

        {/* Timeline */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm p-4">
          <div className="flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined text-primary">calendar_month</span>
            <h3 className="font-bold">Timeline</h3>
          </div>
          <div className="space-y-3">
            {[
              { label: 'Mulai', value: fmtDate(khatamTarget.startDate), color: 'text-slate-700 dark:text-slate-200' },
              { label: 'Target Selesai', value: fmtDate(khatamTarget.targetDate), color: 'text-slate-700 dark:text-slate-200' },
              { label: 'Estimasi Selesai', value: fmtDate(estimatedCompletion), color: new Date(estimatedCompletion) <= new Date(khatamTarget.targetDate) ? 'text-emerald-500 font-bold' : 'text-orange-500 font-bold' },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between">
                <span className="text-sm text-slate-500">{row.label}</span>
                <span className={`text-sm ${row.color}`}>{row.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Khatam Complete */}
        {progress >= 100 && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl p-6 text-center text-white shadow-xl">
            <span className="material-symbols-outlined text-5xl mb-2 block">emoji_events</span>
            <h3 className="font-extrabold text-xl mb-1">Alhamdulillah! 🎉</h3>
            <p className="text-white/90 text-sm mb-4">Anda telah menyelesaikan membaca Al-Quran 30 juz</p>
            <button onClick={handleCompleteKhatam}
              className="bg-white text-amber-600 font-bold px-6 py-2 rounded-xl shadow-sm flex items-center gap-2 mx-auto">
              <span className="material-symbols-outlined text-sm">military_tech</span>
              Tandai Selesai
            </button>
          </motion.div>
        )}

        {/* Tips */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm p-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="material-symbols-outlined text-primary">lightbulb</span>
            <h3 className="font-bold">Tips</h3>
          </div>
          <ul className="space-y-2">
            {[
              `Baca ${khatamTarget.dailyTarget} ayat setiap hari untuk mencapai target`,
              'Konsisten lebih baik dari banyak tapi tidak teratur',
              'Bookmark ayat favorit untuk dibaca ulang',
            ].map((tip, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                <span className="material-symbols-outlined text-primary text-sm mt-0.5 shrink-0">check_small</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </main>

      <SetTargetDialog open={showSetTarget} onOpenChange={setShowSetTarget} />
    </div>
  );
}
