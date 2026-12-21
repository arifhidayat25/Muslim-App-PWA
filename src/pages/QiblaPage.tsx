import { motion } from 'motion/react';
import { useState, useEffect, useRef } from 'react';
import { Compass, RotateCcw, WifiOff } from 'lucide-react';
import { useStore } from '../lib/store';
import { useQiblaDirection } from '../hooks/useQiblaDirection';
import { PageHeader } from '../components/ui/PageHeader';

const COMPASS_LABELS = [
  'Utara',
  'Timur Laut',
  'Timur',
  'Tenggara',
  'Selatan',
  'Barat Daya',
  'Barat',
  'Barat Laut',
] as const;

function getCompassDirectionLabel(deg: number): string {
  const normalized = ((deg % 360) + 360) % 360;
  return COMPASS_LABELS[Math.round(normalized / 45) % 8];
}

function getShortestAngleDelta(target: number, current: number): number {
  return ((((target - current) % 360) + 540) % 360) - 180;
}

function unwrapAngle(prev: number, nextMod360: number): number {
  return prev + getShortestAngleDelta(nextMod360, prev);
}

type OrientationEventWithWebkit = DeviceOrientationEvent & {
  webkitCompassHeading?: number;
};

export function QiblaPage() {
  const location = useStore((state) => state.location);
  const [unwrappedHeading, setUnwrappedHeading] = useState(0);
  const [supported, setSupported] = useState(true);
  const [permission, setPermission] = useState<'granted' | 'denied' | 'prompt'>('prompt');
  const [calibrated, setCalibrated] = useState(false);

  const hasAbsoluteRef = useRef(false);
  const wasAlignedRef = useRef(false);

  const { qiblaDirection, loading: qiblaLoading, error: qiblaError } = useQiblaDirection(location);

  useEffect(() => {
    if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
      setSupported(false);
      return;
    }

    if (typeof (DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> }).requestPermission !== 'function') {
      setPermission('granted');
    }
  }, []);

  useEffect(() => {
    if (!supported || permission !== 'granted') return;

    const handleOrientation = (event: DeviceOrientationEvent) => {
      const webkitHeading = (event as OrientationEventWithWebkit).webkitCompassHeading;
      let nextHeading: number | null = null;

      if (typeof webkitHeading === 'number' && !Number.isNaN(webkitHeading)) {
        nextHeading = webkitHeading;
        hasAbsoluteRef.current = true;
      } else if (event.alpha !== null) {
        const isAbsoluteEvent = event.type === 'deviceorientationabsolute' || event.absolute === true;
        if (isAbsoluteEvent) {
          hasAbsoluteRef.current = true;
        } else if (hasAbsoluteRef.current) {
          return;
        }
        nextHeading = (360 - event.alpha) % 360;
      }

      if (nextHeading !== null) {
        const normalizedHeading = ((nextHeading % 360) + 360) % 360;
        setUnwrappedHeading((prev) => unwrapAngle(prev, normalizedHeading));
        setCalibrated(true);
      }
    };

    window.addEventListener('deviceorientationabsolute', handleOrientation as EventListener, true);
    window.addEventListener('deviceorientation', handleOrientation, true);

    return () => {
      window.removeEventListener('deviceorientationabsolute', handleOrientation as EventListener, true);
      window.removeEventListener('deviceorientation', handleOrientation, true);
    };
  }, [supported, permission]);

  const heading = ((unwrappedHeading % 360) + 360) % 360;
  const compassRotation = -unwrappedHeading;
  const qiblaRotation = qiblaDirection - unwrappedHeading;
  const angleDiff = getShortestAngleDelta(qiblaDirection, heading);
  const isAligned = calibrated && !qiblaLoading && Math.abs(angleDiff) <= 5;

  useEffect(() => {
    if (isAligned && !wasAlignedRef.current && typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate?.(25);
    }
    wasAlignedRef.current = isAligned;
  }, [isAligned]);

  const requestPermission = async () => {
    const orientationApi = DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<string>;
    };

    if (typeof orientationApi?.requestPermission === 'function') {
      try {
        const state = await orientationApi.requestPermission();
        setPermission(state === 'granted' ? 'granted' : 'denied');
      } catch {
        setPermission('denied');
      }
    } else if (supported) {
      hasAbsoluteRef.current = false;
      setPermission('granted');
    }
  };

  const distanceToMecca =
    location.lat && location.lon
      ? Math.round(
          6371 *
            Math.acos(
              Math.min(
                1,
                Math.max(
                  -1,
                  Math.sin((location.lat * Math.PI) / 180) * Math.sin((21.4225 * Math.PI) / 180) +
                    Math.cos((location.lat * Math.PI) / 180) *
                      Math.cos((21.4225 * Math.PI) / 180) *
                      Math.cos(((39.8262 - location.lon) * Math.PI) / 180)
                )
              )
            )
        )
      : 0;

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#0F1B17] dark:text-[#F0F5F2] min-h-screen flex flex-col pb-28">
      <PageHeader
        title="Arah Kiblat"
        subtitle="Sensor orientasi perangkat"
        rightElement={
          <button
            type="button"
            onClick={requestPermission}
            aria-label="Kalibrasi Kompas"
            className="size-[38px] rounded-[13px] bg-white dark:bg-card-dark border border-border-light dark:border-white/10 shadow-ns-soft flex items-center justify-center text-primary dark:text-primary-bright"
          >
            {qiblaError ? <WifiOff className="size-4 text-amber-streak" /> : <RotateCcw className="size-4" />}
          </button>
        }
      />

      <main className="flex-1 px-4 sm:px-6 max-w-lg md:max-w-2xl lg:max-w-4xl w-full mx-auto space-y-5 mt-1">
        {/* Status Pill */}
        <div className="flex justify-center">
          {!supported ? (
            <div className="inline-flex items-center justify-center gap-2 px-4 py-1.5 bg-[#FCECEC] dark:bg-red-900/25 border border-[#D14343]/30 rounded-full text-xs font-bold text-[#D14343] text-center max-w-full">
              <span className="size-2 rounded-full bg-[#D14343] shrink-0" />
              Sensor Tidak Tersedia · {Math.round(qiblaDirection)}°
            </div>
          ) : permission === 'denied' ? (
            <div className="inline-flex items-center justify-center gap-2 px-4 py-1.5 bg-amber-soft dark:bg-amber-900/25 border border-amber-streak/30 rounded-full text-xs font-bold text-amber-streak text-center max-w-full">
              <span className="size-2 rounded-full bg-amber-streak shrink-0" />
              Izin Sensor Ditolak
            </div>
          ) : permission === 'prompt' ? (
            <button
              type="button"
              onClick={requestPermission}
              className="inline-flex items-center justify-center gap-2 px-4 py-1.5 bg-primary-soft dark:bg-primary/20 border border-primary/40 rounded-full text-xs font-bold text-emerald-deep dark:text-white text-center max-w-full"
            >
              <span className="size-2 rounded-full bg-primary-bright animate-pulse shrink-0" />
              Aktifkan Sensor Kompas · {Math.round(qiblaDirection)}°
            </button>
          ) : isAligned ? (
            <div className="inline-flex items-center justify-center gap-2 px-4 py-1.5 bg-primary-soft dark:bg-primary/25 border border-primary rounded-full text-xs font-bold text-emerald-deep dark:text-white shadow-ns-soft text-center max-w-full">
              <span className="size-2 rounded-full bg-primary-bright animate-pulse shrink-0" />
              Menghadap Kiblat · {Math.round(qiblaDirection)}°
            </div>
          ) : calibrated ? (
            <div className="inline-flex items-center justify-center gap-2 px-4 py-1.5 bg-white dark:bg-card-dark border border-border-light dark:border-white/15 rounded-full text-xs font-bold text-emerald-deep dark:text-white text-center max-w-full">
              <span className="size-2 rounded-full bg-gold shrink-0" />
              {angleDiff > 0 ? 'Putar ke kanan' : 'Putar ke kiri'} {Math.round(Math.abs(angleDiff))}°
            </div>
          ) : (
            <div className="inline-flex items-center justify-center gap-2 px-4 py-1.5 bg-primary-soft/60 dark:bg-primary/15 border border-primary/30 rounded-full text-xs font-bold text-emerald-deep dark:text-white text-center max-w-full">
              <span className="size-2 rounded-full bg-primary-bright animate-pulse shrink-0" />
              Menunggu Sensor · Kiblat {Math.round(qiblaDirection)}°
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Compass Dial Card (Screen 10) */}
        <section className="lg:col-span-7 w-full bg-white dark:bg-card-dark rounded-[28px] border border-border-light dark:border-white/10 shadow-ns-card p-5 sm:p-6 flex flex-col items-center">
          <div className="relative w-full max-w-[270px] aspect-square flex items-center justify-center">
            {/* Concentric Rings */}
            <div
              className={`absolute inset-0 rounded-full border-2 transition-colors ${
                isAligned
                  ? 'bg-primary-soft/40 dark:bg-primary/10 border-primary/40'
                  : 'bg-surface-subtle dark:bg-white/5 border-border-light dark:border-white/10'
              }`}
            />
            <div
              className={`absolute inset-5 rounded-full bg-white dark:bg-card-dark border-2 transition-colors ${
                isAligned ? 'border-primary' : 'border-primary-tint dark:border-primary/30'
              }`}
            />
            <div className="absolute inset-11 rounded-full border border-border-soft dark:border-white/10" />

            {/* Compass Rose (rotates with heading) */}
            <motion.div
              className="relative w-full h-full rounded-full flex items-center justify-center"
              animate={{ rotate: compassRotation }}
              transition={{ type: 'spring', stiffness: 50, damping: 20 }}
            >
              <span className="absolute top-3 font-display font-bold text-xs text-[#D14343]">U</span>
              <span className="absolute right-3.5 font-display font-bold text-xs text-[#75857E]">T</span>
              <span className="absolute bottom-3 font-display font-bold text-xs text-[#75857E]">S</span>
              <span className="absolute left-3.5 font-display font-bold text-xs text-[#75857E]">B</span>
            </motion.div>

            {/* Qibla Needle */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              animate={{ rotate: qiblaLoading ? 0 : qiblaRotation }}
              transition={{ type: 'spring', stiffness: 50, damping: 20 }}
            >
              <div
                className="w-1 h-[42%] bg-primary rounded-full origin-bottom"
                style={{ transform: 'translateY(-50%)' }}
              />
              <div className="absolute top-2">
                <div className="size-10 rounded-full bg-emerald-deep border-2 border-gold shadow-ns-float flex items-center justify-center text-gold">
                  <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
                    mosque
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Center Hub */}
            <div className="absolute size-11 rounded-full bg-primary-soft dark:bg-primary/20 flex items-center justify-center">
              <div className="size-7 rounded-full bg-emerald-deep flex items-center justify-center text-gold shadow-sm">
                <Compass className="size-3.5" />
              </div>
            </div>
          </div>

          <p className="font-display font-bold text-xl text-emerald-deep dark:text-white mt-4">
            {qiblaLoading ? '...' : `${Math.round(qiblaDirection)}° ${getCompassDirectionLabel(qiblaDirection)}`}
          </p>
        </section>

        {/* Distance & Coordinates Cards */}
        <div className="lg:col-span-5 w-full space-y-4">
        <div className="w-full grid grid-cols-2 gap-3">
          <div className="bg-white dark:bg-card-dark p-3.5 sm:p-4 rounded-[18px] border border-border-light dark:border-white/10 shadow-ns-card min-w-0">
            <p className="text-[10px] font-bold tracking-wider uppercase text-[#75857E] dark:text-[#8FB2A4]">
              Jarak ke Ka&apos;bah
            </p>
            <p className="font-display font-bold text-lg sm:text-xl text-emerald-deep dark:text-white mt-1 truncate">
              {distanceToMecca > 0 ? `${distanceToMecca.toLocaleString('id-ID')} km` : '--'}
            </p>
            <p className="text-[11px] text-[#4D5E57] dark:text-[#D1E4DC] mt-0.5 truncate">
              Dari {location.city}
            </p>
          </div>

          <div className="bg-white dark:bg-card-dark p-3.5 sm:p-4 rounded-[18px] border border-border-light dark:border-white/10 shadow-ns-card min-w-0">
            <p className="text-[10px] font-bold tracking-wider uppercase text-[#75857E] dark:text-[#8FB2A4]">
              Koordinat Anda
            </p>
            <p className="font-display font-bold text-sm sm:text-base text-[#0F1B17] dark:text-white mt-1.5 tabular-nums truncate">
              {location.lat ? `${location.lat.toFixed(4)}°` : '--'}
            </p>
            <p className="text-[11px] text-primary dark:text-primary-bright font-medium mt-0.5 tabular-nums truncate">
              {location.lon ? `${location.lon.toFixed(4)}° · Akurat` : 'Lokasi default'}
            </p>
          </div>
        </div>

        {/* Calibrate CTA */}
        <div className="w-full space-y-2">
          <button
            type="button"
            onClick={requestPermission}
            className="w-full py-3.5 rounded-[16px] bg-gold hover:bg-gold-bright text-emerald-deep font-display font-bold text-sm shadow-ns-soft flex items-center justify-center gap-2 transition-colors"
          >
            <Compass className="size-4" />
            Kalibrasi Kompas Otomatis
          </button>
          <p className="text-[11px] text-[#75857E] dark:text-[#8FB2A4] text-center">
            Gerakkan ponsel membentuk pola angka 8 untuk akurasi maksimal.
          </p>
        </div>
        </div>
        </div>
      </main>
    </div>
  );
}
