import { motion } from 'motion/react';
import { Card } from '../components/ui/card';
import { Clock, MapPin, Calendar, Bell, Loader2 } from 'lucide-react';
import { useStore } from '../lib/store';
import { useState, useEffect } from 'react';
import { Badge } from '../components/ui/badge';
import { usePrayerTimes } from '../hooks/usePrayerTimes';
import { useHijriDate } from '../hooks/useHijriDate';

export function PrayerPage() {
  const location = useStore((state) => state.location);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [nextPrayer, setNextPrayer] = useState<string>('');
  const [timeUntilNext, setTimeUntilNext] = useState('');

  const { prayerTimes, loading: prayerLoading, error: prayerError } = usePrayerTimes(location);
  const { hijriDate, loading: hijriLoading } = useHijriDate();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!prayerTimes) return;

    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    
    const prayers = [
      { name: 'Subuh', time: prayerTimes.fajr },
      { name: 'Dzuhur', time: prayerTimes.dhuhr },
      { name: 'Ashar', time: prayerTimes.asr },
      { name: 'Maghrib', time: prayerTimes.maghrib },
      { name: 'Isya', time: prayerTimes.isha },
    ];

    let foundNext = false;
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
          setNextPrayer(prayer.name);
          
          // Calculate time until next prayer
          const diffMinutes = prayerMinutes - currentMinutes;
          const hours = Math.floor(diffMinutes / 60);
          const minutes = diffMinutes % 60;
          
          if (hours > 0) {
            setTimeUntilNext(`${hours} jam ${minutes} menit lagi`);
          } else {
            setTimeUntilNext(`${minutes} menit lagi`);
          }
          
          foundNext = true;
          break;
        }
      } catch (error) {
        console.error(`Error processing prayer time for ${prayer.name}:`, error);
        continue;
      }
    }
    
    if (!foundNext) {
      setNextPrayer('Subuh');
      // Calculate time until tomorrow's Fajr
      try {
        const timeParts = prayerTimes.fajr.split(':');
        const h = parseInt(timeParts[0]);
        const m = parseInt(timeParts[1]);
        const fajrMinutes = h * 60 + m;
        const diffMinutes = (24 * 60 - currentMinutes) + fajrMinutes;
        const hours = Math.floor(diffMinutes / 60);
        const minutes = diffMinutes % 60;
        
        if (hours > 0) {
          setTimeUntilNext(`${hours} jam ${minutes} menit lagi`);
        } else {
          setTimeUntilNext(`${minutes} menit lagi`);
        }
      } catch (error) {
        setTimeUntilNext('--:--');
      }
    }
  }, [currentTime, prayerTimes]);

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

  const prayers = [
    { 
      name: 'Subuh', 
      time: prayerTimes?.fajr || '--:--', 
      icon: '🌅', 
      color: 'from-indigo-500 to-purple-500', 
      bgLight: 'bg-indigo-50 dark:bg-indigo-950/30' 
    },
    { 
      name: 'Dzuhur', 
      time: prayerTimes?.dhuhr || '--:--', 
      icon: '☀️', 
      color: 'from-yellow-500 to-amber-500', 
      bgLight: 'bg-yellow-50 dark:bg-yellow-950/30' 
    },
    { 
      name: 'Ashar', 
      time: prayerTimes?.asr || '--:--', 
      icon: '🌤️', 
      color: 'from-amber-500 to-orange-500', 
      bgLight: 'bg-amber-50 dark:bg-amber-950/30' 
    },
    { 
      name: 'Maghrib', 
      time: prayerTimes?.maghrib || '--:--', 
      icon: '🌆', 
      color: 'from-orange-600 to-red-600', 
      bgLight: 'bg-orange-50 dark:bg-orange-950/30' 
    },
    { 
      name: 'Isya', 
      time: prayerTimes?.isha || '--:--', 
      icon: '🌙', 
      color: 'from-blue-600 to-indigo-600', 
      bgLight: 'bg-blue-50 dark:bg-blue-950/30' 
    },
  ];

  const nextPrayerData = prayers.find(p => p.name === nextPrayer);

  // Loading state
  if (prayerLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-blue-950/20 dark:to-background flex items-center justify-center">
        <Card className="p-8 text-center">
          <Loader2 className="size-8 animate-spin mx-auto mb-4 text-blue-600" />
          <p>Memuat jadwal sholat...</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-blue-950/20 dark:to-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-700 dark:to-indigo-700 text-white px-6 pt-12 pb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="mb-2">Jadwal Sholat</h1>
            <div className="flex items-center gap-2 opacity-90">
              <MapPin className="size-4" />
              <span>{location.city}, {location.country}</span>
            </div>
          </div>
        </div>
        
        {prayerError && (
          <div className="mt-2 text-center text-yellow-200 text-sm">
            Data offline - {prayerError}
          </div>
        )}
      </div>

      <div className="px-6 -mt-2">
        {/* Digital Clock Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <Card className="bg-gradient-to-br from-blue-600 to-indigo-700 dark:from-blue-900 dark:to-indigo-950 text-white p-6 shadow-2xl border-0 overflow-hidden relative">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 size-32 bg-white/10 dark:bg-white/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 size-40 bg-indigo-400/20 dark:bg-blue-500/10 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3 opacity-90">
                <Clock className="size-5" />
                <p className="drop-shadow-sm">Waktu Sekarang</p>
              </div>
              
              {/* Time Display */}
              <div className="text-center mb-3">
                <motion.div
                  key={currentTime.getSeconds()}
                  initial={{ opacity: 0.7 }}
                  animate={{ opacity: 1 }}
                  className="font-mono tracking-wider mb-2 drop-shadow-lg"
                  style={{ fontSize: '2.5rem', lineHeight: 1 }}
                >
                  {formatTime(currentTime)}
                </motion.div>
                <p className="opacity-95 drop-shadow-sm" style={{ fontSize: '0.875rem' }}>
                  {formatDate(currentTime)}
                </p>
              </div>

              {/* Hijri Date */}
              <div className="flex items-center justify-center gap-2 pt-3 border-t border-white/20 dark:border-white/10">
                <Calendar className="size-4 opacity-80" />
                <p className="opacity-90 drop-shadow-sm">
                  {hijriLoading ? 'Memuat tanggal hijriyah...' : hijriDate}
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Next Prayer Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <Card className={`p-6 shadow-xl border-2 ${nextPrayerData ? 'border-blue-600 dark:border-blue-400' : 'border-blue-200'}`}>
            <div className="flex items-center gap-4 mb-4">
              <div className={`size-16 rounded-2xl bg-gradient-to-br ${nextPrayerData?.color || 'from-blue-500 to-indigo-500'} flex items-center justify-center text-white shadow-lg`}>
                <span style={{ fontSize: '2rem' }}>{nextPrayerData?.icon || '🕌'}</span>
              </div>
              <div className="flex-1">
                <p className="text-muted-foreground mb-1">Sholat Berikutnya</p>
                <h2 className="text-blue-600 dark:text-blue-400">
                  {prayerLoading ? 'Memuat...' : nextPrayer}
                </h2>
              </div>
            </div>
            
            <div className={`p-4 ${nextPrayerData?.bgLight || 'bg-blue-50 dark:bg-blue-950/30'} rounded-xl`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground mb-1">Waktu</p>
                  <p className="text-blue-600 dark:text-blue-400" style={{ fontSize: '1.75rem' }}>
                    {nextPrayerData?.time || '--:--'}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-muted-foreground mb-1">Hitung Mundur</p>
                  <p className="text-blue-600 dark:text-blue-400">
                    {timeUntilNext || '--:--'}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Prayer Times Grid */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3>Jadwal Lengkap</h3>
            <Badge variant="outline" className="gap-2">
              <Bell className="size-3" />
              5 Waktu
            </Badge>
          </div>
          
          <div className="grid gap-3">
            {prayers.map((prayer, index) => {
              const isNext = prayer.name === nextPrayer;
              
              return (
                <motion.div
                  key={prayer.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + (index * 0.05) }}
                >
                  <Card className={`p-4 transition-all ${
                    isNext 
                      ? 'ring-2 ring-blue-600 dark:ring-blue-400 shadow-md' 
                      : 'hover:shadow-md'
                  }`}>
                    <div className="flex items-center gap-4">
                      <div className={`size-14 rounded-xl bg-gradient-to-br ${prayer.color} flex items-center justify-center text-white shadow-md flex-shrink-0`}>
                        <span style={{ fontSize: '1.75rem' }}>{prayer.icon}</span>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3>{prayer.name}</h3>
                          {isNext && (
                            <Badge className="bg-blue-600 dark:bg-blue-400 text-white" style={{ fontSize: '0.75rem' }}>
                              Aktif
                            </Badge>
                          )}
                        </div>
                        <p className="text-muted-foreground" style={{ fontSize: '0.875rem' }}>
                          Waktu sholat fardhu
                        </p>
                      </div>
                      
                      <div className="text-right flex-shrink-0">
                        <p className={`${isNext ? 'text-blue-600 dark:text-blue-400' : 'text-foreground'}`} style={{ fontSize: '1.5rem', lineHeight: 1 }}>
                          {prayer.time}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border-blue-200 dark:border-blue-800">
            <div className="flex items-start gap-3">
              <div className="size-10 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center flex-shrink-0">
                <MapPin className="size-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="mb-2">
                  Jadwal sholat untuk <span className="text-blue-600 dark:text-blue-400">{location.city}</span>
                  {location.lat && location.lon && (
                    <span className="text-muted-foreground text-sm ml-2">
                      ({location.lat.toFixed(4)}, {location.lon.toFixed(4)})
                    </span>
                  )}
                </p>
                <p className="text-muted-foreground" style={{ fontSize: '0.875rem' }}>
                  Waktu sholat dihitung berdasarkan lokasi yang Anda pilih. Ubah lokasi di menu Pengaturan untuk akurasi terbaik.
                </p>
                {prayerError && (
                  <p className="text-amber-600 dark:text-amber-400 mt-2 text-sm">
                    Sedang menggunakan data offline. Periksa koneksi internet Anda.
                  </p>
                )}
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}