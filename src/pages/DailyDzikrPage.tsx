import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getDzikrByTime, getCurrentDzikrTime } from '../lib/dzikr-sunnah';
import type { DzikrItem } from '../lib/dzikr-sunnah';
import { useStore } from '../lib/store';
import { toast } from 'sonner';
import { AddDzikrDialog } from '../components/dzikr/AddDzikrDialog';

export function DailyDzikrPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'sunnah' | 'custom'>('sunnah');
  const [selectedTime, setSelectedTime] = useState<'morning' | 'evening'>(getCurrentDzikrTime());
  const [sunnahList, setSunnahList] = useState<DzikrItem[]>([]);
  const { customDzikrs, removeCustomDzikr, updateDhikrCount } = useStore();
  const [completedDzikr, setCompletedDzikr] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (activeTab === 'sunnah') setSunnahList(getDzikrByTime(selectedTime));
  }, [selectedTime, activeTab]);

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const key = activeTab === 'sunnah' ? `dzikr-${selectedTime}-${today}` : `dzikr-custom-${today}`;
    const cached = localStorage.getItem(key);
    setCompletedDzikr(cached ? new Set(JSON.parse(cached)) : new Set());
  }, [selectedTime, activeTab]);

  const toggleDzikr = (id: string, count: number) => {
    const next = new Set(completedDzikr);
    if (next.has(id)) { next.delete(id); } else { next.add(id); updateDhikrCount(id, count); toast.success(`✓ ${count}x dzikr selesai!`); }
    setCompletedDzikr(next);
    const today = new Date().toISOString().split('T')[0];
    const key = activeTab === 'sunnah' ? `dzikr-${selectedTime}-${today}` : `dzikr-custom-${today}`;
    localStorage.setItem(key, JSON.stringify(Array.from(next)));
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (confirm('Hapus dzikir ini?')) { removeCustomDzikr(id); toast.success('Dzikir dihapus'); }
  };

  const currentList = activeTab === 'sunnah' ? sunnahList : customDzikrs;
  const progress = currentList.length > 0 ? (completedDzikr.size / currentList.length) * 100 : 0;
  const isComplete = currentList.length > 0 && completedDzikr.size === currentList.length;

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen pb-24 font-display">
      <header className="sticky top-0 z-30 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md px-4 py-3 border-b border-primary/10 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-primary/10">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold">Dzikir Harian</h1>
        <div className="w-10" />
      </header>

      {/* Tab switcher */}
      <div className="flex gap-2 mx-4 mt-4 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
        {([['sunnah', 'Sunnah (Pagi/Petang)'], ['custom', 'Custom Dzikir']] as const).map(([val, label]) => (
          <button key={val} onClick={() => setActiveTab(val)}
            className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === val ? 'bg-white dark:bg-slate-900 text-primary shadow-sm' : 'text-slate-500'}`}
          >{label}</button>
        ))}
      </div>

      <main className="px-4 py-4 space-y-4">
        {/* Time selector for sunnah */}
        {activeTab === 'sunnah' && (
          <div className="flex gap-3">
            {([['morning', 'wb_sunny', 'Pagi'], ['evening', 'nightlight', 'Sore']] as const).map(([val, icon, label]) => (
              <button key={val} onClick={() => setSelectedTime(val)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all ${
                  selectedTime === val
                    ? val === 'morning' ? 'bg-amber-400 text-white shadow-md' : 'bg-primary text-white shadow-md shadow-primary/20'
                    : 'bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-600'
                }`}
              >
                <span className="material-symbols-outlined text-sm">{icon}</span>
                {label}
              </button>
            ))}
          </div>
        )}

        {/* Custom add button */}
        {activeTab === 'custom' && (
          <div className="flex justify-end">
            <AddDzikrDialog />
          </div>
        )}

        {/* Progress Card */}
        {currentList.length > 0 && (
          <div className={`rounded-2xl p-5 border ${isComplete ? 'bg-amber-50 dark:bg-amber-900/10 border-amber-200 dark:border-amber-800' : 'bg-primary/5 border-primary/20'}`}>
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className={`font-bold ${isComplete ? 'text-amber-700 dark:text-amber-300' : 'text-primary'}`}>Progress Hari Ini</p>
                <p className="text-xs text-slate-500">{completedDzikr.size} dari {currentList.length} dzikir</p>
              </div>
              {isComplete && <span className="material-symbols-outlined text-3xl text-amber-500">emoji_events</span>}
            </div>
            <div className="w-full h-2 bg-white/60 dark:bg-black/20 rounded-full overflow-hidden">
              <motion.div className={`h-full rounded-full ${isComplete ? 'bg-amber-500' : 'bg-primary'}`}
                initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.5 }} />
            </div>
            {isComplete && (
              <p className="mt-3 text-center text-amber-700 dark:text-amber-300 font-semibold text-sm">🎉 Alhamdulillah! Target dzikir tercapai!</p>
            )}
          </div>
        )}

        {/* Custom empty state */}
        {activeTab === 'custom' && customDzikrs.length === 0 && (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-primary/20 p-10 text-center">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <span className="material-symbols-outlined text-primary text-2xl">add</span>
            </div>
            <p className="font-bold mb-1">Belum ada dzikir custom</p>
            <p className="text-slate-500 text-sm">Tambahkan bacaan dzikir atau doa pribadi Anda</p>
          </div>
        )}

        {/* Dzikr List */}
        <div className="space-y-3">
          {activeTab === 'sunnah' ? sunnahList.map((dzikr, i) => (
            <motion.div key={dzikr.id}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
              onClick={() => toggleDzikr(dzikr.id, dzikr.count)}
              className={`bg-white dark:bg-slate-900 rounded-2xl border shadow-sm p-4 cursor-pointer transition-all ${
                completedDzikr.has(dzikr.id) ? 'border-primary/30 bg-primary/5 dark:bg-primary/10' : 'border-slate-100 dark:border-slate-800 hover:border-primary/20'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${completedDzikr.has(dzikr.id) ? 'bg-primary' : 'border-2 border-slate-300'}`}>
                  {completedDzikr.has(dzikr.id) && <span className="material-symbols-outlined text-white text-sm">check</span>}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${completedDzikr.has(dzikr.id) ? 'bg-primary text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                      {dzikr.count}x
                    </span>
                    <span className="text-xs text-slate-400">{dzikr.source}</span>
                  </div>
                  <p className="text-right text-xl leading-loose mb-2" dir="rtl" style={{ fontFamily: 'serif' }}>{dzikr.arabic}</p>
                  <p className="text-xs italic text-slate-500 mb-1">{dzikr.latin}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300"><span className="font-semibold">Artinya:</span> {dzikr.translation}</p>
                </div>
              </div>
            </motion.div>
          )) : customDzikrs.map((dzikr, i) => (
            <motion.div key={dzikr.id}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
              onClick={() => toggleDzikr(dzikr.id, dzikr.targetCount)}
              className={`bg-white dark:bg-slate-900 rounded-2xl border shadow-sm p-4 cursor-pointer transition-all ${
                completedDzikr.has(dzikr.id) ? 'border-primary/30 bg-primary/5 dark:bg-primary/10' : 'border-slate-100 dark:border-slate-800'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${completedDzikr.has(dzikr.id) ? 'bg-primary' : 'border-2 border-slate-300'}`}>
                  {completedDzikr.has(dzikr.id) && <span className="material-symbols-outlined text-white text-sm">check</span>}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${completedDzikr.has(dzikr.id) ? 'bg-primary text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                        {dzikr.targetCount}x
                      </span>
                      <span className="font-semibold text-sm">{dzikr.title}</span>
                    </div>
                    <button onClick={(e) => handleDelete(e, dzikr.id)} className="text-red-400 w-7 h-7 flex items-center justify-center rounded-full hover:bg-red-50 dark:hover:bg-red-900/20">
                      <span className="material-symbols-outlined text-sm">delete</span>
                    </button>
                  </div>
                  {dzikr.arabic && <p className="text-right text-xl leading-loose mb-2" dir="rtl" style={{ fontFamily: 'serif' }}>{dzikr.arabic}</p>}
                  {dzikr.latin && <p className="text-xs italic text-slate-500 mb-1">{dzikr.latin}</p>}
                  {dzikr.translation && <p className="text-xs text-slate-600 dark:text-slate-300">{dzikr.translation}</p>}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
