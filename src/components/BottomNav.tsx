import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { useHaptic } from '../hooks/useHaptic';
import { useEffect, useState } from 'react';

const navItems = [
  { icon: 'home', label: 'Home', path: '/' },
  { icon: 'menu_book', label: "Al-Qur'an", path: '/quran' },
  { icon: 'prayer_times', label: 'Sholat', path: '/prayer' },
  { icon: 'front_hand', label: 'Doa', path: '/doa' },
  { icon: 'person', label: 'Menu', path: '/menu' },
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
      // Show when scrolling up or near top; hide when scrolling down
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
      className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-primary/10 px-2 pb-6 pt-2 z-50"
    >
      <div className="flex items-center justify-around max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path ||
            (item.path === '/quran' && location.pathname.startsWith('/quran'));

          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={selection}
              className={`flex flex-col items-center gap-1 p-2 min-w-[52px] ${
                isActive ? 'text-primary' : 'text-slate-400 dark:text-slate-500'
              }`}
            >
              <motion.span
                className="material-symbols-outlined"
                style={{
                  fontVariationSettings: isActive
                    ? "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24"
                    : "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24",
                }}
                whileTap={{ scale: 0.9 }}
              >
                {item.icon}
              </motion.span>
              <span
                className={`text-[10px] font-bold ${
                  isActive ? 'text-primary' : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </motion.nav>
  );
}
