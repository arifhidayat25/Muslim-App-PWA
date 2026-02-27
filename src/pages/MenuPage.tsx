import { motion, AnimatePresence } from 'motion/react';
import {
  useStore,
} from '../lib/store';
import { indonesiaCities } from '../lib/mock-data';
import { Switch } from '../components/ui/switch';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { useState, useEffect, type ReactNode } from 'react';
import { Check, Loader2, Locate, Search } from 'lucide-react';

export function MenuPage() {
  const {
    user, theme, setTheme, notificationsEnabled, setNotificationsEnabled,
    location, setLocation, readSessions, bookmarks, dhikrHistory,
  } = useStore();
  const [darkMode, setDarkMode] = useState(false);
  const [selectedCity, setSelectedCity] = useState(location.city);
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDetecting, setIsDetecting] = useState(false);

  useEffect(() => {
    const isDark = theme === 'dark' || (theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    setDarkMode(isDark);
  }, [theme]);

  const toggleDarkMode = (checked: boolean) => {
    setTheme(checked ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', checked);
  };

  const handleCitySelect = (city: typeof indonesiaCities[0]) => {
    setLocation({ city: city.name, country: 'Indonesia', lat: city.lat, lon: city.lon });
    setSelectedCity(city.name);
    setIsLocationOpen(false);
    setSearchQuery('');
  };

  const handleDetectLocation = () => {
    setIsDetecting(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          let nearestCity = indonesiaCities[0];
          let minDist = Infinity;
          indonesiaCities.forEach((city) => {
            const d = Math.sqrt(Math.pow(city.lat - latitude, 2) + Math.pow(city.lon - longitude, 2));
            if (d < minDist) { minDist = d; nearestCity = city; }
          });
          handleCitySelect(nearestCity);
          setIsDetecting(false);
        },
        () => {
          handleCitySelect(indonesiaCities.find((c) => c.name === 'Jakarta') || indonesiaCities[0]);
          setIsDetecting(false);
        }
      );
    } else {
      handleCitySelect(indonesiaCities.find((c) => c.name === 'Jakarta') || indonesiaCities[0]);
      setIsDetecting(false);
    }
  };

  const filteredCities = indonesiaCities.filter(
    (city) =>
      city.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      city.province.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const uniqueSurahsRead = new Set((readSessions || []).map((s) => s.surahNumber)).size;
  const totalDzikir = (dhikrHistory || []).reduce((acc, curr) => acc + curr.totalToday, 0);
  const bookmarkCount = (bookmarks || []).length;

  const menuGroup = (
    title: string,
    items: { icon: string; label: string; sub?: string; right?: ReactNode; onClick?: () => void; to?: string }[]
  ) => (
    <div key={title}>
      <h3 className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-widest px-1 mb-3">
        {title}
      </h3>
      <div className="bg-white dark:bg-slate-900 rounded-xl overflow-hidden border border-primary/5 shadow-sm">
        {items.map((item, i) => {
          const content = (
            <div
              className={`w-full flex items-center justify-between p-4 hover:bg-primary/5 transition-colors ${i < items.length - 1 ? 'border-b border-slate-50 dark:border-slate-800' : ''}`}
              onClick={item.onClick}
            >
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-lg text-primary">
                  <span className="material-symbols-outlined">{item.icon}</span>
                </div>
                <div>
                  <span className="font-medium block">{item.label}</span>
                  {item.sub && <span className="text-xs text-slate-400">{item.sub}</span>}
                </div>
              </div>
              {item.right ?? <span className="material-symbols-outlined text-slate-400">chevron_right</span>}
            </div>
          );
          return item.to ? (
            <Link key={item.label} to={item.to}>{content}</Link>
          ) : (
            <div key={item.label} className="cursor-pointer">{content}</div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col font-display">
      {/* Header */}
      <header className="flex items-center bg-white dark:bg-slate-900 p-4 border-b border-primary/10 justify-between sticky top-0 z-50">
        <div className="flex size-12 shrink-0 items-center justify-start">
          <span className="material-symbols-outlined text-slate-700 dark:text-slate-300">settings</span>
        </div>
        <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center">Profil & Menu</h2>
        <div className="flex w-12 items-center justify-end">
          <button className="flex items-center justify-center h-12">
            <span className="material-symbols-outlined text-slate-700 dark:text-slate-300">notifications</span>
          </button>
        </div>
      </header>

      <main className="flex-1 pb-24">
        {/* Profile Section */}
        <section className="flex p-6">
          <div className="flex w-full flex-col gap-4 items-center">
            <div className="flex gap-4 flex-col items-center">
              <div className="relative">
                <div className="w-32 h-32 rounded-full border-4 border-primary/20 shadow-lg bg-primary/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary" style={{ fontSize: 64 }}>person</span>
                </div>
                <div className="absolute bottom-1 right-1 bg-primary text-white p-1.5 rounded-full border-2 border-white dark:border-slate-900">
                  <span className="material-symbols-outlined text-sm block">edit</span>
                </div>
              </div>
              <div className="flex flex-col items-center">
                <p className="text-2xl font-bold tracking-tight text-center">{user.name}</p>
                <p className="text-primary font-medium text-base text-center flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">location_on</span>
                  {location.city}, {location.country}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="flex flex-wrap gap-4 px-4 mb-8">
          {[
            { label: 'Surah Dibaca', value: uniqueSurahsRead },
            { label: 'Total Dzikir', value: totalDzikir },
            { label: 'Bookmark', value: bookmarkCount },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex min-w-[100px] flex-1 flex-col gap-2 rounded-xl p-4 bg-white dark:bg-slate-900 shadow-sm border border-primary/5"
            >
              <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">{stat.label}</p>
              <p className="text-primary tracking-tight text-2xl font-bold">{stat.value}</p>
            </motion.div>
          ))}
        </section>

        <div className="px-4 space-y-6">
          {menuGroup('Aktivitas Saya', [
            { icon: 'history', label: 'Riwayat Bacaan', to: '/read-history' },
            { icon: 'bookmark', label: 'Bookmark', to: '/bookmarks' },
            { icon: 'flag', label: 'Target Khatam', to: '/khatam' },
          ])}

          {menuGroup('Pengaturan', [
            {
              icon: 'dark_mode',
              label: 'Mode Gelap',
              sub: darkMode ? 'Aktif' : 'Nonaktif',
              right: <Switch checked={darkMode} onCheckedChange={toggleDarkMode} />,
            },
            {
              icon: 'notifications_active',
              label: 'Notifikasi Adzan',
              sub: notificationsEnabled ? 'On' : 'Off',
              right: <Switch checked={notificationsEnabled} onCheckedChange={setNotificationsEnabled} />,
            },
            {
              icon: 'location_on',
              label: 'Lokasi',
              sub: `${location.city}, ${location.country}`,
              onClick: () => setIsLocationOpen(true),
            },
          ])}

          {menuGroup('Bantuan & Tentang', [
            { icon: 'info', label: 'Tentang Aplikasi', sub: 'Muslim Lifestyle v2.0' },
          ])}

          <div className="pt-4 pb-12">
            <p className="text-center text-slate-400 text-xs mt-4">Versi Aplikasi 2.0.0</p>
          </div>
        </div>
      </main>

      {/* Location Bottom Sheet */}
      <AnimatePresence>
        {isLocationOpen && (
          <>
            {/* Overlay */}
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsLocationOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            />
            {/* Sheet */}
            <motion.div
              key="sheet"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-slate-900 rounded-t-3xl shadow-2xl"
            >
              {/* Handle */}
              <div className="w-12 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full mx-auto mt-3 mb-1" />
              {/* Header */}
              <div className="flex items-center justify-between px-5 pb-4 pt-2 border-b border-slate-100 dark:border-slate-800">
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">Pilih Lokasi</h2>
                <button
                  onClick={() => setIsLocationOpen(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                >
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
              </div>
              <div className="px-5 pt-4 space-y-3">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-primary" />
                  <input
                    placeholder="Cari kota atau provinsi..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-100 dark:bg-slate-800 rounded-xl text-sm text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-primary/50 placeholder:text-slate-400"
                  />
                </div>
                {/* GPS Detect */}
                <Button
                  onClick={handleDetectLocation}
                  disabled={isDetecting}
                  className="w-full bg-primary hover:bg-primary/90 text-white font-bold"
                >
                  {isDetecting ? (
                    <><Loader2 className="size-4 mr-2 animate-spin" /> Mendeteksi...</>
                  ) : (
                    <><Locate className="size-4 mr-2" /> Gunakan Lokasi Saat Ini</>
                  )}
                </Button>
              </div>
              {/* City List */}
              <div className="px-5 pb-8 mt-3 space-y-2 max-h-[50vh] overflow-y-auto">
                {filteredCities.map((city) => (
                  <button
                    key={city.id}
                    onClick={() => handleCitySelect(city)}
                    className={`w-full flex items-center justify-between p-4 rounded-2xl transition-colors ${
                      selectedCity === city.name
                        ? 'bg-primary/10 border-2 border-primary'
                        : 'bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 active:bg-primary/5'
                    }`}
                  >
                    <div className="text-left">
                      <p className="font-semibold text-slate-900 dark:text-white">{city.name}</p>
                      <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">{city.province}</p>
                    </div>
                    {selectedCity === city.name && (
                      <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                        <Check className="size-4 text-white" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}