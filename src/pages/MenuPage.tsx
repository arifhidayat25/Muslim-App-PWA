import { motion } from 'motion/react';
import { Card } from '../components/ui/card';
import { 
  User, Moon, Globe, Bell, MapPin, Info, 
  BookOpen, Heart, Sparkles, BarChart3, Check, Search, Locate, Loader2
} from 'lucide-react';
import { useStore } from '../lib/store';
import { indonesiaCities } from '../lib/mock-data';
import { Switch } from '../components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { ScrollArea } from '../components/ui/scroll-area';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export function MenuPage() {
  const { 
    user, theme, setTheme, notificationsEnabled, setNotificationsEnabled, location, setLocation,
    readSessions, bookmarks, dhikrHistory 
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
    if (checked) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleCitySelect = (city: typeof indonesiaCities[0]) => {
    setLocation({
      city: city.name,
      country: 'Indonesia',
      lat: city.lat,
      lon: city.lon
    });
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
          
          // Find nearest city based on coordinates
          let nearestCity = indonesiaCities[0];
          let minDistance = Infinity;
          
          indonesiaCities.forEach((city) => {
            const distance = Math.sqrt(
              Math.pow(city.lat - latitude, 2) + Math.pow(city.lon - longitude, 2)
            );
            if (distance < minDistance) {
              minDistance = distance;
              nearestCity = city;
            }
          });
          
          handleCitySelect(nearestCity);
          setIsDetecting(false);
        },
        (error) => {
          console.error('Error detecting location:', error);
          // Fallback to Jakarta if geolocation fails
          const jakarta = indonesiaCities.find(city => city.name === 'Jakarta') || indonesiaCities[0];
          handleCitySelect(jakarta);
          setIsDetecting(false);
        }
      );
    } else {
      // Geolocation not supported, use Jakarta as default
      const jakarta = indonesiaCities.find(city => city.name === 'Jakarta') || indonesiaCities[0];
      handleCitySelect(jakarta);
      setIsDetecting(false);
    }
  };

  // Filter cities based on search query
  const filteredCities = indonesiaCities.filter((city) =>
    city.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    city.province.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Calculate dynamic stats with safety checks
  const uniqueSurahsRead = new Set((readSessions || []).map(s => s.surahNumber)).size;
  const favoriteDoas = (bookmarks || []).filter(b => b.type === 'doa').length;
  const totalDzikir = (dhikrHistory || []).reduce((acc, curr) => acc + curr.totalToday, 0);

  const stats = [
    { icon: BookOpen, label: 'Surah Dibaca', value: uniqueSurahsRead.toString(), color: 'text-emerald-600 dark:text-emerald-400' },
    { icon: Heart, label: 'Doa Favorit', value: favoriteDoas.toString(), color: 'text-rose-600 dark:text-rose-400' },
    { icon: Sparkles, label: 'Total Dzikir', value: totalDzikir.toLocaleString('id-ID'), color: 'text-amber-600 dark:text-amber-400' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950/20 dark:to-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-800 dark:to-gray-900 text-white px-6 pt-12 pb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="size-16 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
            <User className="size-8" />
          </div>
          <div>
            <h2>{user.name}</h2>
            <p className="opacity-90">Pengguna Muslim Lifestyle</p>
          </div>
        </div>
      </div>

      <div className="px-6 -mt-4">
        {/* Stats */}
        <Card className="p-5 mb-6 shadow-lg">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="size-5 text-muted-foreground" />
            <h3>Statistik Ibadah</h3>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <Icon className={`size-6 mx-auto mb-2 ${stat.color}`} />
                  <p className={stat.color}>{stat.value}</p>
                  <p className="text-muted-foreground mt-1" style={{ fontSize: '0.75rem' }}>
                    {stat.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </Card>

        {/* Settings */}
        <div className="space-y-3 mb-6">
          <h3 className="px-1">Pengaturan</h3>

          <Card className="divide-y">
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                  <Moon className="size-5 text-gray-600 dark:text-gray-400" />
                </div>
                <div>
                  <p>Mode Gelap</p>
                  <p className="text-muted-foreground" style={{ fontSize: '0.875rem' }}>
                    Tampilan lebih nyaman di malam hari
                  </p>
                </div>
              </div>
              <Switch
                checked={darkMode}
                onCheckedChange={toggleDarkMode}
              />
            </div>

            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-full bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
                  <Bell className="size-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p>Notifikasi</p>
                  <p className="text-muted-foreground" style={{ fontSize: '0.875rem' }}>
                    Pengingat adzan dan dzikir
                  </p>
                </div>
              </div>
              <Switch
                checked={notificationsEnabled}
                onCheckedChange={setNotificationsEnabled}
              />
            </div>

            <Dialog open={isLocationOpen} onOpenChange={setIsLocationOpen}>
              <DialogTrigger asChild>
                <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-full bg-purple-100 dark:bg-purple-950 flex items-center justify-center">
                      <MapPin className="size-5 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div>
                      <p>Lokasi</p>
                      <p className="text-muted-foreground" style={{ fontSize: '0.875rem' }}>
                        {location.city}, {location.country}
                      </p>
                    </div>
                  </div>
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Pilih Lokasi</DialogTitle>
                </DialogHeader>
                
                {/* Search and Detect Location */}
                <div className="space-y-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input
                      placeholder="Cari kota atau provinsi..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                  
                  <Button 
                    onClick={handleDetectLocation}
                    disabled={isDetecting}
                    className="w-full bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600"
                  >
                    {isDetecting ? (
                      <>
                        <Loader2 className="size-4 mr-2 animate-spin" />
                        Mendeteksi Lokasi...
                      </>
                    ) : (
                      <>
                        <Locate className="size-4 mr-2" />
                        Gunakan Lokasi Saat Ini
                      </>
                    )}
                  </Button>
                </div>

                <ScrollArea className="h-[320px] pr-4">
                  <div className="space-y-2">
                    {filteredCities.length > 0 ? (
                      filteredCities.map((city) => (
                        <button
                          key={city.id}
                          onClick={() => handleCitySelect(city)}
                          className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                            selectedCity === city.name
                              ? 'bg-purple-100 dark:bg-purple-900/30 border-2 border-purple-600'
                              : 'bg-muted hover:bg-muted/80'
                          }`}
                        >
                          <div className="text-left">
                            <p className="font-medium">{city.name}</p>
                            <p className="text-muted-foreground">{city.province}</p>
                          </div>
                          {selectedCity === city.name && (
                            <Check className="size-5 text-purple-600" />
                          )}
                        </button>
                      ))
                    ) : (
                      <div className="text-center py-8 text-muted-foreground">
                        <Search className="size-12 mx-auto mb-2 opacity-50" />
                        <p>Kota tidak ditemukan</p>
                        <p className="mt-1" style={{ fontSize: '0.875rem' }}>Coba kata kunci lain</p>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </DialogContent>
            </Dialog>

            <Link to="/bookmarks">
              <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center">
                    <BookOpen className="size-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <p>Bookmark</p>
                    <p className="text-muted-foreground" style={{ fontSize: '0.875rem' }}>
                      Ayat & doa favorit
                    </p>
                  </div>
                </div>
              </div>
            </Link>

            <Link to="/settings/language">
              <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-teal-100 dark:bg-teal-950 flex items-center justify-center">
                    <Globe className="size-5 text-teal-600 dark:text-teal-400" />
                  </div>
                  <div>
                    <p>Bahasa</p>
                    <p className="text-muted-foreground" style={{ fontSize: '0.875rem' }}>
                      Indonesia
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          </Card>
        </div>

        {/* About */}
        <Card className="p-4 mb-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="size-10 rounded-full bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center">
              <Info className="size-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <p>Tentang Aplikasi</p>
              <p className="text-muted-foreground" style={{ fontSize: '0.875rem' }}>
                Muslim Lifestyle v2.0.1
              </p>
            </div>
          </div>
          <p className="text-muted-foreground" style={{ fontSize: '0.875rem' }}>
            Progressive Web App untuk membantu aktivitas ibadah harian umat Muslim
          </p>
        </Card>

        {/* Quote */}
        <Card className="p-6 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 border-emerald-200 dark:border-emerald-800">
          <p className="text-center text-muted-foreground italic mb-2">
            "Barangsiapa yang menunjuki kepada kebaikan, maka ia akan mendapatkan pahala seperti orang yang mengerjakannya."
          </p>
          <p className="text-center text-emerald-600 dark:text-emerald-400">
            (HR. Muslim)
          </p>
        </Card>
      </div>
    </div>
  );
}