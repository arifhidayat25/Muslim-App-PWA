import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronRight, Flame, Minus, Plus, RotateCcw, Trophy } from 'lucide-react';
import { dhikrList } from '../lib/mock-data';
import { useStore } from '../lib/store';
import { PageHeader } from '../components/ui/PageHeader';

const SUNNAH_PRESETS = [
  { key: 'Alhamdulillah', arabic: 'الْحَمْدُ لِلَّهِ', defaultTarget: 33 },
  { key: 'Subhanallah', arabic: 'سُبْحَانَ اللَّهِ', defaultTarget: 33 },
  { key: 'Allahu Akbar', arabic: 'اللَّهُ أَكْبَرُ', defaultTarget: 33 },
] as const;

const DAY_LABELS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

export function DhikrPage() {
  const { dhikrHistory, updateDhikrCount } = useStore();
  const [tab, setTab] = useState<'tasbih' | 'dhikr'>('tasbih');
  const [selectedDzikir, setSelectedDzikir] = useState<(typeof SUNNAH_PRESETS)[number]>(SUNNAH_PRESETS[0]);
  const [tasbihTarget, setTasbihTarget] = useState(33);
  const [dhikrCounts, setDhikrCounts] = useState<Record<string, number>>({});

  const todayDate = new Date().toISOString().split('T')[0];
  const todayEntry = dhikrHistory.find((h) => h.date === todayDate);
  const tasbihCount = todayEntry?.counts[selectedDzikir.key] || 0;

  const handleTasbih = () => {
    if (navigator.vibrate) navigator.vibrate(35);
    updateDhikrCount(selectedDzikir.key, tasbihCount + 1);
  };

  const resetTasbih = () => {
    updateDhikrCount(selectedDzikir.key, 0);
  };

  const completedRounds = Math.floor(tasbihCount / tasbihTarget);
  const currentInRound = tasbihCount === 0 ? 0 : tasbihCount % tasbihTarget || tasbihTarget;
  const progressRatio = tasbihCount === 0 ? 0 : currentInRound / tasbihTarget;
  const circumference = 2 * Math.PI * 82;

  const { weekDays, streakCount } = useMemo(() => {
    const historyDates = new Set(dhikrHistory.filter((h) => h.totalToday > 0).map((h) => h.date));
    const today = new Date();
    const dayOfWeek = (today.getDay() + 6) % 7; // Mon=0 .. Sun=6
    const monday = new Date(today);
    monday.setDate(today.getDate() - dayOfWeek);

    const days = DAY_LABELS.map((label, idx) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + idx);
      const iso = d.toISOString().split('T')[0];
      return {
        label,
        dayNum: idx + 1,
        isToday: idx === dayOfWeek,
        done: historyDates.has(iso),
      };
    });

    // Compute consecutive streak ending today or yesterday
    let streak = 0;
    const cursor = new Date(today);
    for (let i = 0; i < 30; i++) {
      const iso = cursor.toISOString().split('T')[0];
      if (historyDates.has(iso)) {
        streak++;
        cursor.setDate(cursor.getDate() - 1);
      } else if (i === 0) {
        cursor.setDate(cursor.getDate() - 1);
      } else {
        break;
      }
    }

    return { weekDays: days, streakCount: Math.max(streak, tasbihCount > 0 ? 1 : 0) };
  }, [dhikrHistory, tasbihCount]);

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#0F1B17] dark:text-[#F0F5F2] min-h-screen flex flex-col pb-28">
      <PageHeader
        title="Tasbih Digital"
        rightElement={
          tab === 'tasbih' ? (
            <button
              type="button"
              onClick={resetTasbih}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary-soft dark:bg-primary/20 border border-primary-tint dark:border-primary/30 text-primary dark:text-primary-bright text-xs font-semibold hover:bg-primary/15 transition-colors"
            >
              <RotateCcw className="size-3.5" />
              Reset
            </button>
          ) : null
        }
      />

      <main className="flex-1 px-4 sm:px-6 max-w-lg md:max-w-2xl lg:max-w-4xl w-full mx-auto space-y-4 mt-1">
        {/* Segmented Switcher */}
        <div className="flex gap-1.5 p-1 bg-white dark:bg-card-dark rounded-2xl border border-border-light dark:border-white/10 shadow-ns-soft">
          {([
            ['tasbih', 'Tasbih Digital'],
            ['dhikr', 'Dzikir Pilihan'],
          ] as const).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => setTab(val)}
              className={`flex-1 py-2 rounded-xl text-xs font-display font-bold transition-all ${
                tab === val
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-[#75857E] dark:text-[#8FB2A4] hover:text-[#0F1B17]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === 'tasbih' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            {/* Main Tasbih Ring Card */}
            <section className="lg:col-span-7 bg-white dark:bg-card-dark rounded-[24px] border border-border-light dark:border-white/10 shadow-ns-card px-4 sm:px-5 py-6 text-center">
              <h2 className="font-display font-bold text-xl text-[#0F1B17] dark:text-white">
                {selectedDzikir.key}
              </h2>
              <p className="font-arabic text-xl text-[#4D5E57] dark:text-[#D1E4DC] mt-1">
                {selectedDzikir.arabic}
              </p>

              {/* Interactive Progress Ring Counter */}
              <div className="my-5 flex justify-center">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={handleTasbih}
                  aria-label="Ketuk untuk menghitung tasbih"
                  className="relative size-[188px] sm:size-[204px] rounded-full flex items-center justify-center focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
                >
                  <svg className="size-full -rotate-90" viewBox="0 0 190 190">
                    <defs>
                      <linearGradient id="tasbihRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#0F8A54" />
                        <stop offset="55%" stopColor="#32B872" />
                        <stop offset="100%" stopColor="#F6C424" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="95"
                      cy="95"
                      r="82"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="16"
                      className="text-[#EAEFED] dark:text-white/10"
                    />
                    <motion.circle
                      cx="95"
                      cy="95"
                      r="82"
                      fill="none"
                      stroke="url(#tasbihRingGrad)"
                      strokeWidth="16"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      animate={{ strokeDashoffset: circumference * (1 - progressRatio) }}
                      transition={{ duration: 0.2 }}
                    />
                  </svg>

                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <motion.span
                      key={tasbihCount}
                      initial={{ scale: 1.08 }}
                      animate={{ scale: 1 }}
                      className="font-display font-bold text-4xl tracking-tight text-[#0F1B17] dark:text-white tabular-nums"
                    >
                      {tasbihCount.toLocaleString('id-ID')}
                    </motion.span>
                    <span className="text-[11px] font-medium text-[#75857E] dark:text-[#8FB2A4] mt-1">
                      Putaran {currentInRound}/{tasbihTarget}
                    </span>
                  </div>
                </motion.button>
              </div>

              {/* Target Adjuster & Tap Hint */}
              <div className="flex items-center justify-center gap-3 mb-3">
                <button
                  type="button"
                  onClick={() => setTasbihTarget((t) => Math.max(11, t - 11))}
                  aria-label="Kurangi target"
                  className="size-8 rounded-full bg-surface-subtle dark:bg-white/10 border border-border-light dark:border-white/10 flex items-center justify-center text-primary"
                >
                  <Minus className="size-3.5" />
                </button>
                <span className="text-xs font-semibold text-[#4D5E57] dark:text-[#D1E4DC]">
                  Target: <strong className="text-primary dark:text-primary-bright">{tasbihTarget}x</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setTasbihTarget((t) => t + 11)}
                  aria-label="Tambah target"
                  className="size-8 rounded-full bg-surface-subtle dark:bg-white/10 border border-border-light dark:border-white/10 flex items-center justify-center text-primary"
                >
                  <Plus className="size-3.5" />
                </button>
              </div>

              <p className="text-[11px] text-[#75857E] dark:text-[#8FB2A4]">
                Ketuk area lingkaran untuk menghitung · Haptic aktif
              </p>

              <div className="border-t border-[#ECF1EE] dark:border-white/10 my-4" />

              <p className="text-[10px] font-bold tracking-wider uppercase text-[#75857E] dark:text-[#8FB2A4] mb-2.5">
                Pilihan Dzikir Sunnah
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {SUNNAH_PRESETS.map((preset) => {
                  const active = selectedDzikir.key === preset.key;
                  return (
                    <button
                      key={preset.key}
                      type="button"
                      onClick={() => setSelectedDzikir(preset)}
                      className={`px-3.5 py-1.5 rounded-full text-xs transition-all border ${
                        active
                          ? 'bg-gold border-gold text-emerald-deep font-display font-bold shadow-ns-soft'
                          : 'bg-surface-subtle dark:bg-white/5 border-border-light dark:border-white/10 text-[#4D5E57] dark:text-[#D1E4DC] font-medium'
                      }`}
                    >
                      {preset.key}
                    </button>
                  );
                })}
              </div>
            </section>

            <div className="lg:col-span-5 space-y-4">
            {/* Weekly Streak Card */}
            <section className="bg-white dark:bg-card-dark rounded-[20px] border border-border-light dark:border-white/10 shadow-ns-card p-4">
              <div className="grid grid-cols-7 gap-1 text-center mb-3.5">
                {weekDays.map((day) => (
                  <div key={day.label} className="flex flex-col items-center gap-1.5">
                    <span
                      className={`text-[10px] ${
                        day.isToday
                          ? 'font-bold text-[#0F1B17] dark:text-white'
                          : 'font-medium text-[#75857E] dark:text-[#8FB2A4]'
                      }`}
                    >
                      {day.label}
                    </span>
                    <div
                      className={`size-7 rounded-full flex items-center justify-center text-[11px] font-semibold ${
                        day.done
                          ? 'bg-primary text-white'
                          : day.isToday
                            ? 'bg-surface-subtle dark:bg-white/10 border border-primary text-primary dark:text-primary-bright'
                            : 'bg-surface-subtle dark:bg-white/5 border border-border-light dark:border-white/10 text-[#4D5E57] dark:text-[#8FB2A4]'
                      }`}
                    >
                      {day.done ? <Flame className="size-3.5" /> : day.dayNum}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-center">
                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-soft dark:bg-amber-900/30 text-amber-streak dark:text-amber-300 text-xs font-bold">
                  <Flame className="size-3.5" />
                  {streakCount} Hari Beruntun
                </span>
              </div>
            </section>

            {/* Milestones & Dzikir Sunnah Link */}
            <section>
              <div className="flex items-center justify-between mb-2.5 px-0.5">
                <h3 className="font-display font-bold text-[15px]">Pencapaian</h3>
                <Link
                  to="/dzikr-sunnah"
                  className="text-xs font-semibold text-primary dark:text-primary-bright flex items-center gap-0.5"
                >
                  Dzikir Pagi &amp; Sore <ChevronRight className="size-3.5" />
                </Link>
              </div>

              <div className="bg-white dark:bg-card-dark rounded-[18px] border border-border-light dark:border-white/10 shadow-ns-card p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="size-10 rounded-[12px] bg-primary-soft dark:bg-primary/20 flex items-center justify-center text-primary dark:text-primary-bright shrink-0">
                    <Trophy className="size-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-[13px] truncate">
                      {completedRounds > 0
                        ? `${completedRounds} Putaran Tasbih Tercapai`
                        : 'Mulai Target Dzikir Hari Ini'}
                    </p>
                    <p className="text-[11px] text-[#75857E] dark:text-[#8FB2A4]">
                      {tasbihCount} dzikir tercatat hari ini
                    </p>
                  </div>
                </div>
                <div
                  className={`size-7 rounded-full flex items-center justify-center shrink-0 ${
                    completedRounds > 0
                      ? 'bg-primary text-white'
                      : 'bg-surface-subtle dark:bg-white/10 text-[#75857E]'
                  }`}
                >
                  <Check className="size-4" strokeWidth={2.5} />
                </div>
              </div>
            </section>
            </div>
          </div>
        )}

        {tab === 'dhikr' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {dhikrList.map((dhikr, i) => {
              const count = dhikrCounts[dhikr.id] || 0;
              const prog = Math.min((count / dhikr.recommended) * 100, 100);
              const done = count >= dhikr.recommended;

              return (
                <motion.div
                  key={dhikr.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className={`bg-white dark:bg-card-dark p-4 rounded-[20px] border shadow-ns-card transition-all ${
                    done
                      ? 'border-primary/40 bg-primary-soft/30 dark:bg-primary/10'
                      : 'border-border-light dark:border-white/10'
                  }`}
                >
                  <p className="font-arabic text-right text-2xl mb-2.5 leading-loose text-emerald-deep dark:text-white">
                    {dhikr.arabic}
                  </p>
                  <p className="text-xs font-semibold text-primary dark:text-primary-bright mb-1">
                    {dhikr.latin}
                  </p>
                  <p className="text-xs text-[#4D5E57] dark:text-[#D1E4DC] mb-3.5">
                    {dhikr.translation}
                  </p>

                  <div className="flex items-center justify-between text-[11px] mb-1.5">
                    <span className="text-[#75857E] dark:text-[#8FB2A4]">
                      Target {dhikr.recommended}x · {dhikr.time}
                    </span>
                    <span className={`font-bold ${done ? 'text-primary' : 'text-[#0F1B17] dark:text-white'}`}>
                      {count}/{dhikr.recommended}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-[#E5EBE7] dark:bg-white/10 rounded-full overflow-hidden mb-3.5">
                    <motion.div
                      className="h-full bg-primary rounded-full"
                      animate={{ width: `${prog}%` }}
                      transition={{ duration: 0.25 }}
                    />
                  </div>

                  <div className="flex gap-2.5">
                    <button
                      type="button"
                      onClick={() => setDhikrCounts((c) => ({ ...c, [dhikr.id]: 0 }))}
                      className="px-3 py-2 rounded-xl border border-border-light dark:border-white/10 text-xs font-semibold text-[#4D5E57] dark:text-[#8FB2A4]"
                    >
                      Reset
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (navigator.vibrate) navigator.vibrate(25);
                        setDhikrCounts((c) => ({ ...c, [dhikr.id]: (c[dhikr.id] || 0) + 1 }));
                      }}
                      className={`flex-1 py-2 rounded-xl text-xs font-display font-bold transition-all ${
                        done
                          ? 'bg-primary-soft dark:bg-primary/20 text-primary dark:text-primary-bright'
                          : 'bg-primary text-white shadow-ns-soft'
                      }`}
                    >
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
