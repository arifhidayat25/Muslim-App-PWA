import { Home, BookOpen, Clock, Heart, Menu } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { useAutoHide } from '@/hooks/useScrollDetection';
import { useHaptic } from '@/hooks/useHaptic';

export function BottomNav() {
  const location = useLocation();
  const isHidden = useAutoHide(100);
  const { selection } = useHaptic();
  
  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: BookOpen, label: 'Qur\'an', path: '/quran' },
    { icon: Clock, label: 'Sholat', path: '/prayer' },
    { icon: Heart, label: 'Doa', path: '/doa' },
    { icon: Menu, label: 'Menu', path: '/menu' },
  ];

  const handleNavClick = () => {
    selection(); // Haptic feedback on navigation
  };

  return (
    <motion.nav
      className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-card/95 backdrop-blur-md border-t border-border z-50 shadow-lg"
      initial={{ y: 0 }}
      animate={{ y: isHidden ? 100 : 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={handleNavClick}
              className="relative flex flex-col items-center justify-center flex-1 h-full"
            >
              <motion.div
                className="flex flex-col items-center"
                whileTap={{ scale: 0.9 }}
                whileHover={{ scale: 1.05 }}
              >
                <motion.div
                  className={`p-2 rounded-lg transition-colors ${
                    isActive 
                      ? 'text-emerald-600 dark:text-emerald-400' 
                      : 'text-muted-foreground'
                  }`}
                  animate={isActive ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  <Icon className="size-5" />
                </motion.div>
                <span className={`mt-0.5 transition-colors ${
                  isActive 
                    ? 'text-emerald-600 dark:text-emerald-400 font-medium' 
                    : 'text-muted-foreground'
                }`} style={{ fontSize: '0.65rem' }}>
                  {item.label}
                </span>
              </motion.div>
              
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-emerald-600 dark:bg-emerald-400 rounded-b-full"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
      </div>
    </motion.nav>
  );
}
