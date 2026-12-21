import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Compass, Home, LayoutGrid, User } from 'lucide-react';
import { useHaptic } from '../hooks/useHaptic';
import { useEffect, useState } from 'react';

interface NavTab {
  id: 'home' | 'explore' | 'services' | 'profile';
  label: string;
  path: string;
  icon: typeof Home;
  matches: (pathname: string) => boolean;
}

const navTabs: NavTab[] = [
  {
    id: 'home',
    label: 'Beranda',
    path: '/',
    icon: Home,
    matches: (p) => p === '/',
  },
  {
    id: 'explore',
    label: 'Eksplor',
    path: '/semua-fitur',
    icon: Compass,
    matches: (p) =>
      p === '/semua-fitur' ||
      p.startsWith('/quran') ||
      p.startsWith('/al-quran') ||
      p.startsWith('/doa') ||
      p.startsWith('/dhikr') ||
      p.startsWith('/dzikr-sunnah') ||
      p.startsWith('/hadith') ||
      p.startsWith('/asmaul-husna'),
  },
  {
    id: 'services',
    label: 'Layanan',
    path: '/prayer',
    icon: LayoutGrid,
    matches: (p) =>
      p.startsWith('/prayer') ||
      p.startsWith('/jadwal-sholat') ||
      p.startsWith('/qibla') ||
      p.startsWith('/kiblat') ||
      p.startsWith('/calendar') ||
      p.startsWith('/sholat') ||
      p.startsWith('/niat') ||
      p.startsWith('/mosque-finder'),
  },
  {
    id: 'profile',
    label: 'Profil',
    path: '/menu',
    icon: User,
    matches: (p) =>
      p.startsWith('/menu') ||
      p.startsWith('/bookmarks') ||
      p.startsWith('/khatam') ||
      p.startsWith('/read-history'),
  },
];

export function BottomNav() {
  const location = useLocation();
  const { selection } = useHaptic();
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  // Watch for modal-open class on body
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setModalOpen(document.body.classList.contains('modal-open'));
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY < 10 || currentScrollY < lastScrollY) {
        setVisible(true);
      } else if (currentScrollY > lastScrollY + 4) {
        setVisible(false);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <motion.nav
      animate={{ y: visible && !modalOpen ? 0 : 100, opacity: visible && !modalOpen ? 1 : 0 }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 dark:bg-[#08221B]/95 backdrop-blur-md border-t border-border-light dark:border-white/10 shadow-ns-soft pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      aria-label="Navigasi Utama"
    >
      <div className="grid grid-cols-4 items-center max-w-lg md:max-w-2xl lg:max-w-4xl mx-auto px-2 sm:px-4">
        {navTabs.map((tab) => {
          const isActive = tab.matches(location.pathname);
          const Icon = tab.icon;

          return (
            <Link
              key={tab.id}
              to={tab.path}
              onClick={selection}
              className="relative flex flex-col items-center justify-center pt-2.5 pb-1 group"
            >
              {/* Top active bar indicator */}
              {isActive && (
                <motion.span
                  layoutId="bottomNavIndicator"
                  className="absolute top-0 h-[3px] w-9 rounded-full bg-primary dark:bg-primary-bright"
                  transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                />
              )}

              {/* Icon with soft mint pill */}
              <motion.div
                whileTap={{ scale: 0.9 }}
                className={`flex items-center justify-center w-12 h-7 rounded-full transition-colors ${
                  isActive
                    ? 'bg-primary-soft dark:bg-primary/20 text-primary dark:text-primary-bright'
                    : 'text-[#75857E] dark:text-[#8FB2A4] group-hover:text-[#0F1B17] dark:group-hover:text-white'
                }`}
              >
                <Icon className="w-[19px] h-[19px]" strokeWidth={isActive ? 2.25 : 1.85} />
              </motion.div>

              <span
                className={`mt-1 text-[10.5px] leading-none transition-colors ${
                  isActive
                    ? 'font-bold text-primary dark:text-primary-bright'
                    : 'font-medium text-[#75857E] dark:text-[#8FB2A4]'
                }`}
              >
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </motion.nav>
  );
}
