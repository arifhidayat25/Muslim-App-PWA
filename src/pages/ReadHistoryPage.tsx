import { motion } from 'motion/react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ArrowLeft, BookOpen, Clock, Flame, TrendingUp, Calendar } from 'lucide-react';
import { useStore } from '../lib/store';
import { useNavigate } from 'react-router-dom';

export function ReadHistoryPage() {
  const navigate = useNavigate();
  const { readSessions, getReadStats } = useStore();
  const stats = getReadStats();

  const formatDuration = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    if (hours > 0) {
      return `${hours}j ${minutes}m`;
    }
    return `${minutes} menit`;
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  // Group sessions by date
  const sessionsByDate = readSessions.reduce((acc, session) => {
    const date = session.date.split('T')[0];
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(session);
    return {};
  }, {} as Record<string, typeof readSessions>);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-blue-950/20 dark:to-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-700 dark:to-indigo-700 text-white px-6 pt-12 pb-8">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('/')}
          className="text-white hover:bg-white/20 mb-4"
        >
          <ArrowLeft className="size-5" />
        </Button>
        <h1 className="mb-2">Riwayat Tilawah</h1>
        <p className="opacity-90">Track aktivitas membaca Al-Quran Anda</p>
      </div>

      <div className="px-6 -mt-4">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border-blue-200 dark:border-blue-800">
              <div className="flex items-center gap-3 mb-2">
                <div className="size-10 rounded-full bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
                  <BookOpen className="size-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                    {stats.totalAyahs}
                  </p>
                  <p className="text-xs text-muted-foreground">Ayat Dibaca</p>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="p-4 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/30 dark:to-red-950/30 border-orange-200 dark:border-orange-800">
              <div className="flex items-center gap-3 mb-2">
                <div className="size-10 rounded-full bg-orange-100 dark:bg-orange-950 flex items-center justify-center">
                  <Flame className="size-5 text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-orange-900 dark:text-orange-100">
                    {stats.currentStreak}
                  </p>
                  <p className="text-xs text-muted-foreground">Hari Streak</p>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="p-4 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 border-emerald-200 dark:border-emerald-800">
              <div className="flex items-center gap-3 mb-2">
                <div className="size-10 rounded-full bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center">
                  <Clock className="size-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-emerald-900 dark:text-emerald-100">
                    {formatDuration(stats.totalDuration)}
                  </p>
                  <p className="text-xs text-muted-foreground">Total Waktu</p>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 border-purple-200 dark:border-purple-800">
              <div className="flex items-center gap-3 mb-2">
                <div className="size-10 rounded-full bg-purple-100 dark:bg-purple-950 flex items-center justify-center">
                  <TrendingUp className="size-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-purple-900 dark:text-purple-100">
                    {stats.totalSessions}
                  </p>
                  <p className="text-xs text-muted-foreground">Sesi Baca</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Sessions List */}
        {readSessions.length === 0 ? (
          <Card className="p-12 text-center">
            <Calendar className="size-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="mb-2">Belum Ada Riwayat</h3>
            <p className="text-muted-foreground mb-6">
              Mulai baca Al-Quran dan aktifkan timer untuk tracking
            </p>
            <Button onClick={() => navigate('/quran')}>
              <BookOpen className="size-4 mr-2" />
              Buka Al-Quran
            </Button>
          </Card>
        ) : (
          <div className="space-y-4">
            <h3 className="font-semibold">Riwayat Sesi</h3>
            {[...readSessions]
              .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
              .map((session, index) => (
                <motion.div
                  key={session.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold">{session.surahName}</h4>
                        <p className="text-sm text-muted-foreground">
                          {session.totalAyahs} ayat • {formatDuration(session.duration)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                          {formatDate(session.date)}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(session.startTime).toLocaleTimeString('id-ID', {
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}
