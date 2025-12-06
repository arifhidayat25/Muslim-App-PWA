import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { KhatamTarget } from './khatam-calculator';
import { getTotalAyahsRead } from './khatam-calculator';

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

interface ReadSession {
  id: string;
  date: string; // ISO date
  surahNumber: number;
  surahName: string;
  ayahsRead: number[];
  totalAyahs: number;
  duration: number; // seconds
  startTime: string;
  endTime: string;
}

interface CustomDzikr {
  id: string;
  title: string;
  arabic?: string;
  latin?: string;
  translation?: string;
  targetCount: number;
  createdAt: string;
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
  
  // Custom Dzikr
  customDzikrs: CustomDzikr[];
  
  // Khatam Target
  khatamTarget: KhatamTarget | null;
  
  // Read History
  readSessions: ReadSession[];
  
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
  
  // Custom Dzikr Actions
  addCustomDzikr: (dzikr: CustomDzikr) => void;
  removeCustomDzikr: (id: string) => void;
  editCustomDzikr: (id: string, updates: Partial<CustomDzikr>) => void;
  
  // Khatam Actions
  setKhatamTarget: (target: KhatamTarget) => void;
  updateKhatamProgress: (surahNumber: number, ayahNumber: number) => void;
  completeKhatam: () => void;
  
  // Read History Actions
  addReadSession: (session: ReadSession) => void;
  getReadStats: () => {
    totalSessions: number;
    totalAyahs: number;
    totalDuration: number;
    currentStreak: number;
  };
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
      
      // Custom Dzikr
      customDzikrs: [],
      
      // Khatam Target
      khatamTarget: null,
      
      // Read History
      readSessions: [],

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
      },
      
      // Custom Dzikr Actions
      addCustomDzikr: (dzikr) => set((state) => ({
        customDzikrs: [dzikr, ...state.customDzikrs]
      })),
      
      removeCustomDzikr: (id) => set((state) => ({
        customDzikrs: state.customDzikrs.filter(d => d.id !== id)
      })),
      
      editCustomDzikr: (id, updates) => set((state) => ({
        customDzikrs: state.customDzikrs.map(d => 
          d.id === id ? { ...d, ...updates } : d
        )
      })),
      
      // Khatam Actions
      setKhatamTarget: (target) => set({ khatamTarget: target }),
      
      updateKhatamProgress: (surahNumber, ayahNumber) => set((state) => {
        if (!state.khatamTarget) return state;
        
        const completedAyahs = getTotalAyahsRead(surahNumber, ayahNumber);
        
        return {
          khatamTarget: {
            ...state.khatamTarget,
            completedAyahs,
            currentSurah: surahNumber,
            currentAyah: ayahNumber,
            updatedAt: new Date().toISOString()
          }
        };
      }),
      
      completeKhatam: () => set((state) => {
        if (!state.khatamTarget) return state;
        
        return {
          khatamTarget: {
            ...state.khatamTarget,
            completedAyahs: 6236,
            isActive: false,
            updatedAt: new Date().toISOString()
          }
        };
      }),
      
      // Read History Actions
      addReadSession: (session) => set((state) => ({
        readSessions: [...state.readSessions, session]
      })),
      
      getReadStats: () => {
        const sessions = get().readSessions;
        
        const totalSessions = sessions.length;
        const totalAyahs = sessions.reduce((sum, s) => sum + s.totalAyahs, 0);
        const totalDuration = sessions.reduce((sum, s) => sum + s.duration, 0);
        
        // Calculate streak
        const sortedSessions = [...sessions].sort((a, b) => 
          new Date(b.date).getTime() - new Date(a.date).getTime()
        );
        
        let currentStreak = 0;
        const today = new Date().toISOString().split('T')[0];
        let checkDate = new Date(today);
        
        for (const session of sortedSessions) {
          const sessionDate = session.date.split('T')[0];
          const expectedDate = checkDate.toISOString().split('T')[0];
          
          if (sessionDate === expectedDate) {
            currentStreak++;
            checkDate.setDate(checkDate.getDate() - 1);
          } else {
            break;
          }
        }
        
        return {
          totalSessions,
          totalAyahs,
          totalDuration,
          currentStreak
        };
      }
    }),
    {
      name: 'muslim-lifestyle-storage',
    }
  )
);