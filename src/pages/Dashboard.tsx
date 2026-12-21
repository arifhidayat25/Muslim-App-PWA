import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import {
  Bell,
  BookOpen,
  ChevronRight,
  CloudSun,
  Compass,
  Fingerprint,
  LayoutGrid,
  MapPin,
  Moon,
  Sun,
  Sunrise,
} from 'lucide-react';
import { useStore } from '../lib/store';
import { usePrayerTimes } from '../hooks/usePrayerTimes';
import { useHijriDate } from '../hooks/useHijriDate';
import { Switch } from '../components/ui/switch';
import { calculateProgress } from '../lib/khatam-calculator';

const quickActions = [
  {
    label: "Al-Qur'an",
    path: '/quran',
    icon: BookOpen,
    bg: 'bg-primary-soft dark:bg-primary/15',
    color: 'text-primary dark:text-primary-bright',
  },
  {
    label: 'Tasbih',
    path: '/dhikr',
    icon: Fingerprint,
    bg: 'bg-[#E6F4F2] dark:bg-teal-900/30',
    color: 'text-[#0C7D71] dark:text-teal-300',
  },
  {
    label: 'Kiblat',
    path: '/qibla',
    icon: Compass,
    bg: 'bg-gold-soft dark:bg-amber-900/30',
    color: 'text-gold-deep dark:text-gold',
  },
  {
    label: 'Doa',
    path: '/doa',
    icon: Sunrise,
    bg: 'bg-amber-soft dark:bg-orange-900/30',
    color: 'text-amber-streak dark:text-amber-300',
  },
];

const PRAYER_META = [
  { key: 'fajr', name: 'Subuh', icon: Sunrise },
  { key: 'dhuhr', name: 'Dzuhur', icon: Sun },
  { key: 'asr', name: 'Ashar', icon: CloudSun },
  { key: 'maghrib', name: 'Maghrib', icon: Moon },
  { key: 'isha', name: 'Isya', icon: Moon },
] as const;

export function Dashboard() {
  const user = useStore((state) => state.user);
  const location = useStore((state) => state.location);
  const readSessions = useStore((state) => state.readSessions);
  const lastReadSurah = useStore((state) => state.lastReadSurah);
  const khatamTarget = useStore((state) => state.khatamTarget);
  const notificationsEnabled = useStore((state) => state.notificationsEnabled);

  const [currentTime, setCurrentTime] = useState(() => new Date());
  const [prayerAlarms, setPrayerAlarms] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('nursalam-prayer-alarms');
      if (saved) return JSON.parse(saved);
    } catch {}
    return { fajr: true, dhuhr: true, asr: false, maghrib: true, isha: true };
  });

  const { prayerTimes, loading: prayerLoading, error: prayerError } = usePrayerTimes(location);
  const { hijriDate, loading: hijriLoading } = useHijriDate();

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  const toggleAlarm = (key: string) => {
    setPrayerAlarms((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        localStorage.setItem('nursalam-prayer-alarms', JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const { nextPrayer, nextPrayerIndex, countdownText, countdownRatio } = useMemo(() => {
    if (!prayerTimes) {
      return {
        nextPrayer: { name: 'Memuat...', time: '--:--' },
        nextPrayerIndex: -1,
        countdownText: '--',
        countdownRatio: 0.72,
      };
    }

    const nowMinutes = currentTime.getHours() * 60 + currentTime.getMinutes();
    const list = PRAYER_META.map((p, idx) => ({
      name: p.name,
      time: prayerTimes[p.key],
      idx,
    }));

    let found = list[0];
    let prevMinutes = 0;
    let targetMinutes = 0;
    let isTomorrow = true;

    for (let i = 0; i < list.length; i++) {
      const item = list[i];
      if (!item.time || typeof item.time !== 'string') continue;
      const [h, m] = item.time.split(':').map(Number);
      if (isNaN(h) || isNaN(m)) continue;
      const mins = h * 60 + m;
      if (mins > nowMinutes) {
        found = item;
        targetMinutes = mins;
        isTomorrow = false;
        if (i > 0 && list[i - 1].time) {
          const [ph, pm] = list[i - 1].time.split(':').map(Number);
          if (!isNaN(ph) && !isNaN(pm)) prevMinutes = ph * 60 + pm;
        }
        break;
      }
    }

    if (isTomorrow && found.time) {
      const [h, m] = found.time.split(':').map(Number);
      targetMinutes = (isNaN(h) || isNaN(m) ? 270 : h * 60 + m) + 24 * 60;
      const last = list[list.length - 1];
      if (last.time) {
        const [lh, lm] = last.time.split(':').map(Number);
        prevMinutes = isNaN(lh) || isNaN(lm) ? 19 * 60 : lh * 60 + lm;
      }
    }

    const diff = Math.max(0, targetMinutes - nowMinutes);
    const hrs = Math.floor(diff / 60);
    const mins = diff % 60;
    const label = hrs > 0 ? `${hrs}j ${mins}m` : `${mins}m`;
    const span = Math.max(60, targetMinutes - prevMinutes);
    const ratio = Math.min(0.95, Math.max(0.12, 1 - diff / span));

    return {
      nextPrayer: { name: found.name, time: found.time || '--:--' },
      nextPrayerIndex: found.idx,
      countdownText: label,
      countdownRatio: ratio,
    };
  }, [prayerTimes, currentTime]);

  const lastSession =
    readSessions.length > 0
      ? readSessions[readSessions.length - 1]
      : { surahNumber: lastReadSurah || 1, surahName: 'Al-Fatihah', totalAyahs: 7 };

  const khatamPct = khatamTarget ? calculateProgress(khatamTarget.completedAyahs) : 40;
  const ringCircumference = 2 * Math.PI * 30;

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-[#0F1B17] dark:text-[#F0F5F2] pb-28">
      {/* Top Brand Bar */}
      <header className="px-4 sm:px-6 pt-6 pb-3 max-w-lg md:max-w-2xl lg:max-w-4xl mx-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="size-8 rounded-xl bg-emerald-deep dark:bg-primary/20 flex items-center justify-center text-gold">
              <span className="material-symbols-outlined text-[19px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                mosque
              </span>
            </div>
            <span className="font-display font-bold text-[19px] tracking-tight text-emerald-deep dark:text-white">
              NurSalam
            </span>
          </div>

          <Link
            to="/prayer"
            aria-label="Pengingat Adzan"
            className="relative size-10 rounded-[13px] bg-white dark:bg-card-dark border border-border-light dark:border-white/10 shadow-ns-soft flex items-center justify-center text-[#0F1B17] dark:text-white hover:bg-surface-subtle transition-colors"
          >
            <Bell className="size-[19px]" strokeWidth={2} />
            {notificationsEnabled && (
              <span className="absolute top-2.5 right-2.5 size-1.5 rounded-full bg-[#D14343]" />
            )}
          </Link>
        </div>

        {/* User Greeting Row */}
        <div className="flex items-center gap-3 mt-4">
          <Link
            to="/menu"
            className="size-11 rounded-full bg-primary-soft dark:bg-primary/20 border-2 border-white dark:border-white/15 shadow-ns-soft flex items-center justify-center text-primary dark:text-primary-bright shrink-0 font-display font-bold text-base"
          >
            {(user.name || 'M').charAt(0).toUpperCase()}
          </Link>
          <div className="min-w-0">
            <h1 className="font-display font-bold text-[15px] leading-snug truncate">
              Assalamu Alaikum, {user.name}
            </h1>
            <p className="flex items-center gap-1 text-[11px] font-medium text-[#75857E] dark:text-[#8FB2A4] truncate mt-0.5">
              <MapPin className="size-3 text-primary dark:text-primary-bright shrink-0" />
              <span className="truncate">
                {location.city} · {hijriLoading ? 'Memuat kalender...' : hijriDate}
              </span>
            </p>
          </div>
        </div>
      </header>

      <main className="px-4 sm:px-6 max-w-lg md:max-w-2xl lg:max-w-4xl mx-auto space-y-5 mt-1">
        {/* Signature Next Prayer Hero Card */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-grad-next-prayer rounded-[22px] p-4 sm:p-5 border border-primary-tint dark:border-white/10 shadow-ns-card flex items-center justify-between gap-3 sm:gap-4"
        >
          <div className="min-w-0">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/80 dark:bg-white/10 text-emerald-deep dark:text-primary-bright text-[10px] font-bold tracking-wide">
              Sholat Berikutnya
            </span>
            <h2 className="font-display font-bold text-lg sm:text-[22px] leading-tight text-emerald-deep dark:text-white mt-2">
              {prayerLoading ? 'Memuat...' : `Sholat ${nextPrayer.name}`}
            </h2>
            <p className="text-xs font-medium text-emerald-dark dark:text-[#D1E4DC] mt-1">
              Adzan pukul {nextPrayer.time} WIB
              {prayerError && <span className="ml-1.5 text-amber-streak">(Offline)</span>}
            </p>
          </div>

          {/* Countdown Ring */}
          <div className="relative size-[78px] shrink-0 flex items-center justify-center">
            <svg className="size-full -rotate-90" viewBox="0 0 72 72">
              <defs>
                <linearGradient id="nsRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0F8A54" />
                  <stop offset="55%" stopColor="#32B872" />
                  <stop offset="100%" stopColor="#F6C424" />
                </linearGradient>
              </defs>
              <circle
                cx="36"
                cy="36"
                r="30"
                fill="none"
                stroke="currentColor"
                strokeWidth="7"
                className="text-emerald-dark/10 dark:text-white/15"
              />
              <circle
                cx="36"
                cy="36"
                r="30"
                fill="none"
                stroke="url(#nsRingGrad)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringCircumference * (1 - countdownRatio)}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-display font-bold text-xs leading-none text-emerald-deep dark:text-white">
                {countdownText}
              </span>
              <span className="text-[9.5px] font-medium text-[#4D5E57] dark:text-[#D1E4DC] mt-0.5">
                lagi
              </span>
            </div>
          </div>
        </motion.section>

        {/* 4 Balanced Quick Action Tiles */}
        <section>
          <div className="grid grid-cols-4 gap-2 sm:gap-3">
            {quickActions.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link
                    to={item.path}
                    className="flex flex-col items-center justify-center py-2.5 sm:py-3 px-1 sm:px-2 rounded-[18px] bg-white dark:bg-card-dark border border-border-light dark:border-white/10 shadow-ns-soft hover:border-primary/40 active:scale-95 transition-all"
                  >
                    <div className={`size-9 sm:size-10 rounded-[13px] flex items-center justify-center ${item.bg} ${item.color}`}>
                      <Icon className="size-4 sm:size-5" strokeWidth={2} />
                    </div>
                    <span className="mt-2 text-[10.5px] sm:text-xs font-semibold text-[#0F1B17] dark:text-[#F0F5F2] truncate max-w-full">
                      {item.label}
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
        {/* Pengingat Sholat Card */}
        <section>
          <div className="flex items-center justify-between mb-2.5 px-0.5">
            <h3 className="font-display font-bold text-[15.5px] text-[#0F1B17] dark:text-white">
              Pengingat Sholat
            </h3>
            <Link
              to="/prayer"
              className="text-xs font-semibold text-primary dark:text-primary-bright hover:underline flex items-center gap-0.5"
            >
              Lihat Semua <ChevronRight className="size-3.5" />
            </Link>
          </div>

          <div className="bg-white dark:bg-card-dark rounded-[20px] border border-border-light dark:border-white/10 shadow-ns-card divide-y divide-[#ECF1EE] dark:divide-white/5 overflow-hidden">
            {PRAYER_META.slice(0, 4).map((p, idx) => {
              const Icon = p.icon;
              const isOn = !!prayerAlarms[p.key];
              const isNext = idx === nextPrayerIndex;
              const timeVal = prayerTimes?.[p.key] || '--:--';

              return (
                <div
                  key={p.key}
                  className={`flex items-center justify-between px-4 py-3 transition-colors ${
                    isNext ? 'bg-primary-soft/50 dark:bg-primary/10' : ''
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`size-9 rounded-[11px] flex items-center justify-center shrink-0 ${
                        isOn
                          ? 'bg-primary-soft dark:bg-primary/20 text-primary dark:text-primary-bright'
                          : 'bg-surface-subtle dark:bg-white/5 text-[#75857E]'
                      }`}
                    >
                      <Icon className="size-[18px]" strokeWidth={2} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-[#0F1B17] dark:text-white">
                          {p.name}
                        </span>
                        {isNext && (
                          <span className="px-2 py-0.5 rounded-full bg-primary text-white text-[9px] font-bold">
                            Berikutnya
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[#75857E] dark:text-[#8FB2A4]">
                        {prayerLoading ? 'Memuat...' : `${timeVal} WIB`}
                      </p>
                    </div>
                  </div>

                  <Switch
                    checked={isOn}
                    onCheckedChange={() => toggleAlarm(p.key)}
                    aria-label={`Alarm ${p.name}`}
                  />
                </div>
              );
            })}
          </div>
        </section>

        {/* Lanjutkan Khatam / Terakhir Dibaca Hero Card */}
        <section>
          <Link
            to={`/quran/${'surahNumber' in lastSession && lastSession.surahNumber ? lastSession.surahNumber : lastReadSurah || 1}`}
            className="bg-grad-emerald-hero rounded-[20px] p-4 shadow-ns-card flex items-center justify-between gap-3.5 text-white active:scale-[0.99] transition-transform"
          >
            <div className="size-11 rounded-[13px] bg-white/10 border border-white/10 flex items-center justify-center shrink-0 text-gold">
              <BookOpen className="size-5" strokeWidth={2} />
            </div>

            <div className="flex-1 min-w-0">
              <p className="font-display font-bold text-[13.5px] leading-snug truncate">
                {khatamTarget?.isActive
                  ? `Lanjutkan Khatam · ${khatamPct}%`
                  : `Lanjutkan Bacaan · ${lastSession.surahName}`}
              </p>
              <p className="text-[11px] text-[#D1E4DC] truncate mt-0.5">
                {khatamTarget?.isActive
                  ? `QS. ${lastSession.surahName} · ${khatamTarget.completedAyahs} dari 6.236 ayat`
                  : `${lastSession.surahName} · ${lastSession.totalAyahs} Ayat`}
              </p>
              <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden mt-2">
                <div
                  className="h-full bg-gold rounded-full transition-all duration-700"
                  style={{ width: `${Math.max(12, khatamPct)}%` }}
                />
              </div>
            </div>

            <div className="size-9 rounded-[11px] bg-gold text-emerald-deep flex items-center justify-center shrink-0 shadow-sm">
              <ChevronRight className="size-5" strokeWidth={2.5} />
            </div>
          </Link>

          <Link
            to="/semua-fitur"
            className="mt-3 flex items-center justify-between gap-2 px-4 py-3 rounded-[16px] bg-white dark:bg-card-dark border border-border-light dark:border-white/10 shadow-ns-soft text-xs font-semibold text-primary dark:text-primary-bright hover:bg-primary-soft/40 transition-colors"
          >
            <span className="flex items-center gap-2 min-w-0">
              <LayoutGrid className="size-4 shrink-0" />
              <span className="truncate">Jelajahi Semua Fitur Ibadah (15+ Layanan)</span>
            </span>
            <ChevronRight className="size-4 shrink-0" />
          </Link>
        </section>
        </div>
      </main>
    </div>
  );
}
