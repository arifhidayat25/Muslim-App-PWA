import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { Check, Moon, Plus, Sun, Trash2, Trophy } from 'lucide-react';
import { getDzikrByTime, getCurrentDzikrTime } from '../lib/dzikr-sunnah';
import type { DzikrItem } from '../lib/dzikr-sunnah';
import { useStore } from '../lib/store';
import { toast } from 'sonner';
import { AddDzikrDialog } from '../components/dzikr/AddDzikrDialog';
import { PageHeader } from '../components/ui/PageHeader';

export function DailyDzikrPage() {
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
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
      updateDhikrCount(id, count);
      toast.success(`✓ ${count}x dzikr selesai!`);
    }
    setCompletedDzikr(next);
    const today = new Date().toISOString().split('T')[0];
    const key = activeTab === 'sunnah' ? `dzikr-${selectedTime}-${today}` : `dzikr-custom-${today}`;
    localStorage.setItem(key, JSON.stringify(Array.from(next)));
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (confirm('Hapus dzikir ini?')) {
      removeCustomDzikr(id);
      toast.success('Dzikir dihapus');
    }
  };

  const currentList = activeTab === 'sunnah' ? sunnahList : customDzikrs;
  const progress = currentList.length > 0 ? (completedDzikr.size / currentList.length) * 100 : 0;
  const isComplete = currentList.length > 0 && completedDzikr.size === currentList.length;

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#0F1B17] dark:text-[#F0F5F2] min-h-screen pb-28">
      <PageHeader title="Dzikir Harian" subtitle="Sunnah Pagi & Petang serta Wirid Pribadi" />

      <main className="px-4 sm:px-6 max-w-lg md:max-w-2xl lg:max-w-4xl mx-auto space-y-4 mt-1">
        {/* Tab switcher */}
        <div className="flex gap-1.5 p-1 bg-white dark:bg-card-dark rounded-2xl border border-border-light dark:border-white/10 shadow-ns-soft">
          {([
            ['sunnah', 'Sunnah (Pagi/Petang)'],
            ['custom', 'Custom Dzikir'],
          ] as const).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => setActiveTab(val)}
              className={`flex-1 py-2 px-2 rounded-xl text-[11px] sm:text-xs font-display font-bold leading-tight flex items-center justify-center text-center transition-all ${
                activeTab === val
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-[#75857E] dark:text-[#8FB2A4]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Time selector for sunnah */}
        {activeTab === 'sunnah' && (
          <div className="flex gap-2.5">
            {([
              ['morning', Sun, 'Dzikir Pagi'],
              ['evening', Moon, 'Dzikir Petang'],
            ] as const).map(([val, Icon, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setSelectedTime(val)}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-[14px] font-display font-bold text-xs transition-all border ${
                  selectedTime === val
                    ? val === 'morning'
                      ? 'bg-gold border-gold text-emerald-deep shadow-ns-soft'
                      : 'bg-primary border-primary text-white shadow-ns-soft'
                    : 'bg-white dark:bg-card-dark border-border-light dark:border-white/10 text-[#4D5E57] dark:text-[#D1E4DC]'
                }`}
              >
                <Icon className="size-4" />
                {label}
              </button>
            ))}
          </div>
        )}

        {/* Custom add button */}
        {activeTab === 'custom' && (
          <div className="flex justify-stretch sm:justify-end">
            <AddDzikrDialog />
          </div>
        )}

        {/* Progress Card */}
        {currentList.length > 0 && (
          <div
            className={`rounded-[20px] p-4 border shadow-ns-soft ${
              isComplete
                ? 'bg-gold-soft dark:bg-amber-900/20 border-gold-warm/40'
                : 'bg-primary-soft/60 dark:bg-primary/15 border-primary-tint dark:border-primary/30'
            }`}
          >
            <div className="flex items-center justify-between mb-2.5">
              <div>
                <p
                  className={`font-display font-bold text-sm ${
                    isComplete ? 'text-gold-deep dark:text-gold' : 'text-emerald-deep dark:text-white'
                  }`}
                >
                  Progres Hari Ini
                </p>
                <p className="text-xs text-[#4D5E57] dark:text-[#D1E4DC]">
                  {completedDzikr.size} dari {currentList.length} dzikir selesai
                </p>
              </div>
              {isComplete && <Trophy className="size-6 text-gold-warm" />}
            </div>
            <div className="w-full h-2 bg-white/80 dark:bg-black/20 rounded-full overflow-hidden">
              <motion.div
                className={`h-full rounded-full ${isComplete ? 'bg-gold-warm' : 'bg-primary'}`}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
            {isComplete && (
              <p className="mt-2.5 text-center text-gold-deep dark:text-gold font-semibold text-xs">
                Alhamdulillah! Target dzikir waktu ini tercapai.
              </p>
            )}
          </div>
        )}

        {/* Custom empty state */}
        {activeTab === 'custom' && customDzikrs.length === 0 && (
          <div className="bg-white dark:bg-card-dark rounded-[20px] border border-dashed border-primary/30 p-10 text-center">
            <div className="size-12 rounded-2xl bg-primary-soft dark:bg-primary/20 flex items-center justify-center mx-auto mb-3 text-primary">
              <Plus className="size-6" />
            </div>
            <p className="font-display font-bold text-sm mb-1">Belum ada dzikir pribadi</p>
            <p className="text-[#75857E] dark:text-[#8FB2A4] text-xs">
              Tambahkan bacaan dzikir atau wirid harian Anda sendiri.
            </p>
          </div>
        )}

        {/* Dzikr List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {activeTab === 'sunnah'
            ? sunnahList.map((dzikr, i) => {
                const isDone = completedDzikr.has(dzikr.id);
                return (
                  <motion.div
                    key={dzikr.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                    onClick={() => toggleDzikr(dzikr.id, dzikr.count)}
                    className={`bg-white dark:bg-card-dark rounded-[20px] border shadow-ns-card p-4 cursor-pointer transition-all ${
                      isDone
                        ? 'border-primary/40 bg-primary-soft/30 dark:bg-primary/10'
                        : 'border-border-light dark:border-white/10 hover:border-primary/30'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`mt-0.5 size-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isDone
                            ? 'bg-primary text-white'
                            : 'border-2 border-[#C5D1CA] dark:border-white/25'
                        }`}
                      >
                        {isDone && <Check className="size-3.5" strokeWidth={3} />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-bold ${
                              isDone
                                ? 'bg-primary text-white'
                                : 'bg-primary-soft dark:bg-primary/20 text-primary dark:text-primary-bright'
                            }`}
                          >
                            {dzikr.count}x
                          </span>
                          <span className="text-[11px] text-[#75857E] dark:text-[#8FB2A4] truncate">
                            {dzikr.source}
                          </span>
                        </div>
                        <p className="font-arabic text-right text-xl leading-loose mb-2 text-emerald-deep dark:text-white">
                          {dzikr.arabic}
                        </p>
                        <p className="text-[11.5px] font-semibold text-primary dark:text-primary-bright mb-1">
                          {dzikr.latin}
                        </p>
                        <p className="text-xs text-[#4D5E57] dark:text-[#D1E4DC] leading-relaxed">
                          <span className="font-semibold">Artinya:</span> {dzikr.translation}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })
            : customDzikrs.map((dzikr, i) => {
                const isDone = completedDzikr.has(dzikr.id);
                return (
                  <motion.div
                    key={dzikr.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                    onClick={() => toggleDzikr(dzikr.id, dzikr.targetCount)}
                    className={`bg-white dark:bg-card-dark rounded-[20px] border shadow-ns-card p-4 cursor-pointer transition-all ${
                      isDone
                        ? 'border-primary/40 bg-primary-soft/30 dark:bg-primary/10'
                        : 'border-border-light dark:border-white/10'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`mt-0.5 size-6 rounded-full flex items-center justify-center shrink-0 ${
                          isDone
                            ? 'bg-primary text-white'
                            : 'border-2 border-[#C5D1CA] dark:border-white/25'
                        }`}
                      >
                        {isDone && <Check className="size-3.5" strokeWidth={3} />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-bold shrink-0 ${
                                isDone
                                  ? 'bg-primary text-white'
                                  : 'bg-primary-soft dark:bg-primary/20 text-primary dark:text-primary-bright'
                              }`}
                            >
                              {dzikr.targetCount}x
                            </span>
                            <span className="font-display font-semibold text-sm truncate">
                              {dzikr.title}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => handleDelete(e, dzikr.id)}
                            aria-label="Hapus dzikir"
                            className="text-[#D14343] size-7 flex items-center justify-center rounded-full hover:bg-red-50 dark:hover:bg-red-900/20 shrink-0"
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        </div>
                        {dzikr.arabic && (
                          <p className="font-arabic text-right text-xl leading-loose mb-2 text-emerald-deep dark:text-white">
                            {dzikr.arabic}
                          </p>
                        )}
                        {dzikr.latin && (
                          <p className="text-[11.5px] font-semibold text-primary dark:text-primary-bright mb-1">
                            {dzikr.latin}
                          </p>
                        )}
                        {dzikr.translation && (
                          <p className="text-xs text-[#4D5E57] dark:text-[#D1E4DC] leading-relaxed">
                            {dzikr.translation}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
        </div>
      </main>
    </div>
  );
}
