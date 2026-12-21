import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Bell,
  BookOpen,
  Calendar,
  CloudSun,
  Compass,
  FileText,
  MapPin,
  Moon,
  Navigation,
  Sun,
  Sunrise,
} from 'lucide-react';
import { useStore } from '../lib/store';
import { usePrayerTimes } from '../hooks/usePrayerTimes';
import { useHijriDate } from '../hooks/useHijriDate';
import { PageHeader } from '../components/ui/PageHeader';
import { Switch } from '../components/ui/switch';

interface PrayerTimes {
  fajr: string;
  sunrise: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  isha: string;
}

const PRAYER_DATA: { name: string; key: keyof PrayerTimes; icon: typeof Sun; noAlert?: boolean }[] = [
  { name: 'Subuh', key: 'fajr', icon: Sunrise },
  { name: 'Syuruq', key: 'sunrise', icon: Sun, noAlert: true },
  { name: 'Dzuhur', key: 'dhuhr', icon: Sun },
  { name: 'Ashar', key: 'asr', icon: CloudSun },
  { name: 'Maghrib', key: 'maghrib', icon: Moon },
  { name: 'Isya', key: 'isha', icon: Moon },
];

const SERVICE_LINKS = [
  { label: 'Kiblat', path: '/qibla', icon: Compass },
  { label: 'Kalender', path: '/calendar', icon: Calendar },
  { label: 'Panduan', path: '/sholat', icon: BookOpen },
  { label: 'Niat', path: '/niat', icon: FileText },
  { label: 'Masjid', path: '/mosque-finder', icon: Navigation },
];

export function PrayerPage() {
  const location = useStore((state) => state.location);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [nextPrayer, setNextPrayer] = useState({ name: 'Dzuhur', time: '--:--' });
  const [countdown, setCountdown] = useState({ h: 0, m: 0, s: 0, ratio: 0.75 });
  const [alarms, setAlarms] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('nursalam-prayer-alarms');
      if (saved) return JSON.parse(saved);
    } catch {}
    return { fajr: true, dhuhr: true, asr: true, maghrib: true, isha: true };
  });

  const { prayerTimes, loading: prayerLoading, error: prayerError } = usePrayerTimes(location);
  const { hijriDate, loading: hijriLoading } = useHijriDate();

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!prayerTimes) return;
    const now = new Date();
    const nowSeconds = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();

    const prayersToCheck = [
      { name: 'Subuh', time: prayerTimes.fajr },
      { name: 'Dzuhur', time: prayerTimes.dhuhr },
      { name: 'Ashar', time: prayerTimes.asr },
      { name: 'Maghrib', time: prayerTimes.maghrib },
      { name: 'Isya', time: prayerTimes.isha },
    ];

    for (let i = 0; i < prayersToCheck.length; i++) {
      const prayer = prayersToCheck[i];
      if (!prayer.time || typeof prayer.time !== 'string') continue;
      const [h, m] = prayer.time.split(':').map(Number);
      if (isNaN(h) || isNaN(m)) continue;
      const prayerSeconds = h * 3600 + m * 60;
      if (prayerSeconds > nowSeconds) {
        let prevSeconds = 0;
        if (i > 0 && prayersToCheck[i - 1].time) {
          const [ph, pm] = prayersToCheck[i - 1].time.split(':').map(Number);
          if (!isNaN(ph) && !isNaN(pm)) prevSeconds = ph * 3600 + pm * 60;
        }
        const diff = prayerSeconds - nowSeconds;
        const span = Math.max(3600, prayerSeconds - prevSeconds);
        const ratio = Math.min(0.95, Math.max(0.12, 1 - diff / span));
        setNextPrayer({ name: prayer.name, time: prayer.time });
        setCountdown({
          h: Math.floor(diff / 3600),
          m: Math.floor((diff % 3600) / 60),
          s: diff % 60,
          ratio,
        });
        return;
      }
    }

    const fajrTime = prayerTimes.fajr || '04:30';
    setNextPrayer({ name: 'Subuh', time: fajrTime });
    const [h, m] = fajrTime.split(':').map(Number);
    const fajrSeconds = (isNaN(h) ? 4 : h) * 3600 + (isNaN(m) ? 30 : m) * 60;
    const diff = 86400 - nowSeconds + fajrSeconds;
    const ratio = Math.min(0.95, Math.max(0.12, 1 - diff / (9 * 3600)));
    setCountdown({ h: Math.floor(diff / 3600), m: Math.floor((diff % 3600) / 60), s: diff % 60, ratio });
  }, [currentTime, prayerTimes]);

  const toggleAlarm = (key: string) => {
    setAlarms((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        localStorage.setItem('nursalam-prayer-alarms', JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const getActivePrayer = () => {
    if (!prayerTimes) return '';
    const now = new Date();
    const nowSeconds = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    const getSeconds = (timeStr?: string) => {
      if (!timeStr) return -1;
      const [h, m] = timeStr.split(':').map(Number);
      return h * 3600 + m * 60;
    };
    const schedule = [
      { name: 'Isya', time: getSeconds(prayerTimes.isha) },
      { name: 'Maghrib', time: getSeconds(prayerTimes.maghrib) },
      { name: 'Ashar', time: getSeconds(prayerTimes.asr) },
      { name: 'Dzuhur', time: getSeconds(prayerTimes.dhuhr) },
      { name: 'Syuruq', time: getSeconds(prayerTimes.sunrise) },
      { name: 'Subuh', time: getSeconds(prayerTimes.fajr) },
    ];
    for (const prayer of schedule) {
      if (prayer.time !== -1 && nowSeconds >= prayer.time) return prayer.name;
    }
    return 'Isya';
  };

  const formatTime = (key: keyof PrayerTimes) => {
    if (!prayerTimes) return '--:--';
    return prayerTimes[key] || '--:--';
  };

  const pad = (n: number) => String(n).padStart(2, '0');
  const activePrayer = getActivePrayer();

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#0F1B17] dark:text-[#F0F5F2] min-h-screen flex flex-col pb-28">
      <PageHeader
        title="Jadwal Sholat"
        subtitle={hijriLoading ? 'Memuat kalender...' : hijriDate}
        showBack={false}
        rightElement={
          <Link
            to="/calendar"
            aria-label="Kalender Islami"
            className="size-[38px] rounded-[13px] bg-white dark:bg-card-dark border border-border-light dark:border-white/10 shadow-ns-soft flex items-center justify-center text-primary dark:text-primary-bright"
          >
            <Calendar className="size-[18px]" />
          </Link>
        }
      />

      <main className="flex-1 px-4 sm:px-6 max-w-lg md:max-w-2xl lg:max-w-4xl w-full mx-auto space-y-4 mt-1">
        {/* City Picker Bar */}
        <div className="flex items-center justify-between gap-2 bg-white dark:bg-card-dark rounded-[14px] border border-border-light dark:border-white/10 shadow-ns-soft px-3.5 py-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <MapPin className="size-4 text-primary shrink-0" />
            <span className="text-xs font-semibold truncate">
              {location.city}, {location.country}
            </span>
          </div>
          <Link
            to="/menu"
            className="px-3 py-1 rounded-full bg-primary-soft dark:bg-primary/20 text-primary dark:text-primary-bright text-[10.5px] font-bold shrink-0"
          >
            Ganti Kota
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-5 space-y-4">
            {/* Hero Countdown Card (Screen 09) */}
            <motion.section
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative overflow-hidden bg-grad-emerald-hero rounded-[24px] p-4 sm:p-5 text-white shadow-ns-card flex items-center justify-between gap-3 sm:gap-4"
            >
              <div className="absolute -right-8 -top-8 size-36 rounded-full bg-gold/15 pointer-events-none" />
              <div className="relative z-10 min-w-0">
                <span className="inline-block px-2.5 py-1 rounded-full bg-white/15 text-gold text-[9.5px] font-bold tracking-wider uppercase">
                  Waktu Sholat Berikutnya
                </span>
                <h2 className="font-display font-bold text-xl sm:text-2xl mt-2 leading-tight">
                  {prayerLoading ? 'Memuat...' : `${nextPrayer.name} · ${nextPrayer.time}`}
                </h2>
                <p className="text-xs sm:text-[13px] font-semibold text-[#D1E4DC] mt-1.5 tabular-nums">
                  {pad(countdown.h)} : {pad(countdown.m)} : {pad(countdown.s)} menuju adzan
                </p>
                {prayerError && (
                  <p className="text-[10.5px] text-gold mt-1">Menggunakan data offline</p>
                )}
              </div>

              <div className="relative size-[68px] sm:size-[74px] shrink-0 flex items-center justify-center">
                <svg className="size-full -rotate-90" viewBox="0 0 72 72">
                  <circle cx="36" cy="36" r="30" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="7" />
                  <circle
                    cx="36"
                    cy="36"
                    r="30"
                    fill="none"
                    stroke="#F6C424"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 30}
                    strokeDashoffset={2 * Math.PI * 30 * (1 - countdown.ratio)}
                  />
                </svg>
                <Bell className="size-5 sm:size-6 text-gold absolute" />
              </div>
            </motion.section>

            {/* Quick Layanan Strip */}
            <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
              {SERVICE_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="flex flex-col items-center justify-center py-2.5 px-0.5 sm:px-1.5 rounded-[14px] bg-white dark:bg-card-dark border border-border-light dark:border-white/10 shadow-ns-soft hover:border-primary/40 transition-colors min-w-0"
                  >
                    <Icon className="size-4 text-primary dark:text-primary-bright mb-1 shrink-0" />
                    <span className="text-[9.5px] sm:text-[10.5px] font-semibold text-[#4D5E57] dark:text-[#D1E4DC] truncate max-w-full">
                      {item.label}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Full Prayer Schedule Card */}
          <section className="lg:col-span-7 bg-white dark:bg-card-dark rounded-[22px] border border-border-light dark:border-white/10 shadow-ns-card p-2 sm:p-2.5 space-y-1.5">
            {PRAYER_DATA.map((prayer) => {
              const isNow = prayer.name === activePrayer;
              const isNext = prayer.name === nextPrayer.name;
              const Icon = prayer.icon;
              const timeStr = formatTime(prayer.key);
              const isOn = !!alarms[prayer.key];

              return (
                <div
                  key={prayer.key}
                  className={`flex items-center justify-between gap-2 px-2.5 sm:px-3 py-3 rounded-[14px] transition-all ${
                    isNow
                      ? 'bg-primary-soft dark:bg-primary/20 border border-primary/40'
                      : 'hover:bg-surface-subtle dark:hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                    <div
                      className={`size-8 sm:size-9 rounded-[11px] flex items-center justify-center shrink-0 ${
                        isNow
                          ? 'bg-white dark:bg-card-dark text-primary shadow-ns-soft'
                          : 'bg-surface-subtle dark:bg-white/5 text-[#75857E]'
                      }`}
                    >
                      <Icon className="size-4 sm:size-[18px]" />
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                      <span
                        className={`text-[13px] sm:text-[13.5px] ${
                          isNow
                            ? 'font-bold text-emerald-deep dark:text-white'
                            : 'font-semibold text-[#0F1B17] dark:text-[#F0F5F2]'
                        }`}
                      >
                        {prayer.name}
                      </span>
                      {isNow && (
                        <span className="px-2 py-0.5 rounded-full bg-primary text-white text-[9px] font-bold">
                          Sekarang
                        </span>
                      )}
                      {!isNow && isNext && (
                        <span className="px-2 py-0.5 rounded-full bg-gold-soft text-gold-deep text-[9px] font-bold">
                          Berikutnya
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                    <span
                      className={`text-xs sm:text-[13px] tabular-nums ${
                        isNow
                          ? 'font-bold text-emerald-deep dark:text-white'
                          : 'font-semibold text-[#4D5E57] dark:text-[#D1E4DC]'
                      }`}
                    >
                      {timeStr} <span className="hidden min-[360px]:inline">WIB</span>
                    </span>
                    {!prayer.noAlert ? (
                      <Switch
                        checked={isOn}
                        onCheckedChange={() => toggleAlarm(prayer.key)}
                        aria-label={`Alarm ${prayer.name}`}
                      />
                    ) : (
                      <div className="w-9" />
                    )}
                  </div>
                </div>
              );
            })}
          </section>
        </div>
      </main>
    </div>
  );
}
