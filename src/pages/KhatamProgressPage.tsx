import { motion } from 'motion/react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Flag,
  Lightbulb,
  PlusCircle,
  Settings,
  Trophy,
} from 'lucide-react';
import { useStore } from '../lib/store';
import {
  calculateProgress,
  calculateDaysRemaining,
  isOnTrack,
  calculateEstimatedCompletion,
} from '../lib/khatam-calculator';
import { SetTargetDialog } from '../components/khatam/SetTargetDialog';
import { PageHeader } from '../components/ui/PageHeader';
import { toast } from 'sonner';

const TYPE_LABELS: Record<string, string> = {
  '1month': '1 Bulan',
  '3month': '3 Bulan',
  ramadhan: 'Ramadhan',
  custom: 'Custom',
};

export function KhatamProgressPage() {
  const navigate = useNavigate();
  const { khatamTarget, completeKhatam } = useStore();
  const [showSetTarget, setShowSetTarget] = useState(false);

  if (!khatamTarget) {
    return (
      <div className="bg-background-light dark:bg-background-dark text-[#0F1B17] dark:text-[#F0F5F2] min-h-screen pb-28">
        <PageHeader title="Target Khatam" subtitle="Rencanakan bacaan Al-Qur'an Anda" />
        <div className="flex flex-col items-center justify-center py-20 px-6 text-center max-w-lg md:max-w-2xl lg:max-w-4xl mx-auto">
          <div className="size-20 rounded-2xl bg-primary-soft dark:bg-primary/20 flex items-center justify-center mb-4 text-primary dark:text-primary-bright">
            <Flag className="size-9" />
          </div>
          <h2 className="font-display font-bold text-lg mb-1.5">Belum Ada Target Khatam</h2>
          <p className="text-[#75857E] dark:text-[#8FB2A4] text-xs mb-6 max-w-xs">
            Tetapkan target khatam harian agar progres membaca Al-Qur&apos;an lebih konsisten.
          </p>
          <button
            type="button"
            onClick={() => setShowSetTarget(true)}
            className="bg-gold hover:bg-gold-bright text-emerald-deep font-display font-bold text-xs px-6 py-3 rounded-xl shadow-ns-soft flex items-center gap-2 transition-colors"
          >
            <PlusCircle className="size-4" />
            Atur Target Sekarang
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
  const circumference = 2 * Math.PI * 82;

  const handleCompleteKhatam = () => {
    completeKhatam();
    toast.success('Alhamdulillah! Khatam Al-Quran berhasil diselesaikan!');
  };

  const fmtDate = (d: string) =>
    new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#0F1B17] dark:text-[#F0F5F2] min-h-screen pb-28">
      <PageHeader
        title="Target Khatam"
        subtitle={`Program ${TYPE_LABELS[khatamTarget.type] ?? 'Custom'}`}
        rightElement={
          <button
            type="button"
            onClick={() => setShowSetTarget(true)}
            aria-label="Ubah Target"
            className="size-[38px] rounded-[13px] bg-white dark:bg-card-dark border border-border-light dark:border-white/10 shadow-ns-soft flex items-center justify-center text-primary dark:text-primary-bright"
          >
            <Settings className="size-[18px]" />
          </button>
        }
      />

      <main className="px-4 sm:px-6 max-w-lg md:max-w-2xl lg:max-w-4xl mx-auto space-y-4 mt-1">
        {/* Status Pill */}
        <div className="flex justify-center">
          <span
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold ${
              onTrack
                ? 'bg-primary-soft dark:bg-primary/20 text-primary dark:text-primary-bright'
                : 'bg-amber-soft dark:bg-amber-900/30 text-amber-streak dark:text-amber-300'
            }`}
          >
            {onTrack ? <CheckCircle2 className="size-3.5" /> : <Clock className="size-3.5" />}
            {onTrack ? 'Sesuai Target' : 'Perlu Ditingkatkan'}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Circular Progress Card */}
        <section className="lg:col-span-7 bg-white dark:bg-card-dark rounded-[24px] border border-border-light dark:border-white/10 shadow-ns-card p-5 sm:p-6">
          <div className="flex justify-center mb-6">
            <div className="relative size-48 flex items-center justify-center">
              <svg className="size-full -rotate-90" viewBox="0 0 190 190">
                <defs>
                  <linearGradient id="khatamRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0F8A54" />
                    <stop offset="55%" stopColor="#32B872" />
                    <stop offset="100%" stopColor="#F6C424" />
                  </linearGradient>
                </defs>
                <circle
                  cx="95"
                  cy="95"
                  r="82"
                  stroke="currentColor"
                  strokeWidth="14"
                  fill="none"
                  className="text-[#EAEFED] dark:text-white/10"
                />
                <motion.circle
                  cx="95"
                  cy="95"
                  r="82"
                  stroke="url(#khatamRingGrad)"
                  strokeWidth="14"
                  fill="none"
                  strokeDasharray={circumference}
                  animate={{ strokeDashoffset: circumference * (1 - progress / 100) }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-4xl font-bold text-emerald-deep dark:text-white">
                  {progress}%
                </span>
                <span className="text-[11px] text-[#75857E] dark:text-[#8FB2A4] font-medium mt-0.5">
                  Selesai
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Ayat Selesai', value: khatamTarget.completedAyahs.toLocaleString('id-ID') },
              { label: 'Ayat Tersisa', value: (6236 - khatamTarget.completedAyahs).toLocaleString('id-ID') },
              { label: 'Hari Tersisa', value: daysRemaining },
              { label: 'Target Harian', value: `${khatamTarget.dailyTarget} ayat` },
            ].map((s) => (
              <div
                key={s.label}
                className="bg-primary-soft/60 dark:bg-primary/15 rounded-[16px] p-3.5 text-center border border-primary-tint/60 dark:border-primary/20"
              >
                <p className="font-display text-xl font-bold text-emerald-deep dark:text-white">
                  {s.value}
                </p>
                <p className="text-[11px] text-[#4D5E57] dark:text-[#D1E4DC] font-medium mt-0.5">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="lg:col-span-5 space-y-4">
        {/* Current Position */}
        <section className="bg-grad-emerald-hero rounded-[20px] p-4 text-white shadow-ns-card flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[10.5px] text-gold font-bold uppercase tracking-wider">Posisi Saat Ini</p>
            <p className="font-display font-bold text-base mt-0.5">
              Surah {khatamTarget.currentSurah} : Ayat {khatamTarget.currentAyah}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate(`/quran/${khatamTarget.currentSurah}`)}
            className="flex items-center gap-1.5 bg-gold hover:bg-gold-bright text-emerald-deep text-xs font-display font-bold px-4 py-2.5 rounded-xl shadow-sm shrink-0 transition-colors"
          >
            <BookOpen className="size-4" />
            Lanjut Baca
          </button>
        </section>

        {/* Timeline */}
        <section className="bg-white dark:bg-card-dark rounded-[20px] border border-border-light dark:border-white/10 shadow-ns-card p-4">
          <div className="flex items-center gap-2 mb-3.5">
            <Calendar className="size-4 text-primary" />
            <h3 className="font-display font-bold text-sm">Linimasa Target</h3>
          </div>
          <div className="space-y-2.5">
            {[
              { label: 'Mulai', value: fmtDate(khatamTarget.startDate), color: 'text-[#0F1B17] dark:text-white' },
              { label: 'Target Selesai', value: fmtDate(khatamTarget.targetDate), color: 'text-[#0F1B17] dark:text-white' },
              {
                label: 'Estimasi Selesai',
                value: fmtDate(estimatedCompletion),
                color:
                  new Date(estimatedCompletion) <= new Date(khatamTarget.targetDate)
                    ? 'text-primary font-bold'
                    : 'text-amber-streak font-bold',
              },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between gap-2 text-xs">
                <span className="text-[#75857E] dark:text-[#8FB2A4]">{row.label}</span>
                <span className={row.color}>{row.value}</span>
              </div>
            ))}
          </div>
        </section>

        {progress >= 100 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-grad-emerald-hero rounded-[22px] p-6 text-center text-white shadow-ns-float border border-gold/40"
          >
            <Trophy className="size-10 text-gold mx-auto mb-2" />
            <h3 className="font-display font-bold text-lg mb-1">Alhamdulillah! Khatam Tercapai</h3>
            <p className="text-[#D1E4DC] text-xs mb-4">
              Anda telah menyelesaikan bacaan Al-Qur&apos;an 30 juz.
            </p>
            <button
              type="button"
              onClick={handleCompleteKhatam}
              className="bg-gold text-emerald-deep font-display font-bold text-xs px-6 py-2.5 rounded-xl mx-auto"
            >
              Tandai Selesai
            </button>
          </motion.div>
        )}

        {/* Tips */}
        <section className="bg-white dark:bg-card-dark rounded-[20px] border border-border-light dark:border-white/10 shadow-ns-card p-4">
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb className="size-4 text-gold-warm" />
            <h3 className="font-display font-bold text-sm">Tips Konsisten</h3>
          </div>
          <ul className="space-y-2">
            {[
              `Baca ${khatamTarget.dailyTarget} ayat setiap hari untuk mencapai target`,
              'Konsisten sedikit demi sedikit lebih baik daripada menunda',
              'Tandai ayat favorit dengan bookmark untuk murojaah',
            ].map((tip, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-[#4D5E57] dark:text-[#D1E4DC]">
                <Check className="size-3.5 text-primary mt-0.5 shrink-0" />
                {tip}
              </li>
            ))}
          </ul>
        </section>
        </div>
        </div>
      </main>

      <SetTargetDialog open={showSetTarget} onOpenChange={setShowSetTarget} />
    </div>
  );
}
