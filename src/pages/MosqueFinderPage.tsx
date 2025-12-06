import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { MapPin, Navigation, Loader2, AlertCircle } from 'lucide-react';
import { getNearbyMosques, type Mosque } from '../lib/mosque-service';
import { toast } from 'sonner';

export function MosqueFinderPage() {
  const [mosques, setMosques] = useState<Mosque[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [location, setLocation] = useState<{ lat: number; lon: number } | null>(null);

  const handleGetLocation = () => {
    setLoading(true);
    setError(null);

    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setLocation({ lat: latitude, lon: longitude });
        
        try {
          const data = await getNearbyMosques(latitude, longitude);
          setMosques(data);
          if (data.length === 0) {
            toast.info('Tidak ditemukan masjid dalam radius 5km');
          }
        } catch (err) {
          setError('Gagal memuat data masjid');
          console.error(err);
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        setError('Gagal mendapatkan lokasi. Pastikan GPS aktif.');
        setLoading(false);
        console.error(err);
      }
    );
  };

  const openGoogleMaps = (lat: number, lon: number) => {
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white dark:from-emerald-950/20 dark:to-background pb-20">
      {/* Header */}
      <div className="bg-emerald-600 text-white p-6 pt-12 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-3 mb-2">
          <MapPin className="size-8" />
          <h1 className="text-2xl font-bold">Masjid Terdekat</h1>
        </div>
        <p className="opacity-90">Temukan masjid di sekitar Anda untuk sholat berjamaah.</p>
      </div>

      <div className="p-6">
        {/* Location Permission / Action */}
        {!location && !loading && (
          <Card className="p-8 text-center flex flex-col items-center justify-center min-h-[300px]">
            <div className="bg-emerald-100 dark:bg-emerald-900/30 p-4 rounded-full mb-4">
              <MapPin className="size-12 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h3 className="text-xl font-bold mb-2">Aktifkan Lokasi</h3>
            <p className="text-muted-foreground mb-6 max-w-xs mx-auto">
              Izinkan akses lokasi untuk menemukan masjid terdekat di sekitar Anda.
            </p>
            <Button onClick={handleGetLocation} size="lg" className="bg-emerald-600 hover:bg-emerald-700">
              Cari Masjid Sekarang
            </Button>
            {error && (
              <div className="mt-4 flex items-center gap-2 text-red-500 bg-red-50 dark:bg-red-950/30 px-4 py-2 rounded-lg">
                <AlertCircle className="size-4" />
                <span className="text-sm">{error}</span>
              </div>
            )}
          </Card>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center min-h-[300px]">
            <Loader2 className="size-10 animate-spin text-emerald-600 mb-4" />
            <p className="text-muted-foreground">Mencari masjid terdekat...</p>
          </div>
        )}

        {/* Mosques List */}
        {location && !loading && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-lg">Hasil Pencarian</h3>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => window.open(`https://www.google.com/maps/search/masjid+terdekat/@${location.lat},${location.lon},15z`, '_blank')}
                  className="text-blue-600 border-blue-200 hover:bg-blue-50 dark:border-blue-800 dark:hover:bg-blue-900/20"
                >
                  Buka Google Maps
                </Button>
                <Button variant="outline" size="sm" onClick={handleGetLocation}>
                  Refresh
                </Button>
              </div>
            </div>

            {mosques.length === 0 ? (
              <Card className="p-8 text-center">
                <p className="text-muted-foreground">Tidak ada masjid ditemukan dalam radius 5km.</p>
                <Button variant="link" onClick={handleGetLocation} className="mt-2">
                  Coba lagi
                </Button>
              </Card>
            ) : (
              <div className="grid gap-4">
                {mosques.map((mosque, index) => (
                  <motion.div
                    key={mosque.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="p-4 flex items-center justify-between hover:shadow-md transition-shadow">
                      <div className="flex-1">
                        <h4 className="font-bold text-lg mb-1">{mosque.name}</h4>
                        {mosque.address && (
                          <p className="text-sm text-muted-foreground mb-2 line-clamp-1">{mosque.address}</p>
                        )}
                        <div className="flex items-center gap-2">
                          <span className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-xs px-2 py-1 rounded-full font-medium">
                            {mosque.distance} km
                          </span>
                        </div>
                      </div>
                      <Button
                        size="icon"
                        className="bg-blue-600 hover:bg-blue-700 ml-4 shrink-0"
                        onClick={() => openGoogleMaps(mosque.lat, mosque.lon)}
                      >
                        <Navigation className="size-5" />
                      </Button>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
