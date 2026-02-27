import { motion } from 'motion/react';
import { useStore } from '../lib/store';
import { useNavigate } from 'react-router-dom';

export function ReadHistoryPage() {
  const navigate = useNavigate();
  const { readSessions, getReadStats } = useStore();
  const stats = getReadStats();

  const formatDuration = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    return h > 0 ? `${h}j ${m}m` : `${m} mnt`;
  };

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

  const statCards = [
    { label: 'Ayat Dibaca', value: stats.totalAyahs, icon: 'auto_stories', color: 'bg-primary/10 text-primary' },
    { label: 'Hari Streak', value: stats.currentStreak, icon: 'local_fire_department', color: 'bg-orange-100 text-orange-500' },
    { label: 'Total Waktu', value: formatDuration(stats.totalDuration), icon: 'schedule', color: 'bg-emerald-100 text-emerald-500' },
    { label: 'Sesi Baca', value: stats.totalSessions, icon: 'bar_chart', color: 'bg-purple-100 text-purple-500' },
  ];

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen pb-24 font-display">
      <header className="sticky top-0 z-30 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md px-4 py-3 border-b border-primary/10 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-primary/10">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold">Riwayat Tilawah</h1>
        <div className="w-10" />
      </header>

      <main className="px-4 py-5">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {statCards.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm p-4"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${s.color}`}>
                <span className="material-symbols-outlined">{s.icon}</span>
              </div>
              <p className="text-2xl font-extrabold text-primary">{s.value}</p>
              <p className="text-xs text-slate-500 font-medium mt-0.5">{s.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Sessions */}
        {readSessions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-primary text-3xl">history</span>
            </div>
            <h3 className="font-bold mb-2">Belum Ada Riwayat</h3>
            <p className="text-sm text-slate-500 mb-5">Mulai baca Al-Quran dan aktifkan timer</p>
            <button onClick={() => navigate('/quran')} className="bg-primary text-white font-bold px-6 py-3 rounded-xl shadow-lg shadow-primary/20">
              Buka Al-Quran
            </button>
          </div>
        ) : (
          <div>
            <h2 className="font-bold mb-3">Riwayat Sesi</h2>
            <div className="space-y-3">
              {[...readSessions]
                .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                .map((session, i) => (
                  <motion.div key={session.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm p-4 flex items-center gap-3"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined">auto_stories</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{session.surahName}</p>
                      <p className="text-xs text-slate-500">{session.totalAyahs} ayat • {formatDuration(session.duration)}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs font-bold text-primary">{formatDate(session.date)}</p>
                      <p className="text-[10px] text-slate-400">
                        {new Date(session.startTime).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </motion.div>
                ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
