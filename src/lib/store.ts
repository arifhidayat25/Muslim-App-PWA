import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  name: string;
  avatar?: string;
}

interface Bookmark {
  id: string;
  type: 'surah' | 'doa' | 'ayah';
  surahNumber?: number;
  ayahNumber?: number;
  title: string;
  date: string;
}

interface DhikrCount {
  date: string;
  counts: { [key: string]: number };
  totalToday: number;
}

interface Location {
  city: string;
  country: string;
  lat: number;
  lon: number;
}

interface AppState {
  user: User;
  theme: 'light' | 'dark' | 'auto';
  language: 'id' | 'en' | 'ar';
  location: Location;
  bookmarks: Bookmark[];
  dhikrHistory: DhikrCount[];
  lastReadSurah: number;
  notificationsEnabled: boolean;
  
  // Actions
  setUser: (user: User) => void;
  setTheme: (theme: 'light' | 'dark' | 'auto') => void;
  setLanguage: (language: 'id' | 'en' | 'ar') => void;
  setLocation: (location: Location) => void;
  addBookmark: (bookmark: Bookmark) => void;
  removeBookmark: (id: string) => void;
  updateDhikrCount: (dhikrName: string, count: number) => void;
  setLastReadSurah: (surahNumber: number) => void;
  setNotificationsEnabled: (enabled: boolean) => void;
  resetDailyDhikr: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      user: { name: 'Muslim' },
      theme: 'auto',
      language: 'id',
      location: { 
        city: 'Jakarta', 
        country: 'Indonesia',
        lat: -6.2088,
        lon: 106.8456
      },
      bookmarks: [],
      dhikrHistory: [],
      lastReadSurah: 1,
      notificationsEnabled: true,

      setUser: (user) => set({ user }),
      setTheme: (theme) => set({ theme }),
      setLanguage: (language) => set({ language }),
      setLocation: (location) => set({ location }),
      
      addBookmark: (bookmark) => set((state) => ({
        bookmarks: [...state.bookmarks, bookmark]
      })),
      
      removeBookmark: (id) => set((state) => ({
        bookmarks: state.bookmarks.filter(b => b.id !== id)
      })),
      
      updateDhikrCount: (dhikrName, count) => {
        const today = new Date().toISOString().split('T')[0];
        set((state) => {
          const existingIndex = state.dhikrHistory.findIndex(h => h.date === today);
          
          if (existingIndex >= 0) {
            const updated = [...state.dhikrHistory];
            updated[existingIndex].counts[dhikrName] = count;
            updated[existingIndex].totalToday = Object.values(updated[existingIndex].counts).reduce((a, b) => a + b, 0);
            return { dhikrHistory: updated };
          } else {
            return {
              dhikrHistory: [...state.dhikrHistory, {
                date: today,
                counts: { [dhikrName]: count },
                totalToday: count
              }]
            };
          }
        });
      },
      
      setLastReadSurah: (surahNumber) => set({ lastReadSurah: surahNumber }),
      setNotificationsEnabled: (enabled) => set({ notificationsEnabled: enabled }),
      
      resetDailyDhikr: () => {
        const today = new Date().toISOString().split('T')[0];
        set((state) => ({
          dhikrHistory: state.dhikrHistory.filter(h => h.date !== today)
        }));
      }
    }),
    {
      name: 'muslim-lifestyle-storage',
    }
  )
);