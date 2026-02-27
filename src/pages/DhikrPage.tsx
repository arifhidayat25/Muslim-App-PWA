import { motion } from 'motion/react';
import { dhikrList } from '../lib/mock-data';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function DhikrPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<'tasbih' | 'dhikr'>('tasbih');
  const [tasbihCount, setTasbihCount] = useState(0);
  const [tasbihTarget, setTasbihTarget] = useState(100);
  const [dhikrCounts, setDhikrCounts] = useState<{ [key: string]: number }>({});

  const handleTasbih = () => {
    if (navigator.vibrate) navigator.vibrate(50);
    setTasbihCount((c) => c + 1);
  };
  const resetTasbih = () => setTasbihCount(0);

  const completed = Math.floor(tasbihCount / tasbihTarget);
  const progress = (tasbihCount % tasbihTarget) / tasbihTarget;
  const circumference = 2 * Math.PI * 45;

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col pb-24 font-display">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md px-4 py-3 border-b border-primary/10 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-primary/10 transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold tracking-tight">Dzikir & Tasbih</h1>
        <div className="w-10" />
      </header>

      {/* Tabs */}
      <div className="flex gap-2 mx-4 mt-4 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
        {([['tasbih', 'Tasbih Digital'], ['dhikr', 'Dzikir Harian']] as const).map(([val, label]) => (
          <button
            key={val}
            onClick={() => setTab(val)}
            className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${
              tab === val ? 'bg-white dark:bg-slate-900 text-primary shadow-sm' : 'text-slate-500'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <main className="flex-1 px-4 py-6">
        {tab === 'tasbih' && (
          <div className="flex flex-col items-center">
            {/* Target Selector */}
            <div className="flex items-center gap-4 mb-8">
              <button
                onClick={() => setTasbihTarget((t) => Math.max(10, t - 10))}
                className="w-10 h-10 rounded-full bg-white dark:bg-slate-900 shadow-sm border border-slate-100 dark:border-slate-800 flex items-center justify-center text-xl font-bold text-primary"
              >
                −
              </button>
              <div className="text-center">
                <p className="text-xs text-slate-400 font-medium">Target</p>
                <p className="text-2xl font-extrabold text-primary">{tasbihTarget}x</p>
              </div>
              <button
                onClick={() => setTasbihTarget((t) => t + 10)}
                className="w-10 h-10 rounded-full bg-white dark:bg-slate-900 shadow-sm border border-slate-100 dark:border-slate-800 flex items-center justify-center text-xl font-bold text-primary"
              >
                +
              </button>
            </div>

            {/* Tasbih Circle Button */}
            <div className="relative size-64 mb-8">
              <svg className="absolute inset-0 -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="4" className="text-slate-200 dark:text-slate-700" />
                <motion.circle
                  cx="50" cy="50" r="45"
                  fill="none" stroke="currentColor" strokeWidth="4"
                  className="text-primary"
                  strokeDasharray={circumference}
                  animate={{ strokeDashoffset: circumference * (1 - progress) }}
                  transition={{ duration: 0.3 }}
                  strokeLinecap="round"
                />
              </svg>
              <button
                onClick={handleTasbih}
                className="absolute inset-0 m-auto size-56 rounded-full bg-primary text-white shadow-2xl shadow-primary/30 active:scale-95 transition-transform flex flex-col items-center justify-center"
              >
                <motion.div
                  key={tasbihCount}
                  initial={{ scale: 1.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center"
                >
                  <p className="text-white/80 text-sm font-medium mb-1">Hitungan</p>
                  <p className="text-5xl font-extrabold">{tasbihCount % tasbihTarget || (tasbihCount === 0 ? 0 : tasbihTarget)}</p>
                  <p className="text-white/80 text-sm mt-1">dari {tasbihTarget}</p>
                </motion.div>
              </button>
            </div>

            {/* Stats */}
            {completed > 0 && (
              <div className="mb-6 text-center">
                <span className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-bold">
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  {completed}x selesai
                </span>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3 w-full">
              <button
                onClick={resetTasbih}
                className="flex-1 py-3 rounded-xl border-2 border-slate-200 dark:border-slate-700 flex items-center justify-center gap-2 font-bold text-slate-600 dark:text-slate-300"
              >
                <span className="material-symbols-outlined text-sm">refresh</span>
                Reset
              </button>
              <button
                onClick={handleTasbih}
                className="flex-1 py-3 rounded-xl bg-primary text-white flex items-center justify-center gap-2 font-bold shadow-lg shadow-primary/20"
              >
                <span className="material-symbols-outlined text-sm">add</span>
                Tambah
              </button>
            </div>
          </div>
        )}

        {tab === 'dhikr' && (
          <div className="space-y-4">
            {dhikrList.map((dhikr, i) => {
              const count = dhikrCounts[dhikr.id] || 0;
              const prog = Math.min((count / dhikr.recommended) * 100, 100);
              const done = count >= dhikr.recommended;

              return (
                <motion.div
                  key={dhikr.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`bg-white dark:bg-slate-900 p-5 rounded-2xl border shadow-sm transition-all ${
                    done ? 'border-primary/30 bg-primary/5 dark:bg-primary/10' : 'border-slate-100 dark:border-slate-800'
                  }`}
                >
                  {/* Arabic */}
                  <p className="text-right text-2xl mb-3 leading-relaxed text-slate-800 dark:text-slate-100" dir="rtl" style={{ fontFamily: 'serif' }}>
                    {dhikr.arabic}
                  </p>
                  <p className="text-xs italic text-slate-500 mb-1">{dhikr.latin}</p>
                  <p className="text-sm text-slate-700 dark:text-slate-300 mb-4">{dhikr.translation}</p>

                  {/* Progress */}
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-slate-400 flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs">flag</span>
                      {dhikr.recommended}x • {dhikr.time}
                    </span>
                    <span className={`font-bold ${done ? 'text-primary' : 'text-slate-600'}`}>
                      {count}/{dhikr.recommended}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden mb-4">
                    <motion.div
                      className="h-full bg-primary rounded-full"
                      animate={{ width: `${prog}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => setDhikrCounts((c) => ({ ...c, [dhikr.id]: 0 }))}
                      className="flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm text-slate-500 font-medium"
                    >
                      <span className="material-symbols-outlined text-sm">refresh</span>
                      Reset
                    </button>
                    <button
                      onClick={() => setDhikrCounts((c) => ({ ...c, [dhikr.id]: (c[dhikr.id] || 0) + 1 }))}
                      className={`flex-1 py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                        done
                          ? 'bg-primary/20 text-primary'
                          : 'bg-primary text-white shadow-md shadow-primary/20'
                      }`}
                    >
                      <span className="material-symbols-outlined text-sm">add</span>
                      Tambah ({count})
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
