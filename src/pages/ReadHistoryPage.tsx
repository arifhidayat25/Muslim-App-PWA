import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { BarChart3, BookOpen, Clock, Flame, History } from 'lucide-react';
import { useStore } from '../lib/store';
import { PageHeader } from '../components/ui/PageHeader';

export function ReadHistoryPage() {
  const navigate = useNavigate();
  const { readSessions, getReadStats } = useStore();
  const stats = getReadStats();

  const formatDuration = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    return h > 0 ? `${h}j ${m}m` : `${Math.max(1, m)} mnt`;
  };

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

  const statCards = [
    {
      label: 'Ayat Dibaca',
      value: stats.totalAyahs,
      icon: BookOpen,
      color: 'bg-primary-soft text-primary dark:bg-primary/20 dark:text-primary-bright',
    },
    {
      label: 'Hari Streak',
      value: stats.currentStreak,
      icon: Flame,
      color: 'bg-amber-soft text-amber-streak dark:bg-amber-900/30 dark:text-amber-300',
    },
    {
      label: 'Total Waktu',
      value: formatDuration(stats.totalDuration),
      icon: Clock,
      color: 'bg-[#E6F4F2] text-[#0C7D71] dark:bg-teal-900/30 dark:text-teal-300',
    },
    {
      label: 'Sesi Baca',
      value: stats.totalSessions,
      icon: BarChart3,
      color: 'bg-gold-soft text-gold-deep dark:bg-amber-900/30 dark:text-gold',
    },
  ];

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#0F1B17] dark:text-[#F0F5F2] min-h-screen pb-28">
      <PageHeader title="Riwayat Bacaan" subtitle="Statistik dan sesi tilawah Al-Qur'an" />

      <main className="px-4 sm:px-6 max-w-lg md:max-w-2xl lg:max-w-4xl mx-auto space-y-5 mt-1">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {statCards.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white dark:bg-card-dark rounded-[20px] border border-border-light dark:border-white/10 shadow-ns-card p-4"
              >
                <div className={`size-10 rounded-[12px] flex items-center justify-center mb-3 ${s.color}`}>
                  <Icon className="size-5" />
                </div>
                <p className="font-display text-2xl font-bold text-emerald-deep dark:text-white">
                  {s.value}
                </p>
                <p className="text-[11px] text-[#75857E] dark:text-[#8FB2A4] font-medium mt-0.5">
                  {s.label}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Sessions */}
        {readSessions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-14 text-center bg-white dark:bg-card-dark rounded-[20px] border border-border-light dark:border-white/10 p-6">
            <div className="size-14 rounded-2xl bg-primary-soft dark:bg-primary/20 flex items-center justify-center mb-3 text-primary dark:text-primary-bright">
              <History className="size-7" />
            </div>
            <h2 className="font-display font-bold text-base mb-1">Belum Ada Riwayat</h2>
            <p className="text-xs text-[#75857E] dark:text-[#8FB2A4] mb-5">
              Mulai baca Al-Qur&apos;an untuk mencatat sesi tilawah harian Anda.
            </p>
            <button
              type="button"
              onClick={() => navigate('/quran')}
              className="bg-gold hover:bg-gold-bright text-emerald-deep font-display font-bold text-xs px-6 py-3 rounded-xl shadow-ns-soft transition-colors"
            >
              Buka Al-Qur&apos;an
            </button>
          </div>
        ) : (
          <section>
            <h2 className="font-display font-bold text-[15px] mb-3 px-0.5">Riwayat Sesi</h2>
            <div className="rounded-[20px] border border-border-light dark:border-white/10 shadow-ns-card grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-px bg-white dark:bg-card-dark md:bg-[#ECF1EE] dark:md:bg-white/10 overflow-hidden">
              {[...readSessions]
                .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                .map((session, i) => (
                  <motion.button
                    type="button"
                    key={session.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: Math.min(i * 0.03, 0.25) }}
                    onClick={() => navigate(`/quran/${session.surahNumber}`)}
                    className="w-full text-left p-4 flex items-center gap-3 bg-white dark:bg-card-dark hover:bg-primary-soft/30 transition-colors"
                  >
                    <div className="size-10 rounded-[12px] bg-primary-soft dark:bg-primary/20 text-primary dark:text-primary-bright flex items-center justify-center shrink-0">
                      <BookOpen className="size-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-display font-bold text-[13.5px] truncate">
                        QS. {session.surahName}
                      </p>
                      <p className="text-[11px] text-[#75857E] dark:text-[#8FB2A4] mt-0.5">
                        {session.totalAyahs} ayat · {formatDuration(session.duration)}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-gold-soft text-gold-deep text-[10px] font-bold">
                        {formatDate(session.date)}
                      </span>
                      <p className="text-[10px] text-[#75857E] mt-1">
                        {new Date(session.startTime).toLocaleTimeString('id-ID', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                  </motion.button>
                ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
