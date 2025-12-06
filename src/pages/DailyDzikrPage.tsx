import { motion } from 'motion/react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ArrowLeft, CheckCircle2, Circle, Award, Sun, Moon, Trash2, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getDzikrByTime, getCurrentDzikrTime } from '../lib/dzikr-sunnah';
import type { DzikrItem } from '../lib/dzikr-sunnah';
import { useStore } from '../lib/store';
import { toast } from 'sonner';
import { AddDzikrDialog } from '../components/dzikr/AddDzikrDialog';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/tabs';

export function DailyDzikrPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'sunnah' | 'custom'>('sunnah');
  
  // Sunnah State
  const [selectedTime, setSelectedTime] = useState<'morning' | 'evening'>(getCurrentDzikrTime());
  const [sunnahList, setSunnahList] = useState<DzikrItem[]>([]);
  
  // Custom State
  const { customDzikrs, removeCustomDzikr, updateDhikrCount } = useStore();
  
  // Shared State
  const [completedDzikr, setCompletedDzikr] = useState<Set<string>>(new Set());

  // Load Sunnah List
  useEffect(() => {
    if (activeTab === 'sunnah') {
      const list = getDzikrByTime(selectedTime);
      setSunnahList(list);
    }
  }, [selectedTime, activeTab]);

  // Load Completed Status
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const cacheKey = activeTab === 'sunnah' 
      ? `dzikr-${selectedTime}-${today}`
      : `dzikr-custom-${today}`;
      
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      setCompletedDzikr(new Set(JSON.parse(cached)));
    } else {
      setCompletedDzikr(new Set());
    }
  }, [selectedTime, activeTab]);

  const toggleDzikr = (dzikrId: string, count: number) => {
    const newCompleted = new Set(completedDzikr);
    
    if (newCompleted.has(dzikrId)) {
      newCompleted.delete(dzikrId);
      // toast.info('Dzikr ditandai belum selesai');
    } else {
      newCompleted.add(dzikrId);
      updateDhikrCount(dzikrId, count);
      toast.success(`✓ ${count}x dzikr selesai!`);
    }
    
    setCompletedDzikr(newCompleted);
    
    // Save to localStorage
    const today = new Date().toISOString().split('T')[0];
    const cacheKey = activeTab === 'sunnah' 
      ? `dzikr-${selectedTime}-${today}`
      : `dzikr-custom-${today}`;
    localStorage.setItem(cacheKey, JSON.stringify(Array.from(newCompleted)));
  };

  const handleDeleteCustom = (e: React.MouseEvent, id: string) => {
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
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white dark:from-emerald-950/20 dark:to-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-700 dark:to-teal-700 text-white px-6 pt-12 pb-8">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('/')}
          className="text-white hover:bg-white/20 mb-4"
        >
          <ArrowLeft className="size-5" />
        </Button>
        <h1 className="mb-2">Dzikir Harian</h1>
        <p className="opacity-90">Rutinkan dzikir pagi, petang, dan harian</p>
      </div>

      <div className="px-6 -mt-4">
        {/* Tabs */}
        <div className="bg-white dark:bg-card rounded-xl shadow-lg p-1 mb-6 flex">
          <button
            onClick={() => setActiveTab('sunnah')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'sunnah'
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                : 'text-muted-foreground hover:bg-emerald-50 dark:hover:bg-emerald-900/10'
            }`}
          >
            Sunnah (Pagi/Petang)
          </button>
          <button
            onClick={() => setActiveTab('custom')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'custom'
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                : 'text-muted-foreground hover:bg-emerald-50 dark:hover:bg-emerald-900/10'
            }`}
          >
            Custom Dzikir
          </button>
        </div>

        {/* Sunnah Time Selector */}
        {activeTab === 'sunnah' && (
          <Card className="p-2 mb-6 flex gap-2 shadow-sm border-emerald-100 dark:border-emerald-800">
            <button
              onClick={() => setSelectedTime('morning')}
              className={`flex-1 py-3 px-4 rounded-lg transition-all ${
                selectedTime === 'morning'
                  ? 'bg-emerald-100 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-100 shadow-sm'
                  : 'bg-transparent text-foreground hover:bg-emerald-50 dark:hover:bg-emerald-950/30'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <Sun className="size-5" />
                <span className="font-semibold">Pagi</span>
              </div>
            </button>
            <button
              onClick={() => setSelectedTime('evening')}
              className={`flex-1 py-3 px-4 rounded-lg transition-all ${
                selectedTime === 'evening'
                  ? 'bg-indigo-100 dark:bg-indigo-900 text-indigo-900 dark:text-indigo-100 shadow-sm'
                  : 'bg-transparent text-foreground hover:bg-indigo-50 dark:hover:bg-indigo-950/30'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <Moon className="size-5" />
                <span className="font-semibold">Sore</span>
              </div>
            </button>
          </Card>
        )}

        {/* Custom Add Button */}
        {activeTab === 'custom' && (
          <div className="mb-6 flex justify-end">
            <AddDzikrDialog />
          </div>
        )}

        {/* Progress Card */}
        {currentList.length > 0 && (
          <Card className={`p-6 mb-6 ${
            isComplete 
              ? 'bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-950/30 dark:to-orange-950/30 border-yellow-200 dark:border-yellow-800'
              : 'bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 border-emerald-200 dark:border-emerald-800'
          }`}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className={isComplete ? 'text-yellow-900 dark:text-yellow-100' : 'text-emerald-900 dark:text-emerald-100'}>
                  Progress Hari Ini
                </h3>
                <p className={`text-sm ${isComplete ? 'text-yellow-700 dark:text-yellow-300' : 'text-emerald-700 dark:text-emerald-300'}`}>
                  {completedDzikr.size} dari {currentList.length} dzikir
                </p>
              </div>
              {isComplete && (
                <Award className="size-12 text-yellow-600 dark:text-yellow-400" />
              )}
            </div>

            {/* Progress Bar */}
            <div className="h-3 bg-white/50 dark:bg-black/20 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
                className={`h-full ${
                  isComplete 
                    ? 'bg-yellow-600 dark:bg-yellow-400'
                    : 'bg-emerald-600 dark:bg-emerald-400'
                }`}
              />
            </div>

            {isComplete && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 text-center text-yellow-900 dark:text-yellow-100 font-semibold"
              >
                🎉 Alhamdulillah! Target dzikir tercapai!
              </motion.p>
            )}
          </Card>
        )}

        {/* Empty State for Custom */}
        {activeTab === 'custom' && customDzikrs.length === 0 && (
          <Card className="p-8 text-center border-dashed">
            <div className="bg-emerald-100 dark:bg-emerald-900/30 p-4 rounded-full w-fit mx-auto mb-4">
              <Plus className="size-8 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Belum ada dzikir custom</h3>
            <p className="text-muted-foreground mb-4">
              Tambahkan bacaan dzikir atau doa pribadi Anda di sini.
            </p>
          </Card>
        )}

        {/* Dzikr List */}
        <div className="space-y-3">
          {activeTab === 'sunnah' 
            ? sunnahList.map((dzikr, index) => (
                <DzikrItemCard 
                  key={dzikr.id} 
                  dzikr={dzikr} 
                  isCompleted={completedDzikr.has(dzikr.id)} 
                  onToggle={() => toggleDzikr(dzikr.id, dzikr.count)} 
                  index={index}
                />
              ))
            : customDzikrs.map((dzikr, index) => (
                <CustomDzikrCard
                  key={dzikr.id}
                  dzikr={dzikr}
                  isCompleted={completedDzikr.has(dzikr.id)}
                  onToggle={() => toggleDzikr(dzikr.id, dzikr.targetCount)}
                  onDelete={(e) => handleDeleteCustom(e, dzikr.id)}
                  index={index}
                />
              ))
          }
        </div>
      </div>
    </div>
  );
}

// Sub-components for cleaner code
function DzikrItemCard({ dzikr, isCompleted, onToggle, index }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card 
        className={`p-5 cursor-pointer transition-all ${
          isCompleted 
            ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-600 dark:border-emerald-400'
            : 'hover:shadow-md'
        }`}
        onClick={onToggle}
      >
        <div className="flex items-start gap-4">
          <div className="pt-1">
            {isCompleted ? (
              <CheckCircle2 className="size-6 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <Circle className="size-6 text-muted-foreground" />
            )}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                isCompleted
                  ? 'bg-emerald-600 dark:bg-emerald-500 text-white'
                  : 'bg-muted text-muted-foreground'
              }`}>
                {dzikr.count}x
              </span>
              <span className="text-xs text-muted-foreground">{dzikr.source}</span>
            </div>
            <p className={`text-right text-lg leading-loose mb-2 font-amiri ${
              isCompleted ? 'text-emerald-900 dark:text-emerald-100' : 'text-foreground'
            }`}>
              {dzikr.arabic}
            </p>
            <p className={`text-sm italic mb-2 ${
              isCompleted ? 'text-emerald-800 dark:text-emerald-200' : 'text-muted-foreground'
            }`}>
              {dzikr.latin}
            </p>
            <p className={`text-sm ${
              isCompleted ? 'text-emerald-700 dark:text-emerald-300' : 'text-muted-foreground'
            }`}>
              <span className="font-semibold">Artinya:</span> {dzikr.translation}
            </p>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

function CustomDzikrCard({ dzikr, isCompleted, onToggle, onDelete, index }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card 
        className={`p-5 cursor-pointer transition-all ${
          isCompleted 
            ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-600 dark:border-emerald-400'
            : 'hover:shadow-md'
        }`}
        onClick={onToggle}
      >
        <div className="flex items-start gap-4">
          <div className="pt-1">
            {isCompleted ? (
              <CheckCircle2 className="size-6 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <Circle className="size-6 text-muted-foreground" />
            )}
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                  isCompleted
                    ? 'bg-emerald-600 dark:bg-emerald-500 text-white'
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {dzikr.targetCount}x
                </span>
                <span className="font-semibold text-sm">{dzikr.title}</span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 text-muted-foreground hover:text-red-500"
                onClick={onDelete}
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
            
            {dzikr.arabic && (
              <p className={`text-right text-lg leading-loose mb-2 font-amiri ${
                isCompleted ? 'text-emerald-900 dark:text-emerald-100' : 'text-foreground'
              }`}>
                {dzikr.arabic}
              </p>
            )}
            
            {dzikr.latin && (
              <p className={`text-sm italic mb-2 ${
                isCompleted ? 'text-emerald-800 dark:text-emerald-200' : 'text-muted-foreground'
              }`}>
                {dzikr.latin}
              </p>
            )}
            
            {dzikr.translation && (
              <p className={`text-sm ${
                isCompleted ? 'text-emerald-700 dark:text-emerald-300' : 'text-muted-foreground'
              }`}>
                {dzikr.translation}
              </p>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
