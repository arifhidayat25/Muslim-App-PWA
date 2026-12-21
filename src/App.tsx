import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { BottomNav } from './components/BottomNav';
import { Dashboard } from './pages/Dashboard';
import { QuranPage } from './pages/QuranPage';
import { QuranDetailPage } from './pages/QuranDetailPage';
import { DoaPage } from './pages/DoaPage';
import { DhikrPage } from './pages/DhikrPage';
import { PrayerPage } from './pages/PrayerPage';
import { QiblaPage } from './pages/QiblaPage';
import { CalendarPage } from './pages/CalendarPage';
import { NiatPage } from './pages/NiatPage';
import { AsmaulHusnaPage } from './pages/AsmaulHusnaPage';
import { MenuPage } from './pages/MenuPage';
import { BookmarksPage } from './pages/BookmarksPage';
import { KhatamProgressPage } from './pages/KhatamProgressPage';
import { ReadHistoryPage } from './pages/ReadHistoryPage';
import { DailyHadithPage } from './pages/DailyHadithPage';
import { HadithListPage } from './pages/HadithListPage';
import { DailyDzikrPage } from './pages/DailyDzikrPage';
import { MosqueFinderPage } from './pages/MosqueFinderPage';
import { PanduanSholatPage } from './pages/PanduanSholatPage';
import { AllFeaturesPage } from './pages/AllFeaturesPage';
import { Toaster } from './components/ui/sonner';
import { useEffect } from 'react';
import { useStore } from './lib/store';
import { InstallPrompt } from './components/InstallPrompt';
import { OfflineIndicator } from './components/OfflineIndicator';

export default function App() {
  const theme = useStore((state) => state.theme);

  useEffect(() => {
    // Apply theme on mount
    const isDark = theme === 'dark' || (theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // Listen for system theme changes if auto
    if (theme === 'auto') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handler = (e: MediaQueryListEvent) => {
        if (e.matches) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      };
      mediaQuery.addEventListener('change', handler);
      return () => mediaQuery.removeEventListener('change', handler);
    }
  }, [theme]);

  return (
    <BrowserRouter>
      <div className="min-h-screen overflow-x-clip bg-background-light dark:bg-background-dark text-[#0F1B17] dark:text-[#F0F5F2] font-sans">
        <OfflineIndicator />
        
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/quran" element={<QuranPage />} />
          <Route path="/al-quran" element={<QuranPage />} />
          <Route path="/quran/:id" element={<QuranDetailPage />} />
          <Route path="/doa" element={<DoaPage />} />
          <Route path="/dhikr" element={<DhikrPage />} />
          <Route path="/prayer" element={<PrayerPage />} />
          <Route path="/jadwal-sholat" element={<PrayerPage />} />
          <Route path="/qibla" element={<QiblaPage />} />
          <Route path="/kiblat" element={<QiblaPage />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/niat" element={<NiatPage />} />
          <Route path="/asmaul-husna" element={<AsmaulHusnaPage />} />
          <Route path="/bookmarks" element={<BookmarksPage />} />
          <Route path="/khatam" element={<KhatamProgressPage />} />
          <Route path="/read-history" element={<ReadHistoryPage />} />
          <Route path="/hadith" element={<DailyHadithPage />} />
          <Route path="/hadith/:bookId" element={<HadithListPage />} />
          <Route path="/dzikr-sunnah" element={<DailyDzikrPage />} />
          <Route path="/mosque-finder" element={<MosqueFinderPage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/sholat" element={<PanduanSholatPage />} />
          <Route path="/semua-fitur" element={<AllFeaturesPage />} />
        </Routes>
        
        <BottomNav />
        <Toaster />
        <InstallPrompt />
      </div>
    </BrowserRouter>
  );
}