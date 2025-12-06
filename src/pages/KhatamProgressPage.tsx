import { motion } from 'motion/react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { 
  Target, TrendingUp, Calendar, Award, CheckCircle2, 
  Clock, BookOpen, ArrowLeft, Settings, Trophy
} from 'lucide-react';
import { useStore } from '../lib/store';
import { 
  calculateProgress, 
  calculateDaysRemaining, 
  isOnTrack,
  calculateEstimatedCompletion,
  getSurahAndAyahFromTotal,
  SURAH_AYAH_COUNTS
} from '../lib/khatam-calculator';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { SetTargetDialog } from '../components/khatam/SetTargetDialog';
import { toast } from 'sonner';

export function KhatamProgressPage() {
  const navigate = useNavigate();
  const { khatamTarget, completeKhatam } = useStore();
  const [showSetTarget, setShowSetTarget] = useState(false);

  if (!khatamTarget) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white dark:from-purple-950/20 dark:to-background pb-20">
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-700 dark:to-pink-700 text-white px-6 pt-12 pb-8">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/')}
            className="text-white hover:bg-white/20 mb-4"
          >
            <ArrowLeft className="size-5" />
          </Button>
          <h1 className="mb-2">Target Khatam</h1>
          <p className="opacity-90">Track progress khatam Al-Quran Anda</p>
        </div>

        <div className="px-6 mt-6">
          <Card className="p-12 text-center">
            <Target className="size-16 mx-auto mb-4 text-purple-600 dark:text-purple-400" />
            <h3 className="mb-2">Belum Ada Target</h3>
            <p className="text-muted-foreground mb-6">
              Set target khatam dan mulai tracking progress Anda
            </p>
            <Button
              onClick={() => setShowSetTarget(true)}
              className="bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600"
            >
              <Target className="size-4 mr-2" />
              Set Target Sekarang
            </Button>
          </Card>
        </div>

        <SetTargetDialog open={showSetTarget} onOpenChange={setShowSetTarget} />
      </div>
    );
  }

  const progress = calculateProgress(khatamTarget.completedAyahs);
  const daysRemaining = calculateDaysRemaining(khatamTarget.targetDate);
  const onTrack = isOnTrack(khatamTarget);
  const estimatedCompletion = calculateEstimatedCompletion(khatamTarget);
  const { surah: nextSurah, ayah: nextAyah } = getSurahAndAyahFromTotal(khatamTarget.completedAyahs + 1);

  const handleCompleteKhatam = () => {
    completeKhatam();
    toast.success('🎉 Alhamdulillah! Khatam Al-Quran berhasil diselesaikan!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white dark:from-purple-950/20 dark:to-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-700 dark:to-pink-700 text-white px-6 pt-12 pb-8">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('/')}
          className="text-white hover:bg-white/20 mb-4"
        >
          <ArrowLeft className="size-5" />
        </Button>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="mb-2">Target Khatam</h1>
            <p className="opacity-90">
              {khatamTarget.type === '1month' && '1 Bulan'}
              {khatamTarget.type === '3month' && '3 Bulan'}
              {khatamTarget.type === 'ramadhan' && 'Ramadhan'}
              {khatamTarget.type === 'custom' && 'Custom'}
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowSetTarget(true)}
            className="text-white hover:bg-white/20"
          >
            <Settings className="size-5" />
          </Button>
        </div>

        {/* Status Badge */}
        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${
          onTrack 
            ? 'bg-green-500/20 text-white'
            : 'bg-orange-500/20 text-white'
        }`}>
          {onTrack ? <CheckCircle2 className="size-4" /> : <Clock className="size-4" />}
          <span className="text-sm font-medium">
            {onTrack ? 'On Track' : 'Behind Schedule'}
          </span>
        </div>
      </div>

      <div className="px-6 -mt-4">
        {/* Main Progress Card */}
        <Card className="p-6 mb-6 shadow-lg">
          <div className="flex items-center justify-center mb-6">
            <div className="relative size-48">
              <svg className="size-48 transform -rotate-90">
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="none"
                  className="text-purple-200 dark:text-purple-900"
                />
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 88}`}
                  strokeDashoffset={`${2 * Math.PI * 88 * (1 - progress / 100)}`}
                  className="text-purple-600 dark:text-purple-400 transition-all duration-500"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-5xl font-bold text-purple-900 dark:text-purple-100">
                  {progress}%
                </span>
                <span className="text-sm text-muted-foreground">
                  Complete
                </span>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="text-center p-4 bg-purple-50 dark:bg-purple-950/30 rounded-lg">
              <div className="text-3xl font-bold text-purple-900 dark:text-purple-100">
                {khatamTarget.completedAyahs}
              </div>
              <div className="text-sm text-muted-foreground">
                Ayat Selesai
              </div>
            </div>
            <div className="text-center p-4 bg-purple-50 dark:bg-purple-950/30 rounded-lg">
              <div className="text-3xl font-bold text-purple-900 dark:text-purple-100">
                {6236 - khatamTarget.completedAyahs}
              </div>
              <div className="text-sm text-muted-foreground">
                Ayat Tersisa
              </div>
            </div>
            <div className="text-center p-4 bg-purple-50 dark:bg-purple-950/30 rounded-lg">
              <div className="text-3xl font-bold text-purple-900 dark:text-purple-100">
                {daysRemaining}
              </div>
              <div className="text-sm text-muted-foreground">
                Hari Tersisa
              </div>
            </div>
            <div className="text-center p-4 bg-purple-50 dark:bg-purple-950/30 rounded-lg">
              <div className="text-3xl font-bold text-purple-900 dark:text-purple-100">
                {khatamTarget.dailyTarget}
              </div>
              <div className="text-sm text-muted-foreground">
                Target Harian
              </div>
            </div>
          </div>

          {/* Current Position */}
          <div className="flex items-center justify-between p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Posisi Saat Ini</p>
              <p className="font-semibold text-emerald-900 dark:text-emerald-100">
                Surah {khatamTarget.currentSurah}:{khatamTarget.currentAyah}
              </p>
            </div>
            <Button
              onClick={() => navigate(`/quran/${khatamTarget.currentSurah}`)}
              size="sm"
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              <BookOpen className="size-4 mr-2" />
              Lanjut Baca
            </Button>
          </div>
        </Card>

        {/* Timeline */}
        <Card className="p-6 mb-6">
          <h3 className="mb-4 flex items-center gap-2">
            <Calendar className="size-5 text-purple-600 dark:text-purple-400" />
            Timeline
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Mulai</span>
              <span className="font-medium">
                {new Date(khatamTarget.startDate).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Target Selesai</span>
              <span className="font-medium">
                {new Date(khatamTarget.targetDate).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Estimasi Selesai</span>
              <span className={`font-medium ${
                new Date(estimatedCompletion) <= new Date(khatamTarget.targetDate)
                  ? 'text-green-600 dark:text-green-400'
                  : 'text-orange-600 dark:text-orange-400'
              }`}>
                {new Date(estimatedCompletion).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}
              </span>
            </div>
          </div>
        </Card>

        {/* Achievements */}
        {progress >= 100 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Card className="p-6 mb-6 bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-950/30 dark:to-orange-950/30 border-yellow-200 dark:border-yellow-800">
              <div className="text-center">
                <Trophy className="size-16 mx-auto mb-4 text-yellow-600 dark:text-yellow-400" />
                <h3 className="mb-2 text-yellow-900 dark:text-yellow-100">
                  Alhamdulillah! Khatam Selesai! 🎉
                </h3>
                <p className="text-yellow-700 dark:text-yellow-300 mb-4">
                  Anda telah menyelesaikan membaca Al-Quran 30 juz
                </p>
                <Button
                  onClick={handleCompleteKhatam}
                  className="bg-yellow-600 hover:bg-yellow-700 dark:bg-yellow-500 dark:hover:bg-yellow-600"
                >
                  <Award className="size-4 mr-2" />
                  Tandai Selesai
                </Button>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Tips */}
        <Card className="p-6">
          <h3 className="mb-4 flex items-center gap-2">
            <TrendingUp className="size-5 text-purple-600 dark:text-purple-400" />
            Tips
          </h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-purple-600 dark:text-purple-400">•</span>
              <span>Baca {khatamTarget.dailyTarget} ayat setiap hari untuk mencapai target</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-600 dark:text-purple-400">•</span>
              <span>Konsisten lebih baik dari banyak tapi tidak teratur</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-600 dark:text-purple-400">•</span>
              <span>Bookmark ayat favorit untuk dibaca ulang</span>
            </li>
          </ul>
        </Card>
      </div>

      <SetTargetDialog open={showSetTarget} onOpenChange={setShowSetTarget} />
    </div>
  );
}
