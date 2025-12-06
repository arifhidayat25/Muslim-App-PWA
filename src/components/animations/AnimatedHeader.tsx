import { motion, useScroll, useTransform } from 'motion/react';
import { ReactNode, useRef } from 'react';

interface AnimatedHeaderProps {
  children: ReactNode;
  className?: string;
  parallaxSpeed?: number;
}

/**
 * Animated header with parallax effect
 * Moves slower than scroll for depth effect
 */
export function AnimatedHeader({ 
  children, 
  className = '',
  parallaxSpeed = 0.5 
}: AnimatedHeaderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  
  const y = useTransform(scrollY, [0, 300], [0, 300 * parallaxSpeed]);
  const opacity = useTransform(scrollY, [0, 200], [1, 0]);
  const scale = useTransform(scrollY, [0, 200], [1, 0.95]);

  return (
    <motion.div
      ref={ref}
      style={{ y, opacity, scale }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Sticky header that shrinks on scroll
 */
export function StickyHeader({ children, className = '' }: { children: ReactNode; className?: string }) {
  const { scrollY } = useScroll();
  const height = useTransform(scrollY, [0, 100], ['auto', '60px']);
  const padding = useTransform(scrollY, [0, 100], ['2rem', '1rem']);

  return (
    <motion.div
      style={{ height, padding }}
      className={`sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b transition-all ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Header with reveal animation on scroll up
 */
export function RevealHeader({ children, className = '' }: { children: ReactNode; className?: string }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, (value) => {
    return value > 100 ? -100 : 0;
  });

  return (
    <motion.div
      style={{ y }}
      className={`sticky top-0 z-40 ${className}`}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}
