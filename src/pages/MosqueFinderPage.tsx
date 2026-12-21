import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, LocateFixed, MapPin, Navigation, Search, SearchX, Loader2 } from 'lucide-react';
import { getNearbyMosques, type Mosque } from '../lib/mosque-service';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../lib/store';
import { toast } from 'sonner';

export function MosqueFinderPage() {
  const navigate = useNavigate();
  const storeLocation = useStore((s) => s.location);
  const [mosques, setMosques] = useState<Mosque[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userLocation, setUserLocation] = useState<{ lat: number; lon: number } | null>(null);
  const [search, setSearch] = useState('');
  const [selectedMosque, setSelectedMosque] = useState<number | null>(null);

  const handleGetLocation = () => {
    setLoading(true);
    setError(null);
    if (!navigator.geolocation) {
      setError('Geolocation tidak tersedia di perangkat ini');
      setLoading(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        setUserLocation({ lat: latitude, lon: longitude });
        try {
          const data = await getNearbyMosques(latitude, longitude);
          setMosques(data);
          if (data.length === 0) toast.info('Tidak ada masjid dalam radius 5 km');
          if (data.length > 0) setSelectedMosque(data[0].id);
        } catch {
          setError('Gagal memuat data masjid');
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError('Gagal mendapatkan lokasi. Pastikan izin GPS aktif.');
        setLoading(false);
      }
    );
  };

  const openMaps = (lat: number, lon: number) => {
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`, '_blank');
  };

  const openAllMaps = () => {
    if (!userLocation) {
      handleGetLocation();
      return;
    }
    window.open(
      `https://www.google.com/maps/search/masjid+terdekat/@${userLocation.lat},${userLocation.lon},15z`,
      '_blank'
    );
  };

  const visibleMosques = mosques.filter(
    (m) => !search || m.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#0F1B17] dark:text-[#F0F5F2] h-[100dvh] flex flex-col overflow-hidden">
      {/* Main Content */}
      <main className="flex-1 flex flex-col lg:flex-row relative overflow-hidden">
        {/* Stylized Map Viewport */}
        <div className="relative w-full h-[40%] sm:h-[44%] lg:h-full lg:w-[55%] shrink-0 bg-[#E9EFE9] dark:bg-[#0B231C] overflow-hidden">
          {/* Decorative map blocks & roads */}
          <div className="absolute top-24 left-5 w-28 h-20 rounded-2xl bg-[#CBE6CD] dark:bg-[#143D30]" />
          <div className="absolute bottom-14 right-6 w-28 h-24 rounded-2xl bg-[#CBE6CD] dark:bg-[#143D30]" />
          <div className="absolute -left-4 top-28 right-0 h-4 bg-white/85 dark:bg-white/10 -rotate-3" />
          <div className="absolute -left-4 bottom-20 right-0 h-5 bg-white/85 dark:bg-white/10 rotate-2" />
          <div className="absolute top-0 bottom-0 left-1/3 w-4 bg-white/85 dark:bg-white/10 rotate-3" />
          <div className="absolute top-0 bottom-0 right-1/3 w-3.5 bg-white/85 dark:bg-white/10 -rotate-6" />

          {/* Floating Search Bar over map */}
          <div className="absolute top-[max(1rem,env(safe-area-inset-top))] left-4 right-4 z-20 max-w-lg lg:max-w-md mx-auto">
            <div className="flex items-center gap-2.5 bg-white dark:bg-card-dark rounded-[16px] border border-border-light dark:border-white/10 shadow-ns-float px-3.5 h-12">
              <button
                type="button"
                onClick={() => navigate(-1)}
                aria-label="Kembali"
                className="size-8 rounded-xl flex items-center justify-center text-[#0F1B17] dark:text-white hover:bg-surface-subtle dark:hover:bg-white/10 shrink-0"
              >
                <ChevronLeft className="size-4" strokeWidth={2.25} />
              </button>
              <input
                className="flex-1 bg-transparent text-[13px] text-[#0F1B17] dark:text-white placeholder:text-[#75857E] dark:placeholder:text-[#8FB2A4] outline-none"
                placeholder={`Cari masjid di ${storeLocation.city}...`}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <Search className="size-4 text-primary shrink-0" />
            </div>
          </div>

          {/* Center GPS pulse */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="relative flex items-center justify-center">
              <span className="size-14 rounded-full bg-primary/20 animate-ping absolute" />
              <span className="size-5 rounded-full bg-[#2563EB] border-[3px] border-white shadow-md relative" />
            </div>
          </div>

          {/* Mosque Pin Markers */}
          {visibleMosques.slice(0, 3).map((mosque, i) => {
            const isSelected = selectedMosque === mosque.id || (i === 0 && !selectedMosque);
            return (
              <button
                type="button"
                key={mosque.id}
                onClick={() => setSelectedMosque(mosque.id)}
                className="absolute flex flex-col items-center z-10"
                style={{ top: `${26 + i * 14}%`, left: `${20 + i * 24}%` }}
              >
                {isSelected && (
                  <span className="mb-1 px-2.5 py-0.5 rounded-full bg-emerald-deep text-white text-[10px] font-bold shadow-sm whitespace-nowrap">
                    {mosque.distance} km
                  </span>
                )}
                <div
                  className={`size-9 rounded-full border-2 border-white shadow-ns-float flex items-center justify-center ${
                    isSelected
                      ? 'bg-emerald-deep text-gold'
                      : 'bg-primary text-white'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    mosque
                  </span>
                </div>
              </button>
            );
          })}

          {/* Locate Me FAB */}
          <button
            type="button"
            onClick={handleGetLocation}
            aria-label="Deteksi Lokasi Saya"
            className="absolute right-4 bottom-10 sm:bottom-12 lg:bottom-24 z-20 size-10 bg-white dark:bg-card-dark border border-border-light dark:border-white/10 rounded-xl shadow-ns-float flex items-center justify-center text-primary dark:text-primary-bright hover:bg-primary-soft/50 transition-colors"
          >
            <LocateFixed className="size-5" />
          </button>
        </div>

        {/* Bottom Sheet Result List */}
        <div className="flex-1 bg-white dark:bg-background-dark rounded-t-[28px] lg:rounded-none -mt-7 lg:mt-0 z-10 shadow-ns-float border-t lg:border-t-0 lg:border-l border-border-light dark:border-white/10 flex flex-col overflow-hidden max-w-lg md:max-w-2xl lg:max-w-none w-full mx-auto">
          <div className="w-12 h-1.5 bg-border-light dark:bg-white/15 rounded-full mx-auto my-3 shrink-0 lg:hidden" />
          <div className="px-4 sm:px-5 pt-2 lg:pt-5 pb-3 flex justify-between items-center gap-2 shrink-0">
            <h1 className="font-display text-[17px] font-bold">Masjid Terdekat</h1>
            <button
              type="button"
              onClick={openAllMaps}
              className="px-3 py-1 rounded-full bg-primary-soft dark:bg-primary/20 text-primary dark:text-primary-bright text-[11px] font-bold"
            >
              {userLocation ? 'GPS Akurat' : 'Buka Peta'}
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-1 space-y-3 pb-28">
            {!userLocation && !loading && (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <div className="size-14 rounded-2xl bg-primary-soft dark:bg-primary/20 flex items-center justify-center mb-3 text-primary dark:text-primary-bright">
                  <MapPin className="size-7" />
                </div>
                <h2 className="font-display font-bold text-base mb-1">Aktifkan Lokasi GPS</h2>
                <p className="text-xs text-[#75857E] dark:text-[#8FB2A4] mb-4 max-w-xs">
                  Izinkan akses lokasi untuk menemukan masjid terdekat di sekitar {storeLocation.city}.
                </p>
                <button
                  type="button"
                  onClick={handleGetLocation}
                  className="bg-gold hover:bg-gold-bright text-emerald-deep font-display font-bold text-xs px-6 py-3 rounded-xl shadow-ns-soft transition-colors"
                >
                  Cari Masjid Sekarang
                </button>
                {error && <p className="mt-3 text-[#D14343] text-xs font-medium">{error}</p>}
              </div>
            )}

            {loading && (
              <div className="flex flex-col items-center justify-center py-10 gap-2.5">
                <Loader2 className="size-7 text-primary animate-spin" />
                <p className="text-[#75857E] text-xs font-medium">Mencari masjid terdekat...</p>
              </div>
            )}

            {!loading && userLocation && (
              <>
                {visibleMosques.length === 0 ? (
                  <div className="text-center py-8">
                    <SearchX className="size-9 text-[#75857E] mx-auto mb-2 opacity-60" />
                    <p className="text-[#75857E] text-xs mb-2">Tidak ada masjid ditemukan dalam radius 5 km</p>
                    <button
                      type="button"
                      onClick={handleGetLocation}
                      className="text-primary font-bold text-xs"
                    >
                      Coba Lagi
                    </button>
                  </div>
                ) : (
                  visibleMosques.map((mosque, i) => {
                    const isFeatured = selectedMosque ? selectedMosque === mosque.id : i === 0;
                    return (
                      <motion.div
                        key={mosque.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.04 }}
                        onClick={() => setSelectedMosque(mosque.id)}
                        className={`rounded-[20px] p-4 transition-all cursor-pointer ${
                          isFeatured
                            ? 'bg-surface-subtle dark:bg-card-dark border-[1.5px] border-primary shadow-ns-soft space-y-3'
                            : 'bg-white dark:bg-card-dark border border-border-light dark:border-white/10 shadow-ns-soft flex items-center gap-3'
                        }`}
                      >
                        {isFeatured ? (
                          <>
                            <div className="flex items-start gap-3">
                              <div className="size-11 rounded-[14px] bg-emerald-deep flex items-center justify-center text-gold shrink-0">
                                <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                                  mosque
                                </span>
                              </div>
                              <div className="min-w-0 flex-1">
                                <h3 className="font-display font-bold text-sm text-[#0F1B17] dark:text-white leading-snug">
                                  {mosque.name}
                                </h3>
                                <p className="text-[11px] font-semibold text-primary dark:text-primary-bright mt-0.5">
                                  {mosque.distance} km {mosque.address ? `· ${mosque.address}` : ''}
                                </p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                openMaps(mosque.lat, mosque.lon);
                              }}
                              className="w-full py-2.5 bg-gold hover:bg-gold-bright text-emerald-deep font-display font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                            >
                              <Navigation className="size-3.5" />
                              Mulai Navigasi
                            </button>
                          </>
                        ) : (
                          <>
                            <div className="size-10 rounded-[12px] bg-primary-soft dark:bg-primary/20 flex items-center justify-center text-primary dark:text-primary-bright shrink-0">
                              <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
                                mosque
                              </span>
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="font-display font-bold text-[13px] truncate">{mosque.name}</h3>
                              <p className="text-[11px] text-[#75857E] dark:text-[#8FB2A4] mt-0.5">
                                {mosque.distance} km
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                openMaps(mosque.lat, mosque.lon);
                              }}
                              aria-label="Navigasi ke masjid"
                              className="size-9 rounded-xl bg-primary-soft dark:bg-primary/20 text-primary dark:text-primary-bright flex items-center justify-center shrink-0"
                            >
                              <Navigation className="size-4" />
                            </button>
                          </>
                        )}
                      </motion.div>
                    );
                  })
                )}
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
