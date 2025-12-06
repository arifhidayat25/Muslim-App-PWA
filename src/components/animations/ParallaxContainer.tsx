import { motion } from 'motion/react';
import { ReactNode, useRef } from 'react';
import { useParallax } from '@/hooks/useParallax';

interface ParallaxContainerProps {
  children: ReactNode;
  speed?: number;
  direction?: 'up' | 'down';
  className?: string;
}

/**
 * Container with parallax scroll effect
 */
export function ParallaxContainer({ 
  children, 
  speed = 0.5, 
  direction = 'up',
  className = '' 
}: ParallaxContainerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const offset = useParallax(ref, { speed, direction });

  return (
    <motion.div
      ref={ref}
      style={{ y: offset }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Parallax background layer
 */
export function ParallaxBackground({ 
  children, 
  speed = 0.3,
  className = '' 
}: { children: ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const offset = useParallax(ref, { speed, direction: 'down' });

  return (
    <motion.div
      ref={ref}
      style={{ y: offset }}
      className={`absolute inset-0 -z-10 ${className}`}
    >
      {children}
    </motion.div>
  );
}
