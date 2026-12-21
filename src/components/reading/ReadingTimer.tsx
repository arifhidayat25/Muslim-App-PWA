import { useState, useEffect, useRef } from 'react';
import { Button } from '../ui/button';
import { Play, Pause, Square, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ReadingTimerProps {
  surahNumber: number;
  surahName: string;
  onSessionEnd?: (duration: number) => void;
}

export function ReadingTimer({ surahNumber, surahName, onSessionEnd }: ReadingTimerProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [duration, setDuration] = useState(0); // in seconds
  const [startTime, setStartTime] = useState<Date | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setDuration((prev) => prev + 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  const handleStart = () => {
    setIsRunning(true);
    setStartTime(new Date());
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleStop = () => {
    setIsRunning(false);
    if (onSessionEnd && duration > 0) {
      onSessionEnd(duration);
    }
    setDuration(0);
    setStartTime(null);
  };

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-full bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
              <Clock className="size-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Waktu Baca</p>
              <p className="text-2xl font-mono font-bold text-blue-900 dark:text-blue-100">
                {formatTime(duration)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!isRunning && duration === 0 && (
              <Button
                onClick={handleStart}
                size="sm"
                className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
              >
                <Play className="size-4 mr-2" />
                Mulai
              </Button>
            )}

            {isRunning && (
              <Button
                onClick={handlePause}
                size="sm"
                variant="outline"
                className="border-blue-600 text-blue-600 hover:bg-blue-50 dark:border-blue-400 dark:text-blue-400"
              >
                <Pause className="size-4 mr-2" />
                Pause
              </Button>
            )}

            {!isRunning && duration > 0 && (
              <Button
                onClick={handleStart}
                size="sm"
                className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
              >
                <Play className="size-4 mr-2" />
                Lanjut
              </Button>
            )}

            {duration > 0 && (
              <Button
                onClick={handleStop}
                size="sm"
                variant="destructive"
              >
                <Square className="size-4 mr-2" />
                Selesai
              </Button>
            )}
          </div>
        </div>

        {isRunning && (
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            className="mt-3 h-1 bg-blue-600 dark:bg-blue-400 rounded-full"
            transition={{ duration: 1, repeat: Infinity }}
          />
        )}
      </motion.div>
    </AnimatePresence>
  );
}
