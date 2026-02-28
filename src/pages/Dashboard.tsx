import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useStore } from '../lib/store';
import { usePrayerTimes } from '../hooks/usePrayerTimes';
import { useHijriDate } from '../hooks/useHijriDate';

const featuredActions = [
  { label: "Al-Qur'an", icon: 'menu_book', path: '/quran', sub: '114 Surah' },
  { label: 'Kiblat', icon: 'explore', path: '/qibla', sub: 'Arah Makkah' },
  { label: 'Dzikir', icon: 'fingerprint', path: '/dhikr', sub: 'Hitung Tasbih' },
  { label: 'Panduan Sholat', icon: 'featured_play_list', path: '/sholat', sub: 'Tata Cara' },
];

const PRAYER_NAMES = ['Subuh', 'Dzuhur', 'Ashar', 'Maghrib', 'Isya'];
const PRAYER_ICONS = ['wb_twilight', 'light_mode', 'wb_sunny', 'wb_twilight', 'dark_mode'];
const PRAYER_KEYS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'] as const;

export function Dashboard() {
  const user = useStore((state) => state.user);
  const location = useStore((state) => state.location);
  const readSessions = useStore((state) => state.readSessions);
  const dhikrHistory = useStore((state) => state.dhikrHistory);
  const [greeting, setGreeting] = useState('');
  const [nextPrayer, setNextPrayer] = useState({ name: 'Memuat...', time: '--:--' });
  const [nextPrayerIndex, setNextPrayerIndex] = useState(-1);
  const [currentTime, setCurrentTime] = useState(new Date());

  const { prayerTimes, loading: prayerLoading, error: prayerError } = usePrayerTimes(location);
  const { hijriDate, loading: hijriLoading } = useHijriDate();

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 11) setGreeting('Selamat Pagi');
    else if (hour < 15) setGreeting('Selamat Siang');
    else if (hour < 18) setGreeting('Selamat Sore');
    else setGreeting('Selamat Malam');
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!prayerTimes) return;
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const prayers = PRAYER_KEYS.map((key, i) => ({
      name: PRAYER_NAMES[i],
      time: prayerTimes[key],
      index: i,
    }));

    for (const prayer of prayers) {
      try {
        if (!prayer.time || typeof prayer.time !== 'string') continue;
        const [h, m] = prayer.time.split(':').map(Number);
        if (isNaN(h) || isNaN(m)) continue;
        if (h * 60 + m > currentMinutes) {
          setNextPrayer({ name: prayer.name, time: prayer.time });
          setNextPrayerIndex(prayer.index);
          return;
        }
      } catch {}
    }
    setNextPrayer({ name: prayers[0].name, time: prayers[0].time });
    setNextPrayerIndex(0);
  }, [currentTime, prayerTimes]);

  const formatTime = (date: Date) =>
    date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  const prayerTimesArray = PRAYER_KEYS.map((key, i) => ({
    name: PRAYER_NAMES[i],
    icon: PRAYER_ICONS[i],
    time: prayerTimes?.[key] || '--:--',
    isActive: i === nextPrayerIndex,
  }));

  // Calculate Last Read
  const lastSession = readSessions.length > 0 
    ? readSessions[readSessions.length - 1] 
    : { surahName: 'Al-Fatihah', totalAyahs: 7, current: 0 };
    
  // Calculate Dzikir Target (using Subhanallah as default target 100)
  const todayDate = new Date().toISOString().split('T')[0];
  const todayDzikr = dhikrHistory.find(h => h.date === todayDate);
  const subhanallahCount = todayDzikr?.counts['Subhanallah'] || 0;
  const dzikirTarget = 100;
  const dzikirProgress = Math.min(100, (subhanallahCount / dzikirTarget) * 100);

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col pb-24 font-display">
      {/* Header */}
      <header className="bg-white dark:bg-slate-900 px-6 pt-8 pb-4 sticky top-0 z-20 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="size-12 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden border-2 border-primary/10">
              <span className="material-symbols-outlined text-primary text-2xl">person</span>
            </div>
            <div>
              <h1 className="text-lg font-bold leading-tight">
                {greeting}, {user.name}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {hijriLoading ? 'Memuat...' : hijriDate} • {location.city}
              </p>
            </div>
          </div>
          <Link
            to="/menu"
            className="size-10 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300"
          >
            <span className="material-symbols-outlined">settings</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 px-4 pb-4 space-y-6 mt-4">
        {/* Prayer Times Card */}
        <section>
          <div className="bg-white dark:bg-slate-900 rounded-xl p-5 shadow-sm border border-slate-100 dark:border-slate-800">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Sholat Berikutnya: {nextPrayer.name}</p>
                <h2 className="text-2xl font-extrabold text-primary tracking-tight">
                  {nextPrayer.time}
                </h2>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full bg-primary/10 text-primary uppercase tracking-wider">
                  <span className="material-symbols-outlined" style={{ fontSize: 14 }}>location_on</span>
                  {location.city}
                </span>
                {prayerError && (
                  <p className="text-xs text-amber-500 mt-1">Data offline</p>
                )}
              </div>
            </div>

            {/* Prayer Times Row */}
            <div className="grid grid-cols-5 gap-2">
              {prayerLoading
                ? PRAYER_NAMES.map((name) => (
                    <div key={name} className="flex flex-col items-center gap-2 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50 animate-pulse">
                      <div className="h-3 w-8 bg-slate-200 dark:bg-slate-700 rounded" />
                      <div className="h-5 w-5 bg-slate-200 dark:bg-slate-700 rounded" />
                      <div className="h-3 w-10 bg-slate-200 dark:bg-slate-700 rounded" />
                    </div>
                  ))
                : prayerTimesArray.map((prayer) => (
                    <div
                      key={prayer.name}
                      className={`flex flex-col items-center gap-2 p-2 rounded-lg ${
                        prayer.isActive
                          ? 'bg-primary ring-4 ring-primary/10 shadow-lg shadow-primary/20'
                          : 'bg-slate-50 dark:bg-slate-800/50'
                      }`}
                    >
                      <p className={`text-[9px] font-bold uppercase ${prayer.isActive ? 'text-white' : 'text-slate-400'}`}>
                        {prayer.name}
                      </p>
                      <span
                        className={`material-symbols-outlined text-lg ${prayer.isActive ? 'text-white' : 'text-slate-400'}`}
                        style={{ fontVariationSettings: prayer.isActive ? "'FILL' 1" : "'FILL' 0" }}
                      >
                        {prayer.icon}
                      </span>
                      <p className={`text-xs font-bold ${prayer.isActive ? 'text-white' : ''}`}>{prayer.time}</p>
                    </div>
                  ))}
            </div>
          </div>
        </section>

        {/* Daily Verse Section */}
        <section>
          <div className="relative overflow-hidden bg-primary rounded-xl p-6 text-white shadow-xl shadow-primary/20">
            <div className="absolute -top-10 -right-10 opacity-20 pointer-events-none">
              <span className="material-symbols-outlined" style={{ fontSize: 160 }}>auto_stories</span>
            </div>
            <div className="relative z-10">
              <span className="text-[10px] font-bold uppercase bg-white/20 px-2 py-1 rounded mb-4 inline-block tracking-widest">
                Ayat Hari Ini
              </span>
              <p className="text-2xl text-right mb-4 font-serif leading-relaxed" dir="rtl">
                إِنَّ مَعَ الْعُسْرِ يُسْرًا
              </p>
              <p className="text-sm font-medium leading-relaxed opacity-90 mb-3 italic">
                "Sesungguhnya sesudah kesulitan itu ada kemudahan."
              </p>
              <p className="text-xs font-bold opacity-75">— QS. Al-Insyirah: 6</p>
            </div>
          </div>
        </section>

        {/* Featured Actions 2x2 Grid */}
        <section>
          <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest px-1 mb-3">
            Fitur Utama
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {featuredActions.map((action, i) => (
              <motion.div key={action.path} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.06 }}>
                <Link to={action.path} className="group flex flex-col gap-3 bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-sm active:scale-95 transition-all">
                  <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>{action.icon}</span>
                  </div>
                  <div>
                    <p className="font-bold text-sm text-slate-800 dark:text-slate-100 group-hover:text-primary transition-colors leading-tight">{action.label}</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500 font-medium mt-0.5">{action.sub}</p>
                  </div>
                  <div className="flex items-center gap-1 text-primary">
                    <span className="text-xs font-semibold">Buka</span>
                    <span className="material-symbols-outlined text-sm">chevron_right</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          {/* Lihat Semua Fitur */}
          <Link
            to="/semua-fitur"
            className="mt-3 flex items-center justify-between w-full bg-white dark:bg-slate-900 border border-primary/20 rounded-2xl px-5 py-3.5 text-primary font-bold text-sm shadow-sm active:scale-[0.98] transition-all group"
          >
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>apps</span>
              <span>Lihat Semua Fitur</span>
            </div>
            <span className="material-symbols-outlined text-lg group-active:translate-x-1 transition-transform">arrow_forward</span>
          </Link>
        </section>

        {/* Target & Last Read Cards */}
        <section>
          <div className="grid grid-cols-2 gap-3">
            {/* Last Read Card */}
            <Link to="/quran" className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-between group active:scale-95 transition-all">
              <div>
                <div className="flex items-center gap-1.5 mb-3">
                  <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>menu_book</span>
                  <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Terakhir Dibaca</span>
                </div>
                <p className="font-bold text-slate-800 dark:text-slate-100 mb-1 group-hover:text-primary transition-colors">{lastSession.surahName}</p>
                <p className="text-xs text-slate-400 dark:text-slate-500 font-medium mb-3">
                  Verse {('current' in lastSession ? lastSession.current : 1)} of {lastSession.totalAyahs}
                </p>
              </div>
              <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary rounded-full transition-all duration-1000 ease-out" 
                  style={{ width: `${Math.max(5, (('current' in lastSession ? (lastSession.current as number) : 1) / lastSession.totalAyahs) * 100)}%` }} 
                />
              </div>
            </Link>

            {/* Dzikir Target Card */}
            <Link to="/dhikr" className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-between group active:scale-95 transition-all">
              <div>
                <div className="flex items-center gap-1.5 mb-3">
                  <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>fingerprint</span>
                  <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Dzikir Target</span>
                </div>
                <p className="font-bold text-slate-800 dark:text-slate-100 mb-1 group-hover:text-primary transition-colors">{subhanallahCount} / {dzikirTarget}</p>
                <p className="text-xs text-slate-400 dark:text-slate-500 font-medium mb-3">SubhanAllah</p>
              </div>
              <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary rounded-full transition-all duration-1000 ease-out" 
                  style={{ width: `${dzikirProgress}%` }} 
                />
              </div>
            </Link>
          </div>
        </section>


      </main>
    </div>
  );
}