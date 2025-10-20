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
import { Toaster } from './components/ui/sonner';
import { useEffect } from 'react';
import { useStore } from './lib/store';
import ReloadPrompt from './components/ReloadPrompt'; // <-- 1. IMPORT KOMPONEN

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
      <div className="min-h-screen bg-background">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/quran" element={<QuranPage />} />
          <Route path="/quran/:id" element={<QuranDetailPage />} />
          <Route path="/doa" element={<DoaPage />} />
          <Route path="/dhikr" element={<DhikrPage />} />
          <Route path="/prayer" element={<PrayerPage />} />
          <Route path="/qibla" element={<QiblaPage />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/niat" element={<NiatPage />} />
          <Route path="/asmaul-husna" element={<AsmaulHusnaPage />} />
          <Route path="/menu" element={<MenuPage />} />
        </Routes>
        
        <BottomNav />
        <Toaster />
        <ReloadPrompt /> {/* <-- 2. TAMBAHKAN KOMPONEN DI SINI */}
      </div>
    </BrowserRouter>
  );
}