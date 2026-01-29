import { motion } from 'motion/react';
import { useStore } from '../lib/store';
import { BookOpen, Heart, Sparkles, Compass, Calendar, Clock, MessageCircle, Star, Loader2, Bookmark, MapPin } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { usePrayerTimes } from '../hooks/usePrayerTimes';
import { useHijriDate } from '../hooks/useHijriDate';
import { KhatamTargetCard } from '../components/khatam/KhatamTargetCard';
import { DoaSuggestionCard } from '../components/doa/DoaSuggestionCard';
import { DailyHadithCard } from '../components/hadith/DailyHadithCard';

export function Dashboard() {
  const user = useStore((state) => state.user);
  const location = useStore((state) => state.location);
  const [greeting, setGreeting] = useState('');
  const [nextPrayer, setNextPrayer] = useState({ name: 'Memuat...', time: '--:--' });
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

  // Find next prayer
  useEffect(() => {
    if (!prayerTimes) {
      setNextPrayer({ name: 'Memuat...', time: '--:--' });
      return;
    }

    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    
    const prayers = [
      { name: 'Subuh', time: prayerTimes.fajr },
      { name: 'Dzuhur', time: prayerTimes.dhuhr },
      { name: 'Ashar', time: prayerTimes.asr },
      { name: 'Maghrib', time: prayerTimes.maghrib },
      { name: 'Isya', time: prayerTimes.isha },
    ];

    // Cari sholat berikutnya dengan error handling
    let foundNextPrayer = null;
    for (const prayer of prayers) {
      try {
        // Validasi format waktu sebelum split
        if (!prayer.time || typeof prayer.time !== 'string') {
          console.warn(`Invalid prayer time format for ${prayer.name}:`, prayer.time);
          continue;
        }

        const timeParts = prayer.time.split(':');
        if (timeParts.length !== 2) {
          console.warn(`Invalid time format for ${prayer.name}:`, prayer.time);
          continue;
        }

        const h = parseInt(timeParts[0]);
        const m = parseInt(timeParts[1]);
        
        if (isNaN(h) || isNaN(m)) {
          console.warn(`Invalid time numbers for ${prayer.name}:`, prayer.time);
          continue;
        }

        const prayerMinutes = h * 60 + m;
        
        if (prayerMinutes > currentMinutes) {
          foundNextPrayer = prayer;
          break;
        }
      } catch (error) {
        console.error(`Error processing prayer time for ${prayer.name}:`, error);
        continue;
      }
    }
    
    // Jika tidak ketemu, gunakan sholat Subuh besok
    if (!foundNextPrayer && prayers.length > 0) {
      foundNextPrayer = prayers[0];
    }

    setNextPrayer(foundNextPrayer || { name: 'Tidak tersedia', time: '--:--' });
  }, [currentTime, prayerTimes]);

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('id-ID', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('id-ID', { 
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const features = [
    { name: 'Jadwal Sholat', path: '/prayer', icon: Clock, color: 'bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400' },
    { name: 'Al-Quran', path: '/quran', icon: BookOpen, color: 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400' },
    { name: 'Arah Kiblat', path: '/qibla', icon: Compass, color: 'bg-teal-100 dark:bg-teal-950 text-teal-600 dark:text-teal-400' },
    { name: 'Dzikir Sunnah', path: '/dzikr-sunnah', icon: Star, color: 'bg-yellow-100 dark:bg-yellow-950 text-yellow-600 dark:text-yellow-400' },
    { name: 'Masjid Terdekat', path: '/mosque-finder', icon: MapPin, color: 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400' },
    { name: 'Doa Harian', path: '/doa', icon: Heart, color: 'bg-pink-100 dark:bg-pink-950 text-pink-600 dark:text-pink-400' },
    { name: 'Dzikir', path: '/dhikr', icon: Sparkles, color: 'bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400' },
    { name: 'Asmaul Husna', path: '/asmaul-husna', icon: Star, color: 'bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400' },
    { name: 'Kalender', path: '/calendar', icon: Calendar, color: 'bg-orange-100 dark:bg-orange-950 text-orange-600 dark:text-orange-400' },
    { name: 'Niat Sholat', path: '/niat', icon: MessageCircle, color: 'bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400' },
  ];

  // Loading state
  if (prayerLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white dark:from-emerald-950/20 dark:to-background flex items-center justify-center">
        <Card className="p-8 text-center">
          <Loader2 className="size-8 animate-spin mx-auto mb-4 text-emerald-600" />
          <p>Memuat dashboard...</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white dark:from-emerald-950/20 dark:to-background pb-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-700 dark:to-teal-700 text-white px-6 pt-12 pb-8 rounded-b-3xl shadow-lg"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="opacity-90">{greeting}</p>
            <h1 className="mt-1">{user.name}</h1>
          </div>
          <div className="size-12 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
            <span className="text-xl">🕌</span>
          </div>
        </div>

        <Card className="bg-white/95 dark:bg-card/95 backdrop-blur-sm p-4 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground">Sholat Berikutnya</p>
              <h3 className="text-emerald-600 dark:text-emerald-400 mt-1">
                {nextPrayer.name}
              </h3>
            </div>
            <div className="text-right">
              <p className="text-emerald-600 dark:text-emerald-400 text-lg font-semibold">
                {nextPrayer.time}
              </p>
              <p className="text-muted-foreground mt-1 text-sm">
                {hijriLoading ? 'Memuat...' : hijriDate}
              </p>
            </div>
          </div>
          {prayerError && (
            <div className="mt-2 text-center text-amber-600 text-xs">
              Data offline - menggunakan cache
            </div>
          )}
        </Card>
      </motion.div>

      {/* Features Grid */}
      <div className="px-6 mt-8">
        {/* Digital Clock */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <Card className="bg-gradient-to-br from-emerald-600 to-teal-700 dark:from-emerald-900 dark:to-teal-950 text-white p-6 shadow-2xl border-0 overflow-hidden relative">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 size-32 bg-white/10 dark:bg-white/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 size-40 bg-teal-400/20 dark:bg-emerald-500/10 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4 opacity-90">
                <Clock className="size-5" />
                <p className="drop-shadow-sm">Waktu Sekarang</p>
              </div>
              
              {/* Time Display */}
              <div className="text-center mb-4">
                <motion.div
                  key={currentTime.getSeconds()}
                  initial={{ opacity: 0.7 }}
                  animate={{ opacity: 1 }}
                  className="font-mono tracking-wider mb-2 drop-shadow-lg"
                  style={{ fontSize: '2.5rem', lineHeight: 1 }}
                >
                  {formatTime(currentTime)}
                </motion.div>
                <p className="opacity-95 drop-shadow-sm text-sm">
                  {formatDate(currentTime)}
                </p>
              </div>

              {/* Hijri Date */}
              <div className="flex items-center justify-center gap-2 pt-3 border-t border-white/20 dark:border-white/10">
                <Calendar className="size-4 opacity-80" />
                <p className="opacity-90 drop-shadow-sm text-sm">
                  {hijriLoading ? 'Memuat tanggal hijriyah...' : hijriDate}
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Khatam Target Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <KhatamTargetCard />
        </motion.div>

        {/* Doa Suggestion Card */}
        <DoaSuggestionCard />

        {/* Daily Hadith Card - SKIPPED (API 404 issues) */}
        {/* <DailyHadithCard /> */}

        <h2 className="mb-4 mt-8 text-lg font-semibold">Fitur Utama</h2>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.path}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link to={feature.path}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Card className="p-4 text-center hover:shadow-lg transition-shadow cursor-pointer h-full border-2 border-transparent hover:border-emerald-200 dark:hover:border-emerald-800">
                      <div className={`size-12 rounded-2xl ${feature.color} flex items-center justify-center mx-auto mb-2`}>
                        <Icon className="size-6" />
                      </div>
                      <p className="text-sm font-medium">{feature.name}</p>
                    </Card>
                  </motion.div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 mb-6"
        >
          <Card className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 p-6 border-emerald-200 dark:border-emerald-800">
            <p className="text-center text-muted-foreground italic text-sm">
              "Sesungguhnya dengan mengingat Allah, hati menjadi tenteram."
            </p>
            <p className="text-center text-emerald-600 dark:text-emerald-400 mt-2 text-sm">
              (QS. Ar-Ra'd: 28)
            </p>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}