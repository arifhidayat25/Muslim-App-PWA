import { motion } from 'motion/react';
import { Card } from '../components/ui/card';
import { Compass, MapPin, Navigation, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useStore } from '../lib/store';
import { Alert, AlertDescription } from '../components/ui/alert';
import { useQiblaDirection } from '../hooks/useQiblaDirection';

export function QiblaPage() {
  const location = useStore((state) => state.location);
  const [heading, setHeading] = useState(0);
  const [supported, setSupported] = useState(true);
  const [permission, setPermission] = useState<'granted' | 'denied' | 'prompt'>('prompt');
  
  const { qiblaDirection, loading: qiblaLoading, error: qiblaError } = useQiblaDirection(location);

  useEffect(() => {
    // Check if device orientation is supported
    if (!('DeviceOrientationEvent' in window)) {
      setSupported(false);
      return;
    }

    const handleOrientation = (event: DeviceOrientationEvent) => {
      if (event.alpha !== null) {
        setHeading(360 - event.alpha);
        setPermission('granted');
      }
    };

    // Request permission for iOS 13+
    if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
      (DeviceOrientationEvent as any).requestPermission()
        .then((permissionState: string) => {
          if (permissionState === 'granted') {
            window.addEventListener('deviceorientation', handleOrientation);
            setPermission('granted');
          } else {
            setPermission('denied');
          }
        })
        .catch(() => {
          setPermission('denied');
        });
    } else {
      // Non iOS 13+ devices
      window.addEventListener('deviceorientation', handleOrientation);
    }

    return () => {
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, []);

  const compassRotation = -heading;
  const qiblaRotation = qiblaDirection - heading;

  const requestPermission = async () => {
    if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
      try {
        const permissionState = await (DeviceOrientationEvent as any).requestPermission();
        setPermission(permissionState === 'granted' ? 'granted' : 'denied');
      } catch (error) {
        setPermission('denied');
      }
    }
  };

  if (qiblaLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white dark:from-purple-950/20 dark:to-background flex items-center justify-center">
        <Card className="p-8 text-center">
          <Loader2 className="size-8 animate-spin mx-auto mb-4 text-purple-600" />
          <p>Memuat arah kiblat...</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white dark:from-purple-950/20 dark:to-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-700 dark:to-indigo-700 text-white px-6 pt-12 pb-8">
        <h1 className="mb-2">Arah Kiblat</h1>
        <div className="flex items-center gap-2 opacity-90">
          <MapPin className="size-4" />
          <span>{location.city}, {location.country}</span>
        </div>
        {qiblaError && (
          <div className="mt-2 text-center text-yellow-200 text-sm">
            Data offline - {qiblaError}
          </div>
        )}
      </div>

      <div className="px-6 -mt-4">
        {!supported && (
          <Alert className="mb-6 bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800">
            <AlertDescription>
              Perangkat Anda tidak mendukung sensor orientasi. Fitur kompas tidak dapat digunakan.
            </AlertDescription>
          </Alert>
        )}

        {supported && permission === 'denied' && (
          <Alert className="mb-6 bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800">
            <AlertDescription>
              Izin akses sensor orientasi ditolak. Silakan aktifkan di pengaturan browser Anda.
            </AlertDescription>
          </Alert>
        )}

        {supported && permission === 'prompt' && (
          <Card className="p-6 mb-6">
            <div className="text-center space-y-4">
              <Compass className="size-16 mx-auto text-purple-600 dark:text-purple-400" />
              <div>
                <h3>Izinkan Akses Kompas</h3>
                <p className="text-muted-foreground mt-2">
                  Aplikasi membutuhkan akses sensor orientasi untuk menampilkan arah kiblat
                </p>
              </div>
              <button
                onClick={requestPermission}
                className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                Aktifkan Kompas
              </button>
            </div>
          </Card>
        )}

        {/* Compass */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-6"
        >
          <Card className="p-4 sm:p-8">
            <div className="relative w-full max-w-[20rem] aspect-square mx-auto">
              {/* Compass Rose */}
              <motion.div
                className="absolute inset-0"
                animate={{ rotate: compassRotation }}
                transition={{ type: 'spring', stiffness: 50, damping: 20 }}
              >
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  {/* Outer circle */}
                  <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-muted-foreground opacity-30" />
                  <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.3" className="text-muted-foreground opacity-20" />
                  
                  {/* Cardinal directions */}
                  <text x="50" y="8" textAnchor="middle" className="fill-red-600 dark:fill-red-400" fontSize="8" fontWeight="bold">N</text>
                  <text x="92" y="52" textAnchor="middle" className="fill-current text-muted-foreground" fontSize="6">E</text>
                  <text x="50" y="96" textAnchor="middle" className="fill-current text-muted-foreground" fontSize="6">S</text>
                  <text x="8" y="52" textAnchor="middle" className="fill-current text-muted-foreground" fontSize="6">W</text>
                  
                  {/* Degree markers */}
                  {Array.from({ length: 36 }).map((_, i) => {
                    const angle = i * 10;
                    const isCardinal = angle % 90 === 0;
                    const length = isCardinal ? 8 : 4;
                    const width = isCardinal ? 0.8 : 0.4;
                    const x1 = 50 + 42 * Math.sin((angle * Math.PI) / 180);
                    const y1 = 50 - 42 * Math.cos((angle * Math.PI) / 180);
                    const x2 = 50 + (42 - length) * Math.sin((angle * Math.PI) / 180);
                    const y2 = 50 - (42 - length) * Math.cos((angle * Math.PI) / 180);
                    
                    return (
                      <line
                        key={i}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="currentColor"
                        strokeWidth={width}
                        className="text-muted-foreground opacity-50"
                      />
                    );
                  })}
                </svg>
              </motion.div>

              {/* Qibla Direction Pointer */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center z-10"
                animate={{ rotate: qiblaRotation }}
                transition={{ type: 'spring', stiffness: 50, damping: 20 }}
              >
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <path 
                    d="M 43.75 5 L 56.25 5 L 50 17.5 Z" 
                    className="fill-purple-600 dark:fill-purple-400 opacity-80" 
                  />
                  <circle cx="50" cy="12.5" r="2.5" className="fill-purple-600 dark:fill-purple-400" />
                </svg>
              </motion.div>

              {/* Center decoration */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="size-20 sm:size-24 rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 dark:from-purple-500 dark:to-indigo-500 flex items-center justify-center text-white shadow-xl">
                  <div className="text-center">
                    <Navigation className="size-6 sm:size-8 mx-auto mb-1" />
                    <p className="text-[0.65rem] sm:text-xs">KIBLAT</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 text-center space-y-2">
              <p className="text-muted-foreground">Arah Kiblat dari lokasi Anda</p>
              <h2 className="text-purple-600 dark:text-purple-400">{Math.round(qiblaDirection)}°</h2>
              <p className="text-muted-foreground">Posisikan perangkat hingga tanda panah menunjuk ke atas</p>
              {qiblaError && (
                <p className="text-amber-600 dark:text-amber-400 text-sm">
                  Menggunakan data offline
                </p>
              )}
            </div>
          </Card>
        </motion.div>

        {/* Info */}
        <Card className="p-4 bg-purple-50 dark:bg-purple-950/30 border-purple-200 dark:border-purple-800">
          <div className="flex gap-3">
            <Compass className="size-5 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-purple-900 dark:text-purple-100 mb-2">
                <strong>Cara Penggunaan:</strong>
              </p>
              <ol className="list-decimal list-inside space-y-1 text-purple-900 dark:text-purple-100">
                <li>Letakkan perangkat dalam posisi horizontal (rata)</li>
                <li>Putar badan Anda hingga panah ungu mengarah ke atas</li>
                <li>Arah tersebut adalah arah kiblat</li>
              </ol>
              <p className="text-purple-700 dark:text-purple-300 mt-2 text-sm">
                Koordinat: {location.lat.toFixed(4)}, {location.lon.toFixed(4)}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}