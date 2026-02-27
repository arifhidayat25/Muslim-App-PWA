import { useState } from 'react';
import { motion } from 'motion/react';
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
  const [selectedMosque, setSelectedMosque] = useState<string | null>(null);

  const handleGetLocation = () => {
    setLoading(true);
    setError(null);
    if (!navigator.geolocation) {
      setError('Geolocation tidak tersedia');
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
          if (data.length === 0) toast.info('Tidak ada masjid dalam radius 5km');
          if (data.length > 0) setSelectedMosque(data[0].id);
        } catch {
          setError('Gagal memuat data masjid');
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError('Gagal mendapatkan lokasi. Pastikan GPS aktif.');
        setLoading(false);
      }
    );
  };

  const openMaps = (lat: number, lon: number) => {
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`, '_blank');
  };

  const openAllMaps = () => {
    if (!userLocation) return;
    window.open(`https://www.google.com/maps/search/masjid+terdekat/@${userLocation.lat},${userLocation.lon},15z`, '_blank');
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 h-screen flex flex-col overflow-hidden font-display">
      {/* Header */}
      <header className="z-20 bg-white/90 dark:bg-background-dark/90 backdrop-blur-md px-4 pt-4 pb-2 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 dark:bg-slate-800"
            >
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <div>
              <h1 className="text-lg font-bold leading-tight">Pencari Masjid</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <span className="material-symbols-outlined text-primary" style={{ fontSize: 14 }}>location_on</span>
                {storeLocation.city}, Dekat Saya
              </p>
            </div>
          </div>
          <button
            className="h-10 w-10 flex items-center justify-center rounded-full bg-slate-50 dark:bg-slate-800"
            onClick={openAllMaps}
          >
            <span className="material-symbols-outlined text-slate-600 dark:text-slate-300">tune</span>
          </button>
        </div>
        {/* Search */}
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="material-symbols-outlined text-slate-400 group-focus-within:text-primary transition-colors">search</span>
          </div>
          <input
            className="block w-full pl-10 pr-4 py-3 bg-slate-100 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/50 placeholder-slate-400 outline-none"
            placeholder="Cari masjid atau lokasi..."
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Map Mock Area */}
        <div className="relative w-full h-[40%] shrink-0 bg-slate-200 dark:bg-slate-900">
          {/* Map bg gradient placeholder */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
            <div className="text-center text-slate-400">
              <span className="material-symbols-outlined text-5xl mb-2 block text-primary/40">map</span>
              <p className="text-xs font-medium">Peta Masjid Terdekat</p>
            </div>
          </div>
          {/* Marker pins */}
          {mosques.slice(0, 3).map((mosque, i) => (
            <div
              key={mosque.id}
              className="absolute flex flex-col items-center"
              style={{ top: `${30 + i * 20}%`, left: `${20 + i * 25}%` }}
            >
              <div className={`p-1.5 rounded-full shadow-lg border-2 border-white ${i === 0 ? 'bg-primary text-white' : 'bg-white text-primary'}`}>
                <span className="material-symbols-outlined text-sm block">mosque</span>
              </div>
              {i === 0 && (
                <div className="bg-white dark:bg-slate-800 px-2 py-0.5 rounded-md text-[10px] font-bold mt-1 shadow-sm whitespace-nowrap">
                  {mosque.name.slice(0, 16)}...
                </div>
              )}
            </div>
          ))}
          {/* Map Controls */}
          <div className="absolute right-4 bottom-4 flex flex-col gap-2">
            <button
              onClick={handleGetLocation}
              className="h-10 w-10 bg-white dark:bg-slate-800 rounded-lg shadow-lg flex items-center justify-center text-slate-700 dark:text-slate-200"
            >
              <span className="material-symbols-outlined">my_location</span>
            </button>
          </div>
        </div>

        {/* Bottom Sheet Result List */}
        <div className="flex-1 bg-white dark:bg-background-dark rounded-t-[32px] -mt-8 z-10 shadow-[0_-10px_25px_-5px_rgba(0,0,0,0.1)] flex flex-col overflow-hidden">
          <div className="w-12 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full mx-auto my-3 shrink-0" />
          <div className="px-5 pb-2 flex justify-between items-end shrink-0">
            <h2 className="text-lg font-extrabold">Terdekat dari Lokasi</h2>
            <button onClick={openAllMaps} className="text-xs font-bold text-primary">Lihat Semua</button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-2 space-y-4 pb-24">
            {/* Request Location Prompt */}
            {!userLocation && !loading && (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-primary text-3xl">location_on</span>
                </div>
                <h3 className="font-bold mb-2">Aktifkan Lokasi</h3>
                <p className="text-sm text-slate-500 mb-4 max-w-xs">Izinkan akses lokasi untuk menemukan masjid terdekat</p>
                <button onClick={handleGetLocation} className="bg-primary text-white font-bold px-6 py-3 rounded-xl shadow-lg shadow-primary/20">
                  Cari Masjid Sekarang
                </button>
                {error && (
                  <div className="mt-3 flex items-center gap-2 text-red-500 text-sm">
                    <span className="material-symbols-outlined text-sm">error</span>
                    {error}
                  </div>
                )}
              </div>
            )}

            {/* Loading */}
            {loading && (
              <div className="flex flex-col items-center justify-center py-12">
                <span className="material-symbols-outlined text-primary text-4xl animate-spin mb-3">sync</span>
                <p className="text-slate-500 text-sm">Mencari masjid terdekat...</p>
              </div>
            )}

            {/* Results */}
            {!loading && userLocation && (
              <>
                {mosques.length === 0 ? (
                  <div className="text-center py-8">
                    <span className="material-symbols-outlined text-slate-300 text-4xl mb-2 block">search_off</span>
                    <p className="text-slate-500 text-sm">Tidak ada masjid dalam radius 5km</p>
                    <button onClick={handleGetLocation} className="text-primary font-bold text-sm mt-2">Coba Lagi</button>
                  </div>
                ) : (
                  mosques.filter((m) => !search || m.name.toLowerCase().includes(search.toLowerCase())).map((mosque, i) => (
                    <motion.div
                      key={mosque.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className={i === 0 ? 'p-4 rounded-2xl bg-primary/5 border-2 border-primary/20 flex flex-col gap-3' : 'p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 flex items-center gap-3'}
                      onClick={() => setSelectedMosque(mosque.id)}
                    >
                      {i === 0 ? (
                        <>
                          <div className="flex justify-between items-start">
                            <div className="flex gap-3">
                              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-white shrink-0 shadow-md shadow-primary/30">
                                <span className="material-symbols-outlined text-2xl">mosque</span>
                              </div>
                              <div>
                                <h3 className="font-bold text-slate-900 dark:text-white leading-tight">{mosque.name}</h3>
                                {mosque.address && (
                                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">{mosque.address}</p>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-4 text-xs font-semibold text-slate-600 dark:text-slate-300 px-1">
                            <div className="flex items-center gap-1">
                              <span className="material-symbols-outlined text-primary" style={{ fontSize: 16 }}>near_me</span>
                              {mosque.distance} km
                            </div>
                            <div className="flex items-center gap-1">
                              <span className="material-symbols-outlined text-primary" style={{ fontSize: 16 }}>verified</span>
                              Terdekat
                            </div>
                          </div>
                          <button
                            onClick={() => openMaps(mosque.lat, mosque.lon)}
                            className="w-full py-3 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
                          >
                            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>directions</span>
                            Navigasi Sekarang
                          </button>
                        </>
                      ) : (
                        <>
                          <div className="w-12 h-12 rounded-xl bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-500 shrink-0">
                            <span className="material-symbols-outlined">mosque</span>
                          </div>
                          <div className="flex-1">
                            <h3 className="font-bold text-sm leading-tight">{mosque.name}</h3>
                            <div className="flex items-center gap-3 text-[11px] font-medium text-slate-500 mt-1">
                              <span className="flex items-center gap-1">
                                <span className="material-symbols-outlined" style={{ fontSize: 14 }}>near_me</span>
                                {mosque.distance} km
                              </span>
                            </div>
                          </div>
                          <button
                            onClick={() => openMaps(mosque.lat, mosque.lon)}
                            className="px-4 py-2 bg-primary/10 text-primary text-xs font-bold rounded-lg border border-primary/20"
                          >
                            Navigasi
                          </button>
                        </>
                      )}
                    </motion.div>
                  ))
                )}
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
