import { Home, BookOpen, Clock, Heart, Menu } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';

export function BottomNav() {
  const location = useLocation();
  
  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: BookOpen, label: 'Qur\'an', path: '/quran' },
    { icon: Clock, label: 'Sholat', path: '/prayer' },
    { icon: Heart, label: 'Doa', path: '/doa' },
    { icon: Menu, label: 'Menu', path: '/menu' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-card border-t border-border z-50">
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className="relative flex flex-col items-center justify-center flex-1 h-full"
            >
              <motion.div
                className="flex flex-col items-center"
                whileTap={{ scale: 0.9 }}
              >
                <div className={`p-2 rounded-lg transition-colors ${
                  isActive 
                    ? 'text-emerald-600 dark:text-emerald-400' 
                    : 'text-muted-foreground'
                }`}>
                  <Icon className="size-5" />
                </div>
                <span className={`mt-0.5 transition-colors ${
                  isActive 
                    ? 'text-emerald-600 dark:text-emerald-400' 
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
    </nav>
  );
}
