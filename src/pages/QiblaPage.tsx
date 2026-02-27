import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { useStore } from '../lib/store';
import { useQiblaDirection } from '../hooks/useQiblaDirection';
import { useNavigate } from 'react-router-dom';

export function QiblaPage() {
  const location = useStore((state) => state.location);
  const navigate = useNavigate();
  const [heading, setHeading] = useState(0);
  const [supported, setSupported] = useState(true);
  const [permission, setPermission] = useState<'granted' | 'denied' | 'prompt'>('prompt');
  const [calibrated, setCalibrated] = useState(false);

  const { qiblaDirection, loading: qiblaLoading, error: qiblaError } = useQiblaDirection(location);

  useEffect(() => {
    if (!('DeviceOrientationEvent' in window)) {
      setSupported(false);
      return;
    }

    const handleOrientation = (event: DeviceOrientationEvent) => {
      if (event.alpha !== null) {
        setHeading(360 - event.alpha);
        setPermission('granted');
        setCalibrated(true);
      }
    };

    if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
      (DeviceOrientationEvent as any).requestPermission()
        .then((state: string) => {
          if (state === 'granted') {
            window.addEventListener('deviceorientation', handleOrientation);
            setPermission('granted');
          } else {
            setPermission('denied');
          }
        })
        .catch(() => setPermission('denied'));
    } else {
      window.addEventListener('deviceorientation', handleOrientation);
    }

    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, []);

  const compassRotation = -heading;
  const qiblaRotation = qiblaDirection - heading;

  const requestPermission = async () => {
    if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
      try {
        const state = await (DeviceOrientationEvent as any).requestPermission();
        setPermission(state === 'granted' ? 'granted' : 'denied');
      } catch {
        setPermission('denied');
      }
    }
  };

  const distanceToMecca = location.lat && location.lon
    ? Math.round(
        6371 *
          Math.acos(
            Math.sin((location.lat * Math.PI) / 180) *
              Math.sin((21.4225 * Math.PI) / 180) +
              Math.cos((location.lat * Math.PI) / 180) *
                Math.cos((21.4225 * Math.PI) / 180) *
                Math.cos(((39.8262 - location.lon) * Math.PI) / 180)
          )
      )
    : 0;

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col font-display">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-primary/10">
        <div className="flex items-center justify-between px-4 h-16">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-primary/10 transition-colors"
          >
            <span className="material-symbols-outlined text-slate-700 dark:text-slate-200">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold tracking-tight">Arah Kiblat</h1>
          <div className="w-10 h-10 flex items-center justify-center rounded-full">
            {qiblaError && (
              <span className="material-symbols-outlined text-amber-500 text-sm">wifi_off</span>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center px-6 py-4 overflow-y-auto pb-28">

        {/* Status Badge */}
        <div className="mb-8">
          {!supported ? (
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 rounded-full">
              <span className="material-symbols-outlined text-red-500 text-sm">error</span>
              <span className="text-xs font-semibold text-red-700 dark:text-red-400 uppercase tracking-wider">Sensor Tidak Tersedia</span>
            </div>
          ) : permission === 'denied' ? (
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-800 rounded-full">
              <span className="material-symbols-outlined text-amber-500 text-sm">warning</span>
              <span className="text-xs font-semibold text-amber-700 dark:text-amber-400 uppercase tracking-wider">Izin Ditolak</span>
            </div>
          ) : permission === 'prompt' ? (
            <button
              onClick={requestPermission}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full"
            >
              <span className="material-symbols-outlined text-primary text-sm">sensors</span>
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">Aktifkan Kompas</span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800 rounded-full">
              <span className="material-symbols-outlined text-emerald-500 text-sm">check_circle</span>
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
                {calibrated ? 'Kalibrasi Berhasil' : 'Kompas Aktif'}
              </span>
            </div>
          )}
        </div>

        {/* Central Compass UI */}
        <div className="relative w-full max-w-[320px] aspect-square flex items-center justify-center mb-10">
          {/* Outer Glow/Ring */}
          <div className="absolute inset-0 rounded-full border border-primary/20 animate-pulse" />
          <div className="absolute inset-4 rounded-full border-2 border-dashed border-primary/10" />

          {/* Compass Body */}
          <div className="relative w-full h-full rounded-full shadow-2xl shadow-primary/10 bg-white dark:bg-slate-900 flex items-center justify-center p-4">
            <div className="absolute inset-2 rounded-full border border-slate-100 dark:border-slate-800" />

            {/* Compass Rose (rotates with heading) */}
            <motion.div
              className="relative w-full h-full rounded-full flex items-center justify-center"
              animate={{ rotate: compassRotation }}
              transition={{ type: 'spring', stiffness: 50, damping: 20 }}
            >
              <span className="absolute top-2 font-bold text-xs text-primary">N</span>
              <span className="absolute right-2 font-bold text-xs text-slate-400">E</span>
              <span className="absolute bottom-2 font-bold text-xs text-slate-400">S</span>
              <span className="absolute left-2 font-bold text-xs text-slate-400">W</span>
            </motion.div>

            {/* Qibla needle */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              animate={{ rotate: qiblaLoading ? 0 : qiblaRotation }}
              transition={{ type: 'spring', stiffness: 50, damping: 20 }}
            >
              <div className="w-1 h-1/2 bg-gradient-to-t from-transparent via-primary to-primary rounded-full origin-bottom" style={{ transform: 'translateY(-50%)' }} />
              {/* Kaaba icon at top */}
              <div className="absolute top-0 -translate-y-6">
                <div className="bg-primary p-2 rounded-lg shadow-lg shadow-primary/40">
                  <span className="material-symbols-outlined text-white text-xl leading-none"
                    style={{ fontVariationSettings: "'FILL' 1" }}>
                    mosque
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Center dot */}
            <div className="absolute w-4 h-4 bg-primary rounded-full border-4 border-white dark:border-slate-900 shadow-md" />
          </div>
        </div>

        {/* Data Display */}
        <div className="w-full grid grid-cols-2 gap-4 mb-8">
          <div className="bg-white dark:bg-slate-900/50 p-5 rounded-2xl border border-primary/5 shadow-sm text-center">
            <p className="text-slate-500 dark:text-slate-400 text-xs font-medium mb-1">Derajat</p>
            <p className="text-2xl font-extrabold text-primary">
              {qiblaLoading ? '...' : `${Math.round(qiblaDirection)}°`}
            </p>
          </div>
          <div className="bg-white dark:bg-slate-900/50 p-5 rounded-2xl border border-primary/5 shadow-sm text-center">
            <p className="text-slate-500 dark:text-slate-400 text-xs font-medium mb-1">Jarak ke Mekkah</p>
            <p className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">
              {distanceToMecca > 0 ? distanceToMecca.toLocaleString('id-ID') : '--'}{' '}
              <span className="text-sm font-semibold">km</span>
            </p>
          </div>
        </div>

        {/* Location info */}
        <div className="w-full bg-primary/5 dark:bg-primary/10 rounded-2xl p-4 border border-primary/10 mb-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-sm">location_on</span>
            </div>
            <h3 className="font-bold text-sm">Lokasi Anda</h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            {location.city}, {location.country} —{' '}
            <span className="text-primary font-medium">
              {location.lat?.toFixed(4)}, {location.lon?.toFixed(4)}
            </span>
          </p>
        </div>

        {/* Calibration Tips */}
        <div className="w-full bg-primary/5 dark:bg-primary/10 rounded-2xl p-4 border border-primary/10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-sm">settings_motion_mode</span>
            </div>
            <h3 className="font-bold text-sm">Cara Kalibrasi</h3>
          </div>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Gerakkan perangkat Anda membentuk pola{' '}
            <span className="font-bold text-primary">angka 8</span>{' '}
            di udara untuk mendapatkan tingkat akurasi yang lebih presisi.
          </p>
        </div>
      </main>
    </div>
  );
}