import { motion } from 'motion/react';
import { dhikrList } from '../lib/mock-data';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Plus, RotateCcw, Target } from 'lucide-react';
import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Progress } from '../components/ui/progress';

export function DhikrPage() {
  const [tasbihCount, setTasbihCount] = useState(0);
  const [tasbihTarget, setTasbihTarget] = useState(100);
  const [dhikrCounts, setDhikrCounts] = useState<{ [key: string]: number }>({});

  const handleTasbihClick = () => {
    setTasbihCount(prev => {
      const newCount = prev + 1;
      // Vibrate on mobile
      if (navigator.vibrate) {
        navigator.vibrate(50);
      }
      return newCount;
    });
  };

  const handleDhikrIncrement = (id: string) => {
    setDhikrCounts(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + 1
    }));
  };

  const resetTasbih = () => {
    setTasbihCount(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white dark:from-amber-950/20 dark:to-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-600 to-orange-600 dark:from-amber-700 dark:to-orange-700 text-white px-6 pt-12 pb-8">
        <h1 className="mb-2">Dzikir & Tasbih</h1>
        <p className="opacity-90">Mengingat Allah setiap saat</p>
      </div>

      <div className="px-6 -mt-4">
        <Tabs defaultValue="tasbih" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="tasbih">Tasbih Digital</TabsTrigger>
            <TabsTrigger value="dhikr">Dzikir Harian</TabsTrigger>
          </TabsList>

          {/* Tasbih Digital */}
          <TabsContent value="tasbih" className="space-y-6">
            <Card className="p-8">
              <div className="text-center space-y-6">
                <div>
                  <p className="text-muted-foreground mb-2">Target Dzikir</p>
                  <div className="flex items-center justify-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setTasbihTarget(Math.max(10, tasbihTarget - 10))}
                    >
                      -
                    </Button>
                    <span className="min-w-16 text-center">{tasbihTarget}x</span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setTasbihTarget(tasbihTarget + 10)}
                    >
                      +
                    </Button>
                  </div>
                </div>

                <motion.div
                  className="relative size-64 mx-auto"
                  whileTap={{ scale: 0.95 }}
                >
                  <svg className="absolute inset-0 -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4"
                      className="text-muted opacity-20"
                    />
                    <motion.circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4"
                      className="text-amber-600 dark:text-amber-400"
                      strokeDasharray={`${2 * Math.PI * 45}`}
                      strokeDashoffset={`${2 * Math.PI * 45 * (1 - (tasbihCount % tasbihTarget) / tasbihTarget)}`}
                      strokeLinecap="round"
                      initial={false}
                      animate={{ strokeDashoffset: `${2 * Math.PI * 45 * (1 - (tasbihCount % tasbihTarget) / tasbihTarget)}` }}
                      transition={{ duration: 0.3 }}
                    />
                  </svg>
                  
                  <button
                    onClick={handleTasbihClick}
                    className="absolute inset-0 m-auto size-56 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 dark:from-amber-600 dark:to-orange-600 text-white shadow-xl hover:shadow-2xl transition-shadow flex flex-col items-center justify-center"
                  >
                    <motion.div
                      key={tasbihCount}
                      initial={{ scale: 1.2, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-center"
                    >
                      <p className="opacity-90 mb-2">Hitungan</p>
                      <p style={{ fontSize: '3rem', lineHeight: 1 }}>{tasbihCount}</p>
                      <p className="opacity-90 mt-2">dari {tasbihTarget}</p>
                    </motion.div>
                  </button>
                </motion.div>

                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={resetTasbih}
                  >
                    <RotateCcw className="size-4 mr-2" />
                    Reset
                  </Button>
                  <Button
                    className="flex-1 bg-amber-600 hover:bg-amber-700"
                    onClick={handleTasbihClick}
                  >
                    <Plus className="size-4 mr-2" />
                    Tambah
                  </Button>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Dzikir Harian */}
          <TabsContent value="dhikr" className="space-y-4">
            {dhikrList.map((dhikr, index) => {
              const count = dhikrCounts[dhikr.id] || 0;
              const progress = (count / dhikr.recommended) * 100;
              
              return (
                <motion.div
                  key={dhikr.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="p-5">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="text-amber-800 dark:text-amber-200 mb-2" style={{ fontSize: '1.5rem' }}>
                            {dhikr.arabic}
                          </p>
                          <p className="text-muted-foreground italic mb-1">{dhikr.latin}</p>
                          <p className="text-foreground mb-2">{dhikr.translation}</p>
                          <div className="flex items-center gap-2">
                            <Target className="size-4 text-muted-foreground" />
                            <span className="text-muted-foreground">
                              {dhikr.recommended}x • {dhikr.time}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="text-amber-600 dark:text-amber-400">
                            {count} / {dhikr.recommended}
                          </span>
                        </div>
                        <Progress value={Math.min(progress, 100)} className="h-2" />
                      </div>

                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setDhikrCounts(prev => ({ ...prev, [dhikr.id]: 0 }))}
                        >
                          <RotateCcw className="size-4 mr-2" />
                          Reset
                        </Button>
                        <Button
                          size="sm"
                          className="flex-1 bg-amber-600 hover:bg-amber-700"
                          onClick={() => handleDhikrIncrement(dhikr.id)}
                        >
                          <Plus className="size-4 mr-2" />
                          Tambah ({count})
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
