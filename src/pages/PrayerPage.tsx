import { motion } from 'motion/react';
import { useStore } from '../lib/store';
import { useState, useEffect } from 'react';
import { usePrayerTimes } from '../hooks/usePrayerTimes';
import { useHijriDate } from '../hooks/useHijriDate';
import { Link } from 'react-router-dom';

interface PrayerTimes {
  fajr: string; sunrise: string; dhuhr: string; asr: string; maghrib: string; isha: string;
}

const PRAYER_DATA: { name: string; key: keyof PrayerTimes; icon: string; noAlert?: boolean }[] = [
  { name: 'Subuh', key: 'fajr', icon: 'wb_twilight' },
  { name: 'Terbit', key: 'sunrise', icon: 'light_mode', noAlert: true },
  { name: 'Dzuhur', key: 'dhuhr', icon: 'wb_sunny' },
  { name: 'Ashar', key: 'asr', icon: 'partly_cloudy_day' },
  { name: 'Maghrib', key: 'maghrib', icon: 'wb_shade' },
  { name: 'Isya', key: 'isha', icon: 'bedtime' },
];

export function PrayerPage() {
  const location = useStore((state) => state.location);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [nextPrayer, setNextPrayer] = useState('Dzuhur');
  const [countdown, setCountdown] = useState({ h: 0, m: 0, s: 0 });

  const { prayerTimes, loading: prayerLoading, error: prayerError } = usePrayerTimes(location);
  const { hijriDate, loading: hijriLoading } = useHijriDate();

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!prayerTimes) return;
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const nowSeconds = currentMinutes * 60 + now.getSeconds();

    const prayersToCheck = [
      { name: 'Subuh', time: prayerTimes.fajr },
      { name: 'Dzuhur', time: prayerTimes.dhuhr },
      { name: 'Ashar', time: prayerTimes.asr },
      { name: 'Maghrib', time: prayerTimes.maghrib },
      { name: 'Isya', time: prayerTimes.isha },
    ];

    for (const prayer of prayersToCheck) {
      try {
        if (!prayer.time || typeof prayer.time !== 'string') continue;
        const [h, m] = prayer.time.split(':').map(Number);
        if (isNaN(h) || isNaN(m)) continue;
        const prayerSeconds = h * 3600 + m * 60;
        if (prayerSeconds > nowSeconds) {
          setNextPrayer(prayer.name);
          const diff = prayerSeconds - nowSeconds;
          setCountdown({
            h: Math.floor(diff / 3600),
            m: Math.floor((diff % 3600) / 60),
            s: diff % 60,
          });
          return;
        }
      } catch {}
    }
    // Next day fajr
    setNextPrayer('Subuh');
    const [h, m] = (prayerTimes.fajr || '04:00').split(':').map(Number);
    const fajrSeconds = h * 3600 + m * 60;
    const diff = 86400 - nowSeconds + fajrSeconds;
    setCountdown({ h: Math.floor(diff / 3600), m: Math.floor((diff % 3600) / 60), s: diff % 60 });
  }, [currentTime, prayerTimes]);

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
      { name: 'Terbit', time: getSeconds(prayerTimes.sunrise) },
      { name: 'Subuh', time: getSeconds(prayerTimes.fajr) },
    ];

    // Find the first prayer whose time has already passed today
    for (const prayer of schedule) {
      if (prayer.time !== -1 && nowSeconds >= prayer.time) {
        return prayer.name;
      }
    }
    
    // If before Fajr, the active prayer is still Isha from the previous day
    return 'Isya';
  };

  const formatTime = (key: string | number | symbol) => {
    if (!prayerTimes) return '--:--';
    const val = (prayerTimes as any)[String(key)];
    return val || '--:--';
  };

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col font-display">
      {/* Header */}
      <header className="bg-white dark:bg-slate-900/50 px-4 pt-6 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">location_on</span>
            <div>
              <h2 className="text-lg font-bold leading-tight">{location.city}, {location.country}</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {hijriLoading ? 'Memuat...' : hijriDate}
              </p>
            </div>
          </div>
          <Link to="/calendar" className="text-primary text-sm font-bold bg-primary/10 px-3 py-1.5 rounded-lg">
            Kalender
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 py-4 space-y-6 overflow-y-auto pb-24">
        {/* Next Prayer Countdown Widget */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden bg-primary rounded-xl p-6 text-white shadow-lg shadow-primary/20"
        >
          {/* Decorative */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/10 rounded-full -ml-12 -mb-12 blur-xl" />
          <div className="relative z-10 text-center">
            <p className="text-sm font-medium opacity-90 mb-1">Sholat Berikutnya: {nextPrayer}</p>
            <div className="flex justify-center gap-3 py-4">
              {[
                { label: 'Jam', val: countdown.h },
                { label: 'Menit', val: countdown.m },
                { label: 'Detik', val: countdown.s },
              ].map((item, i) => (
                <div key={item.label} className="flex items-center gap-3">
                  {i > 0 && <div className="text-2xl font-bold flex items-center mb-5">:</div>}
                  <div className="flex flex-col items-center">
                    <div className="bg-white/20 backdrop-blur-md rounded-lg w-14 h-14 flex items-center justify-center">
                      <span className="text-2xl font-bold">{pad(item.val)}</span>
                    </div>
                    <span className="text-[10px] mt-1 font-medium uppercase tracking-wider">{item.label}</span>
                  </div>
                </div>
              ))}
            </div>
            {prayerError && (
              <div className="mt-2 flex items-center justify-center gap-2 text-xs bg-white/10 w-fit mx-auto px-3 py-1 rounded-full">
                <span className="material-symbols-outlined text-sm">wifi_off</span>
                <span>Data offline</span>
              </div>
            )}
          </div>
        </motion.div>

        {/* Prayer Times List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-800 dark:text-slate-100">Jadwal Sholat</h3>
            <Link to="/calendar" className="flex items-center gap-1 text-primary text-sm font-semibold">
              <span className="material-symbols-outlined text-sm">calendar_month</span>
              Kalender
            </Link>
          </div>

          {PRAYER_DATA.map((prayer, i) => {
            const isActive = prayer.name === getActivePrayer();
            const timeStr = formatTime(prayer.key);
            
            // Calculate dynamic status
            let statusText = '';
            let statusColor = '';
            
            if (isActive) {
              statusText = `Sedang waktu ${prayer.name}`;
              statusColor = 'text-primary font-semibold';
            } else if (prayer.name === nextPrayer) {
              statusText = `Menuju ${prayer.name}`;
              statusColor = 'text-amber-500 font-medium';
            } else {
              // Check if it's passed or upcoming (not next)
              if (prayerTimes && timeStr !== '--:--') {
                const now = new Date();
                const nowMins = now.getHours() * 60 + now.getMinutes();
                const [h, m] = timeStr.split(':').map(Number);
                const prayerMins = h * 60 + m;
                
                if (nowMins >= prayerMins) {
                  statusText = 'Telah berlalu';
                  statusColor = 'text-slate-400 dark:text-slate-500';
                } else {
                  statusText = 'Akan datang';
                  statusColor = 'text-slate-400 dark:text-slate-500';
                }
              }
            }

            return (
              <motion.div
                key={prayer.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`flex items-center justify-between p-4 rounded-xl border shadow-sm ${
                  isActive
                    ? 'bg-primary/5 dark:bg-primary/10 border-2 border-primary ring-4 ring-primary/5'
                    : 'bg-white dark:bg-slate-900 border-transparent'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-lg ${isActive ? 'bg-primary text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}>
                    <span
                      className="material-symbols-outlined"
                      style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
                    >
                      {prayer.icon}
                    </span>
                  </div>
                  <div>
                    <p className={`font-bold ${isActive ? 'text-primary' : 'text-slate-700 dark:text-slate-200'}`}>{prayer.name}</p>
                    <p className={`text-xs ${statusColor}`}>{statusText}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <p className={`font-bold ${isActive ? 'text-primary' : 'text-slate-700 dark:text-slate-200'}`}>
                    {timeStr}
                  </p>
                  {!prayer.noAlert && (
                    <button className={isActive ? 'text-primary' : 'text-slate-400 hover:text-primary transition-colors'}>
                      <span
                        className="material-symbols-outlined"
                        style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
                      >
                        {isActive ? 'notifications_active' : 'notifications_none'}
                      </span>
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Calendar CTA */}
        <Link
          to="/calendar"
          className="w-full py-4 bg-white dark:bg-slate-900 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 flex items-center justify-center gap-2 text-slate-600 dark:text-slate-400 font-medium text-sm"
        >
          <span className="material-symbols-outlined text-primary">event_repeat</span>
          Lihat Kalender Islam Bulanan
        </Link>
      </main>
    </div>
  );
}