import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import {
  Bell,
  Bookmark,
  BookOpen,
  Check,
  ChevronRight,
  Flame,
  Loader2,
  Locate,
  MapPin,
  Moon,
  Search,
  Settings,
  X,
} from 'lucide-react';
import { useStore } from '../lib/store';
import { indonesiaCities } from '../lib/mock-data';
import { Switch } from '../components/ui/switch';
import { PageHeader } from '../components/ui/PageHeader';
import { calculateDaysRemaining, calculateProgress } from '../lib/khatam-calculator';

export function MenuPage() {
  const navigate = useNavigate();
  const {
    user,
    theme,
    setTheme,
    notificationsEnabled,
    setNotificationsEnabled,
    location,
    setLocation,
    readSessions,
    bookmarks,
    khatamTarget,
    getReadStats,
  } = useStore();

  const [darkMode, setDarkMode] = useState(false);
  const [selectedCity, setSelectedCity] = useState(location.city);
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDetecting, setIsDetecting] = useState(false);

  useEffect(() => {
    const isDark =
      theme === 'dark' ||
      (theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    setDarkMode(isDark);
  }, [theme]);

  const toggleDarkMode = (checked: boolean) => {
    setTheme(checked ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', checked);
  };

  const handleCitySelect = (city: (typeof indonesiaCities)[0]) => {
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
            if (d < minDist) {
              minDist = d;
              nearestCity = city;
            }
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

  const stats = getReadStats();
  const khatamPct = khatamTarget ? calculateProgress(khatamTarget.completedAyahs) : 0;
  const juzApprox = khatamTarget ? Math.max(1, Math.round((khatamPct / 100) * 30)) : 0;
  const daysLeft = khatamTarget ? calculateDaysRemaining(khatamTarget.targetDate) : 30;
  const ringCircumference = 2 * Math.PI * 30;

  const recentSessions = [...(readSessions || [])]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  const recentBookmarks = [...(bookmarks || [])].slice(-2).reverse();

  const formatDuration = (s: number) => {
    const m = Math.max(1, Math.round(s / 60));
    return `${m} mnt`;
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#0F1B17] dark:text-[#F0F5F2] min-h-screen flex flex-col pb-28">
      <PageHeader
        title="Aktivitas & Progres"
        subtitle="Ringkasan ibadah & pengaturan"
        showBack={false}
        rightElement={
          <button
            type="button"
            onClick={() => toggleDarkMode(!darkMode)}
            aria-label="Ubah Mode Gelap"
            className="size-[38px] rounded-[13px] bg-white dark:bg-card-dark border border-border-light dark:border-white/10 shadow-ns-soft flex items-center justify-center text-primary dark:text-gold"
          >
            {darkMode ? <Settings className="size-[18px]" /> : <Moon className="size-[18px]" />}
          </button>
        }
      />

      <main className="flex-1 px-4 sm:px-6 max-w-lg md:max-w-2xl lg:max-w-4xl w-full mx-auto space-y-5 mt-1">
        {/* Profile Card (Screen 15) */}
        <section className="bg-white dark:bg-card-dark rounded-[20px] border border-border-light dark:border-white/10 shadow-ns-card p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="size-11 sm:size-[52px] rounded-full bg-primary-soft dark:bg-primary/20 border-2 border-primary flex items-center justify-center text-primary dark:text-primary-bright font-display font-bold text-lg sm:text-xl shrink-0">
              {(user.name || 'M').charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <h2 className="font-display font-bold text-sm sm:text-base truncate">{user.name}</h2>
              <p className="text-[11.5px] text-[#75857E] dark:text-[#8FB2A4] flex items-center gap-1 truncate mt-0.5">
                <MapPin className="size-3 text-primary shrink-0" />
                <span className="truncate">{location.city} · {location.country}</span>
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-amber-soft dark:bg-amber-900/30 text-amber-streak dark:text-amber-300 text-[10.5px] font-bold shrink-0">
            <Flame className="size-3.5" />
            {stats.currentStreak} Hari Streak
          </span>
        </section>

        {/* Target Khatam Hero Card */}
        <Link
          to="/khatam"
          className="block bg-grad-emerald-hero rounded-[22px] p-4 sm:p-5 text-white shadow-ns-card active:scale-[0.99] transition-transform"
        >
          <div className="flex items-center justify-between gap-3 sm:gap-4">
            <div className="flex-1 min-w-0">
              <span className="inline-block px-2.5 py-1 rounded-full bg-white/15 text-gold text-[9.5px] font-bold tracking-wider uppercase">
                Target Khatam Al-Qur&apos;an
              </span>
              <h3 className="font-display font-bold text-lg sm:text-xl mt-2.5 leading-tight">
                {khatamTarget ? `Juz ${juzApprox} dari 30` : 'Mulai Target Khatam'}
              </h3>
              <p className="text-[11.5px] text-[#D1E4DC] mt-1">
                {khatamTarget
                  ? `Target harian: ${khatamTarget.dailyTarget} ayat · Sisa ${daysLeft} hari`
                  : 'Atur target 30 hari untuk memantau bacaan harian'}
              </p>

              <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden mt-3.5">
                <div
                  className="h-full bg-gold rounded-full transition-all duration-700"
                  style={{ width: `${Math.max(8, khatamPct)}%` }}
                />
              </div>
            </div>

            <div className="relative size-[68px] sm:size-[78px] shrink-0 flex items-center justify-center">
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
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringCircumference * (1 - khatamPct / 100)}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-display font-bold text-base leading-none">{khatamPct}%</span>
                <span className="text-[9.5px] text-[#D1E4DC] mt-0.5">Selesai</span>
              </div>
            </div>
          </div>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
        {/* Riwayat Bacaan */}
        <section>
          <div className="flex items-center justify-between mb-2.5 px-0.5">
            <h3 className="font-display font-bold text-[15px]">Riwayat Bacaan</h3>
            <Link
              to="/read-history"
              className="text-xs font-semibold text-primary dark:text-primary-bright flex items-center gap-0.5"
            >
              Lihat Semua <ChevronRight className="size-3.5" />
            </Link>
          </div>

          {recentSessions.length === 0 ? (
            <Link
              to="/quran"
              className="block bg-white dark:bg-card-dark rounded-[18px] border border-border-light dark:border-white/10 shadow-ns-soft p-4 text-center text-xs text-[#75857E]"
            >
              Belum ada sesi baca tercatat. Ketuk untuk mulai membaca Al-Qur&apos;an.
            </Link>
          ) : (
            <div className="bg-white dark:bg-card-dark rounded-[20px] border border-border-light dark:border-white/10 shadow-ns-card divide-y divide-[#ECF1EE] dark:divide-white/5 overflow-hidden">
              {recentSessions.map((session) => (
                <button
                  type="button"
                  key={session.id}
                  onClick={() => navigate(`/quran/${session.surahNumber}`)}
                  className="w-full text-left px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-primary-soft/30 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="size-9 rounded-[11px] bg-primary-soft dark:bg-primary/20 flex items-center justify-center text-primary dark:text-primary-bright shrink-0">
                      <BookOpen className="size-[18px]" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display font-bold text-[13px] truncate">
                        QS. {session.surahName}
                      </p>
                      <p className="text-[11px] text-[#75857E] dark:text-[#8FB2A4]">
                        {session.totalAyahs} ayat
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-gold-soft text-gold-deep text-[10px] font-bold">
                      {formatDuration(session.duration)}
                    </span>
                    <p className="text-[10px] text-[#75857E] mt-1">
                      {new Date(session.date).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                      })}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Bookmark Ayat Favorit */}
        <section>
          <div className="flex items-center justify-between mb-2.5 px-0.5">
            <h3 className="font-display font-bold text-[15px]">Bookmark Ayat Favorit</h3>
            <Link
              to="/bookmarks"
              className="text-xs font-semibold text-primary dark:text-primary-bright flex items-center gap-0.5"
            >
              Lihat Semua <ChevronRight className="size-3.5" />
            </Link>
          </div>

          {recentBookmarks.length === 0 ? (
            <Link
              to="/bookmarks"
              className="block bg-white dark:bg-card-dark rounded-[18px] border border-border-light dark:border-white/10 shadow-ns-soft p-4 text-center text-xs text-[#75857E]"
            >
              Belum ada ayat tersimpan. Tandai ayat favorit saat membaca Al-Qur&apos;an.
            </Link>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {recentBookmarks.map((bm, idx) => (
                <button
                  type="button"
                  key={bm.id}
                  onClick={() => {
                    if (bm.surahNumber) {
                      navigate(`/quran/${bm.surahNumber}${bm.ayahNumber ? `#ayah-${bm.ayahNumber}` : ''}`);
                    } else {
                      navigate('/bookmarks');
                    }
                  }}
                  className="text-left bg-white dark:bg-card-dark rounded-[18px] border border-border-light dark:border-white/10 shadow-ns-soft p-3.5 hover:border-primary/40 transition-colors"
                >
                  <div className="flex items-center gap-1.5 mb-2">
                    <Bookmark
                      className={`size-3.5 shrink-0 ${
                        idx === 0 ? 'text-primary' : 'text-gold-warm'
                      }`}
                      fill="currentColor"
                    />
                    <span className="font-display font-bold text-xs truncate">{bm.title}</span>
                  </div>
                  <p className="text-[10.5px] text-[#75857E] dark:text-[#8FB2A4] mb-2">
                    Disimpan {new Date(bm.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                  </p>
                  <span className="text-[11px] font-bold text-primary dark:text-primary-bright">
                    Buka Ayat &gt;
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Pengaturan */}
        <section className="lg:col-span-2">
          <h3 className="font-display font-bold text-[15px] mb-2.5 px-0.5">Pengaturan</h3>
          <div className="bg-white dark:bg-card-dark rounded-[20px] border border-border-light dark:border-white/10 shadow-ns-card divide-y divide-[#ECF1EE] dark:divide-white/5 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3.5">
              <div className="flex items-center gap-3">
                <div className="size-9 rounded-[11px] bg-primary-soft dark:bg-primary/20 flex items-center justify-center text-primary dark:text-primary-bright">
                  <Moon className="size-[18px]" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Mode Gelap</p>
                  <p className="text-[11px] text-[#75857E]">{darkMode ? 'Aktif' : 'Nonaktif'}</p>
                </div>
              </div>
              <Switch checked={darkMode} onCheckedChange={toggleDarkMode} aria-label="Mode Gelap" />
            </div>

            <div className="flex items-center justify-between px-4 py-3.5">
              <div className="flex items-center gap-3">
                <div className="size-9 rounded-[11px] bg-primary-soft dark:bg-primary/20 flex items-center justify-center text-primary dark:text-primary-bright">
                  <Bell className="size-[18px]" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Notifikasi Adzan</p>
                  <p className="text-[11px] text-[#75857E]">
                    {notificationsEnabled ? 'Aktif' : 'Nonaktif'}
                  </p>
                </div>
              </div>
              <Switch
                checked={notificationsEnabled}
                onCheckedChange={setNotificationsEnabled}
                aria-label="Notifikasi Adzan"
              />
            </div>

            <button
              type="button"
              onClick={() => setIsLocationOpen(true)}
              className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-primary-soft/30 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="size-9 rounded-[11px] bg-primary-soft dark:bg-primary/20 flex items-center justify-center text-primary dark:text-primary-bright">
                  <MapPin className="size-[18px]" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Lokasi Jadwal Sholat</p>
                  <p className="text-[11px] text-[#75857E]">
                    {location.city}, {location.country}
                  </p>
                </div>
              </div>
              <ChevronRight className="size-4 text-[#75857E]" />
            </button>
          </div>

          <p className="text-center text-[#75857E] text-[11px] mt-5">
            NurSalam · Muslim Lifestyle v3.1
          </p>
        </section>
        </div>
      </main>

      {/* Location Bottom Sheet */}
      <AnimatePresence>
        {isLocationOpen && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsLocationOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              key="sheet"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-card-dark rounded-t-3xl shadow-2xl max-w-lg md:max-w-2xl mx-auto max-h-[85dvh] flex flex-col"
            >
              <div className="w-12 h-1.5 bg-border-light dark:bg-white/15 rounded-full mx-auto mt-3 mb-1" />
              <div className="flex items-center justify-between px-5 pb-4 pt-2 border-b border-border-light dark:border-white/10">
                <h2 className="font-display text-lg font-bold">Pilih Lokasi</h2>
                <button
                  type="button"
                  onClick={() => setIsLocationOpen(false)}
                  className="size-8 flex items-center justify-center rounded-full bg-surface-subtle dark:bg-white/10"
                >
                  <X className="size-4" />
                </button>
              </div>
              <div className="px-5 pt-4 space-y-3">
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-primary" />
                  <input
                    placeholder="Cari kota atau provinsi..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-3 py-2.5 bg-surface-subtle dark:bg-white/5 border border-border-light dark:border-white/10 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/30"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleDetectLocation}
                  disabled={isDetecting}
                  className="w-full py-2.5 rounded-xl bg-gold hover:bg-gold-bright text-emerald-deep font-display font-bold text-xs flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
                >
                  {isDetecting ? (
                    <>
                      <Loader2 className="size-4 animate-spin" /> Mendeteksi...
                    </>
                  ) : (
                    <>
                      <Locate className="size-4" /> Gunakan Lokasi Saat Ini
                    </>
                  )}
                </button>
              </div>
              <div className="px-5 pb-8 mt-3 space-y-2 max-h-[50vh] overflow-y-auto">
                {filteredCities.map((city) => (
                  <button
                    type="button"
                    key={city.id}
                    onClick={() => handleCitySelect(city)}
                    className={`w-full flex items-center justify-between p-3.5 rounded-2xl transition-colors ${
                      selectedCity === city.name
                        ? 'bg-primary-soft dark:bg-primary/20 border-2 border-primary'
                        : 'bg-surface-subtle dark:bg-white/5 border border-border-light dark:border-white/10'
                    }`}
                  >
                    <div className="text-left">
                      <p className="font-semibold text-sm">{city.name}</p>
                      <p className="text-[#75857E] text-xs mt-0.5">{city.province}</p>
                    </div>
                    {selectedCity === city.name && (
                      <div className="size-6 rounded-full bg-primary flex items-center justify-center">
                        <Check className="size-3.5 text-white" />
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
